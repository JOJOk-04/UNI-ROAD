import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ProductCard from "./components/ProductCard";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import FormularioPublicar from "./components/FormularioPublicar";
import { supabase } from "./services/supabase";

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");
  const [mostrarPublicar, setMostrarPublicar] = useState(false);

  // Efecto para escuchar la autenticación real de Supabase
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUsuario(session?.user ?? null);
      setCargandoSesion(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUsuario(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
  };

  const productosDePrueba = [
    { id: 1, titulo: "Libro de Cálculo Diferencial", precio: 250, categoria: "Libros y Cursos", url_imagen: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop", vendedor: "Carlos R.", calificacion_promedio: 4.8, punto_entrega: "Entrada principal FIME" },
    { id: 2, titulo: "Tacos de Canasta (Orden de 5)", precio: 45, categoria: "Comida", url_imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=600&auto=format&fit=crop", vendedor: "Ana M.", calificacion_promedio: 5.0, punto_entrega: "Explanada de Rectoría" }
  ];

  const productosFiltrados = categoriaActiva === "Todas" 
    ? productosDePrueba 
    : productosDePrueba.filter(producto => producto.categoria === categoriaActiva);

  if (cargandoSesion) {
    return <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center font-bold text-[#004b87]">Cargando UNI-ROAD...</div>;
  }

  if (!usuario) {
    return <Login />;
  }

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
            <p className="text-gray-500 mt-1 font-medium">Mostrando {productosFiltrados.length} resultados</p>
          </div>

          {productosFiltrados.length > 0 ? (
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-10">
              {productosFiltrados.map((producto) => (
                <ProductCard key={producto.id} producto={producto} />
              ))}
            </section>
          ) : (
            <div className="bg-white rounded-3xl border border-gray-100 p-16 text-center text-gray-400">
              Aún no hay productos en esta categoría.
            </div>
          )}
        </main>
      </div>

      {mostrarPublicar && <FormularioPublicar onClose={() => setMostrarPublicar(false)} />}
    </div>
  );
}