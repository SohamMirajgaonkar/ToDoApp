
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'mysql-service', // Change this to mysql-service
  user: 'root',
  password: 'P@ssw0rd123',
  database: 'todo_app'
});

db.connect(err => {
  if (err) {
    console.error('Error connecting to database:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

app.get('/setup', (req, res) => {
  const setupQueries = `
    CREATE DATABASE IF NOT EXISTS todo_app;
    USE todo_app;
    CREATE TABLE IF NOT EXISTS todos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      task VARCHAR(255) NOT NULL,
      completed BOOLEAN DEFAULT FALSE
    );
  `;
  db.query(setupQueries, (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.send('Database setup complete.');
    }
  });
});

app.get('/todos', (req, res) => {
  db.query('SELECT * FROM todos', (err, results) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

app.post('/todos', (req, res) => {
  console.log(req.body);
  const { task } = req.body;
  db.query('INSERT INTO todos (task) VALUES (?)', [task], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json({ id: result.insertId, task, completed: false });
    }
  });
});

app.put('/todos/:id', (req, res) => {
  const { id } = req.params;
  db.query('UPDATE todos SET completed = !completed WHERE id = ?', [id], (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.sendStatus(200);
    }
  });
});

app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM todos WHERE id = ?', [id], (err) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.sendStatus(200);
    }
  });
});

const port = 5001;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
