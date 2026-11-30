export default function PanelHuesped() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Mis Viajes</h1>
            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 text-center text-gray-500">
                Aquí se listarán todas tus reservas obtenidas de PostgreSQL, con un botón para escribir reseñas y actualizar Firestore.
            </div>
        </div>
    );
}