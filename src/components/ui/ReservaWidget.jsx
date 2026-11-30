import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuthStore } from '../../store/authStore';

export default function ReservaWidget({ propiedad }) {
    const { isAuthenticated, user } = useAuthStore();
    const navigate = useNavigate();

    // Estados del formulario
    const [fechaEntrada, setFechaEntrada] = useState('');
    const [fechaSalida, setFechaSalida] = useState('');
    const [huespedes, setHuespedes] = useState(1);
    const [metodoPago, setMetodoPago] = useState('tarjeta_credito');
    
    // Estados de UI
    const [noches, setNoches] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    // Calcular noches automáticamente cuando cambian las fechas
    useEffect(() => {
        if (fechaEntrada && fechaSalida) {
            const start = new Date(fechaEntrada);
            const end = new Date(fechaSalida);
            const diffTime = end - start;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            setNoches(diffDays > 0 ? diffDays : 0);
        } else {
            setNoches(0);
        }
    }, [fechaEntrada, fechaSalida]);

    const handleReserva = async (e) => {
        e.preventDefault();
        setError(null);

        if (!isAuthenticated) return navigate('/login');
        if (noches <= 0) return setError('La fecha de salida debe ser posterior a la de entrada.');
        
        setLoading(true);
        try {
            await api.post('/reservas', {
                propiedad_id: propiedad.propiedad_id,
                fecha_entrada: fechaEntrada,
                fecha_salida: fechaSalida,
                numero_huespedes: parseInt(huespedes),
                metodo_pago: metodoPago
            });
            
            setSuccess(true);
        } catch (err) {
            // Aquí capturamos el error de overbooking (ACID) disparado por PostgreSQL
            setError(err.response?.data?.error?.message || 'Error al procesar la reserva.');
        } finally {
            setLoading(false);
        }
    };

    // Validaciones de UI según el usuario activo
    const esMiPropiedad = user?.usuario_id === propiedad.anfitrion_id;
    const botonDeshabilitado = loading || noches === 0 || esMiPropiedad || success;

    if (success) {
        return (
            <div className="bg-green-50 p-6 rounded-2xl border border-green-200 text-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl">✓</div>
                <h3 className="text-xl font-bold text-green-800 mb-2">¡Reserva Confirmada!</h3>
                <p className="text-green-600 mb-6">Tu pago se procesó exitosamente.</p>
                <button onClick={() => navigate('/')} className="w-full bg-green-600 text-white font-bold py-2 rounded-xl hover:bg-green-700 transition-colors">
                    Volver al inicio
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
            <div className="flex items-end mb-6">
                <span className="text-3xl font-bold text-gray-900">${propiedad.precio_noche}</span>
                <span className="text-gray-500 ml-1 mb-1">MXN / noche</span>
            </div>

            {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 text-center">{error}</div>}
            
            {esMiPropiedad && (
                <div className="bg-orange-50 text-orange-700 p-3 rounded-lg text-sm mb-4 text-center font-medium">
                    Esta es tu propiedad. No puedes reservarla tú mismo.
                </div>
            )}

            <form onSubmit={handleReserva} className="space-y-4">
                <div className="grid grid-cols-2 gap-2 border border-gray-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-brand-500">
                    <div className="p-2 border-r border-gray-300 bg-gray-50">
                        <label className="block text-xs font-bold text-gray-700 uppercase">Llegada</label>
                        <input 
                            type="date" 
                            required 
                            className="w-full bg-transparent outline-none text-sm mt-1 cursor-pointer"
                            min={new Date().toISOString().split('T')[0]} // No permite fechas pasadas
                            value={fechaEntrada}
                            onChange={(e) => setFechaEntrada(e.target.value)}
                        />
                    </div>
                    <div className="p-2 bg-gray-50">
                        <label className="block text-xs font-bold text-gray-700 uppercase">Salida</label>
                        <input 
                            type="date" 
                            required 
                            className="w-full bg-transparent outline-none text-sm mt-1 cursor-pointer"
                            min={fechaEntrada || new Date().toISOString().split('T')[0]}
                            value={fechaSalida}
                            onChange={(e) => setFechaSalida(e.target.value)}
                        />
                    </div>
                </div>

                <div className="border border-gray-300 rounded-xl p-2 bg-gray-50">
                    <label className="block text-xs font-bold text-gray-700 uppercase">Huéspedes</label>
                    <select 
                        className="w-full bg-transparent outline-none mt-1 cursor-pointer text-sm"
                        value={huespedes}
                        onChange={(e) => setHuespedes(e.target.value)}
                    >
                        {[...Array(propiedad.capacidad_maxima)].map((_, i) => (
                            <option key={i + 1} value={i + 1}>{i + 1} {i === 0 ? 'huésped' : 'huéspedes'}</option>
                        ))}
                    </select>
                </div>

                <div className="border border-gray-300 rounded-xl p-2 bg-gray-50">
                    <label className="block text-xs font-bold text-gray-700 uppercase">Método de Pago</label>
                    <select 
                        className="w-full bg-transparent outline-none mt-1 cursor-pointer text-sm"
                        value={metodoPago}
                        onChange={(e) => setMetodoPago(e.target.value)}
                    >
                        <option value="tarjeta_credito">Tarjeta de Crédito</option>
                        <option value="tarjeta_debito">Tarjeta de Débito</option>
                        <option value="paypal">PayPal</option>
                    </select>
                </div>

                {noches > 0 && (
                    <div className="py-4 space-y-2 text-gray-700">
                        <div className="flex justify-between">
                            <span>${propiedad.precio_noche} x {noches} noches</span>
                            <span>${propiedad.precio_noche * noches}</span>
                        </div>
                        <div className="flex justify-between border-t border-gray-200 pt-2 font-bold text-lg text-gray-900">
                            <span>Total</span>
                            <span>${propiedad.precio_noche * noches} MXN</span>
                        </div>
                    </div>
                )}

                <button 
                    type="submit" 
                    disabled={botonDeshabilitado}
                    className="w-full bg-brand-600 text-white font-bold py-3 px-4 rounded-xl mt-4 hover:bg-brand-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {!isAuthenticated ? 'Inicia sesión para reservar' : loading ? 'Procesando pago...' : 'Reservar y Pagar'}
                </button>
            </form>
        </div>
    );
}