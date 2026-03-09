import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Save, X, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

export function TemplateGeneratePage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    refNumber: 'DOC-2024-007',
    accountName: 'ACME Corporation',
    address: '123 Main Street, City, State 12345',
    amount: '50,000.00',
    date: '2024-03-05',
    assignedStaff: 'john-smith',
  });

  const handleGenerate = () => {
    // Generate document logic
    navigate('/documents');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Generate Document</h1>
          <p className="text-muted-foreground">Notice of Collection Letter</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Document Data</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="refNumber">Reference Number *</Label>
              <Input
                id="refNumber"
                value={formData.refNumber}
                onChange={(e) => setFormData({ ...formData, refNumber: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accountName">Account Name *</Label>
              <Input
                id="accountName"
                value={formData.accountName}
                onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Textarea
                id="address"
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount *</Label>
                <Input
                  id="amount"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="assignedStaff">Assigned Staff *</Label>
              <Select value={formData.assignedStaff} onValueChange={(value) => setFormData({ ...formData, assignedStaff: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="john-smith">John Smith</SelectItem>
                  <SelectItem value="jane-doe">Jane Doe</SelectItem>
                  <SelectItem value="bob-wilson">Bob Wilson</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                onClick={handleGenerate}
                className="flex-1 bg-primary hover:bg-primary/90 gap-2"
              >
                <Save className="h-4 w-4" />
                Generate Final Document
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/templates')}
                className="gap-2"
              >
                <X className="h-4 w-4" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-muted/30">
          <CardHeader>
            <CardTitle>Live Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-card rounded-lg p-6 shadow-sm space-y-4 border border-border">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-semibold">Notice of Collection Letter</p>
                  <p className="text-xs text-muted-foreground">Auto-filled Document</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground text-xs">Reference No:</p>
                  <p className="font-medium">{formData.refNumber}</p>
                </div>

                <div>
                  <p className="text-muted-foreground text-xs">Date:</p>
                  <p className="font-medium">{formData.date}</p>
                </div>

                <div className="border-t border-border pt-3">
                  <p className="font-medium mb-1">{formData.accountName}</p>
                  <p className="text-muted-foreground text-xs whitespace-pre-line">
                    {formData.address}
                  </p>
                </div>

                <div className="border-t border-border pt-3">
                  <p className="mb-2">Dear Sir/Madam,</p>
                  <p className="text-muted-foreground text-xs mb-2">
                    This is to notify you regarding the outstanding balance on your account.
                  </p>
                </div>

                <div className="bg-primary/5 rounded p-3 border-l-4 border-primary">
                  <p className="text-xs text-muted-foreground">Amount Due:</p>
                  <p className="text-xl font-semibold">₱ {formData.amount}</p>
                </div>

                <div className="text-xs text-muted-foreground pt-3 border-t border-border">
                  <p>Assigned Staff: {formData.assignedStaff.replace('-', ' ').toUpperCase()}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
