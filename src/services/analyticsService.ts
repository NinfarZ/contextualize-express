import { publicBaseUrl } from '../config.ts';

export function sampleAnalytics(activityID: string) {
  const studentId = '1001';
  const report = new URL('/reports/difficulties', publicBaseUrl());
  report.searchParams.set('activityID', activityID);
  report.searchParams.set('studentID', studentId);

  return [{
    inveniraStdID: studentId,
    quantAnalytics: [
      { name: 'Atividade iniciada', value: true },
      { name: 'Atividade concluída', value: false },
      { name: 'Frases analisadas', value: 8 },
      { name: 'Frases compreendidas', value: 5 },
      { name: 'Frases difíceis', value: 3 },
      { name: 'Traduções consultadas', value: 2 },
    ],
    qualAnalytics: [{ 'Relatório de dificuldades': report.toString() }],
  }];
}
