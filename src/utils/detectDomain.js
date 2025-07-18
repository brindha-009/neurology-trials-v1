export const detectDomain = (title, terms) => {
  const neuroTerms = ['brain', 'neuro', 'glioma', 'parkinson', 'sclerosis', 'seizure'];
  const oncoTerms = ['cancer', 'tumor', 'oncology', 'metastases', 'chemotherapy', 'astrocytoma'];

  const text = `${title} ${Object.values(terms).flat().join(' ')}`.toLowerCase();

  return {
    isNeurology: neuroTerms.some(term => text.includes(term)),
    isOncology: oncoTerms.some(term => text.includes(term))
  };
};
