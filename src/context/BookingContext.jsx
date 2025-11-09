// src/context/BookingContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import { useTickets } from './TicketContext'; // We'll need access to tickets
import { useUsers } from './UserContext';     // We'll need access to users
import { useAuth } from './AuthContext';       // We'll need access to the current logged-in user

// 1. Create the Context
export const BookingContext = createContext();

// 2. Create a Provider Component
export const BookingProvider = ({ children }) => {
  // Initialize bookings state from localStorage or an empty array
  const [bookings, setBookings] = useState(() => {
    const savedBookings = localStorage.getItem('bookings');
    return savedBookings ? JSON.parse(savedBookings) : [];
  });

  // Effect to save bookings to localStorage whenever the 'bookings' state changes
  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  // CRUD Operations for Bookings

  // Book a Ticket (links a user to a ticket)
  const bookTicket = (userId, ticketId) => {
    // Check if the user has already booked this specific ticket
    const existingBooking = bookings.find(
      (b) => b.userId === userId && b.ticketId === ticketId
    );

    if (existingBooking) {
      console.warn(`User ${userId} has already booked ticket ${ticketId}.`);
      return null; // Return null if already booked
    }

    const newBooking = {
      id: Date.now(), // Unique ID for the booking
      userId,
      ticketId,
      bookingDate: new Date().toISOString(), // Timestamp of booking
    };
    setBookings((prevBookings) => [...prevBookings, newBooking]);
    console.log('Ticket booked:', newBooking);
    return newBooking; // Return the new booking
  };

  // Cancel a Booking
  const cancelBooking = (bookingId) => {
    setBookings((prevBookings) => prevBookings.filter((booking) => booking.id !== bookingId));
    console.log('Booking cancelled:', bookingId);
  };

  // Get bookings by User ID
  const getBookingsByUserId = (userId) => {
    return bookings.filter((booking) => booking.userId === userId);
  };

  // Get bookings by Ticket ID (to see who booked a specific flight)
  const getBookingsByTicketId = (ticketId) => {
    return bookings.filter((booking) => booking.ticketId === ticketId);
  };

  // Utility to get full booking details (user and ticket info)
  const getFullBookingDetails = (booking) => {
    const { tickets } = useTickets(); // Access tickets context
    const { users } = useUsers();     // Access users context

    const bookedTicket = tickets.find(t => t.id === booking.ticketId);
    const bookedByUser = users.find(u => u.id === booking.userId);

    return {
      ...booking,
      ticketDetails: bookedTicket,
      userDetails: bookedByUser,
    };
  };


  const bookingContextValue = {
    bookings,
    bookTicket,
    cancelBooking,
    getBookingsByUserId,
    getBookingsByTicketId,
    getFullBookingDetails, // Expose utility function
  };

  return (
    <BookingContext.Provider value={bookingContextValue}>
      {children}
    </BookingContext.Provider>
  );
};

// 3. Create a Custom Hook for easy consumption
export const useBookings = () => {
  return useContext(BookingContext);
};