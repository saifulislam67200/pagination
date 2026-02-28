import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface CartState {
  data: number[]
}

const initialState: CartState = {
  data: []
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    productIncrement: (state) => {
      state.data.push(1)
    },
    productDecrement: (state) => {
      state.data.pop()
    },
    addToCart: (state, action: PayloadAction<number>) => {
      state.data.push(action.payload)
    },
    removeToCart: (state, action: PayloadAction<number>) => {
      const index = state.data.indexOf(action.payload)
      if (index > -1) {
        state.data.splice(index, 1)
      }
    },

    removeAllCart: (state) => {
      state.data = []
    },

  },
})

// Action creators are generated for each case reducer function
export const { productIncrement, productDecrement, addToCart, removeToCart, removeAllCart } = cartSlice.actions

export default cartSlice.reducer