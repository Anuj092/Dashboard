import React from 'react';

const NoDataWidget = ({ data, title }) => {
  const { message } = data;

  return (
    <div className="no-data-widget">
      <h3 className="widget-title">{title}</h3>
      <div className="no-data-container">
        <div className="no-data-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 3v18h18"/>
            <path d="M7 12h4"/>
            <path d="M7 8h4"/>
            <path d="M7 16h4"/>
            <path d="M15 8h4"/>
            <path d="M15 12h4"/>
            <path d="M15 16h4"/>
          </svg>
        </div>
        <p className="no-data-message">{message}</p>
      </div>
    </div>
  );
};

export default NoDataWidget;
