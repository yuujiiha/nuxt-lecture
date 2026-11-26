const words = [
  'javascript', 'java', 'typescript', 'nuxt', 'next', 'vue', 'vite', 'vitest',
  'react', 'node', 'nitro', 'npm', 'pinia', 'promise', 'python', 'php'
]

export default defineEventHandler(async (event) => {
  const { q } = getQuery(event)
  const keyword = String(q ?? '').toLowerCase()
  await sleep(300)
  return words.filter(word => word.startsWith(keyword))
})
