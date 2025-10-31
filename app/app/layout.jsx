import UserSidebar from '../../components/UserSidebar';

export default function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <UserSidebar />
      <main className="flex-1 p-8 bg-gradient-to-br from-blue-50 via-purple-50 to-white animate-fade-in">
        {children}
      </main>
    </div>
  );
}
