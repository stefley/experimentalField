import { auth } from "@/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const DashboardPage = async () => {
    const session = await auth()

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">
                    欢迎回来！
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>用户信息</CardTitle>
                    <CardDescription>
                        您当前登录的账号信息
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">姓名:</span>
                        <span className="text-sm text-muted-foreground">{session?.user?.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">邮箱:</span>
                        <span className="text-sm text-muted-foreground">{session?.user?.email}</span>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default DashboardPage
