import { Link } from 'react-router-dom';
import { Star, MapPin, Users } from 'lucide-react';

export default function PropiedadCard({ propiedad }) {
    // Extraemos la primera imagen de la galería de Firestore, o ponemos un placeholder
    const imagenUrl = propiedad.detalles?.galeria_multimedia?.[0]?.url || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80';
    const calificacion = propiedad.detalles?.metricas_cacheadas?.calificacion_promedio || 'Nuevo';

    return (
        <Link to={`/propiedades/${propiedad.propiedad_id}`} className="group block">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100">
                <div className="relative aspect-[4/3] overflow-hidden">
                    <img 
                        src={imagenUrl} 
                        alt={propiedad.titulo} 
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-sm font-semibold flex items-center gap-1 shadow-sm">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{calificacion}</span>
                    </div>
                </div>
                
                <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 truncate">{propiedad.titulo}</h3>
                    
                    <div className="flex items-center text-gray-500 text-sm mt-1 mb-3">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="truncate">{propiedad.ciudad}, {propiedad.pais}</span>
                    </div>
                    
                    <div className="flex items-center justify-between border-t border-gray-50 pt-3 mt-3">
                        <div className="flex items-center text-gray-600 text-sm">
                            <Users className="w-4 h-4 mr-1" />
                            <span>Hasta {propiedad.capacidad_maxima} pax</span>
                        </div>
                        <div className="text-right">
                            <span className="text-lg font-bold text-brand-600">${propiedad.precio_noche}</span>
                            <span className="text-gray-500 text-sm"> /noche</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}