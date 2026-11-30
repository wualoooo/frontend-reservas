import { useState, useEffect } from 'react';
import api from '../services/api';
import { Home, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PanelAnfitrion() {
    const [misPropiedades, setMisPropiedades] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMisPropiedades = async () => {
            try {
                const response = await api.get('/propiedades/mis-propiedades');
                setMisPropiedades(response.data.data);
            } catch (err) {
                console.error("Error al cargar propiedades", err);
            } finally {
                setLoading(false);
            }
        };
        fetchMisPropiedades();
    }, []);

    if (loading) return <div className="text-center p-12 text-gray-500">Cargando tu panel...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Panel de Anfitrión</h1>
                    <p className="text-gray-500 mt-1">Gestiona tus espacios y ganancias</p>
                </div>
                <Link to="/propiedades/nueva" className="bg-brand-600 text-white px-4 py-2 rounded-lg font-bold flex items-center hover:bg-brand-700 transition-colors">
                    <Plus className="w-5 h-5 mr-2" /> Nueva Propiedad
                </Link>
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Home className="w-6 h-6 mr-2 text-brand-600" /> Tus Propiedades Publicadas
            </h2>

            {misPropiedades.length === 0 ? (
                <div className="bg-white p-12 rounded-xl border border-gray-200 text-center shadow-sm">
                    <div className="text-gray-500 mb-4">Aún no tienes propiedades publicadas.</div>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Propiedad</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {misPropiedades.map((prop) => (
                                <tr key={prop.propiedad_id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {prop.titulo}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {prop.ciudad}, {prop.pais}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        ${prop.precio_noche} MXN
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                            {prop.estado_publicacion}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <Link to={`/propiedades/${prop.propiedad_id}`} className="text-brand-600 hover:text-brand-900">
                                            Ver detalles
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}