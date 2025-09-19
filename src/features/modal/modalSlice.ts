import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from '@reduxjs/toolkit'
import type { Product } from '../../shared/types'

export const fetchProducts = createAsyncThunk<Product[]>(
  'shop/fetchProducts',
  async () => {
    const res = await fetch(
      'https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json'
    )
    const data: Product[] = await res.json()
    return data
  }
)

export type CartItem = {
  id: number
  product: Product
  quantity: number
}

interface ShopState {
  items: Product[]
  cart: CartItem[]
  loading: boolean
  error: string | null
}

const initialState: ShopState = {
  items: [],
  cart: [],
  loading: false,
  error: null,
}

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {
    addToCart(
      state,
      action: PayloadAction<{ product: Product; quantity: number }>
    ) {
      const { product, quantity } = action.payload
      const index = state.cart.findIndex((i) => i.id === product.id)
      if (index !== -1) {
        state.cart[index].quantity += quantity
      } else {
        state.cart.push({ id: product.id, product, quantity })
      }
    },
    changeQuantity(
      state,
      action: PayloadAction<{ id: number; delta: number }>
    ) {
      const item = state.cart.find((i) => i.id === action.payload.id)
      if (item) {
        item.quantity += action.payload.delta
        if (item.quantity < 1) item.quantity = 1
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(
        fetchProducts.fulfilled,
        (state, action: PayloadAction<Product[]>) => {
          state.items = action.payload
          state.loading = false
        }
      )
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Ошибка загрузки'
      })
  },
})

export const { addToCart, changeQuantity } = shopSlice.actions
export default shopSlice.reducer
