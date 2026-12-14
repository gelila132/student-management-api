require("dotenv").config();

const bcrypt = require("bcryptjs");
const prisma = require("../config/prisma");

async function createAdmin() {
    try {
        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            10
        );

        const admin = await prisma.user.upsert({
            where: {
                email: process.env.ADMIN_EMAIL
            },
            update: {
                role: "admin"
            },
            create: {
                name: "Administrator",
                email: process.env.ADMIN_EMAIL,
                password: hashedPassword,
                role: "admin"
            }
        });

        console.log("Admin account created successfully!");
        console.log("Email:", admin.email);
        console.log("Role:", admin.role);

    } catch (error) {
        console.log("Error creating admin:", error.message);
    } finally {
        await prisma.$disconnect();
    }
}

createAdmin();