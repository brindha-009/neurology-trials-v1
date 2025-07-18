// ✅ utils/mapToFHIR.js (Complete & Working Version)

export function getFhirMap(terms) {
  const map = {
    "ECOG 1-2": "https://loinc.org/89243-0/",
    "Glioblastoma": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=447972000",
    "MRI Contrast Enhancement": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=113091000",
    "Seizure History": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=91175000",
    "UPDRS Score > 20": "https://loinc.org/93040-5/",
    "Lewy Body Presence": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=16041000187101",
    "HER2 Positive": "https://loinc.org/48676-1/",
    "Metastatic Lesions": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=128462008",
    "Demyelination": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=409622000",
    "Pilocytic Astrocytoma": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=86049000",
    "Contrast MRI": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=4201000179108",
    "Brain CT": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=77477000",
    "Low-Grade Tumor": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=86050004",
    "MS Diagnosis": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=24700007",
    "Recent Relapse": "https://browser.ihtsdotools.org/?perspective=full&conceptId1=370143000"
  };

  const flatTerms = Object.values(terms).flat();

  const fhirMap = {};
  for (const term of flatTerms) {
    fhirMap[term] = map[term] || "Not Found";
  }

  return fhirMap;
}
