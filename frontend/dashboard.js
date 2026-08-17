const API_BASE = 'http://localhost:3000/api/stats';

let salesChart;

async function fetchHourlySales() {
  const res = await fetch(`${API_BASE}/hourly-sales`);
  return res.json();
}

async function fetchLiveEvents() {
  const res = await fetch(`${API_BASE}/live-events`);
  return res.json();
}

async function fetchOrdersSummary() {
  const res = await fetch(`${API_BASE}/orders-summary`);
  return res.json();
}

function renderChart(data) {
  const labels = data.map(d => `${d.product} @ ${d.hour}`).slice(0, 10);
  const values = data.map(d => d.total_revenue).slice(0, 10);

  const ctx = document.getElementById('salesChart').getContext('2d');
  if (salesChart) salesChart.destroy();

  salesChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Выручка ($)',
        data: values,
        backgroundColor: '#4f8ef7'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#e6e6e6' } } },
      scales: {
        x: { ticks: { color: '#e6e6e6' } },
        y: { ticks: { color: '#e6e6e6' } }
      }
    }
  });
}

function renderLiveEvents(events) {
  const list = document.getElementById('liveEvents');
  list.innerHTML = '';
  events.forEach(e => {
    const li = document.createElement('li');
    li.textContent =hones", "keyboard", "monitor", "mouse"]

def generate_event():
    event_type
    list.appendChild(li);
  });
}

function renderOrdersTable(orders) {
  const tbody = document.querySelector('#ordersTable tbody');
  tbody.innerHTML = '';
  orders.forEach(o => {
    const tr = document.createElement('tr');
    tr.innerHTML =per:7.5.0
    container_name: zookeeper
    environment:
      ZOOKEEPER_CLIEN
    tbody.appendChild(tr);
  });
}

async function refreshDashboard() {
  try {
    const [sales, events, orders] = await Promise.all([
      fetchHourlySales(),
      fetchLiveEvents(),
      fetchOrdersSummary()
    ]);
    renderChart(sales);
    renderLiveEvents(events);
    renderOrdersTable(orders);
  } catch (err) {
    console.error('Ошибка обновления дашборда:', err);
  }
}

refreshDashboard();
setInterval(refreshDashboard, 5000);