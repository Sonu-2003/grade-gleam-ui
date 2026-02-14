import { DataSource, DataSourceOptions } from 'typeorm';
import config from './env';

// TypeORM configuration
export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: config.DATABASE_HOST,
  port: config.DATABASE_PORT,
  username: config.DATABASE_USERNAME,
  password: config.DATABASE_PASSWORD,
  database: config.DATABASE_NAME,
  ssl: config.DATABASE_SSL ? { rejectUnauthorized: false } : false,
  synchronize: config.NODE_ENV === 'development', // Only in development
  logging: config.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
  entities: ['src/entities/**/*.ts'],
  migrations: ['src/migrations/**/*.ts'],
  subscribers: [],
  extra: {
    min: config.DB_POOL_MIN,
    max: config.DB_POOL_MAX,
  },
};

// Create and export Data Source
export const AppDataSource = new DataSource(dataSourceOptions);

// Initialize database connection
export const initializeDatabase = async (): Promise<DataSource> => {
  try {
    await AppDataSource.initialize();
    console.log('✅ Database connection established');
    return AppDataSource;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    throw error;
  }
};

export default AppDataSource;
