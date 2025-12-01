"use server"

import * as z from "zod"
import bcrypt from "bcryptjs"
import { db } from "@/lib/db"
import { RegisterSchema } from "@/lib/validations/auth"

export const register = async (values: z.infer<typeof RegisterSchema>) => {
    const validatedFields = RegisterSchema.safeParse(values)

    if (!validatedFields.success) {
        return { error: "Invalid fields!" }
    }

    const { email, username, password, name } = validatedFields.data
    const hashedPassword = await bcrypt.hash(password, 10)

    const existingEmail = await db.user.findUnique({
        where: {
            email,
        },
    })

    if (existingEmail) {
        return { error: "Email already in use!" }
    }

    const existingUsername = await db.user.findUnique({
        where: {
            username,
        },
    })

    if (existingUsername) {
        return { error: "Username already taken!" }
    }

    await db.user.create({
        data: {
            name,
            email,
            username,
            password: hashedPassword,
        },
    })

    return { success: "User created!" }
}
