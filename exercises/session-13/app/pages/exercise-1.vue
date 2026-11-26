<script setup lang="ts">
const logs = ref<string[]>([])
let startedAt = 0

function log(message: string) {
  const elapsed = Math.round(performance.now() - startedAt)
  const line = `${message}（${elapsed}ミリ秒後）`
  console.log(line)
  logs.value.push(line)
}

// 指定したミリ秒のあいだ、ほかの処理を何もさせずに計算だけを続ける（重い処理の再現）
function blockFor(ms: number) {
  const end = performance.now() + ms
  while (performance.now() < end) {
    // 何もしないで待つ
  }
}

function onClick() {
  logs.value = []
  startedAt = performance.now()

  log('A: クリック処理を開始')
  setTimeout(() => log('B: setTimeout 100ミリ秒'), 100)
  setTimeout(() => log('C: setTimeout 0ミリ秒'), 0)
  Promise.resolve().then(() => log('D: Promise.then'))
  // blockFor(2000)
  log('E: クリック処理の最後')
}
</script>

<template>
  <div>
    <h1>演習1：ログの順番を予想する</h1>
    <p>このページは壊れていません。<strong>ボタンを押す前に</strong>、ログがどの順番で出るかを予想してください。</p>
    <button type="button" @click="onClick">実行する</button>
    <div v-if="logs.length" class="log">{{ logs.join('\n') }}</div>
  </div>
</template>
