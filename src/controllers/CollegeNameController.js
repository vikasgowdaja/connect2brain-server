const CollegeNameModal = require("../models/CollegeNameModal");

const CollegeNameController = {
  getAllCollegeNames: async (req, res) => {
    try {
      const rows = await CollegeNameModal.getAllCollegeNames();
      res.json(rows);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to fetch College Names", details: err.message });
    }
  },
  createCollegeName: async (req, res) => {
    try {
      const { collegeName, collegeCode } = req.body;
      const rows = await CollegeNameModal.createCollegeName(
        collegeName,
        collegeCode
      );
      res.status(201).json(rows);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to create College Name", details: err.message });
    }
  },
};

module.exports = CollegeNameController;
