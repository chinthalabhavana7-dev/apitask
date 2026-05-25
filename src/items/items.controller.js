
const service = require("./items.service");

// GET
const getItems = (req, res) => {
  service.getAllItems((err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
};

// POST
const createItem = (req, res) => {
  const { name, description } = req.body;

  service.addItem(name, description, (err, result) => {
    if (err) return res.send(err);
    res.json({ message: "Item added successfully", result });
  });
};

// DELETE
const removeItem = (req, res) => {
  const id = req.params.id;

  service.deleteItem(id, (err) => {
    if (err) return res.send(err);
    res.json({ message: "Item deleted" });
  });
};

module.exports = {
  getItems,
  createItem,
  removeItem,
};