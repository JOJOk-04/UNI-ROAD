import { Search, PlusCircle, LogOut } from "lucide-react"; export default function Navbar({ usuario, setUsuario, setMostrarPublicar }) { return (
<header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
    {/* Izquierda: Logo y Nombre */}
    <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#004b87] rounded-xl flex items-center justify-center text-white font-bold text-xl">
            UR
        </div>
        <span className="text-2xl font-extrabold text-[#004b87] tracking-tight">UNI-ROAD</span>
    </div>

    {/* Centro: Barra de Búsqueda */}
    <div className="flex-1 max-w-2xl mx-8">
        <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#004b87] transition-colors" />
            <input type="text" placeholder="Buscar libros, comida, electrónica en la UNI..." className="w-full bg-gray-100 text-gray-900 rounded-full py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#004b87]/20 focus:bg-white border border-transparent focus:border-[#004b87] transition-all"
            />
        </div>
    </div>

    {/* Derecha: Botón de Publicar, Foto de Perfil y Salir */}
    <div className="flex items-center gap-5">
        <button onClick={()=> setMostrarPublicar(true)}
          className="flex items-center gap-2 bg-[#004b87] text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#003865] transition-all hover:shadow-lg hover:shadow-blue-900/20 active:translate-y-0"
        >
          <PlusCircle className="w-5 h-5" />
          Publicar
        </button> {/* Foto de perfil (Avatar generado dinámicamente) */}
        <div className="flex items-center gap-3 border-l border-gray-200 pl-5">
            <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-gray-900 leading-tight">Estudiante</p>
                <p className="text-xs text-gray-500">{usuario?.email}</p>
            </div>
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${usuario?.email}`} alt="Perfil" className="w-10 h-10 rounded-full bg-blue-50 border-2 border-blue-100" />
            <button onClick={()=> setUsuario(null)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors ml-1"
            title="Cerrar sesión"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
    </div>
</header>
); }