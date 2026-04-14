const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const dataFile = path.join(__dirname, 'sources.json');

app.use(express.json());
app.use(express.static(__dirname));

function readSources() {
  const data = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(data);
}

function saveSources(sources) {
  fs.writeFileSync(dataFile, JSON.stringify(sources, null, 2), 'utf8');
}

app.get('/api/sources', (req, res) => {
  try {
    const sources = readSources();
    res.json(sources);
  } catch (error) {
    res.status(500).json({ message: 'Failed to read data file.' });
  }
});

app.put('/api/sources/:id', (req, res) => {
  try {
    const sourceId = Number(req.params.id);
    const { status } = req.body;

    const allowedStatuses = ['Working', 'Broken', 'Seasonal'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const sources = readSources();
    const index = sources.findIndex(source => source.id === sourceId);

    if (index === -1) {
      return res.status(404).json({ message: 'Water source not found.' });
    }

    sources[index].status = status;
    sources[index].lastReported = new Date().toISOString().split('T')[0];

    saveSources(sources);
    res.json(sources);
  } catch (error) {
    res.status(500).json({ message: 'Failed to save updated data.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
