// src/components/TicketCard.jsx
import React from 'react';

const TicketCard = ({ ticket, onEdit, onDelete, showBookButton, onBook }) => {
  return (
    <div className="border border-gray-200 p-4 mb-4 rounded-lg shadow-sm flex flex-col gap-3 bg-white hover:shadow-md transition-shadow duration-200">
      {/* Flight Info Header */}
      <div className="flex justify-between items-center flex-wrap gap-2">
        <strong className="text-xl font-semibold text-blue-700">{ticket.flightNumber}</strong>
        <span className="text-gray-700 text-lg flex items-center gap-2">
          {ticket.origin} <span className="text-gray-500 text-base">&rarr;</span> {ticket.destination}
        </span>
        <span
          className={`font-bold text-lg ${
            ticket.status === 'Cancelled' ? 'text-red-600' :
            ticket.status === 'Delayed' ? 'text-orange-500' :
            'text-green-600'
          }`}
        >
          {ticket.status}
        </span>
      </div>

      {/* Date and Time Details */}
      <div className="text-gray-600 text-sm flex flex-wrap gap-x-4 gap-y-1">
        <span>Date: <span className="font-medium">{ticket.date}</span></span>
        <span>Dep: <span className="font-medium">{ticket.departureTime}</span></span>
        {ticket.arrivalTime && <span>Arr: <span className="font-medium">{ticket.arrivalTime}</span></span>}
        {ticket.gate && <span>Gate: <span className="font-medium">{ticket.gate}</span></span>}
      </div>

      {/* Price and Actions */}
      <div className="flex justify-between items-center flex-wrap gap-2 pt-2 border-t border-gray-100">
        <span className="text-lg font-bold text-gray-800">Price: <span className="text-green-700">${ticket.price.toFixed(2)}</span></span>
        <div className="flex space-x-2">
          {onBook && showBookButton && (
             <button
               onClick={() => onBook(ticket.id)}
               className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
             >
               Book Now
             </button>
          )}
          {onEdit && (
            <button
              onClick={() => onEdit(ticket)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 px-4 rounded-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(ticket.id)}
              className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketCard;