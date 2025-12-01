"use client"

import { useEffect, useRef } from "react"
import * as Cesium from "cesium"
import "cesium/Build/Cesium/Widgets/widgets.css"

// 设置 Cesium 静态资源的基础路径
// 注意：这里指向 public/cesium 目录
if (typeof window !== "undefined") {
    (window as any).CESIUM_BASE_URL = "/cesium"
    // 设置 Cesium Ion Token
    if (process.env.NEXT_PUBLIC_CESIUM_ION_ACCESS_TOKEN) {
        Cesium.Ion.defaultAccessToken = process.env.NEXT_PUBLIC_CESIUM_ION_ACCESS_TOKEN
        Cesium.Camera.DEFAULT_VIEW_RECTANGLE = Cesium.Rectangle.fromDegrees(108.94, 34.26, 108.94, 34.26) // 设置默认显示西安市
    }
}

export default function CesiumViewer() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!containerRef.current) return

        // 初始化 Cesium Viewer
        const viewer = new Cesium.Viewer(containerRef.current, {
            // terrainProvider: undefined, // 移除此行以启用默认地形 (Cesium World Terrain)
            baseLayerPicker: false,     // 隐藏图层选择器
            geocoder: false,            // 隐藏地理编码器
            navigationHelpButton: false, // 隐藏帮助按钮
            animation: false,           // 隐藏动画控件
            timeline: false,            // 隐藏时间轴
            fullscreenButton: false,    // 隐藏全屏按钮
            sceneModePicker: false,     // 隐藏场景模式选择器
            homeButton: false,          // 隐藏 Home 按钮
            infoBox: false,             // 隐藏信息框
            selectionIndicator: false,   // 隐藏选择指示器
            // 设置自定义基础图层 (Cesium 1.104+ 推荐使用 baseLayer 参数)
            baseLayer: new Cesium.ImageryLayer(
                new Cesium.UrlTemplateImageryProvider({
                    // 高德影像地图 URL
                    url: "https://webst{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}",
                    // 必须设置 subdomains，否则请求可能不稳定
                    subdomains: ["01", "02", "03", "04"],
                    // 最大缩放级别
                    maximumLevel: 18,
                })
            ),
        })

        // 如果你想叠加路网注记（透明层），可以再添加一层
        const labelLayer = new Cesium.ImageryLayer(
            new Cesium.UrlTemplateImageryProvider({
                // style=8 是路网和注记
                url: "https://webst{s}.is.autonavi.com/appmaptile?style=8&x={x}&y={y}&z={z}",
                subdomains: ["01", "02", "03", "04"],
            })
        );
        viewer.imageryLayers.add(labelLayer);
        // 隐藏版权信息（仅用于开发环境，生产环境请保留或购买授权）
        const creditContainer = (viewer.cesiumWidget.creditContainer as HTMLElement)
        if (creditContainer) {
            creditContainer.style.display = "none"
        }

        return () => {
            viewer.destroy()
        }
    }, [])

    return (
        <div
            ref={containerRef}
            className="w-full h-full relative"
        />
    )
}
