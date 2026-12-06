import { publicBaseUrl } from '../config.ts';
import { StudentAnalyticsBuilder } from './studentAnalyticsBuilder.ts';

export function sampleAnalytics(activityID: string) {
  const studentId = '1001';
  const report = new URL('/reports/difficulties', publicBaseUrl());
  report.searchParams.set('activityID', activityID);
  report.searchParams.set('studentID', studentId);

  const analytics = new StudentAnalyticsBuilder(studentId)
    .withStatus(true, false)
    .withComprehension(5, 3)
    .withTranslationsConsulted(2)
    .withDifficultyReport(report)
    .build();

  return [analytics];
}
