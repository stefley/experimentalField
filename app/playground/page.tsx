import React from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe } from "lucide-react"

export default function PlaygroundPage() {
    return (
        <div className="container mx-auto py-10">
            <h1 className="text-2xl font-bold mb-6">Playground</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link href="/playground/cesium" className="block transition-transform hover:scale-105">
                    <Card className="h-full cursor-pointer hover:border-primary">
                        <CardHeader>
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                <Globe className="w-6 h-6 text-primary" />
                            </div>
                            <CardTitle>Cesium 3D 地球</CardTitle>
                            <CardDescription>
                                使用 CesiumJS 构建的高性能 3D 地球可视化实验。
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-muted-foreground">
                                包含基础地球加载、控件配置等功能演示。
                            </div>
                        </CardContent>
                    </Card>
                </Link>

                {/* 占位卡片 */}
                <Card className="h-full border-dashed opacity-50">
                    <CardHeader>
                        <CardTitle className="text-muted-foreground">更多项目...</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center h-32 text-muted-foreground text-sm">
                        Coming Soon
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
