const db = require("../../db");

const getAllItems = ( callback) => {
  db.query("SELECT * FROM items", callback);
};

const addItem = (name, description, callback) => {
  db.query(
    "INSERT INTO items(name,description) VALUES (?,?)",
    [name, description],
    callback
  );
};

const deleteItem = (db, id, callback) => {
  db.query(
    "DELETE FROM items WHERE id=?",
    [id],
    callback
  );
};

module.exports = {
  getAllItems,
  addItem,
  deleteItem
};