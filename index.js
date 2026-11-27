
require("dotenv").config();

const express = require("express");
const fs = require("fs");
const users = require("./MOCK_DATA.json");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// ROUTES

app.get("/users", (req, res) => {
    const html = `
        <ul>
            ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
        </ul>
    `;
    return res.send(html);
});

app.get("/api/users", (req, res) => {
    return res.json(users);
});

// SERVER

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log("Git Practical Started");
    console.log("Feature Branch Working");
});
