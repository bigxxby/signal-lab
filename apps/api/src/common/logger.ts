import * as winston from 'winston';
import Transport from 'winston-transport';

class LokiHttpTransport extends Transport {
  private url: string;
  private labels: Record<string, string>;
  private batch: Array<[string, string]> = [];
  private timer: NodeJS.Timeout | null = null;

  constructor(opts: { url: string; labels: Record<string, string>; level?: string }) {
    super(opts);
    this.url = `${opts.url}/loki/api/v1/push`;
    this.labels = opts.labels;
    this.timer = setInterval(() => this.flush(), 2000);
  }

  log(info: any, callback: () => void) {
    const ts = (Date.now() * 1_000_000).toString();
    const line = JSON.stringify({ level: info.level, message: info.message, ...info });
    this.batch.push([ts, line]);

    if (this.batch.length >= 10) {
      this.flush();
    }
    callback();
  }

  private flush() {
    if (this.batch.length === 0) return;
    const entries = this.batch.splice(0);
    const payload = {
      streams: [{
        stream: this.labels,
        values: entries,
      }],
    };
    fetch(this.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch((err) => {
      console.error('Loki push error:', err.message);
    });
  }
}

const transports: winston.transport[] = [
  new winston.transports.Console({
    format: winston.format.combine(
      winston.format.timestamp(),
      winston.format.json(),
    ),
  }),
];

if (process.env.LOKI_URL) {
  transports.push(
    new LokiHttpTransport({
      url: process.env.LOKI_URL,
      labels: { app: 'signal-lab-api' },
    }),
  );
}

export const logger = winston.createLogger({
  level: 'info',
  defaultMeta: { service: 'signal-lab-api' },
  transports,
});
