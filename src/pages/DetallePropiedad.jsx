import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import { MapPin, Wifi, Coffee, Shield, Check, Info, Star } from 'lucide-react';
import ReservaWidget from '../components/ui/ReservaWidget'; 
import ResenaForm from '../components/ui/ResenaForm';
import { useAuthStore } from '../store/authStore';

export default function DetallePropiedad() {
    const { id } = useParams();
    const [propiedad, setPropiedad] = useState(null);
    const [loading, setLoading] = useState(true);
    const [resenas, setResenas] = useState([]);
    const { user } = useAuthStore();

    useEffect(() => {
        const fetchDetalle = async () => {
            try {
                const response = await api.get(`/propiedades/${id}`);
                setPropiedad(response.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDetalle();
    }, [id]);

        const fetchResenas = async () => {
        try {
            const response = await api.get(`/propiedades/${id}/resenas`);
            setResenas(response.data.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        if (propiedad) fetchResenas();
    }, [propiedad]);

    if (loading) return <div className="text-center p-12 text-gray-500">Cargando detalles...</div>;
    if (!propiedad) return <div className="text-center p-12 text-red-500">Propiedad no encontrada</div>;

    const { detalles } = propiedad;
    const imagenPrincipal = detalles?.galeria_multimedia?.[0]?.url || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80';

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Cabecera (Se mantiene igual) */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900">{propiedad.titulo}</h1>
                <div className="flex flex-wrap items-center gap-4 text-gray-600 mt-2 text-sm">
                    <span className="flex items-center"><MapPin className="w-4 h-4 mr-1"/> {detalles?.ubicacion?.direccion_exacta}, {propiedad.ciudad}</span>
                    <span>•</span>
                    <span>{propiedad.capacidad_maxima} huéspedes máximo</span>
                    <span>•</span>
                    <span className="capitalize">{propiedad.tipo_espacio.replace('_', ' ')}</span>
                </div>
            </div>

            {/* Imagen Principal (Se mantiene igual) */}
            <div className="w-full h-[60vh] rounded-2xl overflow-hidden mb-8 shadow-md">
                <img src={imagenPrincipal} alt={propiedad.titulo} className="w-full h-full object-cover" />
            </div>

            {/* Grid de Contenido Principal */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                
                {/* Columna Izquierda (Contenido Enriquecido - Se mantiene igual) */}
                {/* Columna Izquierda (Contenido Enriquecido y Reseñas) */}
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">Acerca de este espacio</h2>
                        <p className="text-gray-700 whitespace-pre-line leading-relaxed">{detalles?.descripcion_larga}</p>
                    </section>

                    <hr className="border-gray-200" />

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Lo que este lugar ofrece</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {detalles?.amenidades?.conectividad?.map((amenidad, i) => (
                                <div key={i} className="flex items-center text-gray-700"><Wifi className="w-5 h-5 mr-3 text-gray-400"/> {amenidad}</div>
                            ))}
                            {detalles?.amenidades?.cocina?.map((amenidad, i) => (
                                <div key={i} className="flex items-center text-gray-700"><Coffee className="w-5 h-5 mr-3 text-gray-400"/> {amenidad}</div>
                            ))}
                            {detalles?.amenidades?.seguridad?.map((amenidad, i) => (
                                <div key={i} className="flex items-center text-gray-700"><Shield className="w-5 h-5 mr-3 text-gray-400"/> {amenidad}</div>
                            ))}
                        </div>
                    </section>

                    <hr className="border-gray-200" />

                    {/* SECCIÓN RESTAURADA: Reglas de la Casa */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4">Reglas de la casa</h2>
                        <ul className="space-y-3">
                            <li className="flex items-center text-gray-700"><Check className="w-5 h-5 mr-3 text-green-500"/> Check-in: {detalles?.reglas_casa?.check_in || 'Flexible'}</li>
                            <li className="flex items-center text-gray-700"><Check className="w-5 h-5 mr-3 text-green-500"/> Check-out: {detalles?.reglas_casa?.check_out || 'Flexible'}</li>
                            {detalles?.reglas_casa?.permite_mascotas && (
                                <li className="flex items-center text-gray-700"><Info className="w-5 h-5 mr-3 text-blue-500"/> Se admiten mascotas</li>
                            )}
                        </ul>
                    </section>

                    <hr className="border-gray-200" />

                    {/* NUEVA SECCIÓN: Reseñas */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4">Reseñas ({propiedad.detalles?.metricas_cacheadas?.total_resenas || 0})</h2>
                        
                        <div className="space-y-6 mb-8">
                            {resenas.length === 0 ? <p className="text-gray-500">Aún no hay reseñas.</p> : null}
                            {resenas.map(resena => (
                                <div key={resena.id} className="border-b border-gray-100 pb-4">
                                    <div className="font-bold text-gray-900 mb-1">{resena.autor?.nombre_mostrar}</div>
                                    <div className="flex items-center text-yellow-500 mb-2 text-sm">
                                        {[...Array(resena.calificacion_general)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                                    </div>
                                    <p className="text-gray-700">{resena.comentario}</p>
                                </div>
                            ))}
                        </div>

                        {/* Solo mostramos el formulario si el usuario es un huésped logueado */}
                        {user?.rol_id === 1 && (
                            <ResenaForm propiedadId={id} onResenaPublicada={fetchResenas} />
                        )}
                    </section>
                </div>

                {/* 2. Columna Derecha (Implementación del nuevo Widget) */}
                <div className="relative">
                    <div className="sticky top-24">
                        <ReservaWidget propiedad={propiedad} />
                    </div>
                </div>

                
            </div>
        </div>
    );
}