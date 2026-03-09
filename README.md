# Document Monitoring and Tracking System

A professional document management system for the Collection Section of a government agency, optimized for desktop use (1920x1080) with full responsive support for smaller screens.

## Features

### Core Functionality
- **Dashboard**: Real-time overview of document processing activities with time-range filters (1 day, 1 week, 1 month, 1 year)
- **Document Management**: Create, edit, view, archive, and track documents
- **Template System**: Auto-fill document templates with QR/barcode generation
- **User Management**: Role-based access control (Admin, Collection Staff, Viewer)
- **Reports**: Generate PDF and CSV reports with customizable date ranges
- **Notifications**: Real-time alerts for document activities and system events
- **Archive**: Secure document archiving system
- **Scanner Integration**: Document scanning functionality

### Design Features
- **Light/Dark Mode**: Full theme support with seamless transitions
- **Brand Colors**: Primary green (#76BA1B) and secondary yellow (#FCE300)
- **Collapsible Sidebar**: Space-efficient navigation with icon-only mode
- **Responsive Design**: Adapts to smaller monitors and portrait displays
- **Accessibility**: Government standards compliance

### Security & Access Control
- **Role-Based Permissions**: Admin-only access for user management
- **Audit Trails**: Comprehensive activity logging
- **Secure Authentication**: Laravel-ready with session management
- **Protected Routes**: Authorization checks on sensitive operations

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **React Router 7** for navigation
- **Tailwind CSS v4** for styling
- **Recharts** for data visualization
- **Radix UI** for accessible components
- **Lucide React** for icons
- **Sonner** for toast notifications

### Backend (Ready for Integration)
- **Laravel** (PHP framework)
- **Inertia.js** for seamless SPA experience
- **PostgreSQL** database
- **Laravel authentication** and authorization

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or pnpm package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd document-tracking-system
```

2. Install dependencies
```bash
npm install
# or
pnpm install
```

3. Start the development server
```bash
npm run dev
# or
pnpm dev
```

4. Open your browser to `http://localhost:5173`

### Demo Credentials

**Admin Account:**
- Username: `admin`
- Password: `admin123`

**Staff Account:**
- Username: `staff`
- Password: `staff123`

## Project Structure

```
src/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Base UI components (buttons, cards, etc.)
│   │   ├── Layout.tsx      # Main layout wrapper
│   │   ├── Sidebar.tsx     # Collapsible navigation sidebar
│   │   ├── TopNav.tsx      # Top navigation with user menu
│   │   └── ...
│   ├── contexts/           # React contexts
│   │   ├── AuthContext.tsx        # Authentication state
│   │   ├── ThemeContext.tsx       # Light/dark mode
│   │   └── SidebarContext.tsx     # Sidebar collapse state
│   ├── pages/              # Page components
│   │   ├── DashboardPage.tsx
│   │   ├── DocumentListPage.tsx
│   │   ├── UserManagementPage.tsx
│   │   ├── NotificationsPage.tsx
│   │   ├── ReportsPage.tsx
│   │   └── ...
│   └── App.tsx             # Main application component
└── styles/                 # Global styles and theme

```

## Key Features Explained

### Collapsible Sidebar
- Click the collapse button at the bottom of the sidebar
- Shows icons only when collapsed
- Hover tooltips for collapsed state
- Persists preference in localStorage

### Time Range Filters
Available on Dashboard and Reports:
- Last 24 Hours
- Last 7 Days
- Last 30 Days
- Last 12 Months
- Custom Range

### User Roles

**Admin:**
- Full system access
- Can create, edit, and delete users
- Can manage roles and permissions
- Access to all documents and reports

**Collection Staff:**
- Can create and edit documents
- Can view assigned documents
- Can generate reports
- Limited user management access

**Viewer:**
- Read-only access to documents
- Can view reports
- Cannot modify data

### Responsive Breakpoints
- **Desktop**: 1920x1080 (optimized)
- **Laptop**: 1366x768 and above
- **Tablet**: 768px and above
- **Portrait Monitors**: Automatic sidebar collapse recommended

## Theme Customization

The system uses CSS custom properties for theming. Edit `/src/styles/theme.css` to customize colors:

```css
@theme {
  --color-primary: #76BA1B;        /* Government green */
  --color-secondary: #FCE300;      /* Government yellow */
  /* ... other theme variables */
}
```

## Laravel Integration

See [LARAVEL_INTEGRATION.md](./LARAVEL_INTEGRATION.md) for detailed instructions on:
- Setting up Laravel backend
- Configuring Inertia.js
- PostgreSQL database schema
- API endpoints and routes
- Authentication and authorization
- Deployment guidelines

## Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use meaningful variable and function names

### Accessibility
- All interactive elements have proper ARIA labels
- Keyboard navigation support
- Focus indicators visible
- Color contrast meets WCAG standards

### Performance
- Lazy load routes when possible
- Optimize images and assets
- Use React.memo for expensive computations
- Implement pagination for large datasets

## Building for Production

```bash
npm run build
# or
pnpm build
```

The build output will be in the `dist/` directory, ready for deployment.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Contributing

This is an internal government system. Please follow your agency's guidelines for contributions and code reviews.

## License

Proprietary - Government Agency Internal Use Only

## Support

For technical support or questions, contact your IT department or system administrator.

---

**Document Tracking System** - Collection Section
Version 1.0.0 - March 2024
