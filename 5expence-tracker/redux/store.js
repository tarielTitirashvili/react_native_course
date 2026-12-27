import { configureStore } from '@reduxjs/toolkit'
import expensesSlice from './expense/expenseSlice'

export const store = configureStore({
  reducer: {
    expenses: expensesSlice
  }
})
