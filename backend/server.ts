import express from 'express';
import bodyParser from 'body-parser';
import webhookRouter from './api/stripe/webhook';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use('/api/stripe/webhook', webhookRouter);

app.get('/', (_, res) => {
  res.send('AΣI External Automation Agent Active');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
