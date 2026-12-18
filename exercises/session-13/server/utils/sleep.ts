export function sleep(ms: number) {
  // 指定したミリ秒だけ待つ（通信に時間がかかる状況を再現するため）
  return new Promise(resolve => setTimeout(resolve, ms))
}
