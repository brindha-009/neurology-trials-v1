import React from 'react';

function TermCategory({ terms }) {
  const containerStyle = {
    padding: '24px',
    maxWidth: '960px',
    margin: '0 auto',
    backgroundColor: '#fdfdfd',
    borderRadius: '12px',
    boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
  };

  const headerStyle = {
    textAlign: 'center',
    fontSize: '26px',
    color: '#1a5276',
    marginBottom: '28px',
    borderBottom: '1px solid #dcdcdc',
    paddingBottom: '12px',
  };

  const categoryBlockStyle = {
    marginBottom: '24px',
    padding: '12px 16px',
    borderLeft: '4px solid #3498db',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
  };

  const categoryTitleStyle = {
    fontSize: '18px',
    color: '#2c3e50',
    fontWeight: '600',
    marginBottom: '10px',
    textTransform: 'capitalize',
  };

  const listStyle = {
    listStyleType: 'circle',
    paddingLeft: '24px',
    margin: 0,
  };

  const itemStyle = {
    fontSize: '15px',
    marginBottom: '6px',
    color: '#555',
  };

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>Medical Terms by Category</h2>
      {Object.entries(terms).map(([category, values]) => (
        <div key={category} style={categoryBlockStyle}>
          <h4 style={categoryTitleStyle}>{category}</h4>
          <ul style={listStyle}>
            {values.map((term, idx) => (
              <li key={idx} style={itemStyle}>
                {term}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default TermCategory;
