'use client'
import Image from "next/image";
import { useState,useEffect } from "react";
import Link from "next/link";
import Loader from "./components/Loader";

export default function Home() {
  const [productos,setProductos] = useState([])
  const [cargando,setCargando] =  useState(true)
  const [error,setError] =useState(null)

    useEffect(() => {
    async function cargar() {
      try {
        setCargando(true)
        const res = await fetch("https://fakestoreapi.com/products")
        if (!res.ok) throw new Error("No se pudo cargar el catalogo")
        setProductos(await res.json())
      } catch (err) {
        setError(err.message)
      } finally {
        setCargando(false)
      }
    }
    cargar()
  }, [])

  if (cargando) return <Loader texto="Cargando productos..." />
  if (error) return <p className="p-8 text-red-400">Error: {error}</p>

  return (
 <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Catalogo</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productos.map((producto)=>(
          <Link
            href={`/producto/${producto.id}`}
            key={producto.id}
            className="bg-slate-800 rounded-lg p-4 hover:scale-105 transition-transform"
          >
            <img 
              src={producto.image} 
              alt={producto.title}
              className="h-40 w-full object-contain mb-3"
              />
            <h2 className="text-sm font-semibold line-clamp-2 mb-1">{producto.title}</h2>
            <p className="text-teal-400 font-bold">{producto.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
