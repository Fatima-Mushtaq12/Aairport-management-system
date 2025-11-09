// src/components/TicketForm.jsx
import React, { useState, useEffect } from 'react';

const TicketForm = ({ currentTicket, onSubmit, onCancel }) => {
  const [flightNumber, setFlightNumber] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [arrivalTime, setArrivalTime] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Scheduled');
  const [gate, setGate] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (currentTicket) {
      setFlightNumber(currentTicket.flightNumber || '');
      setOrigin(currentTicket.origin || '');
      setDestination(currentTicket.destination || '');
      setDepartureTime(currentTicket.departureTime || '');
      setArrivalTime(currentTicket.arrivalTime || '');
      setDate(currentTicket.date || '');
      setStatus(currentTicket.status || 'Scheduled');
      setGate(currentTicket.gate || '');
      setPrice(currentTicket.price || '');
    } else {
      // Reset form for new ticket
      setFlightNumber('');
      setOrigin('');
      setDestination('');
      setDepartureTime('');
      setArrivalTime('');
      setDate('');
      setStatus('Scheduled');
      setGate('');
      setPrice('');
    }
  }, [currentTicket]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!flightNumber || !origin || !destination || !departureTime || !date || !price) {
      alert('Please fill in all required flight details (Flight Number, Origin, Destination, Departure Time, Date, Price).');
      return;
    }
    onSubmit({
      flightNumber,
      origin,
      destination,
      departureTime,
      arrivalTime,
      date,
      status,
      gate,
      price: parseFloat(price),
    });
  };

  const inputClass = "w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";
  const buttonClass = "py-2 px-4 rounded-md font-semibold transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-opacity-75";

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
      <h2 className="col-span-full text-2xl font-bold text-gray-800 mb-4 border-b pb-3">{currentTicket ? 'Edit Flight/Ticket' : 'Add New Flight/Ticket'}</h2>

      <div>
        <label htmlFor="flightNumber" className={labelClass}>Flight Number:</label>
        <input type="text" id="flightNumber" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="origin" className={labelClass}>Origin:</label>
        <input type="text" id="origin" value={origin} onChange={(e) => setOrigin(e.target.value)} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="destination" className={labelClass}>Destination:</label>
        <input type="text" id="destination" value={destination} onChange={(e) => setDestination(e.target.value)} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="date" className={labelClass}>Date:</label>
        <input type="date" id="date" value={date} onChange={(e) => setDate(e.target.value)} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="departureTime" className={labelClass}>Departure Time:</label>
        <input type="time" id="departureTime" value={departureTime} onChange={(e) => setDepartureTime(e.target.value)} required className={inputClass} />
      </div>
      <div>
        <label htmlFor="arrivalTime" className={labelClass}>Arrival Time:</label>
        <input type="time" id="arrivalTime" value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="status" className={labelClass}>Status:</label>
        <select id="status" value={status} onChange={(e) => setStatus(e.target.value)} className={inputClass}>
          <option value="Scheduled">Scheduled</option>
          <option value="On Time">On Time</option>
          <option value="Delayed">Delayed</option>
          <option value="Cancelled">Cancelled</option>
          <option value="Departed">Departed</option>
          <option value="Arrived">Arrived</option>
        </select>
      </div>
      <div>
        <label htmlFor="gate" className={labelClass}>Gate:</label>
        <input type="text" id="gate" value={gate} onChange={(e) => setGate(e.target.value)} className={inputClass} />
      </div>
      <div>
        <label htmlFor="price" className={labelClass}>Price ($):</label>
        <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} min="0" required className={inputClass} />
      </div>

      <div className="col-span-full flex justify-end mt-4 space-x-3">
        <button
          type="submit"
          className={`${buttonClass} ${currentTicket ? 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500' : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'} text-white`}
        >
          {currentTicket ? 'Save Changes' : 'Add Flight'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className={`${buttonClass} bg-gray-300 hover:bg-gray-400 focus:ring-gray-300 text-gray-800`}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TicketForm;