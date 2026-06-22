# React Seed

面向中后台系统的 React 种子工程。项目参考同目录下 Vue 种子工程的能力模型实现，提供登录鉴权、动态菜单、权限控制、主题切换、国际化、HTTP 请求封装、工程规范和自动化校验，适合作为管理后台、业务运营平台、数据看板等项目的起点。

## 技术栈

| 分类     | 技术选型                      |
| -------- | ----------------------------- |
| 构建工具 | Vite                          |
| UI 框架  | React + TypeScript            |
| 组件库   | Ant Design                    |
| 路由     | React Router                  |
| 状态管理 | Zustand                       |
| 国际化   | i18next + react-i18next       |
| HTTP     | Axios                         |
| 样式     | SCSS + CSS Variables          |
| 测试     | Vitest + jsdom                |
| 质量工具 | ESLint + Prettier + Stylelint |
| CI       | GitHub Actions + Dependabot   |
| 部署     | Docker + Nginx                |

## 功能特性

- 完整登录流程：内置演示账号、token 持久化、会话恢复和退出登录。
- 路由权限控制：支持公开页面、登录保护、角色校验、权限码校验、403 和 404。
- 动态导航菜单：根据登录用户返回的菜单、角色和权限生成侧边栏。
- 国际化能力：内置 `zh-CN` 和 `en-US`，支持运行时切换和本地持久化。
- 主题系统：内置浅色、深色、青绿三套主题，联动 CSS 变量和 Ant Design token。
- HTTP 基础设施：统一 token 注入、业务响应码校验、401 刷新重放、请求重试和错误处理。
- 示例业务模块：Dashboard 和 Settings 展示模块化路由、页面、服务和权限控制方式。
- 页面基础设施：提供面包屑、权限组件、加载态、空状态、错误态和 Error Boundary。
- 工程化闭环：提供类型检查、代码规范、样式规范、单元测试、覆盖率门禁和 CI 脚本。
- 生产部署模板：内置 Docker 多阶段构建和 Nginx SPA 配置。

## 快速开始

```bash
npm install
npm run dev
```

启动后访问本地服务地址，Vite 默认使用 `5173` 端口；如果端口被占用，会自动切换到下一个可用端口。

建议使用 `.nvmrc` 指定的 Node.js 版本：

```bash
nvm use
```

默认演示账号：

```text
username: admin
password: admin123
```

## 环境变量

项目提供 `.env.example`、`.env.development`、`.env.test` 和 `.env.production`。

| 变量                | 说明                   | 默认示例 |
| ------------------- | ---------------------- | -------- |
| `VITE_API_BASE_URL` | API 基础路径           | `/api`   |
| `VITE_API_TIMEOUT`  | 请求超时时间，单位毫秒 | `10000`  |

新增环境变量时，请同步更新 `src/types/env.d.ts`，确保 TypeScript 能正确识别。

## 目录结构

```text
src
├── app                 # 应用级 Provider、路由声明、路由守卫
├── components          # 通用组件
├── constants           # 全局常量、路由名、权限码、主题配置
├── hooks               # 业务 hooks
├── layouts             # 页面布局
├── locales             # 国际化资源和 i18n 初始化
├── modules             # 业务模块，按领域组织页面和路由
├── services            # API、HTTP 客户端和数据服务
├── stores              # Zustand 全局状态
├── styles              # 全局样式、主题变量、reset
├── test                # 测试环境配置
├── types               # 全局类型定义
├── utils               # 通用工具函数
└── views               # 登录、403、404 等基础页面
```

## 常用脚本

| 命令                    | 说明                   |
| ----------------------- | ---------------------- |
| `npm run dev`           | 启动开发服务           |
| `npm run build`         | 类型检查并构建生产产物 |
| `npm run preview`       | 本地预览生产构建       |
| `npm run typecheck`     | TypeScript 类型检查    |
| `npm run audit`         | 依赖安全审计           |
| `npm run lint`          | ESLint 检查            |
| `npm run lint:fix`      | 自动修复 ESLint 问题   |
| `npm run stylelint`     | SCSS/CSS 样式检查      |
| `npm run stylelint:fix` | 自动修复样式规范问题   |
| `npm run format`        | Prettier 格式化        |
| `npm run format:check`  | 检查格式化状态         |
| `npm run test`          | 运行单元测试           |
| `npm run test:watch`    | 监听模式运行测试       |
| `npm run coverage`      | 生成测试覆盖率         |
| `npm run ci`            | 执行完整质量门禁       |

