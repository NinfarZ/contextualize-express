import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

type Instance = { activityID: string; createdAt: string };
type Database = { instances: Record<string, Instance> };

export class InstanceStore {
  private readonly path: string;
  private pending: Promise<void> = Promise.resolve();

  constructor(filename = process.env.STORE_FILE ?? 'data/instances.json') {
    this.path = resolve(filename);
  }

  private async read(): Promise<Database> {
    try {
      const contents = await readFile(this.path, 'utf8');
      const parsed = JSON.parse(contents) as Database;
      if (!parsed?.instances || typeof parsed.instances !== 'object') {
        throw new Error('Estrutura da base de dados inválida');
      }
      return parsed;
    } catch (error: unknown) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { instances: {} };
      throw error;
    }
  }

  async exists(activityID: string): Promise<boolean> {
    await this.pending;
    return Object.hasOwn((await this.read()).instances, activityID);
  }

  async ensure(activityID: string): Promise<void> {
    const operation = this.pending.then(async () => {
      const database = await this.read();
      if (Object.hasOwn(database.instances, activityID)) return;
      Object.defineProperty(database.instances, activityID, {
        value: { activityID, createdAt: new Date().toISOString() },
        enumerable: true, configurable: true, writable: true,
      });
      await mkdir(dirname(this.path), { recursive: true });
      const temporary = `${this.path}.${process.pid}.tmp`;
      await writeFile(temporary, JSON.stringify(database, null, 2), 'utf8');
      await rename(temporary, this.path);
    });
    this.pending = operation.catch(() => {});
    await operation;
  }
}
