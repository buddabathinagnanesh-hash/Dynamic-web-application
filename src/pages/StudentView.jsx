import React from 'react';
import { useCards } from '../context/CardContext';
import CardComponent from '../components/CardComponent';

const StudentView = () => {
  const { cards } = useCards();

  return (
    <div className="student-view">
      <h2>Student Dashboard</h2>
      {cards.length === 0 ? (
        <p>No content available at the moment. Please check back later.</p>
      ) : (
        <div className="card-grid">
          {cards.map(card => (
            <CardComponent key={card.id} card={card} />
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentView;
