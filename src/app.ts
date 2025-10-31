import express from 'express';
import { AppDataSource } from "./ormconfig.ts";

const app = express();
const PORT = 3000;

app.use(express.json());

AppDataSource.initialize()
  .then(() => {
    console.log('✅ Database connection established');
  })
  .catch((error) => {
    console.error('❌ Database connection failed:', error);
  });


app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
