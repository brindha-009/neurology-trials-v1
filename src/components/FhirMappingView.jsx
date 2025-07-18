import React from 'react';

function FhirMappingView({ fhirMap }) {
  const containerStyle = {
    maxWidth: '960px',
    margin: '40px auto',
    padding: '24px',
    backgroundColor: '#fdfdfd',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
  };

  const headingStyle = {
    textAlign: 'center',
    fontSize: '26px',
    color: '#1a5276',
    marginBottom: '24px',
    borderBottom: '1px solid #ccc',
    paddingBottom: '12px',
  };

  const listStyle = {
    listStyleType: 'none',
    padding: '0 12px',
  };

  const itemStyle = {
    marginBottom: '12px',
    padding: '10px 14px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    borderLeft: '4px solid #3498db',
    boxShadow: '0 1px 4px rgba(0, 0, 0, 0.04)',
  };

  const termStyle = {
    fontWeight: '600',
    color: '#2c3e50',
    display: 'inline-block',
    marginRight: '8px',
  };

  const linkStyle = {
    color: '#2980b9',
    textDecoration: 'none',
  };

  const notFoundStyle = {
    color: 'gray',
    fontStyle: 'italic',
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>FHIR Mapping</h2>
      <ul style={listStyle}>
        {Object.entries(fhirMap).map(([term, url]) => (
          <li key={term} style={itemStyle}>
            <span style={termStyle}>{term}:</span>
            {url === "Not Found" ? (
              <span style={notFoundStyle}>Mapping not found</span>
            ) : (
              <a href={url} target="_blank" rel="noreferrer" style={linkStyle}>
                {url}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FhirMappingView;
