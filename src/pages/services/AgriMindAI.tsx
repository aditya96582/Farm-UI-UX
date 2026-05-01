import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Brain, Leaf, TrendingUp, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const AgriMindAI = () => {
  const [cropType, setCropType] = useState('');
  const [location, setLocation] = useState('');
  const [issue, setIssue] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const { t } = useLanguage();

  const handleAnalysis = () => {
    // Simulate AI analysis
    const mockRecommendations = [
      {
        type: 'fertilizer',
        title: 'Nitrogen Deficiency Detected',
        description: 'Your crops show signs of nitrogen deficiency. Apply 25kg/acre of urea fertilizer.',
        priority: 'high'
      },
      {
        type: 'irrigation',
        title: 'Optimal Watering Schedule',
        description: 'Water every 3 days in the morning. Soil moisture is currently at 65%.',
        priority: 'medium'
      },
      {
        type: 'pest',
        title: 'Pest Prevention',
        description: 'Apply neem oil spray to prevent aphid infestation during this season.',
        priority: 'low'
      }
    ];
    setRecommendations(mockRecommendations);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-primary">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">{t('agrimindAI')}</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('agrimindSubtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Crop Analysis Input</CardTitle>
              <CardDescription>
                Provide details about your crop for AI-powered insights
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cropType">Crop Type</Label>
                <Input
                  id="cropType"
                  placeholder="e.g., Wheat, Rice, Corn"
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Location/Region</Label>
                <Input
                  id="location"
                  placeholder="e.g., Punjab, Haryana"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="issue">Current Issues/Concerns</Label>
                <Textarea
                  id="issue"
                  placeholder="Describe any problems you're observing..."
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  rows={4}
                />
              </div>
              
              <Button onClick={handleAnalysis} className="w-full">
                <Brain className="mr-2 h-4 w-4" />
                Analyze Crop
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">AI Recommendations</h2>
            
            {recommendations.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Leaf className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Submit your crop details to receive AI-powered recommendations
                  </p>
                </CardContent>
              </Card>
            ) : (
              recommendations.map((rec, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      {rec.priority === 'high' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {rec.priority === 'medium' && <TrendingUp className="h-5 w-5 text-orange-500" />}
                      {rec.priority === 'low' && <Leaf className="h-5 w-5 text-green-500" />}
                      <CardTitle className="text-lg">{rec.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{rec.description}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgriMindAI;