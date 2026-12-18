<template>
  <div class="container">
    <header class="header">
      <NuxtLink to="/">#15 コンポーネントの基本</NuxtLink>
    </header>
    <main>
      <NuxtPage />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.7;
  color: #1f2933;
  background: #f7f8fa;
}
.container {
  max-width: 720px;
  margin: 0 auto;
  padding: 24px 16px;
}
.header a {
  font-weight: bold;
  color: #00a36c;
  text-decoration: none;
}
.card {
  padding: 16px;
  margin: 12px 0;
  background: #fff;
  border: 1px solid #dde2e8;
  border-radius: 8px;
}
button {
  padding: 8px 16px;
  font-size: 1rem;
  cursor: pointer;
}
.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.big {
  font-size: 2rem;
  font-weight: bold;
  font-variant-numeric: tabular-nums;
}
.muted {
  color: #6b7785;
}
ul.card {
  padding-left: 16px;
  list-style: none;
}
.parent {
  border-color: #00a36c;
}
.child {
  margin-left: 24px;
  border-style: dashed;
}
.todo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 0;
}
.done {
  color: #9aa5b1;
  text-decoration: line-through;
}
</style>
