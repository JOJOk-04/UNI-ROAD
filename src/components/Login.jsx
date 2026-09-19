import { useState } from "react";
import { Mail, Lock, AlertCircle, CheckCircle2, User, Phone } from "lucide-react";
import { supabase } from "../services/supabase";

export default function Login() {
  const [esRegistro, setEsRegistro] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const manejarAuth = async (e) => {
    e.preventDefault();
    setError(null);
    setMensaje(null);

    if (!email.endsWith("@uanl.edu.mx")) {
      setError("Acceso denegado. Solo correos @uanl.edu.mx");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setCargando(true);

    try {
      if (esRegistro) {
        if (!nombre.trim() || !telefono.trim()) throw new Error("Llena todos los campos.");
        
        // Aquí enviamos el nombre y teléfono como "metadata" para que el trigger de SQL los atrape
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: { data: { nombre: nombre, telefono: telefono } }
        });
        if (error) throw error;
        setMensaje("¡Registro exitoso! Ya puedes iniciar sesión.");
        setEsRegistro(false); // Lo regresamos a la vista de login
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw new Error("Correo o contraseña incorrectos.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-[#004b87] mb-2 tracking-tight">UNI-ROAD</h1>
          <p className="text-gray-500 font-medium">{esRegistro ? "Crea tu cuenta de estudiante" : "El mercado exclusivo de la UANL"}</p>
        </div>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-start gap-2 text-sm font-medium">
            <AlertCircle className="w-5 h-5 shrink-0" /> <p>{error}</p>
          </div>
        )}
        {mensaje && (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 flex items-start gap-2 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5 shrink-0" /> <p>{mensaje}</p>
          </div>
        )}

        <form onSubmit={manejarAuth} className="space-y-4">
          {esRegistro && (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre Completo</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej. Jorge Guevara" className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-[#004b87] outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">WhatsApp (10 dígitos)</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input type="tel" required value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="8100000000" className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-[#004b87] outline-none" />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Correo Institucional</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value.trim())} placeholder="tu.nombre@uanl.edu.mx" className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-[#004b87] outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Contraseña</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full border border-gray-200 rounded-xl py-3 pl-10 pr-4 focus:ring-2 focus:ring-[#004b87] outline-none" />
            </div>
          </div>

          <button type="submit" disabled={cargando} className="w-full bg-[#004b87] text-white font-bold py-3 rounded-xl hover:bg-[#003865] transition-all disabled:opacity-50 mt-2">
            {esRegistro ? "Completar Registro" : "Iniciar Sesión"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          {esRegistro ? "¿Ya tienes cuenta?" : "¿Eres nuevo en UNI-ROAD?"}{" "}
          <button type="button" onClick={() => setEsRegistro(!esRegistro)} className="text-[#004b87] font-bold hover:underline">
            {esRegistro ? "Inicia Sesión aquí" : "Regístrate aquí"}
          </button>
        </p>
      </div>
    </div>
  );
}