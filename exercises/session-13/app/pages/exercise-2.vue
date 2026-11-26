<script setup lang="ts">
const INITIAL_SECONDS = 10

// 残り秒数
const remaining = ref(INITIAL_SECONDS)

// TODO: スタートボタンを押したときの処理を書く
function start() {
}

// TODO: ストップボタンを押したときの処理を書く
function stop() {
}

// TODO: リセットボタンを押したときの処理を書く
function reset() {
}
</script>

<template>
  <div>
    <h1>演習2：カウントダウンタイマー</h1>
    <p>README.md の「やること」を満たすように、<code>start</code>・<code>stop</code>・<code>reset</code> を実装してください。</p>
    <p class="timer">{{ remaining }}秒</p>
    <p v-if="remaining === 0"><strong>時間です！</strong></p>
    <div class="buttons">
      <button type="button" @click="start">スタート</button>
      <button type="button" @click="stop">ストップ</button>
      <button type="button" @click="reset">リセット</button>
    </div>
  </div>
</template>
