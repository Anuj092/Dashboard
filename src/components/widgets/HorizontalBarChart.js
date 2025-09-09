import React from 'react';

const HorizontalBarChart = ({ data, title }) => {
  const { title: dataTitle, segments } = data;
  const maxValue = Math.max(...segments.map(s => s.value));

  return (
    <div className="horizontal-bar-widget">
      <h3 className="widget-title">{title}</h3>
      <div className="chart-container">
        <h4 className="data-title">{dataTitle}</h4>
        <div className="bar-chart">
          {segments.map((segment, index) => (
            <div key={index} className="bar-item">
              <div className="bar-label">{segment.label}</div>
              <div className="bar-container">
                <div 
                  className="bar-fill"
                  style={{ 
                    width: `${(segment.value / maxValue) * 100}%`,
                    backgroundColor: segment.color
                  }}
                ></div>
                <span className="bar-value">({segment.value})</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HorizontalBarChart;
