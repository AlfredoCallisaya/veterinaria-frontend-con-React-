import React from 'react';
import { mascotas, clientes } from '../../data/mockData';

const MascotasList: React.FC = () => {
  const getNombreCliente = (idCliente: number): string => {
    const cliente = clientes.find((c) => c.idCliente === idCliente);
    return cliente
      ? `${cliente.nombres} ${cliente.apellidos}`
      : 'Cliente no encontrado';
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Gestión de Mascotas
        </h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Agregar Mascota
        </button>
      </div>

      <div className="grid gap-4">
        {mascotas.map((mascota) => (
          <div
            key={mascota.idMascota}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {mascota.nombreMascota}
                </h3>
                <p className="text-gray-600">
                  {mascota.especie} - {mascota.raza}
                </p>
                <p className="text-gray-600">
                  Edad: {mascota.edad} años - Sexo: {mascota.sexo}
                </p>
                <p className="text-gray-500 text-sm">
                  Dueño: {getNombreCliente(mascota.idCliente)}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition duration-200">
                  Editar
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-200">
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MascotasList;
