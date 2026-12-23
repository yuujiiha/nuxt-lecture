<script setup lang="ts">
const count = ref(0)
</script>

<template>
  <div>
    <h1>演習1：子から親の値を変えると？</h1>
    <p>このページは壊れていません。README の手順どおりに、<strong>予想してから</strong> ボタンを押してください。</p>

    <div class="card parent">
      <p>親：<span class="big">{{ count }}</span></p>
      <button @click="count++">親で増やす</button>

      <CounterDisplay :count="count" />
    </div>
  </div>
</template>
