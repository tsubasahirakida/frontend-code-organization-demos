// 描画(コンポーネント関数の呼び出し)のたびに1行出す。scripts/renders.mjs が数える
export function countRender(name: string) {
  console.log(`render:${name}`)
}
