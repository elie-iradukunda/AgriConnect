import React from 'react';

export const UserList = () => {
  const users = [
    { id: 1, name: 'Farmer John', role: 'farmer', wallet: 100 },
    { id: 2, name: 'Buyer Alice', role: 'buyer', wallet: 150 },
  ];

  return (
    <div className="border p-4 rounded w-64">
      <h2 className="font-bold mb-2">Users</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} ({u.role}) - ${u.wallet}</li>
        ))}
      </ul>
    </div>
  );
};
