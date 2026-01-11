import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import projectRoutes from './routes/project.route';
import executeRoute from './routes/execute.routes';
import inviteRoutes from './routes/invite.route';
import { requireAuth } from './middlewares/auth.middleware';

dotenv.config();

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));


const allowedOrigins = ['http://localhost:3000', 'http://localhost:5173', 'https://codexis-ide.vercel.app'];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, origin);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));



app.get('/', (req, res) => {
  res.send('Welcome to Codexis');
});

app.use('/api/auth', authRoutes);
app.use('/api/projects', requireAuth, projectRoutes);
app.use('/api', executeRoute);
app.use('/api/invite', requireAuth, inviteRoutes)


const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
