import React, { createContext, useState, useEffect, useContext } from 'react';

const CardContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCards = () => useContext(CardContext);

export const CardProvider = ({ children }) => {
  const [cards, setCards] = useState(() => {
    const savedCards = localStorage.getItem('studentCards');
    return savedCards ? JSON.parse(savedCards) : [];
  });

  useEffect(() => {
    localStorage.setItem('studentCards', JSON.stringify(cards));
  }, [cards]);

  const addCard = (card) => {
    setCards([...cards, { ...card, id: Date.now().toString() }]);
  };

  const updateCard = (id, updatedCard) => {
    setCards(cards.map(card => card.id === id ? { ...card, ...updatedCard } : card));
  };

  const deleteCard = (id) => {
    setCards(cards.filter(card => card.id !== id));
  };

  return (
    <CardContext.Provider value={{ cards, addCard, updateCard, deleteCard }}>
      {children}
    </CardContext.Provider>
  );
};
