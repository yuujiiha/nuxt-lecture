<script setup lang="ts">
const props = defineProps<{
  count: number
}>()

function increment() {
  props.count++
  console.log('子で増やしました', props.count)
}
</script>

<template>
  <div class="card child">
    <p>子：<span class="big">{{ count }}</span></p>
    <button @click="increment">子で増やす</button>
  </div>
</template>
