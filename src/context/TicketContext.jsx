// src/context/TicketContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. Create the Context
export const TicketContext = createContext();

// 2. Create a Provider Component
export const TicketProvider = ({ children }) => {
  // Initialize tickets state from localStorage or an empty array
  const [tickets, setTickets] = useState(() => {
    const savedTickets = localStorage.getItem('tickets');
    return savedTickets ? JSON.parse(savedTickets) : [];
  });

  // Effect to save tickets to localStorage whenever the 'tickets' state changes
  useEffect(() => {
    localStorage.setItem('tickets', JSON.stringify(tickets));
  }, [tickets]);

  // CRUD Operations for Tickets (Flights)

  // Add Ticket (Flight)
  const addTicket = (ticketData) => {
    const newTicket = { id: Date.now(), ...ticketData }; // Assign a unique ID
    setTickets((prevTickets) => [...prevTickets, newTicket]);
    console.log('Ticket (Flight) added:', newTicket);
    return newTicket; // Return the newly added ticket
  };

  // Get Ticket (Flight) by ID
  const getTicket = (id) => {
    return tickets.find((ticket) => ticket.id === id);
  };

  // Update Ticket (Flight)
  const updateTicket = (id, updatedData) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) => (ticket.id === id ? { ...ticket, ...updatedData } : ticket))
    );
    console.log('Ticket (Flight) updated:', id, updatedData);
  };

  // Delete Ticket (Flight)
  const deleteTicket = (id) => {
    setTickets((prevTickets) => prevTickets.filter((ticket) => ticket.id !== id));
    console.log('Ticket (Flight) deleted:', id);
  };

  // The value that will be supplied to any component that consumes this context
  const ticketContextValue = {
    tickets,        // Array of all tickets/flights
    addTicket,
    getTicket,
    updateTicket,
    deleteTicket,
  };

  return (
    <TicketContext.Provider value={ticketContextValue}>
      {children}
    </TicketContext.Provider>
  );
};

// 3. Create a Custom Hook for easy consumption
export const useTickets = () => {
  return useContext(TicketContext);
};