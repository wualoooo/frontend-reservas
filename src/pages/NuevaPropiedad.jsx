import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function NuevaPropiedad() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Estado centralizado para el payload híbrido
    const [formData, setFormData] = useState({
        titulo: '', tipo_espacio: 'departamento', ciudad: '', pais: '',
        precio_noche: '', capacidad_maxima: '', descripcion_larga: '',
        direccion_exacta: '', url_imagen: '',
        wifi: false, tv: false, cocina: false, mascotas: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // Mapeamos el estado plano al JSON estructurado que espera Firestore y Supabase
        const payload = {
            titulo: formData.titulo,
            tipo_espacio: formData.tipo_espacio,
            ciudad: formData.ciudad,
            pais: formData.pais,
            precio_noche: parseFloat(formData.precio_noche),
            capacidad_maxima: parseInt(formData.capacidad_maxima),
            descripcion_larga: formData.descripcion_larga,
            ubicacion: {
                direccion_exacta: formData.direccion_exacta,
                coordenadas: { lat: 0, lng: 0 } // Mock de coordenadas para el proyecto
            },
            amenidades: {
                conectividad: formData.wifi ? ['WiFi de alta velocidad'] : [],
                entretenimiento: formData.tv ? ['Smart TV'] : [],
                cocina: formData.cocina ? ['Cocina equipada'] : []
            },
            reglas_casa: {
                permite_mascotas: formData.mascotas
            },
            galeria_multimedia: formData.url_imagen ? [{ orden: 0, url: formData.url_imagen }] : []
        };

        try {
            await api.post('/propiedades', payload);
            navigate('/panel-anfitrion'); // Redirige al panel tras crearla
        } catch (err) {
            setError(err.response?.data?.error?.message || 'Error al publicar la propiedad');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Publicar un nuevo espacio</h1>
            
            {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">{error}</div>}

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-8">
                
                {/* 1. Datos Base (SQL) */}
                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Datos Principales</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Título del anuncio</label>
                            <input type="text" name="titulo" required className="w-full px-4 py-2 border rounded-lg" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de espacio</label>
                            <select name="tipo_espacio" className="w-full px-4 py-2 border rounded-lg bg-white" onChange={handleChange}>
                                <option value="departamento">Departamento</option>
                                <option value="hotel">Hotel</option>
                                <option value="cabana">Cabaña</option>
                                <option value="sala_eventos">Sala de Eventos</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Capacidad Máxima</label>
                            <input type="number" name="capacidad_maxima" min="1" required className="w-full px-4 py-2 border rounded-lg" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Precio por Noche (MXN)</label>
                            <input type="number" name="precio_noche" min="1" required className="w-full px-4 py-2 border rounded-lg" onChange={handleChange} />
                        </div>
                    </div>
                </section>

                {/* 2. Datos Enriquecidos (NoSQL) */}
                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Detalles y Ubicación</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Descripción de la experiencia</label>
                            <textarea name="descripcion_larga" required rows="4" className="w-full px-4 py-2 border rounded-lg" onChange={handleChange}></textarea>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
                            <input type="text" name="ciudad" required className="w-full px-4 py-2 border rounded-lg" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">País</label>
                            <input type="text" name="pais" required className="w-full px-4 py-2 border rounded-lg" onChange={handleChange} />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Dirección Exacta</label>
                            <input type="text" name="direccion_exacta" required className="w-full px-4 py-2 border rounded-lg" onChange={handleChange} />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">URL de la Imagen Principal</label>
                            <input type="url" name="url_imagen" placeholder="https://ejemplo.com/foto.jpg" className="w-full px-4 py-2 border rounded-lg" onChange={handleChange} />
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">Amenidades y Reglas</h2>
                    <div className="flex gap-6">
                        <label className="flex items-center"><input type="checkbox" name="wifi" className="mr-2 w-4 h-4" onChange={handleChange}/> WiFi</label>
                        <label className="flex items-center"><input type="checkbox" name="tv" className="mr-2 w-4 h-4" onChange={handleChange}/> TV</label>
                        <label className="flex items-center"><input type="checkbox" name="cocina" className="mr-2 w-4 h-4" onChange={handleChange}/> Cocina</label>
                        <label className="flex items-center"><input type="checkbox" name="mascotas" className="mr-2 w-4 h-4" onChange={handleChange}/> Permite Mascotas</label>
                    </div>
                </section>

                <button type="submit" disabled={loading} className="w-full bg-brand-600 text-white font-bold py-3 rounded-xl hover:bg-brand-700 disabled:opacity-50">
                    {loading ? 'Publicando...' : 'Publicar Propiedad'}
                </button>
            </form>
        </div>
    );
}