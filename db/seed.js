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
    ["Senku Ishigami", "01-04-2004", 100000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Taiju Oki", "04-02-2003", 50000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Yuzuriha Ogawa", "03-31-2004", 80000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Tsukasa Shishio", "10-10-2001", 20],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Gen Asagiri", "04-01-2000", 70000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Ryusui Nanami", "11-11-1998", 50000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Ukyo Saionji", "06-05-1994", 65000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Byakuya Ishigami", "10-08-1978", 75000],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Xeno Houston Wingfield", "10-01-1993", 20],
  );
  await db.query(
    `
    INSERT INTO employees(name, birthday, salary)
    VALUES ($1, $2, $3)
    `,
    ["Stanley Snyder", "08-01-1993", 20],
  );
}
//Senku Ishigami: january 4, 2004. $10,000,000,000
//Yuzuriha Ogawa: march 31, 2004.   $80,000
//Taiju Oki: april 2, 2003.         $50,000
