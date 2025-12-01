/**
 * 客户端密码哈希工具函数
 * 使用 Web Crypto API 对密码进行 SHA-256 哈希
 */

/**
 * 将 ArrayBuffer 转换为十六进制字符串
 */
function bufferToHex(buffer: ArrayBuffer): string {
    const byteArray = new Uint8Array(buffer)
    const hexCodes = Array.from(byteArray).map(byte => {
        const hex = byte.toString(16)
        return hex.padStart(2, '0')
    })
    return hexCodes.join('')
}

/**
 * 使用 SHA-256 对密码进行哈希
 * @param password - 原始密码
 * @returns 64 字符的十六进制哈希字符串
 */
export async function hashPassword(password: string): Promise<string> {
    // 将密码转换为 Uint8Array
    const encoder = new TextEncoder()
    const data = encoder.encode(password)

    // 使用 Web Crypto API 进行 SHA-256 哈希
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)

    // 转换为十六进制字符串
    return bufferToHex(hashBuffer)
}
