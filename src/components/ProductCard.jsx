import { Star, MapPin } from "lucide-react";

export default function ProductCard({ producto, onVerDetalle }) {
  return (
    <div 
      onClick={() => onVerDetalle && onVerDetalle(producto)} 
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col group cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img src={producto.url_imagen} alt={producto.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#004b87] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {producto.categoria}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{producto.titulo}</h3>
          <span className="text-xl font-black text-[#004b87]">${producto.precio}</span>
        </div>
        
        {/* Sistema de reputación restaurado */}
        <div className="flex items-center gap-1.5 mb-4">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-medium text-gray-700">
            Ver detalles del vendedor
          </span>
        </div>
        
        <div className="mt-auto flex items-center gap-2 text-sm text-gray-500 bg-gray-50 p-2 rounded-lg">
          <MapPin className="w-4 h-4 shrink-0" />
          <span className="truncate">{producto.punto_entrega}</span>
        </div>
      </div>
    </div>
  );
}