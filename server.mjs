import 'dotenv/config';
import express from 'express';
import { handleChat } from './api/chat-handler.mjs';

const app = express();
app.use(express.json({ limit: '20kb' }));
app.post('/api/chat', async (req, res) => {
  const request = new Request('http://localhost/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req.body),
  });
  const response = await handleChat(request);
  res.status(response.status);
  response.headers.forEach((value, key) => res.setHeader(key, value));
  res.send(await response.text());
});

const port = Number(process.env.API_PORT || 8787);
app.listen(port, () => console.log(`Quest AI local API listening on http://localhost:${port}`));
