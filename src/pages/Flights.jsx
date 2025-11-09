// src/pages/Flights.jsx
import React, { useEffect, useState } from 'react';
import { useTickets } from '../context/TicketContext';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext'; // Import useBookings
import { useNavigate } from 'react-router-dom';
import TicketCard from '../components/TicketCard'; // Re-use the TicketCard component

const Flights = () => {
  const { tickets } = useTickets();
  const { isAuthenticated, user: loggedInUser, isLoading } = useAuth();
  const { bookTicket, getBookingsByUserId } = useBookings(); // Get bookTicket and getBookingsByUserId
  const navigate = useNavigate();

  const [userBookedTicketIds, setUserBookedTicketIds] = useState(new Set());

  // Redirection/Loading Logic
  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        navigate('/login');
      }
    }
  }, [isAuthenticated, isLoading, navigate]);

  // Update booked tickets whenever user, bookings, or tickets change
  useEffect(() => {
    if (isAuthenticated && loggedInUser) {
      const bookingsByUser = getBookingsByUserId(loggedInUser.id);
      const bookedIds = new Set(bookingsByUser.map(b => b.ticketId));
      setUserBookedTicketIds(bookedIds);
    } else {
      setUserBookedTicketIds(new Set()); // Clear if not logged in
    }
  }, [isAuthenticated, loggedInUser, getBookingsByUserId, tickets]); // Re-evaluate if tickets change

  if (isLoading) {
    return <p className="text-center text-lg text-gray-700 mt-8">Loading authentication status...</p>;
  }

  if (!isAuthenticated) {
    return null; // Should redirect via useEffect
  }

  const handleBookTicket = (ticketId) => {
    if (loggedInUser) {
      const booked = bookTicket(loggedInUser.id, ticketId);
      if (booked) {
        alert('Flight booked successfully!');
        // Update local state to reflect the booking
        setUserBookedTicketIds(prev => new Set(prev).add(ticketId));
      } else {
        alert('You have already booked this flight!');
      }
    } else {
      alert('Please log in to book a flight.');
      navigate('/login');
    }
  };

  return (
    <div className="container mx-auto p-4 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-6">Available Flights</h1>
      <p className="text-lg text-center text-gray-600 mb-8">Welcome, <span className="font-semibold text-indigo-600">{loggedInUser?.username || 'Guest'}</span>!</p>

      {tickets.length === 0 ? (
        <p className="text-center text-xl text-gray-500 mt-10">No flights currently available. Check back later!</p>
      ) : (
        <div className="max-h-[70vh] overflow-y-auto p-4 border border-gray-200 rounded-lg shadow-inner bg-white space-y-4">
          {tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              showBookButton={!userBookedTicketIds.has(ticket.id)} // Show if not already booked
              onBook={handleBookTicket}
              // Hide edit/delete for regular flight viewing page
              onEdit={null}
              onDelete={null}
            />
          ))}
        </div>
      )}
      <div className="flex justify-center mt-8 space-x-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 ease-in-out"
        >
          Back to Dashboard
        </button>
        <button
          onClick={() => navigate('/my-bookings')}
          className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-300 ease-in-out"
        >
          View My Bookings
        </button>
      </div>
    </div>
  );
};

export default Flights;