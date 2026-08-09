import express from 'express';
import { connectPromise } from './config/database.js';
import usersRouter from './routes/users.js';
import teamsRouter from './routes/teams.js';
import activitiesRouter from './routes/activities.js';
import leaderboardRouter from './routes/leaderboard.js';
import workoutsRouter from './routes/workouts.js';

const app = express();
const port = Number(process.env.PORT) || 8000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'OctoFit Tracker backend is running.' });
});

// API route handlers
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);

const codespace = process.env.CODESPACE_NAME;
const hostUrl = codespace
  ? `https://${codespace}-${port}.app.github.dev`
  : `http://localhost:${port}`;

connectPromise.then(() => {
  app.listen(port, () => {
    console.log(`OctoFit Tracker backend listening on ${hostUrl}`);
  });
});
