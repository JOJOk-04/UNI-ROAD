import { useState, useEffect } from "react";
import { X, MapPin, User, Star, Send, MessageCircle } from "lucide-react";
import { supabase } from "../services/supabase";

export default function ProductoDetalle({ producto, usuario, onClose }) {
  const [vendedor, setVendedor] = useState(null);
  const [resenas, setResenas] = useState([]);
  const [nuevoComentario, setNuevoComentario] = useState("");
  const [estrellas, setEstrellas] = useState(5);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const cargarDatos = async () => {
      // Obtener perfil del vendedor
      const { data: perfilData } = await supabase
        .from("perfiles")
        .select("*")
        .eq("id", producto.vendedor_id)
        .single();
      if (perfilData) setVendedor(perfilData);

      // Obtener reseñas del vendedor
      const { data: resenasData } = await supabase
        .from("resenas")
        .select("*, comprador_id")
        .eq("vendedor_id", producto.vendedor_id)
        .order("creado_en", { ascending: false });
      if (resenasData) setResenas(resenasData);
    };
    cargarDatos();
  }, [producto.vendedor_id]);

  const enviarResena = async (e) => {
    e.preventDefault();
    if (!nuevoComentario.trim()) return;
    setCargando(true);

    const { error } = await supabase.from("resenas").insert([
      {
        producto_id: producto.id,
        vendedor_id: producto.vendedor_id,
        comprador_id: usuario.id,
        estrellas: estrellas,
        comentario: nuevoComentario
      }
    ]);

    if (!error) {
      setResenas([{ estrellas, comentario: nuevoComentario, id: Date.now() }, ...resenas]);
      setNuevoComentario("");
    }
    setCargando(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-200">
        
        {/* Lado izquierdo: Imagen y Detalles del Producto */}
        <div className="w-full md:w-1/2 bg-gray-50 flex flex-col relative">
          <button onClick={onClose} className="absolute top-4 left-4 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm text-gray-700 md:hidden z-10">
            <X className="w-5 h-5" />
          </button>
          <div className="h-64 md:h-2/3 bg-gray-200 relative">
            <img src={producto.url_imagen} alt={producto.titulo} className="w-full h-full object-cover" />
            <span className="absolute bottom-4 left-4 bg-white/90 text-[#004b87] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              {producto.categoria}
            </span>
          </div>
          <div className="p-6 md:p-8 overflow-y-auto">
            <h2 className="text-3xl font-extrabold text-gray-900 leading-tight mb-2">{producto.titulo}</h2>
            <span className="text-3xl font-black text-[#004b87] block mb-4">${producto.precio}</span>
            <p className="text-gray-600 mb-6 leading-relaxed">{producto.descripcion || "Sin descripción adicional."}</p>
            
            {/* Link de Google Maps */}
            <div className="flex items-center gap-2 text-sm text-gray-700 bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
              <span>
                Entregar en:{" "}
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(producto.punto_entrega + " UANL Nuevo Leon")}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-bold text-[#004b87] hover:text-blue-500 hover:underline transition-colors ml-1"
                  title="Abrir ubicación en Google Maps"
                >
                  {producto.punto_entrega}
                </a>
              </span>
            </div>
          </div>
        </div>

        {/* Lado derecho: Perfil del Vendedor y Reseñas */}
        <div className="w-full md:w-1/2 flex flex-col bg-white relative max-h-[90vh]">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors hidden md:block z-10">
            <X className="w-6 h-6" />
          </button>
          
          <div className="p-8 pb-4 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Información del Vendedor</h3>
            {vendedor ? (
              <div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-[#004b87]">
                    <User className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{vendedor.nombre_completo}</h4>
                    
                    {/* Lógica condicional: Etiqueta de Nuevo o Promedio */}
                    {resenas.length > 0 ? (
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span>{vendedor.calificacion_promedio} Promedio en UNI-ROAD</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-sm font-bold text-[#004b87] mt-2 bg-blue-50 px-3 py-1 rounded-lg w-fit border border-blue-100">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
                        </span>
                        Vendedor Nuevo • Primera publicación
                      </div>
                    )}
                  </div>
                </div>

                {/* Botón de WhatsApp con link de la imagen */}
                {vendedor.telefono && (
                  <a 
                    href={`https://wa.me/52${vendedor.telefono}?text=${encodeURIComponent(`¡Hola ${vendedor.nombre_completo}! Vi tu anuncio de *${producto.titulo}* por$${producto.precio} en UNI-ROAD. ¿Sigue disponible?\n\nAquí te dejo la foto del producto: ${producto.url_imagen}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-bold py-3 rounded-xl hover:bg-[#20bd5a] transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Contactar por WhatsApp
                  </a>
                )}
              </div>
            ) : (
              <p className="text-gray-400">Cargando perfil...</p>
            )}
          </div>

          {/* Sección de Reseñas */}
          <div className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Opiniones sobre el vendedor</h3>
            {resenas.length > 0 ? (
              <div className="space-y-4 mb-6">
                {resenas.map((r) => (
                  <div key={r.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex text-yellow-400 mb-2">
                      {[...Array(r.estrellas)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400" />)}
                    </div>
                    <p className="text-sm text-gray-700">{r.comentario}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic mb-6">Aún no hay reseñas. ¡Sé el primero en calificar tu compra!</p>
            )}
          </div>

          {/* Formulario para agregar reseña */}
          <div className="p-6 border-t border-gray-100 bg-white shrink-0">
            <form onSubmit={enviarResena} className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-gray-700">Califica al vendedor:</span>
                <input 
                  type="range" min="1" max="5" value={estrellas} 
                  onChange={(e) => setEstrellas(Number(e.target.value))}
                  className="w-32 accent-yellow-400"
                />
                <span className="font-bold text-yellow-500 flex items-center gap-1">{estrellas} <Star className="w-4 h-4 fill-yellow-400" /></span>
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" required value={nuevoComentario} onChange={(e) => setNuevoComentario(e.target.value)}
                  placeholder="Escribe una opinión..." 
                  className="flex-1 border border-gray-200 rounded-xl px-4 focus:ring-2 focus:ring-[#004b87] outline-none text-sm"
                />
                <button type="submit" disabled={cargando} className="bg-[#004b87] text-white p-3 rounded-xl hover:bg-blue-800 transition-colors disabled:opacity-50">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}