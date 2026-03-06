import { createSlice } from "@reduxjs/toolkit"
import { create } from "domain"

// Define type or interface
export interface CounterState {
    value: number
}
// 1 . define initialize state
const initialState: CounterState = {
    value: 10
}

// 2. define reducer
export const counterSlice = createSlice({
    name : "counter",
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1
        },
        decrement: (state) => {
            state.value -= 1
        }
    }
})

// export action of reducer
export const { increment, decrement } = counterSlice.actions

// 3. Export reducer 
export default counterSlice.reducer
