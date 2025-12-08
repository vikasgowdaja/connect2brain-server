const BranchNameModal = require("../models/BranchNameModal");

const BranchNameController = {
  getBranchByCollegeID: async (req, res) => {
    try {
      const { college_id } = req.query;
      if (college_id) {
        const row = await BranchNameModal.getBranchByCollegeID(
          parseInt(college_id)
        );
        if (!row) {
          return res.status(404).json({ message: "Data Log record not found" });
        }
        return res.json(row);
      }
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to fetch Branch Name", details: err.message });
    }
  },

  createBranchName: async (req, res) => {
    try {
      const { branchName, college_id } = req.body;
      const rows = await BranchNameModal.createBranchName(branchName, college_id);
      res.status(201).json(rows);
    } catch (err) {
      res
        .status(500)
        .json({ error: "Failed to create Branch Name", details: err.message });
    }
  },
};

module.exports = BranchNameController;
