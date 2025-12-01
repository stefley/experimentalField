/**
 * 测试客户端密码哈希功能
 * 
 * 运行此脚本验证 SHA-256 哈希是否正常工作
 */

import { hashPassword } from './lib/crypto-utils'

async function testPasswordHashing() {
    console.log('🔐 测试客户端密码哈希功能\n')

    const testPasswords = [
        'password123',
        'Test@123',
        'MySecurePassword!',
    ]

    for (const password of testPasswords) {
        console.log(`原始密码: ${password}`)
        const hash = await hashPassword(password)
        console.log(`SHA-256 哈希: ${hash}`)
        console.log(`哈希长度: ${hash.length} 字符`)
        console.log(`格式验证: ${/^[a-f0-9]{64}$/.test(hash) ? '✅ 通过' : '❌ 失败'}`)
        console.log('---')
    }

    // 验证相同密码产生相同哈希
    console.log('\n验证一致性:')
    const password = 'TestPassword123'
    const hash1 = await hashPassword(password)
    const hash2 = await hashPassword(password)
    console.log(`密码: ${password}`)
    console.log(`哈希1: ${hash1}`)
    console.log(`哈希2: ${hash2}`)
    console.log(`一致性: ${hash1 === hash2 ? '✅ 通过' : '❌ 失败'}`)
}

testPasswordHashing().catch(console.error)
