import app from './app';
import config from './config/env';
import { initPool } from './db/pool';
import runMigrations from './db/migrations';

const startServer = async () => {
  try {
    initPool();
    await runMigrations();

    app.listen(config.port, () => {
      console.log(`Serveur StockLink prêt sur le port ${config.port}`);
    });
  } catch (error) {
    console.error('Erreur lors du démarrage du serveur', error);
    process.exit(1);
  }
};

void startServer();

