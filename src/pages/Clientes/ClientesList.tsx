import React from 'react';
import { clientes, mascotas } from '../../data/mockData';
import type { Mascota } from '../../types';

const ClientesList: React.FC = () => {
  const getMascotasPorCliente = (idCliente: number): Mascota[] => {
    return mascotas.filter((mascota) => mascota.idCliente === idCliente);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Gestión de Clientes
        </h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Agregar Cliente
        </button>
      </div>

      <div className="grid gap-6">
        {clientes.map((cliente) => (
          <div
            key={cliente.idCliente}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {cliente.nombres} {cliente.apellidos}
                </h3>
                <p className="text-gray-600">{cliente.correo}</p>
                <p className="text-gray-600">{cliente.telefono}</p>
                <p className="text-gray-500 text-sm">{cliente.direccion}</p>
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

            <div className="mt-4">
              <h4 className="font-semibold text-gray-700 mb-2">Mascotas:</h4>
              {getMascotasPorCliente(cliente.idCliente).map((mascota) => (
                <div
                  key={mascota.idMascota}
                  className="bg-gray-50 p-3 rounded mb-2"
                >
                  <span className="font-medium">{mascota.nombreMascota}</span> -
                  <span className="text-gray-600">
                    {' '}
                    {mascota.especie} ({mascota.raza}) - {mascota.edad} años -{' '}
                    {mascota.sexo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientesList;
