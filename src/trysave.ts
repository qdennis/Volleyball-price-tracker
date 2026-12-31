import { saveStore } from "./save.ts";
import { pool } from "./db.ts";

console.log(await saveStore("Marchants"));
console.log(await saveStore("Marchants"));

await pool.end();