<script setup lang="ts">
const keyword = ref('')
const results = ref<string[]>([])
const apiCallCount = ref(0)

let timerId: ReturnType<typeof setTimeout> | null = null

// 入力が止まってから0.5秒後に、1回だけ検索したい
watch(keyword, (value) => {
  timerId = setTimeout(async () => {
    apiCallCount.value++
    results.value = await $fetch<string[]>('/api/search', { query: { q: value } })
  }, 500)
})
</script>

<template>
  <div>
    <h1>演習4：キーワード検索</h1>
    <p>入力が止まってから0.5秒後に、1回だけ検索 API を呼ぶ仕様です。</p>
    <input v-model="keyword" type="text" placeholder="半角英字で入力（例：javascript）">
    <p><strong>API を呼んだ回数：{{ apiCallCount }}回</strong></p>
    <ul>
      <li v-for="word in results" :key="word">{{ word }}</li>
    </ul>
  </div>
</template>
