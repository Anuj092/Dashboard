import React, { useState } from 'react';
import useDashboardStore from '../store/dashboardStore';

const AddWidgetModal = () => {
  const {
    isAddWidgetModalOpen,
    toggleAddWidgetModal,
    getFilteredAvailableWidgets,
    selectedWidgets,
    toggleWidgetSelection,
    addSelectedWidgetsToCategory,
    clearSelectedWidgets,
    searchQuery,
    setSearchQuery
  } = useDashboardStore();

  const [activeTab, setActiveTab] = useState('cspm');
  const [targetCategory, setTargetCategory] = useState('cspm');

  const categories = [
    { id: 'cspm', name: 'CSPM' },
    { id: 'cwpp', name: 'CWPP' },
    { id: 'registry', name: 'Image' },
    { id: 'ticket', name: 'Ticket' }
  ];

  const filteredWidgets = getFilteredAvailableWidgets();
  const categoryWidgets = filteredWidgets.filter(widget => widget.category === activeTab);

  const handleConfirm = () => {
    if (selectedWidgets.length > 0) {
      addSelectedWidgetsToCategory(targetCategory);
      toggleAddWidgetModal();
      clearSelectedWidgets();
      setActiveTab('cspm');
      setTargetCategory('cspm');
    }
  };

  const handleCancel = () => {
    toggleAddWidgetModal();
    clearSelectedWidgets();
    setActiveTab('cspm');
    setTargetCategory('cspm');
    setSearchQuery('');
  };

  if (!isAddWidgetModalOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="add-widget-modal">
        <div className="modal-header">
          <h2>Add Widget</h2>
          <button className="close-btn" onClick={handleCancel}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <p className="modal-subtitle">
          Personalise your dashboard by adding the following widget
        </p>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search widgets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="tabs">
          {categories.map(category => (
            <button
              key={category.id}
              className={`tab ${activeTab === category.id ? 'active' : ''}`}
              onClick={() => setActiveTab(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="widget-list">
          {categoryWidgets.length > 0 ? (
            categoryWidgets.map(widget => (
              <div key={widget.id} className="widget-item">
                <label className="widget-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedWidgets.includes(widget.id)}
                    onChange={() => toggleWidgetSelection(widget.id)}
                  />
                  <span className="checkmark"></span>
                  <span className="widget-name">{widget.name}</span>
                </label>
              </div>
            ))
          ) : (
            <div className="no-widgets">
              <p>No widgets available in this category</p>
            </div>
          )}
        </div>

        <div className="target-category">
          <label>Add to category:</label>
          <select 
            value={targetCategory} 
            onChange={(e) => setTargetCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="modal-actions">
          <button className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
          <button 
            className="confirm-btn" 
            onClick={handleConfirm}
            disabled={selectedWidgets.length === 0}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;
