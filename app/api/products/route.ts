import { NextRequest, NextResponse } from "next/server"

const baseApi = process.env.NEXT_PUBLIC_API
export async function GET(){
    const res = await fetch(`${baseApi}/products`)
    const data = await res.json()
    return NextResponse.json(data);
}

export async function POST(req: NextRequest){
    const body = await req.json()
    const res = await fetch(`${baseApi}/products`,{
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    })
    console.log("body", req)
    const data = await res.json()
    return NextResponse.json(data);
    
}

// ✅ UPDATE product
export async function UPDATE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json()

  const res = await fetch(`${baseApi}/products/${params.id}`, {
    method: "PUT", // or PATCH (depends backend)
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  })

  const data = await res.json()
  return NextResponse.json(data)
}

// ✅ DELETE product
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const res = await fetch(`${baseApi}/products/${params.id}`, {
    method: "DELETE",
  })

  const data = await res.json()
  return NextResponse.json(data)
}