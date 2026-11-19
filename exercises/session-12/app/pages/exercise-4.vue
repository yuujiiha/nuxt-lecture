<script setup lang="ts">
type Weather = {
  city: string
  forecast: string
}

type News = {
  id: number
  title: string
}

const weather = ref<Weather | null>(null)
const news = ref<News[]>([])
const loading = ref(false)
const elapsed = ref<number | null>(null)

async function loadDashboard() {
  loading.value = true
  elapsed.value = null
  const start = performance.now()

  weather.value = await $fetch<Weather>('/api/weather')
  news.value = await $fetch<News[]>('/api/news')

  elapsed.value = Math.round(performance.now() - start)
  loading.value = false
}
</script>

<template>
  <div>
    <h1>演習4：ダッシュボード</h1>
    <p>天気とニュースを読み込みます。どちらの API も、返ってくるまでに約1秒かかります。</p>
    <button type="button" :disabled="loading" @click="loadDashboard">
      {{ loading ? '読み込み中…' : 'ダッシュボードを読み込む' }}
    </button>
    <p v-if="elapsed !== null"><strong>かかった時間：{{ elapsed }}ミリ秒</strong></p>
    <div v-if="weather" class="card">
      <p>{{ weather.city }}の天気：{{ weather.forecast }}</p>
    </div>
    <div v-for="item in news" :key="item.id" class="card">
      <p>{{ item.title }}</p>
    </div>
  </div>
</template>
