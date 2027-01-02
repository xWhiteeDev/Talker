import mysql, {type Pool} from 'mysql2/promise';
import dotEnv from 'dotenv';
dotEnv.config();

const cfg = {
  user: process.env['TALKER_SERVER_DB_USER'] ?? 'root',
  port: process.env['TALKER_SERVER_DB_PORT'] ?? 3306,
  password: process.env['TALKER_SERVER_DB_PASSWORD'],
  database: process.env['TALKER_SERVER_DB_DATABASE'],
  waitForConnections: true,
  connectionLimit: 15,
  namedPlaceholders: true,
  dateStrings: true,
  allowPublicKeyRetrieval:true
};

export function createPool(): Pool {
  if (!cfg.password || !cfg.database) {
    console.error('CRITICAL CONFIG POINT ISNT SET! PASSWORD OR DATABASE');
    process.exit(1);
  }
  if (!process.env['TALKER_SERVER_JWT_ACCESS_SECRET'] || !process.env['TALKER_SERVER_JWT_REFRESH_SECRET']) {
    console.error('CRITICAL CONFIG POINT ISNT SET: TALKER_SERVER_JWT_ACCESS_SECRET OR  TALKER_SERVER_JWT_REFRESH_SECRET');
    process.exit(1);
  }
  if (cfg.allowPublicKeyRetrieval) {
    console.warn('** allowPublicKeyRetrieval should only be used in development on localhost. For production use TLS **')
  }
  const pool = mysql.createPool({
    user: cfg.user,
    port: +cfg.port,
    password: cfg.password,
    database: cfg.database,
    waitForConnections: cfg.waitForConnections,
    connectionLimit: cfg.connectionLimit,
    namedPlaceholders: cfg.namedPlaceholders,
    dateStrings:cfg.dateStrings,
    allowPublicKeyRetrieval:cfg.allowPublicKeyRetrieval
  });
  return pool;
}
