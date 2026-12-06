type ActivityStatus = { started: boolean; completed: boolean };
type Comprehension = { understood: number; difficult: number };

export class StudentAnalyticsBuilder {
  private status?: ActivityStatus;
  private comprehension?: Comprehension;
  private translationsConsulted?: number;
  private reportUrl?: URL;

  private readonly studentId: string;

  constructor(studentId: string) {
    this.studentId = studentId;
  }

  withStatus(started: boolean, completed: boolean): this {
    this.status = { started, completed };
    return this;
  }

  withComprehension(understood: number, difficult: number): this {
    this.comprehension = { understood, difficult };
    return this;
  }

  withTranslationsConsulted(count: number): this {
    this.translationsConsulted = count;
    return this;
  }

  withDifficultyReport(reportUrl: URL): this {
    this.reportUrl = reportUrl;
    return this;
  }

  build() {
    const { status, comprehension, translationsConsulted, reportUrl } = this;
    if (!status || !comprehension || translationsConsulted === undefined || !reportUrl) {
      throw new Error('Faltam dados para construir os analytics do aluno');
    }

    return {
      inveniraStdID: this.studentId,
      quantAnalytics: [
        { name: 'Atividade iniciada', value: status.started },
        { name: 'Atividade concluída', value: status.completed },
        { name: 'Frases analisadas', value: comprehension.understood + comprehension.difficult },
        { name: 'Frases compreendidas', value: comprehension.understood },
        { name: 'Frases difíceis', value: comprehension.difficult },
        { name: 'Traduções consultadas', value: translationsConsulted },
      ],
      qualAnalytics: [{ 'Relatório de dificuldades': reportUrl.toString() }],
    };
  }
}
