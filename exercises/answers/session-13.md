# #13 演習 解答・解説（講師用）

演習：`exercises/session-13`

> 解答は `session-13` の外に置いているので、StackBlitz で演習を開いたときのファイル一覧には表示されない。

---

## 演習1：ログの順番を予想する

**答え**：`A → E → D → C → B`

| ログ | 理由 |
|---|---|
| A | 普通の処理なので、すぐに実行される |
| E | `setTimeout` と `Promise.then` は「予約」するだけ。予約した処理より先に、今の処理（`onClick`）を最後まで実行する |
| D | 今の処理が終わったら、まず **マイクロタスク**（Promise の続き）をすべて実行する |
| C | 次に **タスク**（`setTimeout` など）を1つずつ実行する。0ミリ秒の予約が先に時間になる |
| B | 100ミリ秒後に実行される |

実行例（ローカルの Chrome で確認）：A 0ミリ秒 → E 1ミリ秒 → D 2ミリ秒 → C 数ミリ〜数十ミリ秒 → B 約100ミリ秒。
C の時間は環境によってばらつく。「0ミリ秒」と書いても、すぐには実行されないことを確認させる。

**追加の問題（`blockFor(2000)` を有効にする）**

- 順番は変わらず `A → E → D → C → B`
- ただし、E・D・C・B が **すべて約2000ミリ秒後** に出る（100ミリ秒の B も約2秒待たされる）
- 理由：JavaScript は一度に1つの処理しか実行できない。`blockFor` が終わって `onClick` が終わるまで、予約した処理は時間になっても実行できない

**伝えたいこと**

- `setTimeout(fn, 0)` は「すぐ」ではなく「今の処理が終わってから」。
- `setTimeout` の時間は「この時間ちょうどに実行する」ではなく、「**最短で** この時間が経ってから実行する」。
- 重い処理は、タイマーもクリックも画面の更新も全部止める。画面が固まる原因はこれ。
- Promise（マイクロタスク）が `setTimeout`（タスク）より先、という順番は、#12 の `await` の続きがいつ動くかにもつながる。

---

## 演習2：カウントダウンタイマー（実装課題）

**解答例**

```ts
const INITIAL_SECONDS = 10

const remaining = ref(INITIAL_SECONDS)

let timerId: ReturnType<typeof setInterval> | null = null

function start() {
  // すでに動いている、または0秒なら何もしない（連打対策）
  if (timerId !== null || remaining.value === 0) return

  timerId = setInterval(() => {
    remaining.value--
    console.log('tick', remaining.value)
    if (remaining.value === 0) stop()
  }, 1000)
}

function stop() {
  if (timerId === null) return
  clearInterval(timerId)
  timerId = null
}

function reset() {
  stop()
  remaining.value = INITIAL_SECONDS
}

// ページを離れたら止める
onUnmounted(stop)
```

ローカルで、6項目すべてを満たすことを確認済み。

**よくあるつまずきと、声のかけ方**

| つまずき | 症状 | 声のかけ方 |
|---|---|---|
| `timerId` を関数の中で宣言している | ストップが効かない | 「`stop` から、`start` の中の変数は見える？」 |
| 連打対策をしていない | 押すたびに速くなる | 「今、`setInterval` は何個動いている？」 |
| `stop` で `timerId = null` に戻していない | 一度止めると、二度とスタートできない | 「止めた後、`timerId` には何が入っている？」 |
| 0 で止めていない | マイナスになる | 「0 になった瞬間に、何をすればいい？」 |
| `onUnmounted` がない | ページを離れても tick が出続ける | 演習3につながるので、ここでは気づかせるだけでもよい |

**伝えたいこと**

- タイマーは「**始める・止める・後片付け**」の3つをセットで設計する。
- 「状態（動いているかどうか）」を変数で持ち、それを見て処理を分ける。連打対策の基本。
- `remaining` は画面に表示するので `ref`。`timerId` は画面に表示しないので普通の変数で十分（#14 リアクティビティへの伏線）。

---

## 演習3：setInterval の後片付けがない

**原因**：`onMounted` で `setInterval` を始めているが、`clearInterval` していない。
ページを離れてもタイマーは動き続け、`useState` の値を増やし続ける。戻ってくると、`onMounted` でさらにもう1つタイマーが始まるので、2個・3個と増えていき、増え方が速くなる。

ローカルで確認した挙動：1回目は3秒で +3。演習一覧に3秒いる間も +3。戻ってくると3秒で +6。

**修正**

```diff
+ let timerId: ReturnType<typeof setInterval> | null = null
+
  onMounted(() => {
-   setInterval(() => {
+   timerId = setInterval(() => {
      studySeconds.value++
      console.log('学習時間を1秒増やしました', studySeconds.value)
    }, 1000)
  })
+
+ onUnmounted(() => {
+   if (timerId !== null) clearInterval(timerId)
+ })
```

**伝えたいこと**

- コンポーネントが消えても、タイマーは **自動では止まらない**。`onMounted` で始めたら `onUnmounted` で止める。
- `addEventListener` で登録したイベントも同じ（`removeEventListener` で外す）。
- 実務では、ページを行き来するたびに通信やログ送信が増えていく、といった気づきにくい不具合になる。
- 補足：なぜ `setup` の直下ではなく `onMounted` で始めるのか → `setup` の直下に書くとサーバー側（SSR）でも実行されてしまうから。#16 で詳しく扱う。

---

## 演習4：debounce で前の予約を取り消していない

**原因**：入力されるたびに `setTimeout` を新しく予約しているが、前の予約を取り消していない。
そのため、10文字入力すると10個の予約がすべて0.5秒後に実行され、API が10回呼ばれる。
`timerId` に ID を保存しているのに、どこでも使っていない。

**修正**

```diff
  watch(keyword, (value) => {
+   if (timerId !== null) clearTimeout(timerId)
    timerId = setTimeout(async () => {
```

ローカルで、修正前10回 → 修正後1回になることを確認済み。

**伝えたいこと**

- この「入力が止まってから実行する」仕組みを **debounce（デバウンス）** と呼ぶ。検索、入力中の自動保存、ウィンドウのリサイズなどで使う。
- タイマーの ID は「**予約を取り消すための番号**」。保存するだけでなく、取り消しに使って初めて意味がある。
- 発展：通信の返ってくる順番が前後すると、古い結果で上書きされることがある。これは #16 以降、または実務で扱う。
- 発展：実務では VueUse の `useDebounceFn` などを使うことも多い。ただし、中で何が起きているかを知ってから使う。

---

## 4問を通したまとめ

| 演習 | テーマ | 見え方 |
|---|---|---|
| 1 | 今の処理 → Promise → setTimeout の順番 | 予想問題 |
| 2 | タイマーは「始める・止める・後片付け」 | 実装課題 |
| 3 | 止めないタイマーは動き続ける | 画面の値が速くなる。Console のログが増える |
| 4 | ID を使って予約を取り消す | Network でリクエストが大量に出る |

**今日の3つの原則（案）**

1. JavaScript は一度に1つ。今の処理 → Promise の続き → タイマー の順番で動く
2. タイマーは止めるまで動き続ける。始めたら、止める場所と後片付けをセットで書く
3. タイマーの ID は「取り消すための番号」。予約し直すときは、前の予約を取り消す
