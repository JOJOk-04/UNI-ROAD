import { useState } from "react";
import { X, Upload } from "lucide-react";
import { supabase } from "../services/supabase";

export default function FormularioPublicar({ onClose, usuario, alPublicar }) {
  const [titulo, setTitulo] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("Comida");
  const [punto_entrega, setPuntoEntrega] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagen, setImagen] = useState(null); // Nuevo estado para guardar el archivo
  const [cargando, setCargando] = useState(false);

  const subirImagen = async (archivo) => {
    // 1. Crear un nombre único para que no se sobreescriban fotos con el mismo nombre
    const extension = archivo.name.split('.').pop();
    const nombreArchivo = `${usuario.id}-${Date.now()}.${extension}`;

    // 2. Subir la imagen al "bucket" de Storage llamado 'productos'
    const { data, error } = await supabase.storage
      .from('productos')
      .upload(nombreArchivo, archivo);

    if (error) {
      throw new Error("Error al subir la imagen: " + error.message);
    }

    // 3. Pedirle a Supabase que nos devuelva el enlace (URL) público de la foto
    const { data: { publicUrl } } = supabase.storage
      .from('productos')
      .getPublicUrl(nombreArchivo);

    return publicUrl;
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    if (!imagen) {
      alert("Por favor selecciona una imagen para tu producto.");
      return;
    }

    setCargando(true);

    try {
      // 4. Primero subimos la imagen y obtenemos la URL real
      const urlReal = await subirImagen(imagen);

      // 5. Luego guardamos los datos del producto en PostgreSQL con la URL de Storage
      const { error } = await supabase.from("productos").insert([
        {
          vendedor_id: usuario.id,
          titulo: titulo,
          descripcion: descripcion,
          precio: parseFloat(precio),
          categoria: categoria,
          punto_entrega: punto_entrega,
          url_imagen: urlReal, 
          estado: "Activo"
        }
      ]);

      if (error) throw error;

      alert("¡Publicación creada con éxito!");
      alPublicar(); 
      onClose(); 
    } catch (err) {
      alert(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200 h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-6 border-b border-gray-100 shrink-0">
          <h2 className="text-2xl font-bold text-[#004b87]">Publicar Artículo</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form className="p-6 space-y-4 overflow-y-auto flex-1" onSubmit={manejarSubmit}>
          {/* Botón para subir la imagen */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Fotografía del producto</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
              <input 
                type="file" 
                accept="image/*" 
                required 
                onChange={(e) => setImagen(e.target.files[0])}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center justify-center gap-2">
                <Upload className="w-8 h-8 text-blue-400" />
                <p className="text-sm font-medium text-gray-600">
                  {imagen ? imagen.name : "Haz clic o arrastra una imagen aquí"}
                </p>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Título del producto</label>
            <input type="text" required value={titulo} onChange={(e) => setTitulo(e.target.value)} className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none" placeholder="Ej. Libro de Cálculo" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Precio ($)</label>
              <input type="number" required value={precio} onChange={(e) => setPrecio(e.target.value)} className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none" placeholder="0.00" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Categoría</label>
              <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none bg-white">
                <option>Comida</option>
                <option>Ropa Usada/Nueva</option>
                <option>Electrónica</option>
                <option>Material Escolar</option>
                <option>Libros y Cursos</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Punto de Entrega en UANL</label>
            <input type="text" required value={punto_entrega} onChange={(e) => setPuntoEntrega(e.target.value)} className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none" placeholder="Ej. Entrada principal FIME" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Descripción</label>
            <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-[#004b87] outline-none" placeholder="Detalles del estado del producto..." rows="2"></textarea>
          </div>
          <button type="submit" disabled={cargando} className="w-full bg-[#FFD100] text-gray-900 font-bold py-3.5 rounded-xl hover:bg-[#e6bd00] transition-colors mt-4 disabled:opacity-50">
            {cargando ? "Subiendo foto y publicando..." : "Publicar ahora"}
          </button>
        </form>
      </div>
    </div>
  );
}