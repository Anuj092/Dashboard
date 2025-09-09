import React, { useState } from 'react';
import useDashboardStore from '../store/dashboardStore';
import Widget from './widgets/Widget';
import AddWidgetModal from './AddWidgetModal';

const Dashboard = () => {
  const { categories, toggleAddWidgetModal } = useDashboardStore();
  const [isTimeMenuOpen, setIsTimeMenuOpen] = useState(false);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="breadcrumbs">
          <button className="breadcrumb-link" onClick={() => console.log('Navigate to Home')}>
            Home
          </button>
          <span className="separator">></span>
          <button className="breadcrumb-link" onClick={() => console.log('Navigate to Dashboard v3')}>
            Dashboard v2
          </button>
        </div>

        <div className="header-actions">
          <div className="search-container large">
            <span className="search-icon" aria-hidden>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search anything..."
              className="search-input large"
            />
          </div>

          <div className="right-controls">
            <button className="add-widget-btn outline" onClick={toggleAddWidgetModal}>
              Add Widget
            </button>

            <button className="square-btn" title="Add">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            </button>

            <button className="square-btn" title="Refresh">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 4 23 10 17 10"/>
                <polyline points="1 20 1 14 7 14"/>
                <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/>
              </svg>
            </button>

            <button className="square-btn" title="More options">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="5" cy="12" r="1"/>
                <circle cx="12" cy="12" r="1"/>
                <circle cx="19" cy="12" r="1"/>
              </svg>
            </button>

            <button 
              className="pill-btn" 
              title="Time range"
              onClick={() => setIsTimeMenuOpen(!isTimeMenuOpen)}
            >
              <span className="blue-dot"></span>
              Last 2 days
              <svg className="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>

            <button className="avatar-btn" title="Profile">
              <span className="avatar-initials">A</span>
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        {categories.map(category => (
          <section key={category.id} className="dashboard-section">
            <h2 className="section-title">{category.name}</h2>
            <div className="widgets-grid">
              {category.widgets.map(widget => (
                <div key={widget.id} className="widget-container">
                  <Widget widget={widget} categoryId={category.id} />
                </div>
              ))}
              
              {/* Add Widget placeholder */}
              <div className="add-widget-placeholder">
                <button 
                  className="add-widget-placeholder-btn"
                  onClick={toggleAddWidgetModal}
                >
                  <span className="placeholder-icon">+</span>
                  <span className="placeholder-text">Add Widget</span>
                </button>
              </div>
            </div>
          </section>
        ))}
      </main>

      <AddWidgetModal />
    </div>
  );
};

export default Dashboard;
