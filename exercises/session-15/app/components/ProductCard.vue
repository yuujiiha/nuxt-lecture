<script setup lang="ts">
type Product = {
  id: number
  name: string
  price: number
}

// TODO 1: props で product を受け取る

// TODO 2: 「カートに入れる」を押したら、add イベントで親に product を伝える
</script>

<template>
  <div class="card">
    <!-- TODO 3: 商品名と価格を表示する（例：Nuxt ステッカー 300円） -->

    <button>カートに入れる</button>
  </div>
</template>
