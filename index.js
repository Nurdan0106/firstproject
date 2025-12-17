const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware to handle JSON and static files
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database setup
const db = new sqlite3.Database('./recipes.db');

// Fetch a recipe based on mood
app.get('/api/recipe', (req, res) => {
    const mood = req.query.mood;

    db.all(`SELECT recipe FROM recipes WHERE mood = ?`, [mood], (err, rows) => {
        if (err || rows.length === 0) {
            res.status(404).json({ error: 'No recipes found for this mood!' });
        } else {
            const randomRecipe = rows[Math.floor(Math.random() * rows.length)];
            res.json({ recipe: randomRecipe.recipe });
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});