// src/pages/Users.jsx
import React, { useState, useEffect } from 'react';
import { useUsers } from '../context/UserContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';
import UserCard from '../components/UserCard';

const Users = () => {
  const { users, addUser, updateUser, deleteUser } = useUsers();
  const { isAuthenticated, user: loggedInUser } = useAuth();
  const navigate = useNavigate();

  const [editingUser, setEditingUser] = useState(null);

  console.log('[Users Page] Render: isAuthenticated is', isAuthenticated); // Log on every render

  useEffect(() => {
    console.log('[Users Page] Effect: isAuthenticated changed to', isAuthenticated);
    if (isAuthenticated === false) { // Explicitly check for false
      console.log('[Users Page] Effect: isAuthenticated is FALSE. Redirecting to /login');
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);


  // IMPORTANT: Render a loading state if isAuthenticated is still null (initial loading state)
  if (isAuthenticated === null) {
      console.log('[Users Page] Render: isAuthenticated is NULL. Showing loading message.');
      return <p>Loading authentication status...</p>;
  }

  // If we reach here and isAuthenticated is false, it means the useEffect above
  // should have already triggered a redirect. This guard should conceptually
  // never be hit if the useEffect fires fast enough, but it's a fallback.
  if (isAuthenticated === false) {
    console.log('[Users Page] Render: isAuthenticated is FALSE after loading. This should not be hit if redirect worked.');
    return null;
  }
  // --- END REVISED REDIRECTION LOGIC ---


  const handleAddUser = (userData) => {
    addUser(userData);
  };

  const handleUpdateUser = (updatedData) => {
    if (editingUser) {
      updateUser(editingUser.id, updatedData);
      setEditingUser(null);
    }
  };

  const handleDeleteUser = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(id);
    }
  };

  const startEdit = (user) => {
    setEditingUser(user);
  };

  const cancelEdit = () => {
    setEditingUser(null);
  };

  return (
    <div>
      <h1>User Management</h1>
      <p>Current logged in user: {loggedInUser ? loggedInUser.username : 'None'}</p> {/* Add this for debugging */}
      {/* ... rest of the UserForm and UserCard rendering ... */}
      <UserForm
        currentUser={editingUser}
        onSubmit={editingUser ? handleUpdateUser : handleAddUser}
        onCancel={editingUser ? cancelEdit : null}
      />

      <h2>Current Users</h2>
      {users.length === 0 ? (
        <p>No users found. Add one above!</p>
      ) : (
        <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #ddd', padding: '10px', borderRadius: '5px' }}>
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onEdit={startEdit}
              onDelete={handleDeleteUser}
            />
          ))}
        </div>
      )}
      <button onClick={() => navigate('/dashboard')} style={{ marginTop: '20px' }}>Back to Dashboard</button>
    </div>
  );
};

export default Users;