// MapDemo.jsx
import React from 'react';

const MapDemo = () => {
  const students = [
    { name: "Niraj", id: 1 },
    { name: "Raj", id: 2 },
    { name: "Karan", id: 3 },
    { name: "Prit", id: 4 }
  ];

  return (
    <>
      {students.map((s) => (
        <tr key={s.id}>
          <td>{s.name}</td>
          <td>{s.id}</td>
        </tr>
      ))}
    </>
  );
};

export default MapDemo;
