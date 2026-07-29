# Vue Selection 运营平台

Vue 3 + TypeScript + Vite + Element Plus + Pinia 管理后台。当前功能包含 v2 登录/刷新/登出、动态路由与按钮权限、服务端 RBAC、用户/角色/菜单 ACL、品牌/属性/SPU/SKU、个人资料、操作审计和真实/演示来源明确的数据大屏。

## 1. 环境准备

```powershell
Set-Location D:\python\full-stack\Frontend\Vue_selection
pnpm install --frozen-lockfile
Copy-Item .env.example .env.development
```

开发环境将 `VITE_SERVE` 设置为本机 FastAPI，例如 `http://127.0.0.1:10086`。生产构建不能写死本机地址；由部署环境注入真实 API 地址或使用同源 `/api` 反向代理。`.env.example` 不包含真实密钥。

推荐启动顺序：

1. 启动 MySQL80，确认 3306。
2. 在后端执行 `alembic upgrade head`。
3. 启动 FastAPI 单 worker，并确认 `/health` 和 `/ready`。
4. 启动前端：

```powershell
pnpm dev
```

## 2. 核心边界

- 认证使用 v2 access/refresh Token；请求头仍为兼容的 `Token`。
- 业务成功仅为业务码 200；206 自动刷新一次，209 重新同步权限。
- 前端动态路由和 `v-has` 只负责体验，真正权限由 FastAPI 每请求校验。
- 图片限 JPEG/PNG/GIF/WebP、4 MiB，并由后端进行魔数、MIME、扩展名、随机命名和原子写入。
- Dashboard 路由懒加载，ECharts 使用 core 按需注册；首屏不加载 `dashboard-charts`。
- 错误提示带后端 `X-Request-ID` 短引用；默认 reporter 只触发本地 `selection:error` 浏览器事件，不向外部平台发送数据。

## 3. 分层测试

不依赖 MySQL：

```powershell
pnpm typecheck
pnpm test
pnpm exec eslint . --quiet
pnpm build
node scripts\report-build.mjs dist reports\build_stage6_after.json
```

MySQL、FastAPI 与 Chrome 可用时：

```powershell
tests\run_stage6_acceptance.ps1
```

Playwright 覆盖登录/登出、动态菜单、商品读取、SKU 编辑恢复、个人资料恢复、审计、大屏、Token 自动刷新，以及 Dashboard 失败降级。测试服务使用 10087/5173 并在 `finally` 回收，不停止用户已有的 10086。

完整前后端质量门：

```powershell
scripts\quality_gate.ps1
```

`-UnitOnly` 可在数据库不可用时只运行后端 unit + 全部前端静态门禁；完整发布必须运行无参数版本。CI 调用同一脚本。

## 4. 构建与性能

优化证据：

- `reports/build_stage6_before.json`
- `reports/build_stage6_after.json`
- `reports/performance_stage6_before.json`
- 后端 `reports/performance_stage6_after.json`

构建报告记录总 JS/CSS、最大 chunk 和 `dashboard-charts`。接口报告记录关键 API 的 p50/p95、最大 SQL 数、连接池状态和 EXPLAIN。只能比较同机、同库、同样本数结果。

## 5. 故障排查

- 登录或列表失败：先检查 FastAPI `/ready`，再检查 MySQL80 和 3306。
- 页面提示请求 ID：在后端 JSON 日志中搜索同一 `request_id`。
- 206：access/refresh 会话失效；重新登录。
- 209：权限已撤销或缺少服务端 RBAC 权限。
- Dashboard 显示重试状态：检查 `/admin/dashboard/overview` 和关联请求 ID。
- 构建出现大 chunk：运行 build report，确认首屏未加载 `dashboard-charts`；不要只提高 warning 阈值。
- Vite 环境变量改变后必须完全重启开发进程。

## 6. 发布

发布前按照 [发布检查清单](docs/release-checklist.md) 完成数据库备份、Alembic、schema audit、全部测试、构建、smoke/E2E、性能比较和回滚演练。版本说明使用 [模板](docs/release-notes-template.md)。

本地 Windows 运行方式是验收基准。Docker Compose、Nginx 或外部监控平台目前不是必需依赖，也不应在未经真实部署验证时被视为受支持路径。
