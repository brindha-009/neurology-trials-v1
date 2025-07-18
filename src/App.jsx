import React, { useState } from "react";
import TrialList from "./components/TrialList";
import TermCategory from "./components/TermCategory";
import FhirMappingView from "./components/FhirMappingView";
import Dashboard from "./components/Dashboard";
import { trials } from "./data/sampleData";

function App() {
  const [selectedTrial, setSelectedTrial] = useState(null);

  const fhirMapping = {
    "ECOG 1-2": "http://loinc.org/12345-6",
    "Glioblastoma": "http://snomed.info/ct#87654321",
    "MRI Contrast Enhancement": "http://snomed.info/ct#654321",
    "Dopamine PET Scan": "http://snomed.info/ct#99887766"
  };

  return (
    <div style={{
      fontFamily: 'Segoe UI, sans-serif',
      background: 'linear-gradient(to bottom, #f4f6f8, #eaf0f5)',
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      overflowY: 'auto'
    }}>
      <header style={{
        backgroundColor: '#1a5276',
        color: 'white',
        padding: '18px 32px',
        fontSize: '24px',
        textAlign: 'center',
        fontWeight: '600',
        letterSpacing: '0.5px',
        flexShrink: 0
      }}>
        🧠 Neurology & Oncology Clinical Trial Finder
      </header>

      <main style={{
        flex: 1,
        width: '100%',
        boxSizing: 'border-box',
        padding: '20px 40px',
        display: 'flex',
        flexDirection: 'column',
        gap: '30px'
      }}>
        <TrialList
          trials={trials}
          selectedId={selectedTrial?.id}
          onSelect={setSelectedTrial}
        />

        {selectedTrial && (
          <>
            <TermCategory terms={selectedTrial.terms} />
            <FhirMappingView fhirMap={fhirMapping} />
          </>
        )}

        <Dashboard trials={trials} />
      </main>
    </div>
  );
}

export default App;
