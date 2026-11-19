<script setup lang="ts">
type Profile = {
  name: string
  role: string
}

const profile = ref<Profile | null>(null)

async function loadProfile() {
  const data = $fetch<Profile>('/api/profile')
  profile.value = data
}
</script>

<template>
  <div>
    <h1>演習2：プロフィール</h1>
    <p>ボタンを押すと「山田 花子」のプロフィールが表示されるはずですが、カードの中身が空っぽです。</p>
    <button type="button" @click="loadProfile">プロフィールを読み込む</button>
    <div v-if="profile" class="card">
      <p><strong>名前：{{ profile.name }}</strong></p>
      <p>役割：{{ profile.role }}</p>
    </div>
  </div>
</template>
