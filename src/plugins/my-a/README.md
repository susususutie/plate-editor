# My A 插件示例

该目录展示一个 Plate 插件如何按功能组织代码。目录名负责标识插件，文件名只描述职责；导出名称保留 `MyA` 前缀，确保跨目录引用时仍可直接识别所属插件。

## 文件职责

- `kit.tsx`：定义节点类型、插件选项和 transforms，并将节点组件与弹层注册到 Plate。
- `node.tsx`：渲染编辑态内联节点；点击节点时，通过 `MyAPlugin` 打开编辑弹层。
- `popup.tsx`：提供新增和编辑表单，通过 `afterEditable` 渲染，使用插件 options 保存弹层状态。
- `toolbar-button.tsx`：提供工具栏入口，调用 `MyAPlugin` 的 `openCreate` transform。

## 注册关系

`MyAKit` 由编辑器的 `EditorKit` 引入。`kit.tsx` 中的 `render.node` 注册 `MyAElement`，`render.afterEditable` 注册 `MyAPopup`。工具栏只负责触发 transform，不直接维护插件状态。

插件需要同时出现在固定工具栏和 Floating Toolbar 时，应分别提供对应的入口文件。两个入口行为相同时，可以通过导出别名复用实现，同时保留明确的导出名称。
