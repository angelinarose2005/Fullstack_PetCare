
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const petRoutes = require("./routes/petRoutes");
const feedingRoutes = require("./routes/feedingRoutes");
const vaccinationRoutes = require("./routes/vaccinationRoutes");
const groomingRoutes = require("./routes/groomingRoutes");
const medicationRoutes = require("./routes/medicationRoutes");
const vetVisitRoutes = require("./routes/vetVisitRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/pets", petRoutes);
app.use("/api/feedings", feedingRoutes);
app.use("/api/vaccinations", vaccinationRoutes);
app.use("/api/grooming", groomingRoutes);
app.use("/api/medications", medicationRoutes);
app.use("/api/vet-visits", vetVisitRoutes);

app.get("/", (req, res) => {
    res.send("PetCare API is working!");
});

const PORT = process.env.PORT || 5000;

if (process.env.VERCEL) {
    connectDB();
} else {
    connectDB().then(() => {
        app.listen(PORT, () => {
            console.log(`PetCare server running on port ${PORT}`);
        });
    });
}

module.exports = app;
