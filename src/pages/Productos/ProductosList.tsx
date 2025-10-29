import React from 'react';
import { productos } from '../../data/mockData';

const ProductosList: React.FC = () => {
  const getStockColor = (stock: number): string => {
    if (stock === 0) return 'text-red-600 font-semibold';
    if (stock < 10) return 'text-yellow-600 font-semibold';
    return 'text-green-600';
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Inventario de Productos
        </h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200">
          Agregar Producto
        </button>
      </div>

      <div className="grid gap-4">
        {productos.map((producto) => (
          <div
            key={producto.idProducto}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800">
                  {producto.nombreProducto}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                  <div>
                    <span className="text-gray-600">Categoría:</span>
                    <p className="font-medium">ID: {producto.idCategoria}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Precio Venta:</span>
                    <p className="font-medium">
                      ${producto.precioVenta?.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Stock:</span>
                    <p
                      className={`font-medium ${getStockColor(producto.stock)}`}
                    >
                      {producto.stock} unidades
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600">Valor total:</span>
                    <p className="font-medium">
                      $
                      {((producto.precioVenta || 0) * producto.stock).toFixed(
                        2
                      )}
                    </p>
                  </div>
                </div>
                {producto.precioCompra && (
                  <div className="mt-2">
                    <span className="text-gray-600 text-sm">
                      Precio Compra: ${producto.precioCompra.toFixed(2)} |
                      Proveedor: {producto.idProveedor}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex gap-2 ml-4">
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

export default ProductosList;
