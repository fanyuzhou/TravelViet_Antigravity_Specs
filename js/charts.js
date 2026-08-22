/**
 * TravelViet - Admin Charts Controller
 * Renders Bar Chart & Pie Chart using Chart.js
 */

export function renderDashboardCharts(stats) {
  // 1. Top 10 Airlines Bar Chart
  const barCanvas = document.getElementById('airlines-bar-chart');
  if (barCanvas && window.Chart) {
    const labels = stats.topAirlines.map(a => a.name);
    const data = stats.topAirlines.map(a => a.count);

    new window.Chart(barCanvas, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Lượt đặt (vé & tour)',
          data: data,
          backgroundColor: '#1264d6',
          borderRadius: 6,
          maxBarThickness: 36
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 }
          }
        }
      }
    });
  }

  // 2. Country Distribution Pie Chart
  const pieCanvas = document.getElementById('countries-pie-chart');
  if (pieCanvas && window.Chart) {
    const labels = stats.countryStats.slice(0, 6).map(c => c.country);
    const data = stats.countryStats.slice(0, 6).map(c => c.customers);
    
    // Colorful palette
    const colors = ['#1264d6', '#ff7a00', '#10b981', '#6366f1', '#ec4899', '#f59e0b'];

    new window.Chart(pieCanvas, {
      type: 'doughnut',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: colors.slice(0, labels.length)
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 12, padding: 12 }
          }
        }
      }
    });
  }
}
