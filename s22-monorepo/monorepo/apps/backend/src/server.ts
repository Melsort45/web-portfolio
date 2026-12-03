// apps/backend/src/server.ts
import express from 'express';
import cors from 'cors';
import type { ApiHealthResponse } from '@repo/shared';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const SAMPLE_INITIATIVES = [
  { id: "1", name: "Initiative 1", description: "Description for Initiative 1" },
  { id: "2", name: "Initiative 2", description: "Description for Initiative 2" },
  { id: "3", name: "Initiative 3", description: "Description for Initiative 3" }
];

app.get('/api/initiatives', (req, res) => {
  res.json(SAMPLE_INITIATIVES); 
});

app.get('/api/health', (req, res) => {
  const payload: ApiHealthResponse = {
    status: 'ok',
    timestamp: new Date().toISOString()
  };
  res.json(payload);
});

app.listen(PORT, () => {
  console.log(`Express API listening on http://localhost:${PORT}`);
});