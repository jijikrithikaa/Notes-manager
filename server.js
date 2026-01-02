const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const User = require("./models/User");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));
app.use(cors());

// ------------------ DATABASE CONNECTION ------------------
mongoose.connect("mongodb://127.0.0.1:27017/cognifyz_users")
    .then(() => console.log("Database connected"))
    .catch(err => console.log(err));


// ------------------ REGISTER USER ------------------
app.post("/api/register", async (req, res) => {
    const { fullname, email, password } = req.body;

    if (!fullname || !email || !password)
        return res.json({ status: "error", msg: "All fields required" });

    const hashedPass = await bcrypt.hash(password, 10);

    try {
        const newUser = new User({
            fullname,
            email,
            password: hashedPass
        });

        await newUser.save();
        res.json({ status: "success", msg: "User registered" });

    } catch (err) {
        res.json({ status: "error", msg: "Email already exists" });
    }
});


// ------------------ LOGIN USER ------------------
app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
        return res.json({ status: "error", msg: "User not found" });

    const valid = await bcrypt.compare(password, user.password);

    if (!valid)
        return res.json({ status: "error", msg: "Invalid password" });

    const token = jwt.sign({ id: user._id }, "SECRET123");

    res.json({ status: "success", token, msg: "Login successful" });
});


// ------------------ PROTECTED ROUTE ------------------
app.get("/api/profile", async (req, res) => {
    const token = req.headers["authorization"];

    try {
        const decoded = jwt.verify(token, "SECRET123");
        const user = await User.findById(decoded.id).select("-password");

        res.json({ status: "success", data: user });

    } catch (err) {
        res.json({ status: "error", msg: "Unauthorized" });
    }
});


// ------------------ START SERVER ------------------
app.listen(7000, () => {
    console.log("Task 6 server running at http://localhost:7000");
});
