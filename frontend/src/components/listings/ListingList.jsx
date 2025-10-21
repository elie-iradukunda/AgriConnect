import React from 'react';

export const ListingList = () => {
  const listings = [
    { id: 1, product_name: 'Maize', quantity: 100, unit: 'kg', price: 200 },
    { id: 2, product_name: 'Beans', quantity: 500, unit: 'kg', price: 400 },
  ];

  return (
    <div className="border p-4 rounded w-64">
      <h2 className="font-bold mb-2">Listings</h2>
      <ul>
        {listings.map(l => (
          <li key={l.id}>{l.product_name} - {l.quantity}{l.unit} @ ${l.price}</li>
        ))}
      </ul>
    </div>
  );
};
