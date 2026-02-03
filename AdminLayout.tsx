import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Newspaper,
  FileText,
  Users,
  Building2,
  LogOut,
  Shield,
  ChevronLeft,
  Image,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const menuItems = [
  { path: '/admin-secure-panel-2024', label: 'Tableau de bord', icon: LayoutDashboard },
  { path: '/admin-secure-panel-2024/slides', label: 'Diaporama', icon: Image },
  { path: '/admin-secure-panel-2024/articles', label: 'Actualités', icon: Newspaper },
  { path: '/admin-secure-panel-2024/documents', label: 'Documents', icon: FileText },
  { path: '/admin-secure-panel-2024/bureau', label: 'Membres du Bureau', icon: Users },
  { path: '/admin-secure-panel-2024/councilors', label: 'Conseillers', icon: Users },
  { path: '/admin-secure-panel-2024/commissions', label: 'Commissions', icon: Building2 },
];

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, role, signOut } = useAdminAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin-secure-login-2024');
  };

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-card border-r border-border flex flex-col shadow-lg">
        <div className="p-5 border-b border-border bg-gradient-to-r from-primary/5 to-transparent">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-base">Administration</h1>
              <p className="text-xs text-muted-foreground capitalize mt-0.5">
                {role?.replace('_', ' ') || 'Chargement...'}
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 py-2">
            Menu principal
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground hover:translate-x-1'
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border bg-muted/30 space-y-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-2 py-1.5 rounded-lg hover:bg-muted"
          >
            <ChevronLeft className="w-4 h-4" />
            Retour au site
          </Link>
          <div className="px-2">
            <div className="text-xs text-muted-foreground truncate mb-2">
              {user?.email}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSignOut}
              className="w-full"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Déconnexion
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
