import Link from "next/link"
import IconoCarrito from "./IconoCarrito"

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-slate-800 shadow-lg sticky top-0 z-10">
        <Link href="/" className="text-xl font-extrabold text-teal-400">
            Lumo <span className="text-white">.</span>       
        </Link>
        <div className="flex gap-6">
            <Link href="/" className="text-gray-300 hover:text-white">Catalogo</Link>
            <Link href="/acerca" className="text-gray-300 hover:text-white">Acerca</Link>
            <IconoCarrito/>
        </div>
    </nav>
  )
}

export default Navbar