import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { LogOut } from 'lucide-react';
import NotificationBell from '../ui/NotificationBell'; // 1. Importamos la campana

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuthStore();

    // Determinamos la ruta del panel de control según el rol
    const rutaPanel = user?.rol_id === 2 ? '/panel-anfitrion' : '/mis-viajes';

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="text-2xl font-bold text-brand-600">
                        ReservaCloud
                    </Link>
                    
                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                {/* 2. Enlace al Dashboard correspondiente */}
                                <Link to={rutaPanel} className="text-sm font-medium text-gray-600 hover:text-brand-600">
                                    {user?.rol_id === 2 ? 'Mis Propiedades' : 'Mis Viajes'}
                                </Link>

                                {/* 3. Inyectamos la campana */}
                                <NotificationBell />

                                <div className="h-6 w-px bg-gray-200 mx-2"></div>
                                
                                <span className="text-sm font-medium text-gray-700">
                                    Hola, {user?.nombre_completo.split(' ')[0]}
                                </span>
                                <button 
                                    onClick={logout}
                                    className="flex items-center text-gray-500 hover:text-red-600 transition-colors"
                                    title="Cerrar sesión"
                                >
                                    <LogOut className="w-5 h-5 ml-1" />
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-600 hover:text-brand-600 font-medium">
                                    Iniciar Sesión
                                </Link>
                                <Link to="/registro" className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors font-medium">
                                    Registrarse
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}