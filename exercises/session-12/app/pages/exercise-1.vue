<script setup lang="ts">
type Profile = {
  name: string
  role: string
}

const logs = ref<string[]>([])

function log(message: string) {
  console.log(message)
  logs.value.push(message)
}

async function loadProfile() {
  log('A: loadProfile を開始')
  const request = $fetch<Profile>('/api/profile')
  log('B: $fetch を呼んだ直後')
  const profile = await request
  log(`C: 取得が完了（${profile.name}）`)
}

function onClick() {
  logs.value = []
  loadProfile()
  log('D: loadProfile() を呼んだ直後')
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
