const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./recipes.db');

// Create the "recipes" table and insert sample data
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mood TEXT,
        recipe TEXT
    )`);

    const stmt = db.prepare("INSERT INTO recipes (mood, recipe) VALUES (?, ?)");
    const recipes = [
        ['Happy', 'Chocolate Cake'],
        ['Sad', 'Tomato Soup'],
        ['Excited', 'BBQ Chicken Wings'],
        ['Tired', 'Pasta Carbonara'],
    ];

    recipes.forEach(([mood, recipe]) => stmt.run(mood, recipe));
    stmt.finalize();
});

db.close();