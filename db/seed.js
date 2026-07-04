import db from "#db/client";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  // TODO
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Senku Ishigami", "01-04-2004", 10000000000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Taiju Oki", "04-02-2003", 5000000000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Yuzuriha Ogawa", "03-31-2004", 8000000000],
  );
}
//Senku Ishigami: january 4, 2004. $10,000,000,000
//Yuzuriha Ogawa: march 31, 2004.   $8,000,000,000
//Taiju Oki: april 2, 2003.         $5,000,000,000
