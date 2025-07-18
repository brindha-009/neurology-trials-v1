import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

function Dashboard({ trials }) {
  // Count term frequencies
  const termCount = {};
  trials.forEach(t => {
    Object.values(t.terms).flat().forEach(term => {
      termCount[term] = (termCount[term] || 0) + 1;
    });
  });

  // Prepare chart data
  const labels = Object.keys(termCount);
  const values = Object.values(termCount);
  const colors = labels.map(() => 'rgba(135, 206, 250, 0.7)'); // Light skyblue

  const data = {
    labels: labels,
    datasets: [
      {
        label: 'Frequency',
        data: values,
        backgroundColor: colors,
        borderRadius: 5,
        barPercentage: 0.6
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: 'Term Frequency Chart',
        font: { size: 20, weight: 'bold' },
        color: '#1a5276',
        padding: { top: 20, bottom: 30 }
      },
      tooltip: {
        enabled: true,
        backgroundColor: '#f5f5f5',
        titleColor: '#1a5276',
        bodyColor: '#333',
        borderColor: '#ccc',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Count',
          font: { size: 14, weight: 'bold' },
          color: '#34495e'
        },
        ticks: {
          precision: 0,
          stepSize: 1,
          color: '#555'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Terms',
          font: { size: 14, weight: 'bold' },
          color: '#34495e'
        },
        ticks: {
          maxRotation: 45,
          minRotation: 45,
          color: '#555'
        }
      }
    }
  };

  const containerStyle = {
    padding: '30px 20px',
    maxWidth: '1000px',
    margin: '0 auto',
    backgroundColor: '#fdfdfd',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
  };

  const titleStyle = {
    textAlign: 'center',
    fontSize: '26px',
    fontWeight: '600',
    color: '#1a5276',
    marginBottom: '30px',
    borderBottom: '1px solid #dcdcdc',
    paddingBottom: '10px'
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Term Frequency Dashboard</h2>
      <Bar data={data} options={options} />
    </div>
  );
}

export default Dashboard;
