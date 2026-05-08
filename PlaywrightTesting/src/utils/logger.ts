import fs from 'fs';
import path from 'path';

export class Logger {
  private context: string;
  private logDir = './logs';

  constructor(context: string = 'Test') {
    this.context = context;
    this.initializeLogDir();
  }

  private initializeLogDir(): void {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  private getTimestamp(): string {
    return new Date().toISOString();
  }

  private formatMessage(level: string, message: string): string {
    return `[${this.getTimestamp()}] [${level}] [${this.context}] ${message}`;
  }

  private writeLog(level: string, message: string): void {
    const formattedMessage = this.formatMessage(level, message);
    const logFile = path.join(this.logDir, `test_${new Date().toISOString().split('T')[0]}.log`);

    try {
      fs.appendFileSync(logFile, formattedMessage + '\n');
    } catch (error) {
      console.error(`Failed to write log: ${error}`);
    }
  }

  info(message: string): void {
    const msg = this.formatMessage('INFO', message);
    console.log(msg);
    this.writeLog('INFO', message);
  }

  warn(message: string): void {
    const msg = this.formatMessage('WARN', message);
    console.warn(msg);
    this.writeLog('WARN', message);
  }

  error(message: string): void {
    const msg = this.formatMessage('ERROR', message);
    console.error(msg);
    this.writeLog('ERROR', message);
  }

  debug(message: string): void {
    const msg = this.formatMessage('DEBUG', message);
    if (process.env.DEBUG) {
      console.log(msg);
    }
    this.writeLog('DEBUG', message);
  }
}

export default Logger;
