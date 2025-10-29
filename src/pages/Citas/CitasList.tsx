import React from 'react';
import { citas, mascotas, clientes } from '../../data/mockData';

const CitasList: React.FC = () => {
  const getNombreMascota = (idMascota: number): string => {
    const mascota = mascotas.find((m) => m.idMascota === idMascota);
    return mascota ? mascota.nombreMascota : 'Mascota no encontrada';
  };

  const getNombreCliente = (idCliente: number): string => {
    const cliente = clientes.find((c) => c.idCliente === idCliente);
    return cliente
      ? `${cliente.nombres} ${cliente.apellidos}`
      : 'Cliente no encontrado';
  };

  const getBadgeColor = (estado: string = ''): string => {
    switch (estado) {
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'Confirmada':
        return 'bg-blue-100 text-blue-800';
      case 'Completada':
        return 'bg-green-100 text-green-800';
      case 'Cancelada':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Gestión de Citas</h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Agendar Cita
        </button>
      </div>

      <div className="grid gap-4">
        {citas.map((cita) => (
          <div key={cita.idCita} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {getNombreMascota(cita.idMascota)} - {cita.motivo}
                </h3>
                <p className="text-gray-600">
                  Cliente: {getNombreCliente(cita.idCliente)}
                </p>
                <p className="text-gray-600">
                  Fecha: {cita.fechaCita} a las {cita.horaCita}
                </p>
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${getBadgeColor(
                    cita.estado
                  )}`}
                >
                  {cita.estado}
                </span>
              </div>
              <div className="flex gap-2">
                <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition duration-200">
                  Confirmar
                </button>
                <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition duration-200">
                  Reagendar
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-200">
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CitasList;
