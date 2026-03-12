const express = require('express');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory store: { linkId: { createdAt, locations: [] } }
const store = new Map();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function generateId() {
  return crypto.randomBytes(6).toString('hex');
}

// Create a new tracking link
app.get('/api/create', (req, res) => {
  const id = generateId();
  store.set(id, { createdAt: new Date().toISOString(), locations: [] });
  res.json({ id, link: `${getBaseUrl(req)}/t/${id}`, viewUrl: `${getBaseUrl(req)}/view/${id}` });
});

function getBaseUrl(req) {
  const host = req.get('host') || `localhost:${PORT}`;
  const protocol = req.get('x-forwarded-proto') || (req.secure ? 'https' : 'http');
  return `${protocol}://${host}`;
}

// Receive location from the tracking page
app.post('/api/location/:id', (req, res) => {
  const { id } = req.params;
  const entry = store.get(id);
  if (!entry) return res.status(404).json({ error: 'Link not found' });

  const { latitude, longitude, accuracy, timestamp } = req.body;
  if (latitude == null || longitude == null) {
    return res.status(400).json({ error: 'latitude and longitude required' });
  }

  entry.locations.push({
    latitude,
    longitude,
    accuracy: accuracy ?? null,
    timestamp: timestamp || new Date().toISOString(),
    userAgent: req.get('user-agent') || '',
  });
  res.json({ ok: true });
});

// Get locations for a link (for view page)
app.get('/api/locations/:id', (req, res) => {
  const entry = store.get(req.params.id);
  if (!entry) return res.status(404).json({ error: 'Link not found' });
  res.json({ locations: entry.locations, createdAt: entry.createdAt });
});

// Tracking page (when someone clicks your link)
app.get('/t/:id', (req, res) => {
  const { id } = req.params;
  if (!store.has(id)) return res.status(404).send('Link not found or expired.');
  res.sendFile(path.join(__dirname, 'public', 'track.html'));
});

// View page (see who clicked and where)
app.get('/view/:id', (req, res) => {
  if (!store.has(req.params.id)) return res.status(404).send('Link not found or expired.');
  res.sendFile(path.join(__dirname, 'public', 'view.html'));
});

// Home: create link + instructions
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  const url = process.env.RENDER_EXTERNAL_URL || `http://localhost:${PORT}`;
  console.log('Location link server running at', url);
  console.log('Create a link on the home page, then share the /t/... link.');
});
