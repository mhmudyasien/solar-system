const path = require('path');
const express = require('express');
const OS = require('os');
const bodyParser = require('body-parser');
const mongoose = require("mongoose");
const app = express();
const cors = require('cors');

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '/')));
app.use(cors());

mongoose.connect(process.env.MONGO_URI, {
    user: process.env.MONGO_USERNAME,
    pass: process.env.MONGO_PASSWORD,
    useNewUrlParser: true,
    useUnifiedTopology: true
}, function(err) {
    if (err) {
        console.log("MongoDB connection error!! " + err);
    } else {
        console.log("MongoDB Connection Successful");
    }
});

var Schema = mongoose.Schema;

var dataSchema = new Schema({
    name: String,
    id: Number, // Ensure this matches your data type (Number vs String)
    description: String,
    image: String,
    velocity: String,
    distance: String
});
var planetModel = mongoose.model('planets', dataSchema);

app.post('/planet', function(req, res) {
    // Convert id to Number to match schema
    const searchId = Number(req.body.id);

    planetModel.findOne({ id: searchId }, function(err, planetData) {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ error: "Internal Server Error" });
        } 
        
        if (!planetData) {
            // Return 404 with a JSON message instead of an empty body
            return res.status(404).json({ error: "Planet not found" });
        }

        res.json(planetData);
    });
});

app.get('/', async (req, res) => {
    res.sendFile(path.join(__dirname, '/', 'index.html'));
});

app.get('/os', function(req, res) {
    res.json({
        "os": OS.hostname(),
        "env": process.env.NODE_ENV
    });
});

app.listen(3000, () => {
    console.log("Server successfully running on port - 3000");
});

module.exports = app;