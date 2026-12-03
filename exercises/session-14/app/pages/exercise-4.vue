<script setup lang="ts">
type Product = {
  id: number
  name: string
  stock: number
}

const products: Product[] = [
  { id: 1, name: 'Nuxt ステッカー', stock: 12 },
  { id: 2, name: 'Nuxt パーカー', stock: 0 },
  { id: 3, name: 'Vue マグカップ', stock: 5 },
  { id: 4, name: 'Vue ステッカー', stock: 0 },
  { id: 5, name: 'JavaScript Tシャツ', stock: 3 },
  { id: 6, name: 'TypeScript ノート', stock: 8 }
]

const keyword = ref('')
const onlyInStock = ref(false)

// TODO: keyword と onlyInStock に合わせて、表示する商品を絞り込む
const filteredProducts = products
</script>

<template>
  <div>
    <h1>演習4：商品の絞り込み</h1>

    <div class="card">
      <p><input v-model="keyword" type="text" placeholder="商品名で絞り込む（例：nuxt）"></p>
      <label><input v-model="onlyInStock" type="checkbox"> 在庫ありのみ</label>
    </div>

    <!-- TODO: ここに「◯件表示中」と表示する -->

    <!-- TODO: 1件もないときは「該当する商品がありません」と表示する -->

    <ul>
      <li v-for="product in filteredProducts" :key="product.id">
        {{ product.name }}
        <span v-if="product.stock === 0" class="muted">（在庫なし）</span>
        <span v-else>（在庫 {{ product.stock }}）</span>
      </li>
    </ul>
  </div>
</template>
