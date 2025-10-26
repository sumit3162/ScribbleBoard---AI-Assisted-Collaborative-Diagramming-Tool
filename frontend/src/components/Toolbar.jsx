import React from 'react';
import './Toolbar.css';

const Toolbar = ({ 
  currentTool, 
  onToolChange, 
  color, 
  onColorChange, 
  brushSize, 
  onBrushSizeChange,
  onAICleanup,
  onClearCanvas,
  isConnected 
}) => {
  const tools = [
    { id: 'pen', icon: '✏️', name: 'Pen' },
    { id: 'rectangle', icon: '⬜', name: 'Rectangle' },
    { id: 'circle', icon: '⭕', name: 'Circle' },
    { id: 'line', icon: '📏', name: 'Line' },
    { id: 'text', icon: '🔤', name: 'Text' }
  ];

  const colors = [
    '#000000', '#ff3b30', '#4cd964', '#007aff', '#5856d6',
    '#ff2d55', '#ff9500', '#ffcc00', '#8e8e93', '#c69c6d'
  ];

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <h4>🛠️ Tools</h4>
        <div className="tools">
          {tools.map(tool => (
            <button
              key={tool.id}
              className={`tool-btn ${currentTool === tool.id ? 'active' : ''}`}
              onClick={() => onToolChange(tool.id)}
              title={tool.name}
            >
              <span className="tool-icon">{tool.icon}</span>
              <span className="tool-name">{tool.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="toolbar-section">
        <h4>🎨 Colors</h4>
        <div className="colors">
          {colors.map(colorOption => (
            <button
              key={colorOption}
              className={`color-btn ${color === colorOption ? 'active' : ''}`}
              style={{ backgroundColor: colorOption }}
              onClick={() => onColorChange(colorOption)}
            />
          ))}
          <div className="color-picker">
            <input
              type="color"
              value={color}
              onChange={(e) => onColorChange(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="toolbar-section">
        <h4>📏 Size: {brushSize}px</h4>
        <input
          type="range"
          min="1"
          max="20"
          value={brushSize}
          onChange={(e) => onBrushSizeChange(parseInt(e.target.value))}
          className="brush-slider"
        />
      </div>

      <div className="toolbar-section">
        <h4>🤖 AI Tools</h4>
        <div className="action-buttons">
          <button 
            onClick={onAICleanup} 
            className="action-btn ai-btn"
            disabled={!isConnected}
          >
            🧹 Clean Up
          </button>
          <button 
            onClick={onClearCanvas} 
            className="action-btn clear-btn"
            disabled={!isConnected}
          >
            🗑️ Clear All
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;