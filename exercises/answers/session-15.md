# #15 演習 解答・解説（講師用）

演習：`exercises/session-15`

> 解答は `session-15` の外に置いているので、StackBlitz で演習を開いたときのファイル一覧には表示されない。

**時間配分の目安**：講義 約10分 ＋ 演習 約25分。前回までは実際の所要時間が目安の約2倍かかったので、質疑込みで約1時間を想定している。演習3が終わらない場合は、「やること」の上2つまでで報告させてよい。

---

## 演習1：子から親の値を変えると？

**答え**

| 手順 | 画面 | Console |
|---|---|---|
| 1. 「親で増やす」を2回 | 親 **2** ／ 子 **2** | なし |
| 2. 「子で増やす」を1回 | 親 2 ／ 子 2（**変わらない**） | `[Vue warn] Set operation on key "count" failed: target is readonly.` と `子で増やしました 2` |

ローカルの Chrome で、この表のとおりになることを確認済み。

**解説**

1. 親の `count` が変わると、`:count="count"` で渡している子の `props.count` も一緒に変わる（props も見張られている）。
2. 子の `props` は **読み取り専用**。書き換えようとすると Vue が警告を出し、値は変わらない。エディタでも `props.count++` に赤い波線が出る。

**伝えたいこと**

- データは **親 → 子** の一方向に流れる（props）。子は受け取った値を表示に使うだけ。
- 子から親の値を変えたいときは、子が **「変えて」とお願いする（emit）**。実際に変えるのは、データを持っている親。
- なぜ禁止されているか：子が勝手に変えられると、同じ値を使う別の子や親の表示と食い違い、「誰が変えたのか」を追えなくなる。

---

## 演習2：イベント名の食い違い

**原因**：子は `emit('toggle', todo.id)` で `toggle` を送っているが、親は `@toggled` で待っている。名前が違うので、親の `toggleTodo` が呼ばれない。エラーも警告も出ない。

**修正**

```diff
  <TodoItem
    v-for="todo in todos"
    :key="todo.id"
    :todo="todo"
-   @toggled="toggleTodo"
+   @toggle="toggleTodo"
  />
```

子の `emit` 名を `toggled` に変えても動くが、その場合は `defineEmits` の型も直す必要がある。ローカルで、直すと取り消し線が付き、ボタンが「未完了に戻す」に変わることを確認済み。

**伝えたいこと**

- **エラーが出ないバグ** は、`console.log` を「送る側」と「受け取る側」の両方に入れて、どこで途切れているかを探す（#11 の切り分けと同じ）。
- 子の `todo.done` を直接変えずに、親に `id` を知らせて親が変えている点にも触れる（演習1とつながる）。
- 補足：`@toggled` のように子が宣言していないイベントを親が書いても、Vue は何も言わない。`defineEmits` を見て、名前を合わせる習慣をつける。

---

## 演習3：商品カード（実装課題）

**解答例**（`app/components/ProductCard.vue`）

```vue
<script setup lang="ts">
type Product = {
  id: number
  name: string
  price: number
}

defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  add: [product: Product]
}>()
</script>

<template>
  <div class="card">
    <p>{{ product.name }} {{ product.price }}円</p>
    <button @click="emit('add', product)">カートに入れる</button>
  </div>
</template>
```

ローカルで、4項目すべてを満たすことを確認済み（1枚目と2枚目を押すと「2点 ／ 合計 1500円」）。

**よくあるつまずきと、声のかけ方**

| つまずき | 症状 | 声のかけ方 |
|---|---|---|
| `defineProps` を書いていない | `product` が undefined のエラー | 「子は、親から何を受け取ると宣言している？」 |
| `emit('add')` で商品を渡していない | `addToCart` でエラー（`product.price` が読めない） | 「親の `addToCart` は、引数に何を期待している？」 |
| イベント名を `added` などにしている | 押しても増えない（演習2と同じ） | 「親は何という名前で待っている？」 |
| `const props = defineProps(...)` にして、template で `props.product.name` | 動く。間違いではない | template では `product.name` だけで読めることを伝える |
| 子で `ref` を作ってカートを数えようとする | 子の中だけで増え、上の表示は変わらない | 「上のカート表示は、誰のデータを表示している？」 |

**伝えたいこと**

- **props で受け取り、emit で知らせる**。コンポーネントを作るときの基本の形。
- 子は「何が押されたか」を知らせるだけ。カートの計算は、データを持つ親がやる。子は表示とボタンに集中できるので、別のページでも使い回せる。

**聞かれたら**：「`exercise-3.vue` に `import ProductCard` がないのに、なぜ使える？」→ Nuxt は `app/components/` に置いたファイルを自動で読み込む。ファイル名がそのまま部品名になる（`ProductCard.vue` → `<ProductCard>`）。props・emit とは別の、Nuxt の便利機能。

---

## 3問を通したまとめ

| 演習 | テーマ | 見え方 |
|---|---|---|
| 1 | props は読み取り専用。データは親 → 子 | 予想問題。`[Vue warn]` が出る |
| 2 | emit の名前は親と子で合わせる | **エラーなし**、押しても何も起きない |
| 3 | props で受け取り、emit で知らせる | 実装課題 |

**今日の3つの原則（案）**

1. データは親 → 子に props で渡す。子は受け取った props を書き換えない
2. 子から変えてほしいときは emit で知らせる。変えるのは、データを持っている親
3. 送る名前（emit）と受け取る名前（@）を合わせる。動かないときは、送る側と受け取る側の両方を `console.log` で確かめる
