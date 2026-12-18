export function useCart() {
  const state = reactive({
    count: 0, // items
    total: 0 // yen
  })

  function add(price: number) {
    state.count++
    state.total += price
    console.log('カートに追加', state.count, state.total)
  }

  return { ...state, add }
}
