<script setup lang="ts">
type Todo = {
  id: number
  title: string
  done: boolean
}

defineProps<{
  todo: Todo
}>()

const emit = defineEmits<{
  toggle: [id: number]
}>()
</script>

<template>
  <li class="todo">
    <span :class="{ done: todo.done }">{{ todo.title }}</span>
    <button @click="emit('toggle', todo.id)">
      {{ todo.done ? '未完了に戻す' : '完了' }}
    </button>
  </li>
</template>
