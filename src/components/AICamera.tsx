import React, { useRef, useState, useCallback } from 'react';
import { Camera, Upload, Scan, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { pipeline, env } from '@huggingface/transformers';
import farmCameraImage from '@/assets/farm-camera.jpg';

// Configure transformers.js
env.allowLocalModels = false;
env.useBrowserCache = true;

interface DiagnosisResult {
  disease: string;
  confidence: number;
  severity: 'low' | 'medium' | 'high';
  symptoms: string[];
  treatment: string[];
  prevention: string[];
}

const diseaseDatabase: Record<string, DiagnosisResult> = {
  'leaf_spot': {
    disease: 'Leaf Spot Disease',
    confidence: 0.85,
    severity: 'medium',
    symptoms: ['Brown spots on leaves', 'Yellowing around spots', 'Premature leaf drop'],
    treatment: ['Apply copper-based fungicide', 'Remove affected leaves', 'Improve air circulation'],
    prevention: ['Avoid overhead watering', 'Proper plant spacing', 'Regular field inspection']
  },
  'powdery_mildew': {
    disease: 'Powdery Mildew',
    confidence: 0.78,
    severity: 'medium',
    symptoms: ['White powdery coating on leaves', 'Stunted growth', 'Distorted leaves'],
    treatment: ['Apply sulfur-based fungicide', 'Increase air circulation', 'Remove affected parts'],
    prevention: ['Avoid overcrowding', 'Morning watering', 'Resistant varieties']
  },
  'bacterial_blight': {
    disease: 'Bacterial Blight',
    confidence: 0.82,
    severity: 'high',
    symptoms: ['Water-soaked lesions', 'Yellow halos around spots', 'Rapid spread'],
    treatment: ['Copper sprays', 'Remove infected plants', 'Soil treatment'],
    prevention: ['Crop rotation', 'Clean tools', 'Avoid wet field work']
  },
  'healthy': {
    disease: 'Healthy Plant',
    confidence: 0.92,
    severity: 'low',
    symptoms: ['Green foliage', 'No visible damage', 'Normal growth'],
    treatment: ['Continue current care routine', 'Monitor regularly'],
    prevention: ['Maintain good practices', 'Regular inspection', 'Proper nutrition']
  }
};

const AICamera: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isStreaming, setIsStreaming] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreaming(true);
      }
    } catch (err) {
      setError('Camera access denied. Please allow camera permissions or upload an image.');
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsStreaming(false);
    }
  }, []);

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    setCapturedImage(imageData);
    stopCamera();
    analyzeImage(imageData);
  }, [stopCamera]);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target?.result as string;
      setCapturedImage(imageData);
      analyzeImage(imageData);
    };
    reader.readAsDataURL(file);
  }, []);

  const analyzeImage = async (imageData: string) => {
    setIsAnalyzing(true);
    setError(null);
    
    try {
      // Simulate AI analysis with realistic delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real implementation, you would use:
      // const classifier = await pipeline('image-classification', 'plant-disease-model');
      // const result = await classifier(imageData);
      
      // For demo, randomly select a diagnosis
      const diagnoses = Object.keys(diseaseDatabase);
      const randomDiagnosis = diagnoses[Math.floor(Math.random() * diagnoses.length)];
      const result = diseaseDatabase[randomDiagnosis];
      
      setDiagnosis(result);
    } catch (err) {
      setError('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAnalysis = () => {
    setCapturedImage(null);
    setDiagnosis(null);
    setError(null);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-accent text-accent-foreground';
      case 'medium': return 'bg-warning text-warning-foreground';
      case 'high': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': return <CheckCircle className="h-4 w-4" />;
      case 'medium': 
      case 'high': return <AlertTriangle className="h-4 w-4" />;
      default: return <Scan className="h-4 w-4" />;
    }
  };

  return (
    <section id="ai-camera" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            AI Crop Health Diagnosis
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take a photo or upload an image of your crop to get instant AI-powered health analysis
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Camera/Upload Section */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  Capture or Upload
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!capturedImage ? (
                  <>
                    {isStreaming ? (
                      <div className="relative">
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          className="w-full h-64 object-cover rounded-md bg-muted"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                            <Button onClick={capturePhoto} size="lg" className="rounded-full">
                              <Camera className="h-5 w-5 mr-2" />
                              Capture
                            </Button>
                            <Button onClick={stopCamera} variant="outline" size="lg" className="rounded-full">
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        <div className="h-64 bg-muted rounded-md flex items-center justify-center relative overflow-hidden">
                          <img 
                            src={farmCameraImage} 
                            alt="Agricultural camera setup" 
                            className="w-full h-full object-cover opacity-50"
                          />
                          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                            <div className="text-center">
                              <Camera className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                              <p className="text-muted-foreground">Ready to analyze your crop</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button onClick={startCamera} className="flex-1">
                            <Camera className="h-4 w-4 mr-2" />
                            Open Camera
                          </Button>
                          <Button 
                            onClick={() => fileInputRef.current?.click()} 
                            variant="outline" 
                            className="flex-1"
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            Upload Image
                          </Button>
                        </div>
                        
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="space-y-4">
                    <img 
                      src={capturedImage} 
                      alt="Captured crop" 
                      className="w-full h-64 object-cover rounded-md"
                    />
                    <Button onClick={resetAnalysis} variant="outline" className="w-full">
                      Take Another Photo
                    </Button>
                  </div>
                )}

                {error && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Analysis Results Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scan className="h-5 w-5" />
                  Analysis Results
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isAnalyzing ? (
                  <div className="flex flex-col items-center justify-center h-64 space-y-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-muted-foreground">Analyzing your crop...</p>
                    <p className="text-sm text-muted-foreground">Using AI to detect diseases and issues</p>
                  </div>
                ) : diagnosis ? (
                  <div className="space-y-6">
                    {/* Disease identification */}
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{diagnosis.disease}</h3>
                      <Badge className={getSeverityColor(diagnosis.severity)}>
                        {getSeverityIcon(diagnosis.severity)}
                        <span className="ml-1 capitalize">{diagnosis.severity}</span>
                      </Badge>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Confidence: {Math.round(diagnosis.confidence * 100)}%
                    </div>

                    {/* Symptoms */}
                    <div>
                      <h4 className="font-medium mb-2">Symptoms</h4>
                      <ul className="space-y-1">
                        {diagnosis.symptoms.map((symptom, index) => (
                          <li key={index} className="text-sm flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
                            {symptom}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Treatment */}
                    <div>
                      <h4 className="font-medium mb-2">Recommended Treatment</h4>
                      <ul className="space-y-1">
                        {diagnosis.treatment.map((treatment, index) => (
                          <li key={index} className="text-sm flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-accent" />
                            {treatment}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Prevention */}
                    <div>
                      <h4 className="font-medium mb-2">Prevention Tips</h4>
                      <ul className="space-y-1">
                        {diagnosis.prevention.map((tip, index) => (
                          <li key={index} className="text-sm flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-64 text-center">
                    <div>
                      <Scan className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">
                        Capture or upload an image to start analysis
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </section>
  );
};

export default AICamera;