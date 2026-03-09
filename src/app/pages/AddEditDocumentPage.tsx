import { useState } from 'react';
import { Save, X, QrCode } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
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
import { EnhancedFileUpload } from '../components/EnhancedFileUpload';

export function AddEditDocumentPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    refNumber: isEdit ? 'DOC-2024-001' : '',
    source: isEdit ? 'Finance Department' : '',
    dateReceived: isEdit ? '2024-03-01' : '',
    description: isEdit ? 'Budget approval request for Q2 2024' : '',
    assignedStaff: isEdit ? 'john-smith' : '',
    status: isEdit ? 'pending' : 'pending',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/documents');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">{isEdit ? 'Edit Document' : 'Add New Document'}</h1>
          <p className="text-muted-foreground">
            {isEdit ? 'Update document information' : 'Enter document details below'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-3 gap-6">
          <Card className="col-span-2">
            <CardHeader>
              <CardTitle>Document Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="refNumber">Reference Number *</Label>
                  <Input
                    id="refNumber"
                    placeholder="DOC-2024-XXX"
                    value={formData.refNumber}
                    onChange={(e) => setFormData({ ...formData, refNumber: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateReceived">Date Received *</Label>
                  <Input
                    id="dateReceived"
                    type="date"
                    value={formData.dateReceived}
                    onChange={(e) => setFormData({ ...formData, dateReceived: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="source">Source *</Label>
                <Input
                  id="source"
                  placeholder="Department or external source"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the document"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="assignedStaff">Assigned Staff *</Label>
                  <Select value={formData.assignedStaff} onValueChange={(value) => setFormData({ ...formData, assignedStaff: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select staff member" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="john-smith">John Smith</SelectItem>
                      <SelectItem value="jane-doe">Jane Doe</SelectItem>
                      <SelectItem value="bob-wilson">Bob Wilson</SelectItem>
                      <SelectItem value="alice-brown">Alice Brown</SelectItem>
                      <SelectItem value="charlie-davis">Charlie Davis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="status">Status *</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Upload Document</Label>
                <EnhancedFileUpload />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>QR Code</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-square bg-muted rounded-lg flex items-center justify-center mb-4">
                  <QrCode className="h-32 w-32 text-muted-foreground" />
                </div>
                <p className="text-xs text-center text-muted-foreground">
                  QR code will be generated automatically
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-3">
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 gap-2">
                  <Save className="h-4 w-4" />
                  {isEdit ? 'Update Document' : 'Save Document'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2"
                  onClick={() => navigate('/documents')}
                >
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
