import { configureStore } from '@reduxjs/toolkit'
import favoritesReduced from './favorites'

export const store = configureStore({
  reducer: {
    favorites: favoritesReduced,
  },
})
