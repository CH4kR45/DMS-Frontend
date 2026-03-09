import { useState } from 'react';
import { Bell, CheckCircle, Clock, AlertTriangle, FileText, Trash2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';

interface Notification {
  id: number;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionable?: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: 'warning',
    title: 'Document Overdue',
    message: 'Document DOC-2024-145 is now 3 days overdue and requires immediate attention.',
    timestamp: '2024-03-06 09:30 AM',
    read: false,
    actionable: true,
  },
  {
    id: 2,
    type: 'success',
    title: 'Document Completed',
    message: 'Document DOC-2024-156 has been successfully processed and archived.',
    timestamp: '2024-03-06 08:15 AM',
    read: false,
  },
  {
    id: 3,
    type: 'info',
    title: 'New Document Assignment',
    message: 'You have been assigned to review Document DOC-2024-167.',
    timestamp: '2024-03-05 04:20 PM',
    read: true,
    actionable: true,
  },
  {
    id: 4,
    type: 'warning',
    title: 'Pending Approval',
    message: 'Document DOC-2024-134 is pending your approval for final processing.',
    timestamp: '2024-03-05 02:10 PM',
    read: true,
    actionable: true,
  },
  {
    id: 5,
    type: 'success',
    title: 'Template Updated',
    message: 'The "Official Receipt" template has been successfully updated.',
    timestamp: '2024-03-05 11:45 AM',
    read: true,
  },
  {
    id: 6,
    type: 'info',
    title: 'System Maintenance',
    message: 'Scheduled system maintenance on March 10, 2024 from 2:00 AM to 4:00 AM.',
    timestamp: '2024-03-04 03:30 PM',
    read: true,
  },
  {
    id: 7,
    type: 'error',
    title: 'Upload Failed',
    message: 'Failed to upload attachment for Document DOC-2024-178. Please try again.',
    timestamp: '2024-03-04 01:20 PM',
    read: true,
  },
  {
    id: 8,
    type: 'success',
    title: 'Batch Process Complete',
    message: '15 documents have been successfully processed in the batch operation.',
    timestamp: '2024-03-03 05:15 PM',
    read: true,
  },
];

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'success':
      return <CheckCircle className="h-5 w-5 text-primary" />;
    case 'warning':
      return <AlertTriangle className="h-5 w-5 text-[#FCE300]" />;
    case 'error':
      return <AlertTriangle className="h-5 w-5 text-destructive" />;
    default:
      return <Bell className="h-5 w-5 text-blue-500" />;
  }
};

const getNotificationBgColor = (type: string) => {
  switch (type) {
    case 'success':
      return 'bg-primary/10';
    case 'warning':
      return 'bg-[#FCE300]/10';
    case 'error':
      return 'bg-destructive/10';
    default:
      return 'bg-blue-500/10';
  }
};

export function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeTab, setActiveTab] = useState('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'unread') return !n.read;
    if (activeTab === 'read') return n.read;
    return true;
  });

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-semibold">Notifications</h1>
          <p className="text-muted-foreground">
            Stay updated with system alerts and document activities
          </p>
        </div>
        {unreadCount > 0 && (
          <Button
            variant="outline"
            onClick={markAllAsRead}
            className="gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Mark All as Read</span>
            <span className="sm:hidden">Mark All</span>
          </Button>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="all">
            All
            {notifications.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {notifications.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="unread">
            Unread
            {unreadCount > 0 && (
              <Badge className="ml-2 bg-primary">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="read">Read</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-3 mt-6">
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="py-16 text-center">
                <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No notifications</h3>
                <p className="text-sm text-muted-foreground">
                  {activeTab === 'unread'
                    ? "You're all caught up! No unread notifications."
                    : "You don't have any notifications yet."}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredNotifications.map((notification) => (
              <Card
                key={notification.id}
                className={`transition-all ${
                  !notification.read ? 'border-l-4 border-l-primary' : ''
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className={`p-2 rounded-lg flex-shrink-0 ${getNotificationBgColor(notification.type)}`}>
                      {getNotificationIcon(notification.type)}
                    </div>

                    <div className="flex-1 space-y-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 md:gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-medium text-sm md:text-base">{notification.title}</h3>
                            {!notification.read && (
                              <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {notification.timestamp}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 flex-shrink-0">
                          {!notification.read && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => markAsRead(notification.id)}
                              title="Mark as read"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteNotification(notification.id)}
                            title="Delete notification"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {notification.actionable && (
                        <div className="pt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-2"
                          >
                            <FileText className="h-3 w-3" />
                            View Document
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}