# 文档

基于 VitePress 创建的文档站点，包含项目文档与组件文档。

## 运行

安装：

```bash
npm install
```

启动：

```bash
npm run docs:dev
```

构建：

```bash
npm run docs:build
```

部署：GitHub Pages（`.github/workflows/deploy.yml`）。

## 组件文档是生成物

`docs/components/simple-ui/**`、`docs/components/simple-cesium/**`、`docs/public/simple/**`、`docs/public/cesium/**`、`docs/public/map/**`、`docs/public/model/**`、`docs/public/behavior-lib/**` 都由 `jy` 仓库同步而来：

```bash
# 在 jy/components 目录执行
pnpm build          # 组件有改动时
pnpm sync:docs      # 同步产物 + 文档正文 + demo + 静态资源
```

同步清单见 `docs/components/.sync-manifest.json`（含源仓库 commit）。**不要在 docs 仓库里手改这些目录**，下次同步会被覆盖。

- 组件正文 / demo 的源文件：`jy/components/simple-*/docs/**`
- 项目文档的源文件：`docs/projects/**`（本仓库内维护）
- 组件侧边栏读取同步来的 `docs/components/simple-ui/sidebar.json`，和组件仓库本地文档保持一致；改侧边栏请改 `jy/components/simple-ui/docs/.vitepress/sidebar.json`
- `@simple/ui` 的 optional 子入口样式（`optional/*.css`）在 `.vitepress/theme/index.ts` 里显式引入，否则 bpmn / form-design 等页面会缺样式
