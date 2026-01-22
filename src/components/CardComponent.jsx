import React from 'react';

const CardComponent = ({ card }) => {
  const { title, description, buttonText, redirectUrl } = card;

  const handleClick = () => {
    if (redirectUrl) {
      window.open(redirectUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <button onClick={handleClick}>{buttonText || 'Go'}</button>
    </div>
  );
};

export default CardComponent;
