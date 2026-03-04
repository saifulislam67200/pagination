import { configureStore } from '@reduxjs/toolkit'
import { cartSlice } from './features/cart/cart.slice'
import { api } from './api/api'

export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [],
      },
    }).concat(api.middleware),
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch