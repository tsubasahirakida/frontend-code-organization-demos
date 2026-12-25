// 比較の基準。ボタンに何もスタイルを付けない
export default function Page() {
  return (
    <main>
      <button type="button">保存</button>
      <button type="button">キャンセル</button>
      <button type="button" disabled>
        保存中
      </button>
      <button type="button" disabled>
        使えない
      </button>
      <div>タスクのカード</div>
      <div>件数の箱</div>
    </main>
  )
}
