import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Microscope, Thermometer, Bug, Droplets, AlertTriangle, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TerraSense = () => {
  const [selectedTest, setSelectedTest] = useState('');
  const { t } = useLanguage();

  const testPackages = [
    {
      name: 'Basic Soil Test',
      price: '₹500',
      tests: ['pH Level', 'Nitrogen', 'Phosphorus', 'Potassium'],
      duration: '3-5 days'
    },
    {
      name: 'Complete Soil Analysis',
      price: '₹1200',
      tests: ['pH Level', 'NPK', 'Organic Carbon', 'Micronutrients', 'Heavy Metals'],
      duration: '5-7 days'
    },
    {
      name: 'Pest & Disease Detection',
      price: '₹800',
      tests: ['Fungal Detection', 'Bacterial Analysis', 'Pest Identification'],
      duration: '2-4 days'
    }
  ];

  const recentResults = [
    {
      id: 'TR001',
      type: 'Soil Test',
      status: 'Completed',
      date: '2024-01-15',
      issues: ['Low Nitrogen', 'pH Imbalance']
    },
    {
      id: 'TR002',
      type: 'Pest Analysis',
      status: 'In Progress',
      date: '2024-01-18',
      issues: []
    }
  ];

  const recommendations = [
    {
      issue: 'Low Nitrogen Content',
      solution: 'Apply 25kg urea per acre before next irrigation',
      priority: 'high'
    },
    {
      issue: 'Soil pH is Acidic (5.8)',
      solution: 'Add lime @ 200kg per acre to neutralize soil',
      priority: 'medium'
    },
    {
      issue: 'Iron Deficiency',
      solution: 'Foliar spray of iron sulfate (2% solution)',
      priority: 'low'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-earth">
              <Microscope className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">{t('terraSense')}</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('terraSubtitle')}
          </p>
        </div>

        <Tabs defaultValue="testing" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="testing">Lab Testing</TabsTrigger>
            <TabsTrigger value="results">Test Results</TabsTrigger>
            <TabsTrigger value="monitoring">Live Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="testing" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Test Packages</CardTitle>
                    <CardDescription>Choose from our comprehensive testing options</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {testPackages.map((pkg, index) => (
                        <div 
                          key={index} 
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedTest === pkg.name ? 'border-primary bg-primary/5' : ''
                          }`}
                          onClick={() => setSelectedTest(pkg.name)}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-medium">{pkg.name}</h3>
                            <span className="font-bold text-green-600">{pkg.price}</span>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-2">
                            {pkg.tests.map((test, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {test}
                              </Badge>
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">Duration: {pkg.duration}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Sample Collection</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        Our team will collect samples from your field for accurate testing
                      </p>
                      <Button className="w-full" disabled={!selectedTest}>
                        Schedule Sample Collection
                      </Button>
                      <p className="text-xs text-muted-foreground text-center">
                        Collection fee: ₹200 (included in test package)
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Current Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recommendations.map((rec, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <div className="flex items-start gap-2 mb-2">
                            {rec.priority === 'high' && <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />}
                            {rec.priority === 'medium' && <Thermometer className="h-4 w-4 text-orange-500 mt-0.5" />}
                            {rec.priority === 'low' && <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />}
                            <div>
                              <p className="font-medium text-sm">{rec.issue}</p>
                              <p className="text-xs text-muted-foreground mt-1">{rec.solution}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="results" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Test History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentResults.map((result, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-medium">Test ID: {result.id}</p>
                          <p className="text-sm text-muted-foreground">{result.type}</p>
                        </div>
                        <div className="text-right">
                          <Badge variant={result.status === 'Completed' ? 'default' : 'secondary'}>
                            {result.status}
                          </Badge>
                          <p className="text-sm text-muted-foreground mt-1">{result.date}</p>
                        </div>
                      </div>
                      {result.issues.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {result.issues.map((issue, i) => (
                            <Badge key={i} variant="destructive" className="text-xs">
                              {issue}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6 text-center">
                  <Thermometer className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">28°C</p>
                  <p className="text-sm text-muted-foreground">Soil Temperature</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <Droplets className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">65%</p>
                  <p className="text-sm text-muted-foreground">Moisture Level</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="h-8 w-8 bg-green-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">pH</span>
                  </div>
                  <p className="text-2xl font-bold">6.8</p>
                  <p className="text-sm text-muted-foreground">pH Level</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6 text-center">
                  <Bug className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">Low</p>
                  <p className="text-sm text-muted-foreground">Pest Activity</p>
                </CardContent>
              </Card>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Real-time Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
                    <p className="font-medium text-red-800 dark:text-red-200">Critical Alert</p>
                    <p className="text-sm text-red-600 dark:text-red-300">Soil moisture dropped below optimal level in Zone A</p>
                  </div>
                  <div className="p-3 bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-lg">
                    <p className="font-medium text-orange-800 dark:text-orange-200">Warning</p>
                    <p className="text-sm text-orange-600 dark:text-orange-300">pH levels slightly acidic in Zone B - monitor closely</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TerraSense;