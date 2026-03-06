"use client"
import { useAppSelector } from "@/lib/hooks"

export default function TextCard (){
    // Get Global State
    const count = useAppSelector((state) => state.counter.value)

    return (
        <section>
            <p>In another Global State: {count}</p>
        </section>
    )
}