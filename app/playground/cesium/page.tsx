"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

// 动态导入 CesiumViewer，禁用 SSR
const CesiumViewer = dynamic(() => import("@/components/cesium-viewer"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground">
            Loading Cesium...
        </div>
    ),
})

export default function CesiumPage() {
    return (
        <div className="w-full h-screen flex flex-col">
            <header className="h-14 border-b flex items-center px-4 bg-background z-10">
                <Button variant="ghost" size="sm" asChild className="mr-4">
                    <Link href="/playground">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Playground
                    </Link>
                </Button>
                <h1 className="font-semibold">Cesium Experiment</h1>
            </header>
            <main className="flex-1 relative overflow-hidden">
                <CesiumViewer />
            </main>
        </div>
    )
}
