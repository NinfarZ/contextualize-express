import { createApp } from './app.ts';
import { publicBaseUrl } from './config.ts';

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('PORT inválido');

createApp().listen(port, '0.0.0.0', () => {
  console.log(`Contextualize ativo em ${publicBaseUrl()}`);
});
