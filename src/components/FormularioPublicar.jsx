import { X } from "lucide-react";

export default function FormularioPublicar({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-[#004b87]">Publicar Artículo</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form className="p-6 space-y-4" onSubmit={(e) => { e.preventDefault(); alert("¡Publicación creada con éxito!"); onClose(); }}>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Título del producto</label>
            <input type="text" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none" placeholder="Ej. Libro de Cálculo" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Precio ($)</label>
              <input type="number" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none" placeholder="0.00" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Categoría</label>
              <select className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none bg-white">
                <option>Comida</option>
                <option>Ropa Usada/Nueva</option>
                <option>Electrónica</option>
                <option>Material Escolar</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Punto de Entrega en UANL</label>
            <input type="text" required className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none" placeholder="Ej. Entrada principal FIME" />
          </div>
          <button type="submit" className="w-full bg-[#FFD100] text-gray-900 font-bold py-3.5 rounded-xl hover:bg-[#e6bd00] transition-colors mt-4">
            Publicar ahora
          </button>
        </form>
      </div>
    </div>
  );
}