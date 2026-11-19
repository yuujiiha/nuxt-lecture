<script setup lang="ts">
type Stock = {
  id: number
  name: string
  count: number
}

const stocks = ref<Stock[]>([])
const errorMessage = ref('')

// 在庫を取得する。失敗したら null を返す
async function fetchStocks(): Promise<Stock[] | null> {
  try {
    return $fetch<Stock[]>('/api/stock')
  } catch (error) {
    console.error('在庫の取得に失敗しました', error)
    return null
  }
}

async function onClick() {
  errorMessage.value = ''
  const result = await fetchStocks()
  if (result === null) {
    errorMessage.value = '在庫を取得できませんでした。時間をおいて、もう一度お試しください。'
    return
  }
  stocks.value = result
}
</script>

<template>
  <div>
    <h1>演習3：在庫一覧</h1>
    <p>在庫の API は、今わざと毎回失敗するようにしてあります。失敗したときは赤いエラーメッセージが出るはずですが、何も表示されません。</p>
    <button type="button" @click="onClick">在庫を読み込む</button>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <div v-for="stock in stocks" :key="stock.id" class="card">
      <p>{{ stock.name }}：{{ stock.count }}個</p>
    </div>
  </div>
</template>
