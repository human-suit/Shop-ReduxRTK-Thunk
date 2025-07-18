import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from '@reduxjs/toolkit'
import type { Product } from '../../shared/types'

export const fetchProducts = createAsyncThunk<Product[]>(
  'products/fetch',
  async () => {
    const res = await fetch(
      'https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json'
    )
    const data: Product[] = await res.json()
    return data
  }
)

type productState = {
  items: Product[]
  loading: boolean
  error: string | null
}

const initialState: productState = {
  items: [],
  loading: false,
  error: null,
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProducts(state) {
      state.items = []
    },
    setManualError(state, action: PayloadAction<string>) {
      state.error = action.payload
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

export const { clearProducts, setManualError } = productSlice.actions
export default productSlice.reducer
