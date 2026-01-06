import db from "./databaseGN.js";

db.prepare(
  `CREATE TABLE IF NOT EXISTS books(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name STRING,
    author STRING,
    year INTEGER
    ) `
).run();

export const getbooks = () => 
  db.prepare("SELECT * FROM books").all();
export const getBooksById = (id) =>
  db.prepare("SELECT * FROM books WHERE id = ?").get(id);
export const createBook = (name, author, year) =>
  db
    .prepare("INSERT INTO books VALUES (name = ?, author = ?, year = ?)")
    .run(name, author, year);
export const updateBook = (id, name, author, year) =>
  db
    .prepare("UPDATE books SET name = ?, author = ?, year = ? WHERE id = ?")
    .run(id, name, author, year);
export const deleteBook = (id) =>
  db.prepare("DELETE FROM books WHERE id = ?").run(id);
