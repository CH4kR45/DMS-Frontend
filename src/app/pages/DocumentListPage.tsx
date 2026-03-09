import { useState } from 'react';
import { Search, Filter, Eye, Edit, Trash2, Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { StatusBadge } from '../components/StatusBadge';
import { useNavigate } from 'react-router';

const mockDocuments = [
  {
    id: 1,
    refNumber: 'DOC-2024-001',
    dateReceived: '2024-03-01',
    source: 'Finance Department',
    assignedStaff: 'John Smith',
    status: 'completed' as const,
  },
  {
    id: 2,
    refNumber: 'DOC-2024-002',
    dateReceived: '2024-03-02',
    source: 'HR Department',
    assignedStaff: 'Jane Doe',
    status: 'pending' as const,
  },
  {
    id: 3,
    refNumber: 'DOC-2024-003',
    dateReceived: '2024-03-03',
    source: 'Legal Department',
    assignedStaff: 'Bob Wilson',
    status: 'overdue' as const,
  },
  {
    id: 4,
    refNumber: 'DOC-2024-004',
    dateReceived: '2024-03-04',
    source: 'Operations',
    assignedStaff: 'Alice Brown',
    status: 'pending' as const,
  },
  {
    id: 5,
    refNumber: 'DOC-2024-005',
    dateReceived: '2024-03-05',
    source: 'IT Department',
    assignedStaff: 'Charlie Davis',
    status: 'completed' as const,
  },
  {
    id: 6,
    refNumber: 'DOC-2024-006',
    dateReceived: '2024-02-28',
    source: 'Finance Department',
    assignedStaff: 'John Smith',
    status: 'archived' as const,
  },
];

export function DocumentListPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesSearch = doc.refNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Documents</h1>
          <p className="text-muted-foreground">Manage and track all documents</p>
        </div>
        <Button 
          onClick={() => navigate('/documents/new')}
          className="bg-primary hover:bg-primary/90 gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Document
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by reference number or source..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reference Number</TableHead>
                <TableHead>Date Received</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Assigned Staff</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => (
                <TableRow 
                  key={doc.id}
                  className="cursor-pointer hover:bg-accent"
                  onClick={() => navigate(`/documents/${doc.id}`)}
                >
                  <TableCell className="font-medium">{doc.refNumber}</TableCell>
                  <TableCell>{doc.dateReceived}</TableCell>
                  <TableCell>{doc.source}</TableCell>
                  <TableCell>{doc.assignedStaff}</TableCell>
                  <TableCell>
                    <StatusBadge status={doc.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/documents/${doc.id}`);
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/documents/${doc.id}/edit`);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredDocuments.length} of {mockDocuments.length} documents
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Previous</Button>
              <Button variant="outline" size="sm">1</Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
