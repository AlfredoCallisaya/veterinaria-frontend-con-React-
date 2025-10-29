import React from 'react';
import { facturas, clientes } from '../../data/mockData';

const FacturasList: React.FC = () => {
  const getNombreCliente = (clienteId: number): string => {
    const cliente = clientes.find((c) => c.id === clienteId);
    return cliente ? cliente.nombre : 'Cliente no encontrado';
  };

  const getEstadoColor = (estado: string): string => {
    switch (estado) {
      case 'Pagada':
        return 'bg-green-100 text-green-800';
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'Vencida':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Gestión de Facturas
        </h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Nueva Factura
        </button>
      </div>

      <div className="grid gap-4">
        {facturas.map((factura) => (
          <div key={factura.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Factura #{factura.id}
                </h3>
                <p className="text-gray-600">
                  Cliente: {getNombreCliente(factura.clienteId)}
                </p>
                <p className="text-gray-600">Fecha: {factura.fecha}</p>
                <p className="text-gray-600">
                  Total:{' '}
                  <span className="font-semibold">
                    ${factura.total.toFixed(2)}
                  </span>
                </p>
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-semibold mt-2 ${getEstadoColor(
                    factura.estado
                  )}`}
                >
                  {factura.estado}
                </span>
              </div>
              <div className="flex gap-2">
                <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition duration-200">
                  Pagar
                </button>
                <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition duration-200">
                  Ver Detalles
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-200">
                  Anular
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FacturasList;
