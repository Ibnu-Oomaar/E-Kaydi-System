import { DataSourceOptions } from 'typeorm';

const ormconfig: DataSourceOptions = {
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'admin',
  database: 'E-kaydi_Business_Management_sytem',
  logging: true,
  synchronize: true,
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
};

export default ormconfig;
