

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const petRoutes = require("./routes/petRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Pet API routes
app.use("/api/pets", petRoutes);

app.get("/", (req, res) => {
    res.send("API ROUTE IS WORKING");
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`PetCare server running on port ${PORT}`);
    });
});
