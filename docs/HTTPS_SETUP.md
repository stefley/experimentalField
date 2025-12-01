# HTTPS 配置指南

本指南提供了为开发和生产环境配置 HTTPS 的详细步骤。

## 为什么需要 HTTPS？

虽然我们已经实施了客户端密码哈希，但 **HTTPS 仍然是必需的**：

- ✅ 加密所有传输数据（不仅是密码）
- ✅ 防止中间人攻击
- ✅ 防止重放攻击
- ✅ 保护会话令牌和其他敏感信息

> **重要**：客户端哈希只是额外的安全层，不能替代 HTTPS！

---

## 开发环境 HTTPS 配置

### 选项 1：使用 mkcert（推荐）

mkcert 是一个简单的工具，可以生成本地信任的开发证书。

#### 步骤 1：安装 mkcert

**Linux (Ubuntu/Debian):**
```bash
sudo apt install libnss3-tools
wget -O mkcert https://github.com/FiloSottile/mkcert/releases/download/v1.4.4/mkcert-v1.4.4-linux-amd64
chmod +x mkcert
sudo mv mkcert /usr/local/bin/
```

**macOS:**
```bash
brew install mkcert
brew install nss # 如果使用 Firefox
```

**Windows:**
```powershell
choco install mkcert
```

#### 步骤 2：安装本地 CA

```bash
mkcert -install
```

这会在您的系统中安装一个本地证书颁发机构。

#### 步骤 3：生成证书

在项目根目录运行：

```bash
cd /home/zyq/code/my-app
mkcert localhost 127.0.0.1 ::1
```

这会生成两个文件：
- `localhost+2.pem` (证书)
- `localhost+2-key.pem` (私钥)

#### 步骤 4：创建 HTTPS 服务器

创建 `server.js` 文件：

```javascript
const { createServer } = require('https')
const { parse } = require('url')
const next = require('next')
const fs = require('fs')

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = 3000

const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

const httpsOptions = {
  key: fs.readFileSync('./localhost+2-key.pem'),
  cert: fs.readFileSync('./localhost+2.pem'),
}

app.prepare().then(() => {
  createServer(httpsOptions, async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true)
      await handle(req, res, parsedUrl)
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  })
    .once('error', (err) => {
      console.error(err)
      process.exit(1)
    })
    .listen(port, () => {
      console.log(\`> Ready on https://\${hostname}:\${port}\`)
    })
})
```

#### 步骤 5：更新 package.json

```json
{
  "scripts": {
    "dev": "node server.js",
    "dev:http": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

#### 步骤 6：添加证书到 .gitignore

```bash
echo "localhost+2.pem" >> .gitignore
echo "localhost+2-key.pem" >> .gitignore
echo "server.js" >> .gitignore
```

#### 步骤 7：启动服务器

```bash
pnpm run dev
```

现在访问 `https://localhost:3000`

---

### 选项 2：接受 HTTP（仅开发环境）

如果您只在本地开发，可以接受开发环境使用 HTTP。

**优点**：
- 无需额外配置
- 开发体验简单

**缺点**：
- 开发环境不安全
- 无法完全模拟生产环境

**适用场景**：
- 个人项目
- 仅本地访问
- 快速原型开发

---

## 生产环境 HTTPS 配置

### Vercel（推荐，自动 HTTPS）

Vercel 会自动为所有部署配置 HTTPS。

#### 部署步骤：

1. **安装 Vercel CLI**：
```bash
npm i -g vercel
```

2. **登录**：
```bash
vercel login
```

3. **部署**：
```bash
vercel
```

4. **生产部署**：
```bash
vercel --prod
```

Vercel 会自动：
- ✅ 配置 SSL 证书
- ✅ 强制 HTTPS
- ✅ 自动续期证书
- ✅ 配置 CDN

---

### Netlify（自动 HTTPS）

1. 连接 Git 仓库
2. 配置构建设置：
   - Build command: `pnpm build`
   - Publish directory: `.next`
3. 部署

Netlify 会自动配置 HTTPS。

---

### 自建服务器（使用 Let's Encrypt）

#### 使用 Certbot

1. **安装 Certbot**：
```bash
sudo apt update
sudo apt install certbot python3-certbot-nginx
```

2. **获取证书**：
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

3. **自动续期**：
```bash
sudo certbot renew --dry-run
```

4. **配置 Nginx**：
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# HTTP 重定向到 HTTPS
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}
```

---

## 验证 HTTPS 配置

### 浏览器检查

1. 访问您的应用
2. 检查地址栏中的锁图标 🔒
3. 点击锁图标查看证书详情

### 使用 SSL Labs

访问 [SSL Labs](https://www.ssllabs.com/ssltest/) 测试您的 HTTPS 配置（仅适用于公开可访问的网站）。

### 使用 curl

```bash
curl -I https://localhost:3000
```

应该看到：
```
HTTP/2 200
```

---

## 强制 HTTPS

### Next.js 中间件方式

创建或修改 `middleware.ts`：

```typescript
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // 仅在生产环境强制 HTTPS
  if (process.env.NODE_ENV === 'production') {
    const protocol = request.headers.get('x-forwarded-proto')
    
    if (protocol !== 'https') {
      return NextResponse.redirect(
        \`https://\${request.headers.get('host')}\${request.nextUrl.pathname}\`,
        301
      )
    }
  }
  
  return NextResponse.next()
}
```

### 使用 next.config.js

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

---

## 常见问题

### Q: 开发环境必须使用 HTTPS 吗？

A: 不是必需的，但强烈推荐。使用 mkcert 配置很简单，可以让开发环境更接近生产环境。

### Q: 证书过期了怎么办？

A: 
- **mkcert**：证书有效期很长，如果过期重新生成即可
- **Let's Encrypt**：Certbot 会自动续期
- **Vercel/Netlify**：自动管理，无需担心

### Q: 可以使用自签名证书吗？

A: 可以，但浏览器会显示警告。推荐使用 mkcert，它会在本地信任证书。

### Q: 生产环境 HTTPS 配置失败怎么办？

A: 
1. 检查域名 DNS 配置
2. 确保防火墙开放 443 端口
3. 查看服务器日志
4. 使用 Vercel 等平台可以避免这些问题

---

## 下一步

1. ✅ 选择适合您的 HTTPS 配置方案
2. ✅ 配置开发环境（可选）
3. ✅ 配置生产环境（必需）
4. ✅ 测试密码哈希功能
5. ✅ 验证 HTTPS 正常工作

---

## 安全检查清单

- [ ] 生产环境已配置 HTTPS
- [ ] 证书有效且未过期
- [ ] 强制 HTTP 重定向到 HTTPS
- [ ] 配置了 HSTS 头部
- [ ] 密码在传输时已哈希
- [ ] 数据库中密码已加密存储
