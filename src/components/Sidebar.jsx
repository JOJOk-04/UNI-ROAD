import { Pizza, Shirt, Laptop, BookOpen, PenTool, LayoutGrid } from "lucide-react";

export default function Sidebar({ setCategoriaActiva }) {
  const categorias = [
    { nombre: "Todas", icon: LayoutGrid },
    { nombre: "Comida", icon: Pizza },
    { nombre: "Ropa Usada/Nueva", icon: Shirt },
    { nombre: "Electrónica", icon: Laptop },
    { nombre: "Libros y Cursos", icon: BookOpen },
    { nombre: "Material Escolar", icon: PenTool }
  ];

  return (
    <aside className="w-64 bg-white min-h-screen p-4 border-r border-gray-200">
      <h2 className="text-xl font-bold text-[#004b87] mb-6 px-2 tracking-tight">Categorías</h2>
      <nav className="space-y-1">
        {categorias.map((cat, index) => {
          const IconComponent = cat.icon;
          return (
            <button 
              key={index}
              onClick={() => setCategoriaActiva(cat.nombre)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-600 hover:text-[#004b87] hover:bg-blue-50/50 rounded-xl transition-all duration-200 font-medium group"
            >
              <IconComponent className="w-5 h-5 text-gray-400 group-hover:text-[#004b87] transition-colors" />
              {cat.nombre}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}