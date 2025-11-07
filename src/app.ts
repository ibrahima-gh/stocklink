import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import config from './config/env';
import routes from './routes';
import notFoundHandler from './middleware/notFound';
import errorHandler from './middleware/errorHandler';
import swaggerDocument from './docs/swagger';

const app = express();

const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMinutes * 60 * 1000,
  max: config.rateLimit.maxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Trop de requêtes, veuillez réessayer plus tard.',
});

app.use(helmet());
app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
  }),
);
app.use(express.json());
app.use(apiLimiter);

app.get('/health', (_req, res) =>
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  }),
);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/', routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;

