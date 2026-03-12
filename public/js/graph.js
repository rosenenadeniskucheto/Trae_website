;(() => {
  const el = document.getElementById('palletChart')
  if (!el || typeof Chart === 'undefined') return
  const ctx = el.getContext('2d')
  const data = {
    labels: ['Recycled', 'Renewable', 'CO₂ Saved', 'Waste Reduced'],
    datasets: [
      {
        label: 'Sustainability Score',
        data: [65, 80, 55, 70],
        backgroundColor: ['#166534', '#15803d', '#92400e', '#b45309']
      }
    ]
  }
  new Chart(ctx, { type: 'bar', data, options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 20 } } } } })

  const salesEl = document.getElementById('salesChart')
  if (!salesEl || typeof Chart === 'undefined') return
  const salesCtx = salesEl.getContext('2d')
  const salesData = {
    labels: ['2022', '2023', '2024', '2025'],
    datasets: [
      {
        label: 'Sales (in thousands)',
        data: [120, 150, 210, 280],
        borderColor: '#166534',
        backgroundColor: '#166534',
        tension: 0.1,
        fill: false
      }
    ]
  }
  new Chart(salesCtx, { type: 'line', data: salesData, options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } } })
})()

