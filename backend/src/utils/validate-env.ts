import { cleanEnv, port, str } from 'envalid';

function validateEnv(): void {
  cleanEnv(process.env, {
    PORT: port({ default: 5000 }),
    DATABASE_URL: str()
  });
}

export default validateEnv;
