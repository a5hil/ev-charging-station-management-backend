const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://ashil:Superman1275@ac-gawvbv0-shard-00-00.pzyiuyr.mongodb.net:27017,ac-gawvbv0-shard-00-01.pzyiuyr.mongodb.net:27017,ac-gawvbv0-shard-00-02.pzyiuyr.mongodb.net:27017/evChargingdb?ssl=true&replicaSet=atlas-mzsy2b-shard-0&authSource=admin&appName=Cluster0").then(
    () => {
        console.log("Connected to MongoDB");
    }
).catch(
    (error) => {
        console.log(error);
    }
)

const Vehicle = mongoose.model("Vehicle", new mongoose.Schema(
    {
        bookingId: String,
        ownerName: String,
        email: String,
        phone: Number,
        vehicleRegNo: String,
        vehicleBrand: String,
        vehicleModel: String,
        batteryCapacity: Number,
        connectorType: String,
        chargingDate: Date,
        timeSlot: String,
        estimatedUnit: Number,
        chargingBayNo: Number,

    }
))

app.post("/add-vehicle", async (req, res) => {
    await Vehicle.create(req.body);
    res.json({ "status": "success" });
})

app.post("/view-all", async (req, res) => {
    const Vehicles = await Vehicle.find()
    res.json(Vehicles);
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})