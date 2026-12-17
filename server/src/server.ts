import { Server } from 'http';
import app from './app';
import config from './config';
import connectDB, { disconnectDB } from './app/db/connect';

let server: Server | undefined;

// Main function to start the server
async function main() {
  try {
    await connectDB();

    server = app.listen(Number(config.port), () => {
      console.log('Server is running on port', config.port);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

const shutdown = (signal: string) => {
  console.log(`${signal} received, shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  } else {
    disconnectDB().finally(() => process.exit(0));
  }

  // Force exit if connections do not close in time
  setTimeout(() => process.exit(1), 10000).unref();
};

// Start the server
main();

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection detected, shutting down...', err);
  shutdown('unhandledRejection');
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception detected, shutting down...', err);
  shutdown('uncaughtException');
});

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

export default app;
