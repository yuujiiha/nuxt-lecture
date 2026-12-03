<script setup lang="ts">
// 普通の変数
let plainCount = 0

// ref
const refCount = ref(0)

// 画面の要素（<span ref="refCountText">）を受け取るための ref
const refCountText = ref<HTMLElement | null>(null)

function addPlain() {
  plainCount++
  console.log('A 普通の変数：', plainCount)
}

function addRef() {
  refCount.value++
  console.log('B ref：', refCount.value)
}

async function addRefAndRead() {
  refCount.value++
  console.log('C ref：', refCount.value)
  console.log('D 画面の文字：', refCountText.value?.textContent)

  await nextTick()
  console.log('E 画面の文字：', refCountText.value?.textContent)
}
</script>

<template>
  <div>
    <h1>演習1：画面はいつ更新される？</h1>
    <p>このページは壊れていません。README の手順どおりに、<strong>予想してから</strong> ボタンを押してください。</p>

    <div class="card">
      <p>普通の変数：<span class="big">{{ plainCount }}</span></p>
      <p>ref：<span ref="refCountText" class="big">{{ refCount }}</span></p>
    </div>

    <div class="buttons">
      <button @click="addPlain">① 普通の変数を増やす</button>
      <button @click="addRef">② ref を増やす</button>
      <button @click="addRefAndRead">③ ref を増やして、すぐに画面を読む</button>
    </div>
  </div>
</template>
