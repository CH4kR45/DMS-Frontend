import { useState } from 'react';
import { Search, FileText, Eye, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';

const mockTemplates = [
  {
    id: 1,
    name: 'Notice of Collection Letter',
    description: 'Standard collection notice template',
    fields: ['Reference Number', 'Account Name', 'Address', 'Amount', 'Date'],
    thumbnail: '📄',
  },
  {
    id: 2,
    name: 'Payment Reminder',
    description: 'Reminder for overdue payments',
    fields: ['Reference Number', 'Account Name', 'Amount', 'Due Date'],
    thumbnail: '💳',
  },
  {
    id: 3,
    name: 'Final Demand Notice',
    description: 'Final notice before legal action',
    fields: ['Reference Number', 'Account Name', 'Address', 'Amount', 'Date', 'Assigned Staff'],
    thumbnail: '⚠️',
  },
  {
    id: 4,
    name: 'Account Statement',
    description: 'Detailed account transaction statement',
    fields: ['Account Name', 'Address', 'Date', 'Reference Number'],
    thumbnail: '📊',
  },
  {
    id: 5,
    name: 'Settlement Agreement',
    description: 'Agreement for payment settlement',
    fields: ['Account Name', 'Address', 'Amount', 'Date', 'Assigned Staff'],
    thumbnail: '✍️',
  },
  {
    id: 6,
    name: 'Acknowledgment Receipt',
    description: 'Receipt for document submission',
    fields: ['Reference Number', 'Date', 'Assigned Staff'],
    thumbnail: '✅',
  },
];

export function TemplateSelectionPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = mockTemplates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Document Templates</h1>
          <p className="text-muted-foreground">Select a template to auto-fill and generate documents</p>
        </div>
        <Button
          variant="outline"
          onClick={() => navigate('/templates/manage')}
        >
          Manage Templates
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="grid grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 text-3xl">
                  {template.thumbnail}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{template.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-2">Required Fields:</p>
                <div className="flex flex-wrap gap-1">
                  {template.fields.map((field, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => navigate(`/templates/${template.id}/preview`)}
                >
                  <Eye className="h-4 w-4" />
                  Preview
                </Button>
                <Button
                  size="sm"
                  className="flex-1 bg-primary hover:bg-primary/90 gap-2"
                  onClick={() => navigate(`/templates/${template.id}/generate`)}
                >
                  Generate
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
