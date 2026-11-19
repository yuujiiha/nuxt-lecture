export default defineEventHandler(async () => {
  await sleep(1000)
  return { city: '東京', forecast: '晴れ' }
})
