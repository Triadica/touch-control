
Touch Control
----

> for Quatrefoil [calcit-js](https://github.com/calcit-lang/calcit). This lib targets Chrome mobile.

Demo http://r.tiye.me/Quatrefoil-GL/touch-control/ .

Browse `calcit.cirru` online in <a href="https://repo.calcit-lang.org/calcit-viewer/?repo=Triadica/touch-control" target="_blank" rel="noopener noreferrer">Calcit Viewer</a>.

### 使用者影响

当前源码（0.0.68）配对 Calcit 和 `@calcit/procs` **0.79.0** 与 `calcit-lang/js-ffi` **0.2.55**；请配对安装后重新生成 JS。控制接口和键盘行为保持不变。开发热更新继续通过 bottom-tip 显示成功或编译错误。

### Usages

Run these commands in a browser entry:

```cirru.no-check
; "renders to body"
touch-control.core/render-control!

; "where you can get states"
println touch-control.core/*control-states

; create looper
touch-control.core/start-control-loop! 300 $ fn (elapsed states delta)

; clear loop on reload
touch-control.core/clear-control-loop!

; alias of clearing and createing
touch-control.core/replace-control-loop! 300 $ fn (elapsed states delta)
```

The callback receives a typed `ControlState` and `ControlDelta`. Their movement fields
contain two numbers:

```cirru
let
    move $ assert-type ([] 0 0) (Tuple Number Number)
    delta $ touch-control.core/ControlDelta :left-move move :right-move move
  assert= move $ :left-move delta
```

To load styles:

```bash
npm i @quamolit/touch-control
```

```css
@import url("@quamolit/touch-control/style/touch-control.css");
```

### Workflow

https://github.com/calcit-lang/respo-calcit-workflow

### Compatibility and validation

已发布的 **0.0.55** 配对正式 Calcit / `@calcit/procs` 0.61.0 和 JS FFI 0.2.37；0.0.56 的配对版本见上方“使用者影响”；请在对应 Git tag 发布后使用。已发布的 0.0.54 配对 Calcit 0.60.1，0.0.53 配对 Calcit 0.58.2，0.0.52 配对 Calcit 0.57.0，0.0.51 配对 Calcit 0.53.0，0.0.48 配对 Calcit 0.49.0，0.0.47 配对 Calcit 0.46.0 和 JS FFI 0.2.26。公开控制接口和键盘行为不变。

候选 **0.0.43** 使用正式 Calcit / `@calcit/procs` 0.44.0 和 JS FFI 0.2.19。使用 Calcit 0.37.0 的项目可继续使用 Touch Control 0.0.39。升级工具链后重新生成 JS。

`ControlState` 的 `:left-move`、`:left-prev`、`:right-move`、`:right-prev`，以及
`ControlDelta` 的 `:left-move`、`:right-move`，从 `List Number` 收紧为
`Tuple Number Number`。运行时仍是两个数字组成的列表。直接构造这两个结构时，
位移字段需要满足定长元组检查。PointerEventHost、控制回调、按钮、Shift、方向盘和循环清理行为沿用。

Validate the
exact toolchain, Snapshot, public types, unit behavior, and production
bundle with:

```bash
caps --strict --ci
yarn install --immutable
caps verify --toolchain
calcit calcit.cirru edit format
calcit calcit.cirru fix --workflow strict --verify --format json > /tmp/touch-control-strict.json
jq -e '.data.workflow.status == "passed" and (.diagnostics | length == 0)' /tmp/touch-control-strict.json
calcit calcit.cirru --check-only --all-defs
calcit calcit.cirru test --tag unit --require-match --summary-only --format json
yarn build
```

`yarn dev` 启动演示，另一个终端运行 `yarn watch` 监听 Calcit；`yarn release`
仅为构建别名，不发布模块。只维护 `calcit.cirru` / `deps.cirru`，不提交 `js-out/`。

生产前端通过 `VITE_BASE_URL=https://cos-sh.tiye.me/Triadica/touch-control/` 构建，
COS action 的 `public-base-url` 提供内置内容校验，不增加额外上传验证脚本。
配置 `COS_BUCKET`、`COS_SECRET_ID`、`COS_SECRET_KEY` 和原 `rsync_private_key`。
原服务器目录和固定 SSH 主机密钥校验保持不变；PR 不上传 COS 或部署服务器，只保留 7 天的 `dist` / `js-out` 构建 artifact，用于 Demo 和公开 API 交互验收，不包含凭据，也不将生成文件提交到 Git。
生产任务开始上传前检查 main revision，随后串行完成该 revision 的 COS 和服务器部署；
期间新提交排队，不中途取消，也不承诺与 main 原子同步。

### License

MIT
