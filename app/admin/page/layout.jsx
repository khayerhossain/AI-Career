import AdminSidebar from '../../components/AdminSidebar';

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-100 to-yellow-100">
      <AdminSidebar />
      <main className="flex-1 p-8 bg-gradient-to-br from-white via-yellow-50 to-purple-50 animate-fade-in">
        {children}
      </main>
    </div>
  );
}
