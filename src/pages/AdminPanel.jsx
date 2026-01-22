import React, { useState } from 'react';
import { useCards } from '../context/CardContext';

const AdminPanel = () => {
  const { cards, addCard, updateCard, deleteCard } = useCards();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    buttonText: '',
    redirectUrl: ''
  });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateCard(editingId, formData);
      setEditingId(null);
    } else {
      addCard(formData);
    }
    setFormData({ title: '', description: '', buttonText: '', redirectUrl: '' });
  };

  const handleEdit = (card) => {
    setFormData(card);
    setEditingId(card.id);
  };

  const handleCancel = () => {
    setFormData({ title: '', description: '', buttonText: '', redirectUrl: '' });
    setEditingId(null);
  }

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>
      
      <form onSubmit={handleSubmit} className="card-form">
        <h3>{editingId ? 'Edit Card' : 'Add New Card'}</h3>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="buttonText"
          placeholder="Button Text"
          value={formData.buttonText}
          onChange={handleChange}
          required
        />
        <input
          type="url"
          name="redirectUrl"
          placeholder="Redirect URL (e.g., https://example.com)"
          value={formData.redirectUrl}
          onChange={handleChange}
          required
        />
        <div className="form-buttons">
          <button type="submit">{editingId ? 'Update Card' : 'Add Card'}</button>
          {editingId && <button type="button" onClick={handleCancel} className="cancel-btn">Cancel</button>}
        </div>
      </form>

      <div className="admin-card-list">
        <h3>Manage Cards</h3>
        {cards.length === 0 ? <p>No cards available.</p> : (
          <div className="card-grid">
            {cards.map(card => (
              <div key={card.id} className="admin-card-item">
                <h4>{card.title}</h4>
                <p>{card.description}</p>
                <div className="admin-actions">
                  <button onClick={() => handleEdit(card)}>Edit</button>
                  <button onClick={() => deleteCard(card.id)} className="delete-btn">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
