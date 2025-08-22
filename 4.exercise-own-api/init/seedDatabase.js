export function seedDatabase(db) {
  db.serialize(() => {
    db.run(
      `CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE
      )`
    );
    //Please help create product table here
    db.get("SELECT COUNT(*) as count FROM users", (err, row) => {
      if (err) return;
      if (row.count === 0) {
        const stmt = db.prepare(
          "INSERT INTO users (name, email) VALUES (?, ?)"
        );
        stmt.run("Alice", "alice@example.com");
        stmt.run("Bob", "bob@example.com");
        stmt.run("Charlie", "charlie@example.com");
        stmt.finalize();
      }
    });
  });
}
