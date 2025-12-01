import { MainNav } from "@/components/main-nav"
import { UserButton } from "@/components/user-button"

const DashboardLayout = async ({
    children,
}: {
    children: React.ReactNode
}) => {
    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-40 border-b bg-background">
                <div className="container flex h-16 items-center justify-between py-4">
                    <MainNav />
                    <UserButton />
                </div>
            </header>
            <main className="flex-1">
                <div className="container py-6">
                    {children}
                </div>
            </main>
        </div>
    )
}

export default DashboardLayout
