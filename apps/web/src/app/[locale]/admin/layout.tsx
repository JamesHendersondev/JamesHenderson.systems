import { AdminAuthGuard } from '@/features/admin/components/admin-auth-guard';

interface AdminLayoutProps {
  readonly children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  return <AdminAuthGuard>{children}</AdminAuthGuard>;
};

export default AdminLayout;
