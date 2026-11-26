<script setup lang="ts">
// 学習時間（秒）。useState なので、ほかのページに移動しても値が残る
const studySeconds = useState('studySeconds', () => 0)

onMounted(() => {
  setInterval(() => {
    studySeconds.value++
    console.log('学習時間を1秒増やしました', studySeconds.value)
  }, 1000)
})
</script>

<template>
  <div>
    <h1>演習3：学習タイマー</h1>
    <p>このページを開いている間だけ、学習時間が1秒ずつ増えます。ほかのページに移動して戻ってきたときは、続きから数えます。</p>
    <p class="timer">{{ studySeconds }}秒</p>
    <p><NuxtLink to="/">演習一覧に戻る</NuxtLink></p>
  </div>
</template>
