import bcrypt from "bcrypt";
import prisma from "../config/prisma.js";

export const registerUser = async ({ name, email, password }) => {
  // 1. Normalize the email
  const normalizedEmail = email.trim().toLowerCase();

  // 2. Check whether the email is already registered
  const existingUser = await prisma.user.findUnique({
    where: {
      email: normalizedEmail,
    },
  });

  if (existingUser) {
    const error = new Error("An account with this email already exists.");
    error.statusCode = 409;
    throw error;
  }

  // 3. Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);

  // 4. Create the user in the database
  const user = await prisma.user.create({
    data: {
      name,
      email: normalizedEmail,
      password: hashedPassword,
    },

    // Only return safe user information
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  return user;
};