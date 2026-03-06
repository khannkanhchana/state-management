"use client"
import { decrement, increment } from "@/lib/features/counterSlice"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"

export default function Card (){
    // Get Global State or get data(read data)
    const count = useAppSelector((state) => state.counter.value)
     
    // dispatch action (take action)
    const dispathch = useAppDispatch()

    return (
        <section>
            <p>Calling Global State: {count}</p>
            <button onClick={() => dispathch(increment())}>Increase Button</button>
            {/* <button onClick={() => dispathch(decrement())}>Decrease Button</button> */}
        </section>
    )
}