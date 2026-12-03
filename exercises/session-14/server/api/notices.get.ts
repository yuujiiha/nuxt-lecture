export default defineEventHandler(async () => {
  await sleep(300)
  return [
    { id: 1, title: '年末年始の営業について', date: '2026-12-01' },
    { id: 2, title: '新しい講座を公開しました', date: '2026-11-20' },
    { id: 3, title: 'メンテナンスのお知らせ', date: '2026-11-10' }
  ]
})
