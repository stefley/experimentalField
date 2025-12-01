import { z } from "zod"

// 客户端表单验证 schema（用于用户输入验证）
export const LoginFormSchema = z.object({
    identifier: z.string().min(1, {
        message: "Username or email is required",
    }),
    password: z.string().min(6, {
        message: "Password must be at least 6 characters",
    }),
})

export const RegisterFormSchema = z.object({
    email: z.string().email({
        message: "Email is required",
    }),
    username: z.string()
        .min(3, {
            message: "Username must be at least 3 characters",
        })
        .max(20, {
            message: "Username must be at most 20 characters",
        })
        .regex(/^[a-zA-Z0-9_]+$/, {
            message: "Username can only contain letters, numbers, and underscores",
        }),
    password: z.string().min(6, {
        message: "Password must be at least 6 characters",
    }),
    name: z.string().min(1, {
        message: "Name is required",
    }),
})

// 服务器端验证 schema（验证哈希后的密码）
export const LoginSchema = z.object({
    identifier: z.string().min(1, {
        message: "Username or email is required",
    }),
    password: z.string().length(64, {
        message: "Invalid password format",
    }).regex(/^[a-f0-9]{64}$/, {
        message: "Invalid password hash",
    }),
})

export const RegisterSchema = z.object({
    email: z.string().email({
        message: "Email is required",
    }),
    username: z.string()
        .min(3, {
            message: "Username must be at least 3 characters",
        })
        .max(20, {
            message: "Username must be at most 20 characters",
        })
        .regex(/^[a-zA-Z0-9_]+$/, {
            message: "Username can only contain letters, numbers, and underscores",
        }),
    password: z.string().length(64, {
        message: "Invalid password format",
    }).regex(/^[a-f0-9]{64}$/, {
        message: "Invalid password hash",
    }),
    name: z.string().min(1, {
        message: "Name is required",
    }),
})
