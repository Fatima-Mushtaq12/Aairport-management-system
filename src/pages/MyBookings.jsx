// src/pages/MyBookings.jsx
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useNavigate } from 'react-router-dom';
import TicketCard from '../components/TicketCard'; // Re-use TicketCard
import { useTickets } from '../context/TicketContext'; // To access all tickets for details
import { useUsers } from '../context/UserContext';     // To access all users for details

const MyBookings = () => {
  const { isAuthenticated, user: loggedInUser, isLoading } = useAuth();
  const { bookings, cancelBooking, getBookingsByUserId } = useBookings();
  const { tickets } = useTickets(); // All tickets
  const { users } = useUsers();     // All users
  const navigate = useNavigate();

  const [userBookedFlights, setUserBookedFlights] = useState([]);

  // Redirection/Loading Logic
  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        navigate('/login');
      }
    }
  }, [isAuthenticated, isLoading, navigate]);

  // Populate userBookedFlights when data changes
  useEffect(() => {
    if (isAuthenticated && loggedInUser && tickets.length > 0 && users.length > 0) {
      const currentBookings = getBookingsByUserId(loggedInUser.id);
      const detailedBookings = currentBookings.map(booking => {
        const ticket = tickets.find(t => t.id === booking.ticketId);
        // const user = users.find(u => u.id === booking.userId); // Already have loggedInUser
        return {
          ...booking,
          ticketDetails: ticket,
          // userDetails: user,
        };
      }).filter(booking => booking.ticketDetails !== undefined); // Only show if ticket details are found
      setUserBookedFlights(detailedBookings);
    } else {
      setUserBookedFlights([]);
    }
  }, [isAuthenticated, loggedInUser, bookings, tickets, users, getBookingsByUserId]);


  if (isLoading) {
    return <p className="text-center text-lg text-gray-700 mt-8">Loading authentication status...</p>;
  }

  if (!isAuthenticated) {
    return null; // Should redirect via useEffect
  }

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      // The useEffect will re-run and update userBookedFlights
      alert('Booking cancelled!');
    }
  };

  return (
    <div className="container mx-auto p-4 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-extrabold text-center text-purple-700 mb-6">My Bookings</h1>
      <p className="text-lg text-center text-gray-600 mb-8">Flights booked by <span className="font-semibold text-purple-600">{loggedInUser?.username || 'you'}</span>:</p>

      {userBookedFlights.length === 0 ? (
        <p className="text-center text-xl text-gray-500 mt-10">
          You have no bookings yet. Go to {' '}
          <button
            onClick={() => navigate('/flights')}
            className="text-blue-600 hover:text-blue-800 font-medium underline"
          >
            Available Flights
          </button> {' '}
          to book one!
        </p>
      ) : (
        <div className="max-h-[70vh] overflow-y-auto p-4 border border-gray-200 rounded-lg shadow-inner bg-white space-y-4">
          {userBookedFlights.map((booking) => (
            <div key={booking.id} className="bg-purple-50 p-4 rounded-lg shadow-sm border border-purple-200">
              <p className="text-sm text-gray-600 mb-2">Booking Date: <span className="font-medium">{new Date(booking.bookingDate).toLocaleDateString()}</span></p>
              {booking.ticketDetails ? (
                <TicketCard
                  ticket={booking.ticketDetails}
                  showBookButton={false} // No booking button here
                  onBook={null}
                  onEdit={null} // No edit/delete here, only cancel booking
                  // The onDelete prop of TicketCard will be used to trigger cancelBooking
                  onDelete={() => handleCancelBooking(booking.id)}
                  deleteButtonLabel="Cancel Booking" // Custom label for the delete button
                />
              ) : (
                <p className="text-red-500">Error: Ticket details not found for booking ID: {booking.id}</p>
              )}
            </div>
          ))}
        </div>
      )}
      <div className="flex justify-center mt-8 space-x-4">
        <button
          onClick={() => navigate('/flights')}
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 ease-in-out"
        >
          View Available Flights
        </button>
        <button
          onClick={() => navigate('/dashboard')}
          className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-300 ease-in-out"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default MyBookings;