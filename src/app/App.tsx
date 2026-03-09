import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { SidebarProvider } from './contexts/SidebarContext';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { DocumentListPage } from './pages/DocumentListPage';
import { AddEditDocumentPage } from './pages/AddEditDocumentPage';
import { DocumentDetailsPage } from './pages/DocumentDetailsPage';
import { ReportsPage } from './pages/ReportsPage';
import { UserManagementPage } from './pages/UserManagementPage';
import { TemplateSelectionPage } from './pages/TemplateSelectionPage';
import { TemplateGeneratePage } from './pages/TemplateGeneratePage';
import { TemplateManagementPage } from './pages/TemplateManagementPage';
import { ArchivePage } from './pages/ArchivePage';
import { ScannerPage } from './pages/ScannerPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { UserSettingsPage } from './pages/UserSettingsPage';
import { Toaster } from './components/ui/sonner';

// LARAVEL + INERTIA.JS INTEGRATION NOTES:
// In production, this will be replaced with Inertia.js server-side routing
// The routes below will be handled by Laravel routes/web.php
// Example Laravel setup:
// Route::middleware('auth')->group(function () {
//   Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
//   Route::resource('documents', DocumentController::class);
//   Route::get('/reports', [ReportController::class, 'index'])->name('reports');
// });

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SidebarProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LoginPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/dashboard"
                element={
                  <Layout>
                    <DashboardPage />
                  </Layout>
                }
              />
              <Route
                path="/documents"
                element={
                  <Layout>
                    <DocumentListPage />
                  </Layout>
                }
              />
              <Route
                path="/documents/new"
                element={
                  <Layout>
                    <AddEditDocumentPage />
                  </Layout>
                }
              />
              <Route
                path="/documents/:id"
                element={
                  <Layout>
                    <DocumentDetailsPage />
                  </Layout>
                }
              />
              <Route
                path="/documents/:id/edit"
                element={
                  <Layout>
                    <AddEditDocumentPage />
                  </Layout>
                }
              />
              <Route
                path="/reports"
                element={
                  <Layout>
                    <ReportsPage />
                  </Layout>
                }
              />
              <Route
                path="/users"
                element={
                  <Layout>
                    <UserManagementPage />
                  </Layout>
                }
              />
              <Route
                path="/notifications"
                element={
                  <Layout>
                    <NotificationsPage />
                  </Layout>
                }
              />
              <Route
                path="/settings"
                element={
                  <Layout>
                    <UserSettingsPage />
                  </Layout>
                }
              />
              <Route
                path="/templates"
                element={
                  <Layout>
                    <TemplateSelectionPage />
                  </Layout>
                }
              />
              <Route
                path="/templates/manage"
                element={
                  <Layout>
                    <TemplateManagementPage />
                  </Layout>
                }
              />
              <Route
                path="/templates/:id/generate"
                element={
                  <Layout>
                    <TemplateGeneratePage />
                  </Layout>
                }
              />
              <Route
                path="/templates/:id/preview"
                element={
                  <Layout>
                    <TemplateGeneratePage />
                  </Layout>
                }
              />
              <Route
                path="/archive"
                element={
                  <Layout>
                    <ArchivePage />
                  </Layout>
                }
              />
              <Route
                path="/scanner"
                element={
                  <Layout>
                    <ScannerPage />
                  </Layout>
                }
              />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </BrowserRouter>
          <Toaster richColors position="top-right" />
        </SidebarProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;