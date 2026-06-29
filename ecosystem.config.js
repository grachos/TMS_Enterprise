module.exports = {
  apps: [
    {
      name: 'tms-backend',
      script: './backend/server.js',
      instances: process.env.NODE_ENV === 'production' ? 'max' : 1,
      exec_mode: 'cluster',
      watch: process.env.NODE_ENV !== 'production',
      ignore_watch: ['node_modules', 'logs', 'uploads'],
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: './backend/logs/pm2-error.log',
      out_file: './backend/logs/pm2-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      max_restarts: 10,
      restart_delay: 5000,
    },
    {
      name: 'tms-frontend',
      script: 'npx',
      args: 'vite preview --port 5173',
      cwd: './frontend',
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
