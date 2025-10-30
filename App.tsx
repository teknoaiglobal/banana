
import React from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Login from './components/Login';
import Generator from './components/Generator';

const AppContent: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen font-sans text-gray-800">
      {user ? <Generator /> : <Login />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
