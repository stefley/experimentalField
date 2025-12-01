"use client"

import { Button } from "@/components/ui/button"
import { logout } from "@/actions/logout"

export const UserButton = () => {
    const onClick = () => {
        logout()
    }

    return (
        <Button onClick={onClick} variant="outline" size="sm">
            退出登录
        </Button>
    )
}
