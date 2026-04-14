let sources = [];
let currentFilter = 'all';

const sourceGrid = document.getElementById('sourceGrid');
const summaryBar = document.getElementById('summaryBar');
const messageBox = document.getElementById('messageBox');

function showMessage(text, type) {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`;
  setTimeout(() => {
    messageBox.className = 'message hidden';
  }, 2500);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function getStatusClass(status) {
  if (status === 'Working') return 'working';
  if (status === 'Broken') return 'broken';
  return 'seasonal';
}

function getFilteredSources() {
  if (currentFilter === 'working') {
    return sources.filter(source => source.status === 'Working');
  }
  if (currentFilter === 'needs-repair') {
    return sources.filter(source => source.status === 'Broken' || source.status === 'Seasonal');
  }
  return sources;
}

function updateSummary() {
  const workingCount = sources.filter(source => source.status === 'Working').length;
  summaryBar.textContent = `${workingCount} of ${sources.length} sources currently working`;
}

function renderSources() {
  const filtered = getFilteredSources();
  updateSummary();

  if (filtered.length === 0) {
    sourceGrid.innerHTML = '<div class="empty">No water sources match this filter.</div>';
    return;
  }

  sourceGrid.innerHTML = filtered.map(source => `
    <article class="card">
      <h3>${source.name}</h3>
      <div class="location">${source.location}</div>
      <div class="meta">
        <div><strong>Type:</strong> ${source.type}</div>
        <div><strong>Status:</strong> <span class="badge ${getStatusClass(source.status)}">${source.status}</span></div>
        <div><strong>Last reported:</strong> ${formatDate(source.lastReported)}</div>
      </div>
      <div class="controls">
        <select id="status-${source.id}">
          <option value="Working" ${source.status === 'Working' ? 'selected' : ''}>Working</option>
          <option value="Broken" ${source.status === 'Broken' ? 'selected' : ''}>Broken</option>
          <option value="Seasonal" ${source.status === 'Seasonal' ? 'selected' : ''}>Seasonal</option>
        </select>
        <button onclick="reportStatus(${source.id})">Report status</button>
      </div>
    </article>
  `).join('');
}

async function loadSources() {
  try {
    const response = await fetch('/api/sources');
    if (!response.ok) {
      throw new Error('Could not load water sources.');
    }
    sources = await response.json();
    renderSources();
  } catch (error) {
    sourceGrid.innerHTML = '<div class="empty">Failed to load data from the server.</div>';
    summaryBar.textContent = 'Could not load summary';
  }
}

async function reportStatus(id) {
  const select = document.getElementById(`status-${id}`);
  const newStatus = select.value;

  try {
    const response = await fetch(`/api/sources/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status: newStatus })
    });

    if (!response.ok) {
      throw new Error('Update failed.');
    }

    const updatedSources = await response.json();
    sources = updatedSources;
    renderSources();
    showMessage('Status saved successfully.', 'success');
  } catch (error) {
    showMessage('Could not save the status.', 'error');
  }
}

document.querySelectorAll('.filter-btn').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    renderSources();
  });
});

loadSources();
