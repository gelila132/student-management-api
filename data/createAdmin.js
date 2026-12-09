
const bcrypt = require("bcryptjs");
const users = require("./users");

const createAdmin = async () => {
    const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
        throw new Error("Admin email and password are missing from .env");
    }

    const existingAdmin = users.find(
        user => user.email === adminEmail
    );

    if (existingAdmin) {
        return;
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    users.push({
        id: users.length > 0
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
        name: "Administrator",
        email: adminEmail,
        password: hashedPassword,
        role: "admin"
    });
    users.saveUsers();

    console.log("Admin account created successfully");
};

module.exports = createAdmin;
