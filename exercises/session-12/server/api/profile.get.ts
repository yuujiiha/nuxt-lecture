export default defineEventHandler(async () => {
  await sleep(500)
  return { name: '山田 花子', role: 'フロントエンドエンジニア' }
})
