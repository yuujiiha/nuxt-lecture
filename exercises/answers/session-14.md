# #14 演習 解答・解説（講師用）

演習：`exercises/session-14`

> 解答は `session-14` の外に置いているので、StackBlitz で演習を開いたときのファイル一覧には表示されない。

---

## 演習1：画面はいつ更新される？

**答え**

| 手順 | 画面 | Console |
|---|---|---|
| 1. ①を3回 | 普通の変数 **0** のまま／ref 0 | `A 普通の変数： 1` `2` `3` |
| 2. ②を1回 | 普通の変数 **3**／ref **1** | `B ref： 1` |
| 3. ③を1回 | 普通の変数 3／ref 2 | `C ref： 2` → `D 画面の文字： 1` → `E 画面の文字： 2` |

ローカルの Chrome で、この表のとおりになることを確認済み。

**解説**

1. 普通の変数は、値は変わっている（Console に出る）が、Vue は変化に気づかないので **描き直さない**。
2. ref が変わると Vue が画面を描き直す。描き直すときに普通の変数の **今の値（3）** も読まれるので、一緒に表示が変わる。
   → 「普通の変数でも表示が変わることがある」＝ **たまたま別の理由で描き直されただけ**。これが一番の驚きポイント。
3. ref を変えても、画面の描き直しはその瞬間ではなく **予約** される（#13 のマイクロタスク）。D の時点ではまだ古い表示。`await nextTick()` で描き直しが終わるのを待つと、E では新しい表示になる。

**伝えたいこと**

- 画面を描き直すきっかけは「ref・reactive の値が変わったこと」だけ。普通の変数の変更はきっかけにならない。
- 「動いたからOK」ではない。2 のように、別の値の変化に便乗して **たまたま表示が変わる** ことがある（演習2の補足につながる）。
- 画面の更新はまとめて後で行われる。値を変えた直後に DOM を読むなら `nextTick`。実務ではスクロール位置の調整や、入力欄へのフォーカスで使う。

---

## 演習2：reactive を変数ごと置き換えている

**原因**：`let notices = reactive([])` で作った配列を、`notices = await $fetch(...)` で **別の配列に置き換えている**。
Vue が見張っているのは最初の配列なので、新しい配列に置き換えても気づかず、画面が描き直されない。
Network は 200、Console にもデータが出ているのに、画面だけが変わらない。

**修正（推奨）**

```diff
- let notices = reactive<Notice[]>([])
+ const notices = ref<Notice[]>([])

  async function loadNotices() {
-   notices = await $fetch<Notice[]>('/api/notices')
+   notices.value = await $fetch<Notice[]>('/api/notices')
    console.log('お知らせを読み込みました', notices.value)
  }
```

**ほかの直し方（どれも動作確認済み）**

- reactive のまま、中身を入れる：`notices.push(...await $fetch<Notice[]>('/api/notices'))`。ただし、もう一度押すと6件に増える。置き換えたいなら `ref` の方が素直。

**よくある「たまたま直った」**

- 読み込み中フラグ（`const loading = ref(false)`）を足すと、**直していないのに表示されるようになる**（ローカルで確認済み）。`loading` の変化で画面が描き直され、そのときに `notices` の新しい配列が読まれるため。演習1の手順2と同じしくみ。
- この状態で提出してきたら、「`loading` を消しても表示される？」と聞く。

**伝えたいこと**

- `reactive` は「最初に渡したオブジェクトを見張る」。変数ごと置き換えると見張りが外れる。
- 丸ごと置き換える値（APIの結果など）は `ref` にして `.value` に入れる。`useFetch` の `data` が `ref` なのも同じ理由。
- `const` で宣言していれば、置き換えようとした時点で TypeScript がエラーにしてくれる。`let` で reactive を作ったら要注意。
- #12 の `await` 忘れとの違い：#12 は **値が Promise**（データが取れていない）。今回は **データは取れているが、Vue が気づいていない**。Console に出した値で区別できる。

---

## 演習3：reactive をスプレッドで取り出している

**原因**：`useCart` の `return { ...state, add }` で、`state.count` と `state.total` の **その時点の値（0）をコピー** して返している。
ページの `count` と `total` はただの数字の `0` なので、`state` が変わっても画面は変わらない。

**修正（推奨）**

