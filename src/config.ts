export const fields = [
  { name: 'targetLanguage', type: 'text/plain' },
  { name: 'textSource', type: 'text/plain' },
  { name: 'textId', type: 'text/plain' },
  { name: 'allowTranslation', type: 'boolean' },
];

export const analyticsList = {
  qualAnalytics: [{ name: 'Relatório de dificuldades', type: 'URL' }],
  quantAnalytics: [
    { name: 'Atividade iniciada', type: 'boolean' },
    { name: 'Atividade concluída', type: 'boolean' },
    { name: 'Frases analisadas', type: 'integer' },
    { name: 'Frases compreendidas', type: 'integer' },
    { name: 'Frases difíceis', type: 'integer' },
    { name: 'Traduções consultadas', type: 'integer' },
  ],
};

export function publicBaseUrl() {
  const port = process.env.PORT ?? '3000';
  return (process.env.PUBLIC_BASE_URL ?? `http://localhost:${port}`).replace(/\/$/, '');
}

export function activityId(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const id = value.trim();
  return id.length > 0 && id.length <= 200 ? id : null;
}
