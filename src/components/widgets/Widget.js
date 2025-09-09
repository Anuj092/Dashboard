import React from 'react';
import DonutChart from './DonutChart';
import HorizontalBarChart from './HorizontalBarChart';
import NoDataWidget from './NoDataWidget';
import useDashboardStore from '../../store/dashboardStore';

const Widget = ({ widget, categoryId }) => {
  const { removeWidgetFromCategory } = useDashboardStore();

  const handleRemove = () => {
    removeWidgetFromCategory(categoryId, widget.id);
  };

  const renderWidget = () => {
    switch (widget.type) {
      case 'donut':
        return <DonutChart data={widget.data} title={widget.name} />;
      case 'horizontal-bar':
        return <HorizontalBarChart data={widget.data} title={widget.name} />;
      case 'no-data':
        return <NoDataWidget data={widget.data} title={widget.name} />;
      default:
        return <div>Unknown widget type</div>;
    }
  };

  return (
    <div className="widget">
      <button className="remove-widget-btn" onClick={handleRemove}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      {renderWidget()}
    </div>
  );
};

export default Widget;
