// Configuración de pm2. Aquí no hay secretos.
module.exports = {
  apps: [
    {
      name: 'frentazo',
      script: './server.js',
      cwd: __dirname,
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '150M',
      env: { NODE_ENV: 'production', PORT: '3003', HOST: '127.0.0.1' },
    },
  ],
};
