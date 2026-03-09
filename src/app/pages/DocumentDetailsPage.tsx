import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Edit, Download, QrCode, FileText, Clock, User, Calendar, Printer } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { StatusBadge } from '../components/StatusBadge';
import { Separator } from '../components/ui/separator';
import { BarcodeDisplay } from '../components/BarcodeDisplay';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { Label } from '../components/ui/label';

export function DocumentDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [userFilter, setUserFilter] = useState('all');
  const [actionFilter, setActionFilter] = useState('all');

  const document = {
    refNumber: 'DOC-2024-001',
    serialNumber: 'SN-2024-00156',
    dateReceived: '2024-03-01',
    source: 'Finance Department',
    assignedStaff: 'John Smith',
    status: 'completed' as const,
    description: 'Budget approval request for Q2 2024. This document contains the detailed breakdown of departmental expenditures and proposed allocations for the upcoming quarter.',
    fileName: 'budget_approval_q2_2024.pdf',
    fileSize: '2.4 MB',
    createdBy: 'Admin User',
    createdAt: '2024-03-01 09:00 AM',
    lastModifiedBy: 'John Smith',
    lastModifiedAt: '2024-03-03 11:00 AM',
  };

  const activityLog = [
    { id: 1, action: 'Document created', user: 'Admin User', date: '2024-03-01', time: '09:00 AM', actionType: 'create' },
    { id: 2, action: 'Assigned to John Smith', user: 'Admin User', date: '2024-03-01', time: '09:15 AM', actionType: 'assign' },
    { id: 3, action: 'Status updated to In Progress', user: 'John Smith', date: '2024-03-01', time: '10:30 AM', actionType: 'status' },
    { id: 4, action: 'Document reviewed', user: 'Jane Doe', date: '2024-03-02', time: '02:00 PM', actionType: 'review' },
    { id: 5, action: 'Status updated to Completed', user: 'John Smith', date: '2024-03-03', time: '11:00 AM', actionType: 'status' },
    { id: 6, action: 'Document modified', user: 'John Smith', date: '2024-03-03', time: '11:15 AM', actionType: 'edit' },
  ];

  const filteredActivityLog = activityLog.filter(log => {
    const matchesUser = userFilter === 'all' || log.user === userFilter;
    const matchesAction = actionFilter === 'all' || log.actionType === actionFilter;
    return matchesUser && matchesAction;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/documents')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-semibold">{document.refNumber}</h1>
          <p className="text-muted-foreground">Serial: {document.serialNumber}</p>
        </div>
        <Button
          variant="outline"
          onClick={() => navigate(`/documents/${id}/edit`)}
          className="gap-2"
        >
          <Edit className="h-4 w-4" />
          Edit
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Document Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Reference Number</p>
                  <p className="font-medium">{document.refNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Serial Number</p>
                  <p className="font-medium font-mono">{document.serialNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Date Received</p>
                  <p className="font-medium">{document.dateReceived}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Source</p>
                  <p className="font-medium">{document.source}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Assigned Staff</p>
                  <p className="font-medium">{document.assignedStaff}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <StatusBadge status={document.status} />
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4 bg-accent/50 p-4 rounded-lg">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <User className="h-3 w-3" />
                    Created By
                  </p>
                  <p className="text-sm font-medium">{document.createdBy}</p>
                  <p className="text-xs text-muted-foreground">{document.createdAt}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <User className="h-3 w-3" />
                    Last Modified By
                  </p>
                  <p className="text-sm font-medium">{document.lastModifiedBy}</p>
                  <p className="text-xs text-muted-foreground">{document.lastModifiedAt}</p>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm text-muted-foreground mb-2">Description</p>
                <p className="text-sm">{document.description}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attached Files</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 p-4 border border-border rounded-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{document.fileName}</p>
                  <p className="text-sm text-muted-foreground">{document.fileSize}</p>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Activity Log</CardTitle>
              <div className="flex gap-2">
                <Select value={userFilter} onValueChange={setUserFilter}>
                  <SelectTrigger className="w-40 h-9">
                    <SelectValue placeholder="Filter by user" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="Admin User">Admin User</SelectItem>
                    <SelectItem value="John Smith">John Smith</SelectItem>
                    <SelectItem value="Jane Doe">Jane Doe</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={actionFilter} onValueChange={setActionFilter}>
                  <SelectTrigger className="w-40 h-9">
                    <SelectValue placeholder="Filter by action" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    <SelectItem value="create">Create</SelectItem>
                    <SelectItem value="assign">Assign</SelectItem>
                    <SelectItem value="status">Status Update</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="edit">Edit</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredActivityLog.map((activity, index) => (
                  <div key={activity.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      {index < filteredActivityLog.length - 1 && (
                        <div className="w-0.5 flex-1 bg-border mt-2" />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">#{activity.id} - {activity.action}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {activity.user}
                            </p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {activity.date}
                            </p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {activity.time}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Document Identification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-primary/5 border-l-4 border-primary rounded">
                <p className="text-xs text-muted-foreground">Serial Number</p>
                <p className="font-mono font-semibold">{document.serialNumber}</p>
              </div>

              <Separator />

              <div>
                <Label className="mb-2 block">QR Code</Label>
                <BarcodeDisplay code={document.serialNumber} type="qr" />
              </div>

              <Separator />

              <div>
                <Label className="mb-2 block">Barcode</Label>
                <BarcodeDisplay code={document.serialNumber} type="barcode" />
              </div>

              <Button variant="outline" className="w-full gap-2">
                <Printer className="h-4 w-4" />
                Print Label
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                Update to Completed
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 bg-[#FCE300] text-[#1F2937] hover:bg-[#FCE300]/90">
                Mark as Pending
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2">
                Archive Document
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
