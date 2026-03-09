import { 
  LayoutDashboard, 
  FileText, 
  UserCircle, 
  BarChart3,
  FileStack,
  FileType,
  Archive,
  ScanLine,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useSidebar } from '../contexts/SidebarContext';
import { Button } from './ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { useEffect } from 'react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Documents', href: '/documents', icon: FileText },
  { name: 'Templates', href: '/templates', icon: FileType },
  { name: 'Scanner', href: '/scanner', icon: ScanLine },
  { name: 'Archive', href: '/archive', icon: Archive },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Users', href: '/users', icon: UserCircle },
];

export function Sidebar() {
  const location = useLocation();
  const { isCollapsed, toggleSidebar, isMobileMenuOpen, setIsMobileMenuOpen } = useSidebar();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, setIsMobileMenuOpen]);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div 
        className={`fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-50 md:z-20 ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className={`flex h-16 items-center border-b border-border ${isCollapsed ? 'justify-center px-4' : 'gap-3 px-6'}`}>
          {!isCollapsed ? (
            <>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary flex-shrink-0">
                <FileStack className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-sm font-semibold truncate">Document Tracking</h1>
                <p className="text-xs text-muted-foreground truncate">Collection Section</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(false)}
                className="md:hidden"
              >
                <X className="h-5 w-5" />
              </Button>
            </>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <FileStack className="h-6 w-6 text-primary-foreground" />
            </div>
          )}
        </div>
        
        <nav className="space-y-1 p-4">
          <TooltipProvider delayDuration={0}>
            {navigation.map((item) => {
              const isActive = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
              const linkContent = (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center rounded-lg transition-colors ${
                    isCollapsed ? 'justify-center p-3' : 'gap-3 px-3 py-2.5'
                  } ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-accent'
                  }`}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && <span className="truncate">{item.name}</span>}
                </Link>
              );

              return isCollapsed ? (
                <Tooltip key={item.name}>
                  <TooltipTrigger asChild>
                    {linkContent}
                  </TooltipTrigger>
                  <TooltipContent side="right" className="font-medium">
                    {item.name}
                  </TooltipContent>
                </Tooltip>
              ) : (
                linkContent
              );
            })}
          </TooltipProvider>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className={`absolute bottom-4 rounded-lg hover:bg-accent hidden md:flex ${
            isCollapsed ? 'left-1/2 -translate-x-1/2' : 'right-4'
          }`}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Mobile Menu Button - Export for use in TopNav */}
      <style>{`
        .mobile-menu-trigger { display: none; }
        @media (max-width: 767px) {
          .mobile-menu-trigger { display: flex; }
        }
      `}</style>
    </>
  );
}