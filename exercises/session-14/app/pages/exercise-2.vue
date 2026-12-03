<script setup lang="ts">
type Notice = {
  id: number
  title: string
  date: string
}

let notices = reactive<Notice[]>([])

async function loadNotices() {
  notices = await $fetch<Notice[]>('/api/notices')
  console.log('お知らせを読み込みました', notices)
}
</script>

<template>
  <div>
    <h1>演習2：お知らせ</h1>
    <p><button @click="loadNotices">お知らせを読み込む</button></p>

    <p v-if="notices.length === 0" class="muted">お知らせはまだありません。</p>
    <ul v-else>
      <li v-for="notice in notices" :key="notice.id">
        {{ notice.date }}：{{ notice.title }}
      </li>
    </ul>
  </div>
</template>
