// 无头代理适配口：父插件「无头代理」扫到这份文件，就把这家当成一个可用的无头代理。
// 约定：从本文件导出 status()，返回这家自己的状态（父插件会在外面补 in_flight / last）。
// 拆库时把这份文件连同兄弟姐妹一起搬走即可，相对路径不变。
// codex 的可执行文件路径和在跑进程都在子插件自己的闭包里，这里只给父插件一个能看的门：
// 台账（in_flight / last）由父插件补，详细状态打开 codex 自己的页面。
export async function status(): Promise<any> {
  return { ok: true, note: "可执行文件与在跑进程看 codex 页面。" };
}
