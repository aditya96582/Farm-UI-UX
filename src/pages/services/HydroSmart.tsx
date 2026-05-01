import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Droplets, Power, Calendar, Gauge } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const HydroSmart = () => {
  const [isSystemOn, setIsSystemOn] = useState(false);
  const [moistureLevel, setMoistureLevel] = useState([65]);
  const [scheduledTime, setScheduledTime] = useState('06:00');
  const [duration, setDuration] = useState([30]);
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-sky">
              <Droplets className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">{t('hydroSmart')}</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('hydroSubtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Power className="h-5 w-5" />
                  System Control
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="system-power">Irrigation System</Label>
                  <Switch
                    id="system-power"
                    checked={isSystemOn}
                    onCheckedChange={setIsSystemOn}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Status: {isSystemOn ? 'Active' : 'Inactive'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gauge className="h-5 w-5" />
                  Moisture Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Target Soil Moisture: {moistureLevel[0]}%</Label>
                  <Slider
                    value={moistureLevel}
                    onValueChange={setMoistureLevel}
                    max={100}
                    min={0}
                    step={5}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Irrigation Duration: {duration[0]} minutes</Label>
                  <Slider
                    value={duration}
                    onValueChange={setDuration}
                    max={120}
                    min={5}
                    step={5}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="schedule-time">Daily Irrigation Time</Label>
                  <input
                    id="schedule-time"
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <Button className="w-full">
                  Update Schedule
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">68%</p>
                    <p className="text-sm text-muted-foreground">Current Moisture</p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-green-600">24°C</p>
                    <p className="text-sm text-muted-foreground">Temperature</p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">15L</p>
                    <p className="text-sm text-muted-foreground">Water Used Today</p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-orange-600">5</p>
                    <p className="text-sm text-muted-foreground">Zones Active</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Irrigation Zones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Zone A - Wheat Field', 'Zone B - Vegetable Garden', 'Zone C - Fruit Trees'].map((zone, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <span>{zone}</span>
                      <Switch defaultChecked={index < 2} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HydroSmart;