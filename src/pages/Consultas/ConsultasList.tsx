import React from 'react';
import { consultas, mascotas } from '../../data/mockData';

const ConsultasList: React.FC = () => {
  const getNombreMascota = (mascotaId: number): string => {
    const mascota = mascotas.find((m) => m.id === mascotaId);
    return mascota ? mascota.nombre : 'Mascota no encontrada';
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Historial de Consultas
        </h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Nueva Consulta
        </button>
      </div>

      <div className="grid gap-6">
        {consultas.map((consulta) => (
          <div key={consulta.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {getNombreMascota(consulta.mascotaId)}
                </h3>
                <p className="text-gray-600">Fecha: {consulta.fecha}</p>
                <p className="text-gray-600">
                  Veterinario: {consulta.veterinario}
                </p>
              </div>
              <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition duration-200">
                Ver Detalles
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">
                  Diagnóstico:
                </h4>
                <p className="text-gray-600 bg-gray-50 p-3 rounded">
                  {consulta.diagnostico}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">
                  Tratamiento:
                </h4>
                <p className="text-gray-600 bg-gray-50 p-3 rounded">
                  {consulta.tratamiento}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConsultasList;
