export function useCart() {
  // カートの状態と、カートに追加する関数を返す composable
  const state = reactive({
    count: 0, // 商品の点数
    total: 0 // 合計金額（円）
  })

  function add(price: number) {
    state.count++
    state.total += price
    console.log('カートに追加しました', state.count, '点', state.total, '円')
  }

  return { ...state, add }
}
