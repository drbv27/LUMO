'use client'

import Loader from "@/app/components/Loader"
import { useParams } from "next/navigation"
import Link from "next/link"
import { useState,useEffect } from "react"

const ProductPage = () => {
    const params = useParams()
    const id = params.id
    /* console.log(params) */
    /* console.log(id) */

    const[producto,setProducto] = useState(null)
    const[cargando,setCargando] = useState(true)
    const[error,setError] = useState(null)

      useEffect(()=>{
        async function cargar(){
          try {
            setCargando(true)
            const res = await fetch(`https://fakestoreapi.com/products/${id}`)
            if(!res.ok) throw new Error("Producto no encontrado")
            const data = await res.json()
          setProducto(data)
          } catch (error) {
            setError(error.message)
          } finally{
            setCargando(false)
          }
        }
        cargar()
      },[id])

    if (cargando) return <Loader/>
    if (error) return <p className="p-8 text-red-400">Error: {error}</p>


  return (
        <div className="max-w-3xl mx-auto p-6">
        <Link href="/" className="text-teal-400 hover:underline">Volver al catalogo</Link>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            <img src={producto.image} alt={producto.title} className="h-72 w-full object-contain" />
            <div>
                <span className="text-xs uppercase text-gray-500">{producto.category}</span>
                <h1 className="text-2xl font-bold mb-2">{producto.title}</h1>
                <p className="text-3xl font-bold text-teal-400 mb-4">${producto.price}</p>
                <p className="text-gray-400 mb-6">{producto.description}</p>
                <button className="bg-teal-500 hover:bg-teal-300 text-slate-900 font-semibold px-6 py-3 rounded-lg">
                    Agregar al carrito
                </button>
            </div>
        </div>
    </div>
  )
}

export default ProductPage