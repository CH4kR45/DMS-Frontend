import { useState } from 'react';
import { Search, Filter, Eye, RotateCcw, SlidersHorizontal } from 'lucide-react';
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

const mockArchivedDocuments = [
  {
    id: 1,
    serialNumber: 'SN-2024-00045',
    refNumber: 'DOC-2023-156',
    source: 'Finance Department',
    assignedStaff: 'John Smith',
    status: 'archived' as const,
    dateArchived: '2024-02-15',
  },
  {
    id: 2,
    serialNumber: 'SN-2024-00032',
    refNumber: 'DOC-2023-142',
    source: 'HR Department',
    assignedStaff: 'Jane Doe',
    status: 'archived' as const,
    dateArchived: '2024-01-28',
  },
  {
    id: 3,
    serialNumber: 'SN-2024-00021',
    refNumber: 'DOC-2023-125',
    source: 'Legal Department',
    assignedStaff: 'Bob Wilson',
    status: 'archived' as const,
    dateArchived: '2024-01-15',
  },
  {
    id: 4,
    serialNumber: 'SN-2023-00387',
    refNumber: 'DOC-2023-098',
    source: 'Operations',
    assignedStaff: 'Alice Brown',
    status: 'archived' as const,
    dateArchived: '2023-12-20',
  },
];

export function ArchivePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [staffFilter, setStaffFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const filteredDocuments = mockArchivedDocuments.filter(doc => {
    const matchesSearch = 
      doc.refNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.source.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSource = sourceFilter === 'all' || doc.source === sourceFilter;
    const matchesStaff = staffFilter === 'all' || doc.assignedStaff === staffFilter;
    return matchesSearch && matchesSource && matchesStaff;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Document Archive</h1>
        <p className="text-muted-foreground">Browse and manage archived documents</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by reference number, serial number, or source..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-3">
              <Select value={sourceFilter} onValueChange={setSourceFilter}>
                <SelectTrigger className="w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  <SelectItem value="Finance Department">Finance Department</SelectItem>
                  <SelectItem value="HR Department">HR Department</SelectItem>
                  <SelectItem value="Legal Department">Legal Department</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                </SelectContent>
              </Select>

              <Select value={staffFilter} onValueChange={setStaffFilter}>
                <SelectTrigger className="w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by staff" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Staff</SelectItem>
                  <SelectItem value="John Smith">John Smith</SelectItem>
                  <SelectItem value="Jane Doe">Jane Doe</SelectItem>
                  <SelectItem value="Bob Wilson">Bob Wilson</SelectItem>
                  <SelectItem value="Alice Brown">Alice Brown</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Date (Newest)</SelectItem>
                  <SelectItem value="oldest">Date (Oldest)</SelectItem>
                  <SelectItem value="refNumber">Reference Number</SelectItem>
                  <SelectItem value="serialNumber">Serial Number</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Serial Number</TableHead>
                <TableHead>Reference Number</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Assigned Staff</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date Archived</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => (
                <TableRow key={doc.id} className="hover:bg-accent">
                  <TableCell className="font-mono text-sm">{doc.serialNumber}</TableCell>
                  <TableCell className="font-medium">{doc.refNumber}</TableCell>
                  <TableCell>{doc.source}</TableCell>
                  <TableCell>{doc.assignedStaff}</TableCell>
                  <TableCell>
                    <StatusBadge status={doc.status} />
                  </TableCell>
                  <TableCell>{doc.dateArchived}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => navigate(`/documents/${doc.id}`)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <RotateCcw className="h-4 w-4 text-primary" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredDocuments.length} of {mockArchivedDocuments.length} archived documents
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Previous</Button>
              <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
