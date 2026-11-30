import { useState } from 'react';
import api from '../../services/api';
import { Star } from 'lucide-react';

export default function ResenaForm({ propiedadId, onResenaPublicada }) {
    const [calificacion, setCalificacion] = useState(5);
    const [comentario, setComentario] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await api.post(`/propiedades/${propiedadId}/resenas`, {
                calificacion_general: calificacion,
                comentario: comentario,
                desglose_calificacion: { limpieza: 5, comunicacion: 5 } // Hardcodeado por simplicidad
            });
            setComentario('');
            onResenaPublicada(); // Dispara la recarga de reseñas
        } catch (err) {
            // Este error saltará si PostgreSQL detecta que el usuario no tiene una reserva pagada
            setError(err.response?.data?.error?.message || 'Error al publicar reseña');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mt-8">
            <h3 className="text-lg font-bold mb-4 text-gray-900">Deja tu reseña</h3>
            {error && <div className="text-red-600 bg-red-50 p-3 rounded mb-4 text-sm">{error}</div>}
            
            <form onSubmit={handleSubmit}>
                <div className="mb-4 flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700">Calificación:</span>
                    {[1, 2, 3, 4, 5].map((num) => (
                        <button key={num} type="button" onClick={() => setCalificacion(num)} className="focus:outline-none">
                            <Star className={`w-6 h-6 ${num <= calificacion ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        </button>
                    ))}
                </div>
                <textarea 
                    rows="3" required placeholder="¿Cómo fue tu estancia?" value={comentario}
                    onChange={(e) => setComentario(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-500 outline-none mb-4"
                ></textarea>
                <button type="submit" disabled={loading} className="bg-gray-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50">
                    {loading ? 'Publicando...' : 'Publicar Reseña'}
                </button>
            </form>
        </div>
    );
}