```diff
-   return { ...state, add }
+   return { ...toRefs(state), add }
```

`toRefs` は、reactive の各プロパティを「元の state とつながった ref」に変換する。ページ側は変更不要。
ローカルで、3回押すと「3点 ／ 合計 2700円」になることを確認済み。

**ほかの直し方**

- composable を ref で書き直す：`const count = ref(0)`、`const total = ref(0)` にして `return { count, total, add }`。**一番おすすめ**（#3・#5 の規約どおり、composable は ref を返す）。
- state をそのまま返す：`return { state, add }` にして、ページは `cart.state.count` で読む。

**ページ（`exercise-3.vue`）だけでは直せない**

`state` 自体はページに渡っていないので、ページ側から `add` が増やした `state.count` を読む手段がない（`reactive(useCart())` で包み直しても、包めるのはコピーされた `0` だけ）。
ページ側に `ref` を作り、`add` と一緒に自分でも数える書き方なら画面は合うが、同じ数字をカートとページの2か所で別々に数えることになる。この形で提出してきたら、「カートの点数は今どこに何個ある？」と聞いて、`useCart` 側を直す方向に誘導する。

**伝えたいこと**

- `...`（スプレッド）や分割代入は **値のコピー**。reactive から取り出すと、見張りが外れる。
- composable から状態を返すときは ref で返す。呼ぶ側が分割代入しても壊れない。
- Pinia のストアを分割代入するときに `storeToRefs` を使うのも、同じ理由。

---

## 演習4：商品の絞り込み（実装課題）

**解答例**

```ts
const filteredProducts = computed(() => {
  const word = keyword.value.trim().toLowerCase()
  return products.filter((product) => {
    if (onlyInStock.value && product.stock === 0) return false
    return product.name.toLowerCase().includes(word)
  })
})
```

```vue
<p>{{ filteredProducts.length }}件表示中</p>

<p v-if="filteredProducts.length === 0">該当する商品がありません</p>
```

ローカルで、6項目すべてを満たすことを確認済み（`nuxt`→2件、在庫ありのみ→1件、`zzz`→0件、`NUXT`→2件）。

**よくあるつまずきと、声のかけ方**

| つまずき | 症状 | 声のかけ方 |
|---|---|---|
| `computed` を使わず `products.filter(...)` を直接代入 | 最初の1回しか絞り込まれない | 「`keyword` が変わったとき、この行はもう一度実行される？」 |
| `computed` の中で `keyword` と書いて `.value` を忘れる | 型エラーになる。画面では1件も出ない、またはエラーになる | 「script の中で ref の中身を読むときは？」 |
| `template` で `filteredProducts.value.length` と書く | `undefined` のエラー | 「template では `.value` は要る？」 |
| `toLowerCase` を片方にしかかけていない | `NUXT` で出ない | 「比べる両方をそろえている？」 |
| `watch` で `filteredProducts` を更新しようとする | 動くが複雑になる | #5 の「導出値は computed」を思い出させる。動いていれば否定はしない |
| `products` 自体を `filter` の結果で上書き | 一度絞ると元に戻らない | 「元のデータと、表示用のデータを分けよう」 |

**伝えたいこと**

- 「ほかの値から計算して作る値」は `computed`。使っている ref が変わると、自動で計算し直される。
- 元のデータ（`products`）は変えない。表示用の値を `computed` で作る。
- `computed` は関数と違い、結果を覚えておき、使っている値が変わったときだけ計算し直す。

---

## 4問を通したまとめ

| 演習 | テーマ | 見え方 |
|---|---|---|
| 1 | 画面を描き直すきっかけは ref の変化だけ。描き直しは後でまとめて | 予想問題 |
| 2 | reactive を変数ごと置き換えると見張りが外れる | **エラーなし**、データは取れているのに表示されない |
| 3 | reactive から値を取り出すと見張りが外れる | **エラーなし**、Console では増えているのに表示が変わらない |
| 4 | 計算して作る値は computed | 実装課題 |

**今日の3つの原則（案）**

1. 画面が変わるのは、Vue が見張っている値（ref・reactive）が変わったときだけ
2. Vue が見張っているのは「箱」。箱ごと置き換えたり、中身を取り出したりすると見張りが外れる。迷ったら `ref` と `.value`
3. ほかの値から計算して作る値は `computed`。元のデータは変えない
