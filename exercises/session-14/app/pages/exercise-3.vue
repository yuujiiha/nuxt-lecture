<script setup lang="ts">
const products = [
  { id: 1, name: 'Nuxt ステッカー', price: 300 },
  { id: 2, name: 'Vue マグカップ', price: 1200 },
  { id: 3, name: 'JavaScript Tシャツ', price: 2500 }
]

const { count, total, add } = useCart()
</script>

<template>
  <div>
    <h1>演習3：カート</h1>
    <p class="card">カート：<strong>{{ count }}点</strong> ／ 合計 <strong>{{ total }}円</strong></p>

    <ul>
      <li v-for="product in products" :key="product.id">
        {{ product.name }}（{{ product.price }}円）
        <button @click="add(product.price)">カートに入れる</button>
      </li>
    </ul>
  </div>
</template>
