# Plate Editor

基于 [Plate Editor AI 示例](https://platejs.org/view/editor-ai) 移植的独立富文本编辑器项目，主要用于功能演示，也可作为轻量的本地文字编辑工具。

项目可单独开发、构建和部署，并非 Plate 官方维护项目。

在线体验：[GitHub Pages](https://susususutie.github.io/plate-editor/)

## 主要能力

- 提供标题、段落、列表、引用、代码块、表格、链接、媒体、公式等富文本编辑能力。
- 包含评论、修改建议、拖拽、快捷命令和浮动工具栏等 Plate 示例功能。
- 支持导入 Markdown 和 HTML 文件。
- 支持导出 Markdown、HTML、PDF 和 PNG 文件。
- 自动将编辑内容保存到浏览器 IndexedDB，刷新页面后可继续编辑。
- 保留 Editor AI 示例交互；当前 AI 响应由前端模拟数据生成，未连接在线模型服务。

## 技术栈

- React 19
- TypeScript
- Plate 53
- Tailwind CSS 4
- Vite+

## 目录约定

- `src/plugins/<plugin>`：单个 Plate 插件拥有的 kit、节点和工具栏入口。
- `src/editor`：编辑器装配、插件集合与跨插件共享的 Plate 代码。
- `src/components`：可脱离 Plate 独立使用的通用 UI 组件。

## 开发

```bash
# 安装依赖
vp install
# 启动开发服务器
vp dev
# 检查
vp check
# 构建
vp run build
# 本地预览
vp preview
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。也可以在仓库的 Actions 页面手动运行 `Deploy to GitHub Pages` 工作流。

## 数据保存

编辑内容保存在当前站点来源对应的浏览器 IndexedDB 中，不会自动同步到服务器。以下操作可能导致已保存内容不可用：

- 清理浏览器站点数据。
- 更换浏览器或浏览器配置文件。
- 更换部署域名或端口。

需要长期保存或跨设备使用时，应及时导出 Markdown 或其他文件格式。

## 参考来源

- [Plate Editor AI 示例](https://platejs.org/view/editor-ai)
- [Plate 官方仓库](https://github.com/udecode/plate)
