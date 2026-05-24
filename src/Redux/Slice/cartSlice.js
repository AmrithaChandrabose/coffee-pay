import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find(item => item.id == action.payload.id)

    // Add only if item does not already exist
      if (!existingItem) {

        state.push({
          ...action.payload,
          quantity: 1
        })
      }
    },

    incrementQty: (state, action) => {
      const item = state.find(item => item.id == action.payload)

      if (item) {
        item.quantity += 1
      }
    },

    decrementQty: (state, action) => {
      const item = state.find(item => item.id == action.payload)

      if (item && item.quantity > 1) {
        item.quantity -= 1
      }
    },

    removeItem: (state, action) => {
      return state.filter(item => item.id !== action.payload)
    },
    clearCart: () => {
      return []
    }
  }
})

export const { addToCart, incrementQty, decrementQty, removeItem, clearCart} = cartSlice.actions
export default cartSlice.reducer