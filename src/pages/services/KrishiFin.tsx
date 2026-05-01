import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CreditCard, Shield, Calculator, FileText } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const KrishiFin = () => {
  const [loanAmount, setLoanAmount] = useState('');
  const [loanType, setLoanType] = useState('');
  const [farmSize, setFarmSize] = useState('');
  const { t } = useLanguage();

  const loanProducts = [
    { name: 'Crop Loan', rate: '7.5%', amount: 'Up to ₹3 Lakhs', tenure: '12 months' },
    { name: 'Equipment Loan', rate: '9.2%', amount: 'Up to ₹10 Lakhs', tenure: '5 years' },
    { name: 'Land Development', rate: '8.8%', amount: 'Up to ₹25 Lakhs', tenure: '7 years' },
  ];

  const insuranceProducts = [
    { name: 'Crop Insurance', coverage: 'Weather & Pest', premium: '2% of sum assured' },
    { name: 'Livestock Insurance', coverage: 'Disease & Accident', premium: '3% of sum assured' },
    { name: 'Equipment Insurance', coverage: 'Theft & Damage', premium: '1.5% of sum assured' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-primary">
              <CreditCard className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">{t('krishiFin')}</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('krishiSubtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Loan Calculator
                </CardTitle>
                <CardDescription>Calculate your loan eligibility and EMI</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="loan-type">Loan Type</Label>
                  <Select value={loanType} onValueChange={setLoanType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select loan type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="crop">Crop Loan</SelectItem>
                      <SelectItem value="equipment">Equipment Loan</SelectItem>
                      <SelectItem value="land">Land Development Loan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="loan-amount">Loan Amount (₹)</Label>
                  <Input
                    id="loan-amount"
                    type="number"
                    placeholder="Enter amount"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="farm-size">Farm Size (Acres)</Label>
                  <Input
                    id="farm-size"
                    type="number"
                    placeholder="Enter farm size"
                    value={farmSize}
                    onChange={(e) => setFarmSize(e.target.value)}
                  />
                </div>
                
                <Button className="w-full">
                  Calculate EMI
                </Button>
                
                {loanAmount && (
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="font-medium">Estimated EMI: ₹{Math.round(parseInt(loanAmount) * 0.08)}/month</p>
                    <p className="text-sm text-muted-foreground">Based on 8% interest rate</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Loan Application
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Required documents for loan application:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Aadhaar Card</li>
                    <li>PAN Card</li>
                    <li>Land Records</li>
                    <li>Bank Statements (6 months)</li>
                    <li>Income Certificate</li>
                  </ul>
                  <Button variant="outline" className="w-full">
                    Start Application
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Loan Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loanProducts.map((product, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium">{product.name}</h3>
                        <span className="text-green-600 font-bold">{product.rate}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Amount: {product.amount}</p>
                      <p className="text-sm text-muted-foreground">Tenure: {product.tenure}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Insurance Products
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {insuranceProducts.map((product, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <h3 className="font-medium mb-2">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">Coverage: {product.coverage}</p>
                      <p className="text-sm text-muted-foreground">Premium: {product.premium}</p>
                      <Button size="sm" className="mt-2">Get Quote</Button>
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

export default KrishiFin;