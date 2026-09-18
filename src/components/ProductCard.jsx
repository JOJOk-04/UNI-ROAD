import { Star, MapPin, MessageCircle } from "lucide-react";

export default function ProductCard({ producto }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 flex flex-col group">
      {/* Imagen del producto */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img 
          src={producto.url_imagen} 
          alt={producto.titulo} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#004b87] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {producto.categoria}
        </span>
      </div>

      {/* Contenido de la tarjeta */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{producto.titulo}</h3>
          <span className="text-xl font-black text-[#004b87]">${producto.precio}</span>
        </div>

        {/* Sistema de reputación */}
        <div className="flex items-center gap-1.5 mb-4">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-medium text-gray-700">
            {producto.vendedor} <span className="text-gray-400 font-normal">({producto.calificacion_promedio})</span>
          </span>
        </div>

        <div className="mt-auto space-y-4">
          {/* Enlace al punto de entrega */}
          <a 
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(producto.punto_entrega)}`} 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors bg-gray-50 p-2 rounded-lg"
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="truncate">Entregar en: {producto.punto_entrega}</span>
          </a>

         {/* Botón de acción */}
          <button 
            onClick={() => alert(`📩 Iniciando chat con ${producto.vendedor}...\n\n🛒 Producto: ${producto.titulo}\n💰 Precio: $${producto.precio}\n📍 Entregar en: ${producto.punto_entrega}`)}
            className="w-full flex items-center justify-center gap-2 bg-[#FFD100] text-gray-900 font-bold py-2.5 rounded-xl hover:bg-[#e6bd00] transition-colors active:scale-[0.98]"
          >
            <MessageCircle className="w-5 h-5" />
            Contactar para Comprar
          </button>
        </div>
      </div>
    </div>
  );
}