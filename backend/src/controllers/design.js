// backend/src/controllers/design.js

let designs = []; // temporary in-memory store

// Save a design
exports.saveDesign = (req, res) => {
  const design = req.body;
  designs.push(design);
  res.json({ message: 'Design saved!', design });
};

// Get all designs
exports.getDesigns = (req, res) => {
  res.json(designs);
};
