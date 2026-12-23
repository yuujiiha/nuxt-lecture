<script setup lang="ts">
type Todo = {
  id: number
  title: string
  done: boolean
}

const todos = ref<Todo[]>([
  { id: 1, title: 'スライドを読む', done: false },
  { id: 2, title: '演習1を解く', done: false },
  { id: 3, title: '報告を書く', done: false }
])

function toggleTodo(id: number) {
  const todo = todos.value.find(item => item.id === id)
  if (todo) todo.done = !todo.done
}
</script>

<template>
  <div>
    <h1>演習2：やることリスト</h1>
    <ul class="card">
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggled="toggleTodo"
      />
    </ul>
  </div>
</template>
