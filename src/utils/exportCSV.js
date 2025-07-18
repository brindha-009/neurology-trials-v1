export const exportToCSV = (trials) => {
  const rows = [
    "Title,Category,Demographics,Clinical,Pathology,Imaging"
  ];

  trials.forEach(t => {
    const row = [
      `"${t.title}"`,
      t.category,
      t.terms.demographics.join(" | "),
      t.terms.clinical.join(" | "),
      t.terms.pathology.join(" | "),
      t.terms.imaging.join(" | ")
    ];
    rows.push(row.join(","));
  });

  const blob = new Blob([rows.join("\n")], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'clinical_trials.csv';
  a.click();
};
