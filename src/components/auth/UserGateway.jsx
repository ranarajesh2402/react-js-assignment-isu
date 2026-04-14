import React from 'react';
import AdminPanel from './AdminPanel';

function UserGateway({ user }) {
  if (user.status === "suspended") {
    return <p style={{ color: 'red' }}>Contact Support - Your account is suspended!</p>;
  }

  if (user.role === "admin") {
    return <AdminPanel />;
  }

  return (
    <div>
      <p>Welcome, {user.name}!</p>
      <p>This is the regular UI for users.</p>
    </div>
  );
}

export default UserGateway;
