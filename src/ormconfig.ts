import { DataSource } from "typeorm";
import dotenv from "dotenv";
dotenv.config(); 

export const AppDataSource = new DataSource({
  type: "postgres" as any,
  host: process.env.DB_HOST ?? undefined,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined,
  username: process.env.DB_USER ?? undefined,
  password: process.env.DB_PASSWORD ?? undefined,
  database: process.env.DB_DATABASE ?? undefined,
  entities: ["src/entity/*.ts"],
  synchronize: true,
} as import("typeorm").DataSourceOptions);
