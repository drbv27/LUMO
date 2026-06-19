'use client'
import Link from "next/link"
import { useCarrito } from "../store/useCarrito"

const IconoCarrito = () => {
    const cantidad = useCarrito((state)=>
        state.items.reduce((acc,it)=> acc+it.cantidad,0)
    )

  return (
    <Link href="/carrito" className="relative text-gray-300 hover:text-white">
        🛒
        {cantidad >0 && (
            <span className="absolute -top-2 -right-2 bg-teal-400 text-slate-900 text-xs font-bold rounded-full w-5 h-5 grid place-items-center">
                {cantidad}
            </span>
        )}
    </Link>
  )
}

export default IconoCarrito