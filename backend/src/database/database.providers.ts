import { DataSource } from 'typeorm';

export const databaseProviders = [
  {
    provide: 'DATA_SOURCE',
    useFactory: async () => {
      const dataSource = new DataSource({
        type: 'mysql',
        host: process.env.DB_HOST || 'db', // Nome do serviço no docker-compose
        port: 3306, // (porta interna do container)
        username: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'root_password',
        database: process.env.DB_NAME || 'db_parvi_test',
        entities: [
            __dirname + '/../**/*.entity{.ts,.js}',
        ],
        synchronize: true,
      });

      return dataSource.initialize();
    },
  },
];
