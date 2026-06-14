
const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

let users = [];

app.get("/", (req, res) => {
    res.render("index", { error: "" });
});

app.post("/submit", (req, res) => {
    const { name, email, age, phone } = req.body;

    if (!name || !email || !age || !phone) {
        return res.render("index", {
            error: "All fields are required!"
        });
    }

    if (age < 18) {
        return res.render("index", {
            error: "Age must be 18 or above!"
        });
    }

    if (!/^\d{10}$/.test(phone)) {
        return res.render("index", {
            error: "Phone number must be 10 digits!"
        });
    }

    users.push({ name, email, age, phone });

    res.render("result", {
        name,
        email,
        age,
        phone
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});