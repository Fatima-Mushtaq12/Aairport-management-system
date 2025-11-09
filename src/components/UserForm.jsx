// src/components/UserForm.jsx
import React, { useState, useEffect } from 'react';

const UserForm = ({ currentUser, onSubmit, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // Default role to 'user'

  useEffect(() => {
    if (currentUser) {
      setUsername(currentUser.username || '');
      setPassword(currentUser.password || ''); // Note: In a real app, you wouldn't pre-fill passwords for security
      setRole(currentUser.role || 'user');
    } else {
      setUsername('');
      setPassword('');
      setRole('user');
    }
  }, [currentUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert('Please fill in both username and password.');
      return;
    }
    onSubmit({
      username,
      password,
      role,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="border border-gray-300 p-4 rounded-md mb-5 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white shadow-sm">
      <h2 className="col-span-1 md:col-span-2 text-2xl font-semibold text-gray-800 mb-4">
        {currentUser ? 'Edit User' : 'Add New User'}
      </h2>

      <div>
        <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username:</label>
        <input
          type="text"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Role:</label>
        <select
          id="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="col-span-1 md:col-span-2 text-right mt-4">
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {currentUser ? 'Save Changes' : 'Add User'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="ml-3 px-6 py-2 bg-gray-300 text-gray-800 font-medium rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default UserForm;