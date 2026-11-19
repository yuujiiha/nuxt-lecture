export default defineEventHandler(async () => {
  await sleep(1000)
  return [
    { id: 1, title: '新しいオフィスがオープンしました' },
    { id: 2, title: '社内勉強会を毎週開催しています' }
  ]
})
