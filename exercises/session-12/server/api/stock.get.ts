// この API は、わざと毎回失敗します
export default defineEventHandler(async () => {
  await sleep(500)
  throw createError({ status: 503, statusText: 'Service Unavailable' })
})
