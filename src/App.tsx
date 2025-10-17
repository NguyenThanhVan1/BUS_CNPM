import { useState } from 'react';
import { DriverDashboard } from './components/DriverDashboard';
import { ManagerDashboard } from './components/ManagerDashboard';
import { ParentDashboard } from './components/ParentDashboard';
import { LoginPage } from './components/LoginPage';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentUser, setCurrentUser] = useState<{
    role: 'driver' | 'manager' | 'parent';
    userId: string;
    name: string;
  } | null>(null);

  const handleLogin = (role: 'driver' | 'manager' | 'parent', userId: string, name: string) => {
    setCurrentUser({ role, userId, name });
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <>
      {currentUser.role === 'driver' && (
        <DriverDashboard userId={currentUser.userId} userName={currentUser.name} onLogout={handleLogout} />
      )}
      {currentUser.role === 'manager' && (
        <ManagerDashboard userId={currentUser.userId} userName={currentUser.name} onLogout={handleLogout} />
      )}
      {currentUser.role === 'parent' && (
        <ParentDashboard userId={currentUser.userId} userName={currentUser.name} onLogout={handleLogout} />
      )}
      <Toaster />
    </>
  );
}
