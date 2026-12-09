
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "users.json");

// Load users from JSON file
const users = JSON.parse(
    fs.readFileSync(filePath, "utf8")
);

// Save users to JSON file
const saveUsers = () => {
    fs.writeFileSync(
        filePath,
        JSON.stringify(users, null, 4)
    );
};

// Export users and saveUsers function
module.exports = users;
module.exports.saveUsers = saveUsers;
