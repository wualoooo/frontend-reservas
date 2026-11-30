import { useState, useEffect } from 'react';
import api from '../services/api';
import PropiedadCard from '../components/ui/PropiedadCard';

export default function Home() {
    const [propiedades, setPropiedades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPropiedades = async () => {
            try {
                const response = await api.get('/propiedades');
                setPropiedades(response.data.data);
            } catch (err) {
                setError('Error al cargar el catálogo de propiedades');
            } finally {
                setLoading(false);
            }
        };

        fetchPropiedades();
    }, []);

    if (loading) return <div className="text-center p-12 text-gray-500 font-medium">Cargando espacios increíbles...</div>;
    if (error) return <div className="text-center p-12 text-red-500">{error}</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Encuentra tu próximo espacio</h1>
                <p className="text-gray-600 mt-2">Hoteles, cabañas, departamentos y salas de eventos.</p>
            </div>

            {propiedades.length === 0 ? (
                <div className="text-center bg-white p-12 rounded-xl border border-gray-200">
                    No hay propiedades publicadas aún.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {propiedades.map(prop => (
                        <PropiedadCard key={prop.propiedad_id} propiedad={prop} />
                    ))}
                </div>
            )}
        </div>
    );
}