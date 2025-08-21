import dotenv from "dotenv";
import { Client } from "pg";

// load .env into process.env
dotenv.config();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function insert_Table(username: String, email: String, pass: String) {
  await client.connect();
  const insert_data = `
        INSERT INTO users( username, email, password )
        VALUES ($1, $2, $3)
    `;

  const values = [username, email, pass];

  const query = await client.query(insert_data, values);

  console.log(query);
}

insert_Table("shivxm", "coderrshivam@gmail.com", "my_pass");
