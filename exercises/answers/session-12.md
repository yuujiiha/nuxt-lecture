# #12 演習 解答・解説（講師用）

演習：`exercises/session-12`

> 解答は `session-12` の外に置いているので、StackBlitz で演習を開いたときのファイル一覧には表示されない。

---

## 演習1：ログの順番を予想する

**答え**：`A → B → D → C`

| ログ | 理由 |
|---|---|
| A | `loadProfile` を呼ぶと、最初の `await` までは普通に上から実行される |
| B | `$fetch` は通信を **始めるだけ** で、すぐに Promise を返す。待たない |
| D | `await request` で `loadProfile` は一時停止し、呼んだ側（`onClick`）に処理が戻る。`onClick` は `await` していないので、そのまま D を出す |
| C | 約0.5秒後に通信が終わると、`loadProfile` の続きが再開する |

**追加の問題**：`await loadProfile()` にすると `A → B → C → D`。呼んだ側も完了を待つようになる。

**伝えたいこと**

- `await` は **その関数の中だけ** を止める。JavaScript 全体が止まるわけではない。
- `async` 関数を呼んだ側は、`await` しなければ完了を待たない。
- 予想が外れた人には、「どこで予想と分かれたか」を説明してもらう。そこが理解の抜けている箇所。

---

## 演習2：await 忘れ

**原因**：`$fetch` の前に `await` がないので、`data` には結果ではなく **Promise** が入る。
`profile.value` に Promise が入るので、`v-if="profile"` は真になってカードは表示される。しかし Promise には `name` も `role` もないので、中身が空になる。

**修正**

```diff
  async function loadProfile() {
-   const data = $fetch<Profile>('/api/profile')
+   const data = await $fetch<Profile>('/api/profile')
    profile.value = data
  }
```

**伝えたいこと**

- **エラーが出ない** 失敗の代表例。`console.log` で実際の値を見れば、`Promise {<pending>}` と出てすぐ分かる。
- TypeScript は「Promise を Profile に入れようとしている」と型エラーで教えてくれる。エディタの赤い波線を読む習慣をつける。
- 補足：Nuxt の開発サーバーは型チェックをしないので、型エラーがあっても画面は動いてしまう。

---

## 演習3：try の中で await していない

**原因**：`return $fetch(...)` は、通信を始めて Promise を返した時点で `try` ブロックを抜けてしまう。
通信の失敗はその **後** に起きるので、`catch` では受け止められない。
失敗は `onClick` の `await fetchStocks()` まで届いて例外になる。`onClick` には `try / catch` がないので、`Uncaught (in promise)` になり、エラーメッセージを設定する行まで到達しない。

**修正**

```diff
  try {
-   return $fetch<Stock[]>('/api/stock')
+   return await $fetch<Stock[]>('/api/stock')
  } catch (error) {
```

**伝えたいこと**

- `catch` が受け止められるのは、**`try` の中で `await` して待っている間に起きた** 失敗だけ。
- `try` の中では `return await` と書く。`try` の外なら `return` だけでも問題ない（どちらでも動く）。
- #8（非同期 UI とエラー処理）の「失敗をユーザーに伝える」は、この仕組みの上に成り立っている。
- 発展：`onClick` 側で `try / catch` しても直せる。どちらで受け止めるべきかを議論させてもよい（失敗時に `null` を返すという `fetchStocks` の約束を守るなら、`fetchStocks` 側で直すのが正解）。

---

## 演習4：直列を並列にする

**原因**：天気を `await` してからニュースを取りに行っているので、1秒＋1秒＝約2秒かかる。
ニュースの取得は天気の結果を使っていないので、待つ必要はない。

**修正**

```diff
- weather.value = await $fetch<Weather>('/api/weather')
- news.value = await $fetch<News[]>('/api/news')
+ const [weatherResult, newsResult] = await Promise.all([
+   $fetch<Weather>('/api/weather'),
+   $fetch<News[]>('/api/news')
+ ])
+ weather.value = weatherResult
+ news.value = newsResult
```

Network タブの Waterfall で見ると、修正前は2本のバーが **縦に階段状**、修正後は **横に並んで** 表示される。

**伝えたいこと**

- `await` を順番に書くと、**前の処理が終わるまで次が始まらない**（直列）。
- お互いの結果を使わない処理は、`Promise.all` で同時に始められる（並列）。
- `Promise.all` は、どれか1つでも失敗すると全体が失敗になる。片方が失敗しても、もう片方は表示したい場合は `Promise.allSettled` を使う（発展）。
- 実務での例：#4 の `useFetch` も、`await useFetch(...)` を2行並べれば直列になる。互いに依存しないなら、`await Promise.all([useFetch(...), useFetch(...)])` のようにまとめて待てる。

---

## 4問を通したまとめ

| 演習 | テーマ | エラーの見え方 |
|---|---|---|
| 1 | `await` は関数の中だけを止める | なし（予想問題） |
| 2 | `await` を忘れると Promise が入る | **エラーなし**、中身が空 |
| 3 | `await` しないと `catch` できない | `Uncaught (in promise)` |
| 4 | `await` を並べると直列になる | エラーなし、遅いだけ |

**今日の3つの原則（案）**

1. Promise は「あとで結果を渡す約束」。結果を使うには `await` で待つ
2. `await` が止めるのは、その関数の中だけ。呼んだ側も待つかどうかは自分で決める
3. 互いに依存しない処理は、`Promise.all` で同時に始める
