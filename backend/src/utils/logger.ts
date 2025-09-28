import winston from 'winston';
import path from 'path';

const { combine, timestamp, errors, json, colorize, printf } = winston.format;

const customFormat = printf(
  ({ level, message, timestamp, requestId, ...meta }) => {
    return `${timestamp} [${level}] ${
      requestId ? `[${requestId}] ` : ''
    }${message} ${Object.keys(meta).length ? JSON.stringify(meta) : ''}`;
  }
);

const logDir = path.join(process.cwd(), 'logs');

const transports: winston.transport[] = [];

// Add file transports only if not in Docker or if explicitly enabled
if (
  process.env.ENABLE_FILE_LOGGING === 'true' ||
  (process.env.NODE_ENV !== 'production' && !process.env.DOCKER_ENV)
) {
  transports.push(
    new winston.transports.File({
      filename: path.join(logDir, 'error.log'),
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
    new winston.transports.File({
      filename: path.join(logDir, 'combined.log'),
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    })
  );
}

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }),
    json()
  ),
  defaultMeta: {
    service: 'mini-invoicing-platform',
  },
  transports,
});

// Always add console transport
logger.add(
  new winston.transports.Console({
    format:
      process.env.NODE_ENV === 'production'
        ? combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), json())
        : combine(
            colorize(),
            timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
            customFormat
          ),
  })
);

export default logger;
