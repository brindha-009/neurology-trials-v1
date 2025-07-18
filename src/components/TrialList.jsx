import React from 'react';

function TrialList({ trials, onSelect, selectedId }) {
  const containerStyle = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '24px',
  };

  const headingStyle = {
    textAlign: 'center',
    fontSize: '28px',
    color: '#1a5276',
    marginBottom: '30px',
  };

  const trialCardStyle = (isSelected) => ({
    border: isSelected ? '2px solid #3498db' : '1px solid #ccc',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
    backgroundColor: isSelected ? '#eaf6ff' : '#ffffff',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.05)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  });

  const titleStyle = {
    color: '#2c3e50',
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '10px',
  };

  const categoryStyle = {
    margin: 0,
    fontSize: '16px',
    color: '#555',
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Clinical Trials</h2>

      {trials.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#7f8c8d' }}>No clinical trials available.</p>
      ) : (
        trials.map((trial) => (
          <div
            key={trial.id}
            onClick={() => onSelect(trial)}
            style={trialCardStyle(trial.id === selectedId)}
          >
            <h3 style={titleStyle}>{trial.title}</h3>
            <p style={categoryStyle}>
              <strong>Category:</strong> {trial.category}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default TrialList;
