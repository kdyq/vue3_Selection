# 发布检查清单

## 发布前

- [ ] 记录版本号、变更范围、负责人和回滚负责人。
- [ ] 确认生产密钥由环境变量或密钥服务注入，未进入构建产物、日志或仓库。
- [ ] 备份 MySQL，并完成一次可恢复性抽查。
- [ ] 审阅 Alembic 当前 head、待执行 SQL 和 downgrade；禁止跨版本跳过。
- [ ] 运行 `scripts\quality_gate.ps1`，保存 Ruff、pytest、Vitest、ESLint、build、schema audit、smoke、E2E 和性能报告。
- [ ] 确认 `reports/orphan_images_*.json` 为 dry-run，未误删业务图片。
- [ ] 核对构建报告中首屏不包含 `dashboard-charts`，性能指标无未解释回退。

## 发布

- [ ] 先执行数据库备份，再执行 Alembic upgrade。
- [ ] 发布 FastAPI，验证 `/health` 与 `/ready`。
- [ ] 发布前端静态资源，验证登录、权限、品牌读取、SKU 编辑、个人资料、大屏和审计。
- [ ] 通过 `X-Request-ID` 完成一次前端错误到后端日志的关联检查。

## 发布后

- [ ] 检查慢请求、错误类型、连接池和业务码异常。
- [ ] 核查数据库无测试命名、活跃测试会话或认证关系孤儿。
- [ ] 保存版本说明和全部验收报告。

## 回滚

1. 停止新流量和写操作。
2. 回滚前端静态构建。
3. 回滚 FastAPI 应用与观测配置。
4. 仅在数据兼容性确认后执行 Alembic downgrade；否则以前向修复为主。
5. 必要时从已验证备份恢复，并再次运行 schema audit、smoke 和核心 E2E。
