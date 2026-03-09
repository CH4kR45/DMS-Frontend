import { FileText, CheckCircle, Clock, AlertTriangle, Plus } from 'lucide-react';
import { useState } from 'react';
import { StatCard } from '../components/StatCard';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router';
import { TimeRangeFilter, TimeRange } from '../components/TimeRangeFilter';

const chartData = [
  { month: 'Jan', documents: 45 },
  { month: 'Feb', documents: 52 },
  { month: 'Mar', documents: 38 },
  { month: 'Apr', documents: 61 },
  { month: 'May', documents: 55 },
  { month: 'Jun', documents: 48 },
];

// Custom tooltip component for better visibility
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="text-sm font-medium mb-1">{label}</p>
        <p className="text-sm text-primary font-semibold">
          Documents: {payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

export function DashboardPage() {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState<TimeRange>('1month');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold">Dashboard</h1>
          <p className="text-muted-foreground">Overview of document processing activities</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <TimeRangeFilter 
            value={timeRange} 
            onChange={setTimeRange}
          />
          <Button 
            onClick={() => navigate('/documents/new')}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="h-4 w-4" />
            Add New Document
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <StatCard
          title="Total Documents"
          value="1,245"
          icon={FileText}
          trend="+12% from last month"
          trendUp={true}
        />
        <StatCard
          title="Pending"
          value="156"
          icon={Clock}
          trend="23 new today"
          trendUp={false}
        />
        <StatCard
          title="Completed"
          value="1,023"
          icon={CheckCircle}
          trend="+8% from last month"
          trendUp={true}
        />
        <StatCard
          title="Overdue"
          value="12"
          icon={AlertTriangle}
          trend="-3 from yesterday"
          trendUp={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Document Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis 
                  dataKey="month" 
                  className="text-muted-foreground"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  className="text-muted-foreground"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(118, 186, 27, 0.1)' }} />
                <Bar dataKey="documents" fill="#76BA1B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { action: 'Document Added', ref: 'DOC-2024-001', time: '5 min ago' },
              { action: 'Status Updated', ref: 'DOC-2024-002', time: '1 hour ago' },
              { action: 'Document Completed', ref: 'DOC-2024-003', time: '2 hours ago' },
              { action: 'Document Assigned', ref: 'DOC-2024-004', time: '3 hours ago' },
              { action: 'Document Added', ref: 'DOC-2024-005', time: '5 hours ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 space-y-0.5 min-w-0">
                  <p className="text-sm font-medium truncate">{activity.action}</p>
                  <p className="text-xs text-muted-foreground truncate">{activity.ref}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}