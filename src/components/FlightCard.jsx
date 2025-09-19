import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlane, FaClock, FaRoute } from 'react-icons/fa';

const FlightCard = ({ flight }) => {
  const navigate = useNavigate();

  const handleSelectFlight = () => {
    // Navegar a la página de checkout con los datos del vuelo
    navigate('/checkout', { state: { selectedFlight: flight } });
  };

  const getStopsText = (stops) => {
    if (stops === 0) return 'Directo';
    if (stops === 1) return '1 escala';
    return `${stops} escalas`;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  return (
    <div className="card p-6 border border-gray-200 hover:border-primary-300 transition-all duration-200">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
        {/* Información de la aerolínea */}
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <img
              src={flight.airlineLogo}
              alt={flight.airline}
              className="w-12 h-12 rounded-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/48x48?text=AL';
              }}
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{flight.airline}</h3>
            <p className="text-sm text-gray-600">{flight.flightNumber}</p>
          </div>
        </div>

        {/* Información del vuelo */}
        <div className="flex-1 lg:mx-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            {/* Origen */}
            <div className="text-center md:text-left">
              <div className="text-xl font-bold text-gray-900">{flight.departureTime}</div>
              <div className="text-sm text-gray-600">{flight.originCode}</div>
              <div className="text-xs text-gray-500">{flight.origin}</div>
            </div>

            {/* Duración y escalas */}
            <div className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="w-3 h-3 border-2 border-primary-600 rounded-full"></div>
                <div className="flex-1 border-t border-gray-300 relative">
                  <FaPlane className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary-600 bg-white" />
                </div>
                <div className="w-3 h-3 border-2 border-primary-600 rounded-full bg-primary-600"></div>
              </div>
              <div className="flex items-center justify-center space-x-4 text-xs text-gray-600">
                <span className="flex items-center">
                  <FaClock className="mr-1" />
                  {flight.duration}
                </span>
                <span className="flex items-center">
                  <FaRoute className="mr-1" />
                  {getStopsText(flight.stops)}
                </span>
              </div>
            </div>

            {/* Destino */}
            <div className="text-center md:text-right">
              <div className="text-xl font-bold text-gray-900">{flight.arrivalTime}</div>
              <div className="text-sm text-gray-600">{flight.destinationCode}</div>
              <div className="text-xs text-gray-500">{flight.destination}</div>
            </div>
          </div>
        </div>

        {/* Precio y botón */}
        <div className="flex flex-col items-center lg:items-end space-y-3">
          <div className="text-center lg:text-right">
            <div className="text-2xl font-bold text-primary-600">
              {formatPrice(flight.price)}
            </div>
            <div className="text-xs text-gray-500">por persona</div>
          </div>
          <button
            onClick={handleSelectFlight}
            className="btn-primary px-6 py-3 text-sm font-medium w-full lg:w-auto"
          >
            Seleccionar Vuelo
          </button>
        </div>
      </div>

      {/* Información adicional en mobile */}
      <div className="mt-4 pt-4 border-t border-gray-100 lg:hidden">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span className="flex items-center">
            <FaClock className="mr-1" />
            {flight.duration}
          </span>
          <span className="flex items-center">
            <FaRoute className="mr-1" />
            {getStopsText(flight.stops)}
          </span>
          <span>{flight.date}</span>
        </div>
      </div>
    </div>
  );
};

export default FlightCard;