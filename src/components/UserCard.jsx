// src/components/UserCard.jsx
import React from 'react';

const UserCard = ({ user, onEdit, onDelete }) => {
  return (
    <div className="border border-gray-200 p-4 mb-4 rounded-lg shadow-sm flex items-center justify-between bg-white hover:shadow-md transition-shadow duration-200 flex-wrap gap-2">
      {/* User Info */}
      <span className="text-lg text-gray-800">
        <strong className="font-semibold text-blue-700">{user.username}</strong>
        <span className="text-gray-600"> ({user.role || 'User'})</span>
        <span className="text-gray-500 text-sm ml-2">[ID: {user.id}]</span>
      </span>
      
      {/* Action Buttons */}
      <div className="flex space-x-2">
        {onEdit && (
          <button
            onClick={() => onEdit(user)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 px-4 rounded-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75"
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(user.id)}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default UserCard;