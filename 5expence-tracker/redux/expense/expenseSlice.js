import { createSlice } from '@reduxjs/toolkit'

// Define the initial state using that type
const initialState = {
  expenses: [
    {
      id: 'e1',
      description: 'Milk',
      amount: 3.99,
      date: new Date('2026-12-19').toISOString(),
    },
    {
      id: 'e2',
      description: 'Bread',
      amount: 2.5,
      date: new Date('2026-12-18').toISOString(),
    },
    {
      id: 'e3',
      description: 'Groceries',
      amount: 45.8,
      date: new Date('2026-12-17').toISOString(),
    },
    {
      id: 'e4',
      description: 'Coffee',
      amount: 8.5,
      date: new Date('2026-12-15').toISOString(),
    },
    {
      id: 'e5',
      description: 'Gas',
      amount: 60.0,
      date: new Date('2026-12-14').toISOString(),
    },
    {
      id: 'e6',
      description: 'Restaurant',
      amount: 32.0,
      date: new Date('2026-12-12').toISOString(),
    },
    {
      id: 'e7',
      description: 'Electricity Bill',
      amount: 75.4,
      date: new Date('2026-12-10').toISOString(),
    },
    {
      id: 'e8',
      description: 'Internet',
      amount: 35.0,
      date: new Date('2026-12-08').toISOString(),
    },
    {
      id: 'e9',
      description: 'Taxi',
      amount: 12.5,
      date: new Date('2026-12-05').toISOString(),
    },
    {
      id: 'e10',
      description: 'Cinema',
      amount: 25.0,
      date: new Date('2026-12-02').toISOString(),
    },

    {
      id: 'e11',
      description: 'Supermarket',
      amount: 87.3,
      date: new Date('2026-11-29').toISOString(),
    },
    {
      id: 'e12',
      description: 'Lunch',
      amount: 18.0,
      date: new Date('2026-11-26').toISOString(),
    },
    {
      id: 'e13',
      description: 'Clothes',
      amount: 120.0,
      date: new Date('2026-11-24').toISOString(),
    },
    {
      id: 'e14',
      description: 'Water Bill',
      amount: 15.6,
      date: new Date('2026-11-21').toISOString(),
    },
    {
      id: 'e15',
      description: 'Pharmacy',
      amount: 28.9,
      date: new Date('2026-11-18').toISOString(),
    },
    {
      id: 'e16',
      description: 'Fuel',
      amount: 55.0,
      date: new Date('2026-11-15').toISOString(),
    },
    {
      id: 'e17',
      description: 'Gym',
      amount: 50.0,
      date: new Date('2026-11-12').toISOString(),
    },
    {
      id: 'e18',
      description: 'Pizza',
      amount: 24.5,
      date: new Date('2026-11-09').toISOString(),
    },
    {
      id: 'e19',
      description: 'Mobile Bill',
      amount: 20.0,
      date: new Date('2026-11-05').toISOString(),
    },
    {
      id: 'e20',
      description: 'Books',
      amount: 42.0,
      date: new Date('2026-11-01').toISOString(),
    },
  ],
}

export const expensesSlice = createSlice({
  name: 'expenses',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    addExpense: (state, action) => {
      state.expenses.push(action.payload)
    },
    updateExpense: (state, action) => {
      state.expenses = state.expenses.map((expense) =>
        expense.id === action.payload.id ? action.payload : expense,
      )
    },
    deleteExpense: (state, action) => {
      state.expenses = state.expenses.filter(({ id }) => id !== action.payload.id)
    },
  },
})

// Action creators are generated for each case reducer function
export const { addExpense, updateExpense, deleteExpense } =
  expensesSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state) => state.counter.value

export default expensesSlice.reducer
