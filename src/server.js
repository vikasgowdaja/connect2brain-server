const path = require("path");
const express = require("express");
const cors = require("cors");

// ✅ FIX: Load .env explicitly for IIS (looks in parent folder of src/)
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

// Log check (you can remove later)
console.log("✅ Loaded environment from:", path.join(__dirname, "..", ".env"));
console.log("DB_USER:", process.env.DB_USER);

const UsersInfoRoutes = require("./routes/UsersInfoRoutes");
const EmailVerificationRoutes = require("./routes/EmailVerificationRoutes");
const CollegeNameRoutes = require("./routes/CollegeNameRoutes");
const BranchNameRoutes = require("./routes/BranchNameRoutes");
const QuizMasterRoutes = require("./routes/QuizMasterRoutes");
const QuizDetailRoutes = require("./routes/QuizDetailRoutes");
const CoursesRoutes = require("./routes/CoursesRoutes");
const ExamMasterRoutes = require("./routes/ExamMasterRoutes");
const ExamDetailRoutes = require("./routes/ExamDetailRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.use("/api/usersinfo", UsersInfoRoutes);
app.use("/api/emailverification", EmailVerificationRoutes);
app.use("/api/collegenames", CollegeNameRoutes);
app.use("/api/branchnames", BranchNameRoutes);
app.use("/api/quizmaster", QuizMasterRoutes);
app.use("/api/quizdetails", QuizDetailRoutes);
app.use("/api/courses", CoursesRoutes);
app.use("/api/exammaster", ExamMasterRoutes);
app.use("/api/examdetails", ExamDetailRoutes);

// ✅ Server start
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
