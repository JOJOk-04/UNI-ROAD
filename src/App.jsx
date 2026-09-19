import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ProductCard from "./components/ProductCard";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import FormularioPublicar from "./components/FormularioPublicar";
import ProductoDetalle from "./components/ProductoDetalle"; // <- Faltaba importar esto
import { supabase } from "./services/supabase";

export default function App() {
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");
  const [mostrarPublicar, setMostrarPublicar] = useState(false);
  const [productos, setProductos] = useState([]); 

  const cargarProductos = async () => {
    const { data, error } = await supabase.from("productos").select("*").order("creado_en", { ascending: false });
    if (!error && data) {
      setProductos(data);
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUsuario(session?.user ?? null);
      setCargandoSesion(false);
      if (session?.user) cargarProductos(); 
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUsuario(session?.user ?? null);
      if (session?.user) cargarProductos();
    });

    return () => subscription.unsubscribe();
  }, []);

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
  };

  const productosFiltrados = categoriaActiva === "Todas" 
    ? productos 
    : productos.filter(producto => producto.categoria === categoriaActiva);

  if (cargandoSesion) return <div className="min-h-screen flex items-center justify-center font-bold text-[#004b87]">Cargando UNI-ROAD...</div>;
  if (!usuario) return <Login />;

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] font-sans">
      <Navbar usuario={usuario} setUsuario={cerrarSesion} setMostrarPublicar={setMostrarPublicar} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar setCategoriaActiva={setCategoriaActiva} />

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {categoriaActiva === "Todas" ? "Descubre en UNI-ROAD" : `Categoría: ${categoriaActiva}`}
            </h1>
            <p className="text-gray-500 mt-1 font-medium">Mostrando {productosFiltrados.length} resultados reales</p>
          </div>

          {productosFiltrados.length > 0 ? (
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-10">
              {/* Aquí es donde debe ir el mapeo para que se acomoden bien en pantalla */}
              {productosFiltrados.map((producto) => (
                <ProductCard 
                  key={producto.id} 
                  producto={producto} 
                  onVerDetalle={setProductoSeleccionado} 
                />
              ))}
            </section>
          ) : (
            <div className="bg-white rounded-3xl border border-gray-100 p-16 text-center text-gray-400">
              Aún no hay productos en esta categoría. ¡Sé el primero en publicar!
            </div>
          )}
        </main>
      </div>

      {mostrarPublicar && (
        <FormularioPublicar 
          usuario={usuario} 
          onClose={() => setMostrarPublicar(false)} 
          alPublicar={cargarProductos} 
        />
      )}

      {/* Y aquí está tu ventana de detalles oculta esperando a que le den clic */}
      {productoSeleccionado && (
        <ProductoDetalle 
          producto={productoSeleccionado} 
          usuario={usuario} 
          onClose={() => setProductoSeleccionado(null)} 
        />
      )}
    </div>
  );
}