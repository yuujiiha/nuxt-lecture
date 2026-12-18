<script setup lang="ts">
type Product = {
  id: number
  name: string
  price: number
}

const products: Product[] = [
  { id: 1, name: 'Nuxt ステッカー', price: 300 },
  { id: 2, name: 'Vue マグカップ', price: 1200 },
  { id: 3, name: 'JavaScript Tシャツ', price: 2500 }
]

const cartCount = ref(0)
const cartTotal = ref(0)

function addToCart(product: Product) {
  cartCount.value++
  cartTotal.value += product.price
}
</script>

<template>
  <div>
    <h1>演習3：商品カード</h1>
    <p class="card">カート：<strong>{{ cartCount }}点</strong> ／ 合計 <strong>{{ cartTotal }}円</strong></p>

    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @add="addToCart"
    />
  </div>
</template>
