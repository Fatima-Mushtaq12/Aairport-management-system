// src/App.jsx
import React from 'react';
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { UserProvider } from './context/UserContext';
import { TicketProvider } from './context/TicketContext';
import { BookingProvider } from './context/BookingContext';
import './index.css';
import { BrowserRouter as Router } from 'react-router-dom';

// Import Navbar and Footer
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useAuth } from './context/AuthContext'; // <--- THIS IMPORT IS CRUCIAL FOR AppContent

// Moved into a new component to access auth context
function AppContent() {
  const { isAuthenticated, isLoading } = useAuth(); // <--- This line relies on AuthProvider being above it

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl font-semibold text-blue-600">Loading application...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="grow container mx-auto p-4 pt-20">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <UserProvider>
        <TicketProvider>
          <BookingProvider>
            <Router>
              <AppContent />
            </Router>
          </BookingProvider>
        </TicketProvider>
      </UserProvider>
    </AuthProvider>
  );
}

export default App;