## 开发约定

### 新增业务模块

推荐按 `src/modules/<module-name>` 组织业务功能：

```text
src/modules/example
├── route.tsx
└── views
    └── ExampleView.tsx
```

新增模块后，在 `src/modules/index.ts` 中注册路由。路由元信息支持：

- `requiresAuth`：是否需要登录。
- `roles`：允许访问的角色列表。
- `permissions`：允许访问的权限码列表。
- `titleKey`：页面标题和菜单文案的国际化 key。
- `icon`：菜单图标标识。

### 权限配置

权限码统一维护在 `src/constants/permission.ts`，用户权限来自 `src/services/auth.ts` 的登录模拟数据。实际接入后可替换为后端返回的用户、角色、权限和菜单数据。

组件内权限判断使用：

```tsx
const { hasPermission } = usePermission()
```

页面 JSX 内推荐使用权限组件：

```tsx
<PermissionGuard permission="settings:update">
  <Button type="primary">Submit</Button>
</PermissionGuard>
```

`PermissionGuard` 支持 `permission`、`permissions`、`roles` 和 `fallback`，适合控制按钮、区块和局部功能。

### 页面状态

通用页面状态组件位于 `src/components/states`：

- `PageLoading`：页面或路由加载态。
- `EmptyState`：列表、卡片区和查询结果为空。
- `PageError`：页面级错误提示和重试。

应用根部已接入 `ErrorBoundary`，用于兜底捕获 React 渲染阶段异常。

### 国际化

语言包位于：

- `src/locales/zh-CN.ts`
- `src/locales/en-US.ts`

新增文案时保持两个语言包 key 一致。语言切换状态由 `src/stores/app.ts` 管理，并持久化到 `localStorage`。

### 主题

主题名称维护在 `src/constants/theme.ts`，全局 CSS 变量位于 `src/styles/themes.scss`，Ant Design token 映射位于 `src/utils/theme.ts`。

新增主题时需要同步更新：

- `THEME_NAMES`
- `THEME_PRIMARY_COLORS`
- `src/styles/themes.scss`
- `src/utils/theme.ts`

### HTTP 请求

统一请求入口为 `src/services/http.ts`：

```ts
const data = await request<TData>('/api/example', {
  method: 'GET',
  retry: 1,
  permission: 'dashboard:view'
})
```

默认处理能力包括：

- 自动注入 `Authorization`。
- 非成功业务码抛出 `HttpError`。
- 401 或指定未授权业务码触发 refresh token。
- refresh 成功后自动重放原请求。
- 可配置请求重试和统一错误处理。

## 质量门禁

提交前建议运行：

```bash
npm run ci
```

该命令会依次执行格式检查、ESLint、Stylelint、覆盖率测试和生产构建。CI 工作流位于 `.github/workflows/ci.yml`。

覆盖率阈值在 `vite.config.ts` 中配置，当前采用适合种子工程起步的保守阈值；真实业务项目建议随着核心模块完善逐步提高。

依赖更新由 `.github/dependabot.yml` 管理，默认每周检查 npm 依赖和 GitHub Actions 版本。依赖安全审计可执行：

```bash
npm run audit
```

## 生产构建

```bash
npm run build
npm run preview
```

构建产物输出到 `dist`。由于 Ant Design 体积较大，生产构建可能出现 chunk size 提示；这不影响构建成功，可在业务规模扩大后通过按需拆包或 `manualChunks` 优化。

当前 Vite 配置已将 React、Ant Design、i18n、HTTP 和状态管理拆分为独立 chunk，便于浏览器缓存和后续体积分析。

## Docker 部署

项目提供 Docker 多阶段构建模板：

```bash
docker build -t react-seed .
docker run --rm -p 8080:80 react-seed
```

Nginx 配置位于 `deploy/nginx.conf`，已包含：

- SPA history fallback。
- 静态资源长期缓存。
- 基础安全响应头。
- `/healthz` 健康检查端点。
