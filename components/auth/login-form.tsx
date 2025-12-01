"use client"

import * as z from "zod"
import { useForm } from "react-hook-form"
import { useState, useTransition } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginFormSchema } from "@/lib/validations/auth"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { login } from "@/actions/login"

export const LoginForm = () => {
    const [error, setError] = useState<string | undefined>("")
    const [success, setSuccess] = useState<string | undefined>("")
    const [isPending, startTransition] = useTransition()

    const form = useForm<z.infer<typeof LoginFormSchema>>({
        resolver: zodResolver(LoginFormSchema),
        defaultValues: {
            identifier: "",
            password: "",
        },
    })

    const onSubmit = async (values: z.infer<typeof LoginFormSchema>) => {
        setError("")
        setSuccess("")

        startTransition(async () => {
            // 客户端哈希密码
            const { hashPassword } = await import("@/lib/crypto-utils")
            const hashedPassword = await hashPassword(values.password)

            login({ ...values, password: hashedPassword })
                .then((data) => {
                    if (data?.error) {
                        setError(data.error)
                    }
                })
        })
    }

    return (
        <Card className="w-[400px] shadow-md">
            <CardHeader>
                <CardTitle className="text-2xl text-center">欢迎回来</CardTitle>
                <CardDescription className="text-center">
                    请输入您的账号密码登录
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-4">
                            <FormField
                                control={form.control}
                                name="identifier"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>用户名或邮箱</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                disabled={isPending}
                                                placeholder="johndoe 或 john@example.com"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>密码</FormLabel>
                                        <FormControl>
                                            <Input
                                                {...field}
                                                disabled={isPending}
                                                placeholder="******"
                                                type="password"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        {error && (
                            <div className="bg-destructive/15 p-3 rounded-md flex items-center gap-x-2 text-sm text-destructive">
                                <p>{error}</p>
                            </div>
                        )}
                        <Button disabled={isPending} type="submit" className="w-full">
                            登录
                        </Button>
                    </form>
                </Form>
            </CardContent>
            <CardFooter className="flex justify-center">
                <Button variant="link" asChild>
                    <Link href="/register">
                        还没有账号？去注册
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    )
}
