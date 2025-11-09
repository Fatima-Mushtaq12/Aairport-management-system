// src/pages/Tickets.jsx
import React, { useState, useEffect } from 'react';
import { useTickets } from '../context/TicketContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import TicketForm from '../components/TicketForm';
import TicketCard from '../components/TicketCard';

const Tickets = () => {
  const { tickets, addTicket, updateTicket, deleteTicket } = useTickets();
  const { isAuthenticated, user: loggedInUser, isLoading } = useAuth(); // Assuming AuthContext has isLoading
  const navigate = useNavigate();

  const [editingTicket, setEditingTicket] = useState(null);

  // Redirection/Loading Logic (similar to Users.jsx)
  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        navigate('/login');
      }
      
    }
  }, [isAuthenticated, isLoading, navigate, loggedInUser]); // Ensure all dependencies are here

  if (isLoading) {
    return <p>Loading authentication status...</p>;
  }

  if (!isAuthenticated) {
    return null; // Redirect will handle it
  }
  // End Redirection/Loading Logic


  const handleAddTicket = (ticketData) => {
    addTicket(ticketData);
  };

  const handleUpdateTicket = (updatedData) => {
    if (editingTicket) {
      updateTicket(editingTicket.id, updatedData);
      setEditingTicket(null);
    }
  };

  const handleDeleteTicket = (id) => {
    if (window.confirm('Are you sure you want to delete this flight?')) {
      deleteTicket(id);
    }
  };

  const startEdit = (ticket) => {
    setEditingTicket(ticket);
  };

  const cancelEdit = () => {
    setEditingTicket(null);
  };

  return (
    <div>
      <h1>Flight/Ticket Management</h1>

      <TicketForm
        currentTicket={editingTicket}
        onSubmit={editingTicket ? handleUpdateTicket : handleAddTicket}
        onCancel={editingTicket ? cancelEdit : null}
      />

      <h2>Current Flights</h2>
      {tickets.length === 0 ? (
        <p>No flights found. Add one above!</p>
      ) : (
        <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #ddd', padding: '10px', borderRadius: '5px' }}>
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onEdit={startEdit}
              onDelete={handleDeleteTicket}
              showBookButton={false} // Don't show book button on management page
            />
          ))}
        </div>
      )}
      <button onClick={() => navigate('/dashboard')} style={{ marginTop: '20px' }}>Back to Dashboard</button>
    </div>
  );
};

export default Tickets;