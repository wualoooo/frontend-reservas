import { useState, useEffect } from 'react';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuthStore } from '../../store/authStore';
import { Bell } from 'lucide-react';

export default function NotificationBell() {
    const { user, isAuthenticated } = useAuthStore();
    const [notificaciones, setNotificaciones] = useState([]);
    const [showMenu, setShowMenu] = useState(false);

    useEffect(() => {
        // Si no hay usuario logueado, no nos suscribimos a nada
        if (!isAuthenticated || !user?.usuario_id) return;

        // Armamos la consulta: Notificaciones dirigidas a mí, ordenadas por fecha
        const q = query(
            collection(db, 'notificaciones_actividad'),
            where('destinatario_id', '==', user.usuario_id),
            orderBy('creado_en', 'desc')
        );

        // Abrimos el listener en tiempo real de Firestore
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const notifs = [];
            snapshot.forEach((doc) => {
                notifs.push({ id: doc.id, ...doc.data() });
            });
            setNotificaciones(notifs);
        });

        // Limpiamos la suscripción si el componente se desmonta o el usuario cierra sesión
        return () => unsubscribe();
    }, [user, isAuthenticated]);

    if (!isAuthenticated) return null;

    const noLeidas = notificaciones.filter(n => !n.leida).length;

    return (
        <div className="relative">
            <button 
                onClick={() => setShowMenu(!showMenu)}
                className="relative p-2 text-gray-500 hover:text-brand-600 transition-colors focus:outline-none"
            >
                <Bell className="w-6 h-6" />
                {noLeidas > 0 && (
                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                        {noLeidas}
                    </span>
                )}
            </button>

            {showMenu && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-100 font-bold text-gray-800">
                        Notificaciones
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                        {notificaciones.length === 0 ? (
                            <div className="p-4 text-sm text-gray-500 text-center">
                                No tienes notificaciones recientes.
                            </div>
                        ) : (
                            notificaciones.map((notif) => (
                                <div key={notif.id} className={`p-4 border-b border-gray-50 text-sm ${notif.leida ? 'bg-white' : 'bg-blue-50/50'}`}>
                                    <div className="font-bold text-gray-900 mb-1">{notif.titulo}</div>
                                    <div className="text-gray-600">{notif.mensaje}</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}