import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlane, FaCalendarAlt, FaUser, FaExchangeAlt } from 'react-icons/fa';

const FlightSearchForm = ({ className = "" }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
    tripType: 'round-trip' // 'round-trip' o 'one-way'
  });

  const [errors, setErrors] = useState({});

  // Ciudades populares para el autocompletado
  const cities = [
    { code: 'MAD', name: 'Madrid', country: 'España' },
    { code: 'BCN', name: 'Barcelona', country: 'España' },
    { code: 'CDG', name: 'París', country: 'Francia' },
    { code: 'LHR', name: 'Londres', country: 'Reino Unido' },
    { code: 'FCO', name: 'Roma', country: 'Italia' },
    { code: 'LIS', name: 'Lisboa', country: 'Portugal' },
    { code: 'DXB', name: 'Dubái', country: 'Emiratos Árabes' },
    { code: 'CUN', name: 'Cancún', country: 'México' },
    { code: 'IST', name: 'Estambul', country: 'Turquía' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const swapCities = () => {
    setFormData(prev => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.origin) {
      newErrors.origin = 'Selecciona el origen';
    }
    if (!formData.destination) {
      newErrors.destination = 'Selecciona el destino';
    }
    if (!formData.departureDate) {
      newErrors.departureDate = 'Selecciona la fecha de ida';
    }
    if (formData.tripType === 'round-trip' && !formData.returnDate) {
      newErrors.returnDate = 'Selecciona la fecha de vuelta';
    }
    if (formData.passengers < 1 || formData.passengers > 9) {
      newErrors.passengers = 'Entre 1 y 9 pasajeros';
    }

    // Validar que las fechas sean válidas
    if (formData.departureDate) {
      const today = new Date();
      const depDate = new Date(formData.departureDate);
      if (depDate < today.setHours(0, 0, 0, 0)) {
        newErrors.departureDate = 'La fecha de ida no puede ser anterior a hoy';
      }
    }

    if (formData.returnDate && formData.departureDate) {
      const depDate = new Date(formData.departureDate);
      const retDate = new Date(formData.returnDate);
      if (retDate < depDate) {
        newErrors.returnDate = 'La fecha de vuelta debe ser posterior a la de ida';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Navegar a la página de resultados con los parámetros de búsqueda
      const searchParams = new URLSearchParams(formData);
      navigate(`/flights?${searchParams.toString()}`);
    }
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      {/* Tipo de viaje */}
      <div className="flex space-x-4 mb-6">
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="round-trip"
            checked={formData.tripType === 'round-trip'}
            onChange={handleInputChange}
            className="mr-2 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm font-medium text-gray-700">Ida y vuelta</span>
        </label>
        <label className="flex items-center cursor-pointer">
          <input
            type="radio"
            name="tripType"
            value="one-way"
            checked={formData.tripType === 'one-way'}
            onChange={handleInputChange}
            className="mr-2 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm font-medium text-gray-700">Solo ida</span>
        </label>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Origen y Destino */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaPlane className="inline mr-2 text-primary-600" />
              Origen
            </label>
            <select
              name="origin"
              value={formData.origin}
              onChange={handleInputChange}
              className={`form-input ${errors.origin ? 'border-red-500' : ''}`}
            >
              <option value="">Selecciona origen</option>
              {cities.map(city => (
                <option key={city.code} value={city.code}>
                  {city.name}, {city.country} ({city.code})
                </option>
              ))}
            </select>
            {errors.origin && (
              <p className="text-red-500 text-xs mt-1">{errors.origin}</p>
            )}
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaPlane className="inline mr-2 text-primary-600 transform rotate-90" />
              Destino
            </label>
            <div className="flex">
              <select
                name="destination"
                value={formData.destination}
                onChange={handleInputChange}
                className={`form-input flex-1 ${errors.destination ? 'border-red-500' : ''}`}
              >
                <option value="">Selecciona destino</option>
                {cities.map(city => (
                  <option key={city.code} value={city.code}>
                    {city.name}, {city.country} ({city.code})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={swapCities}
                className="ml-2 p-3 text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors duration-200"
                title="Intercambiar origen y destino"
              >
                <FaExchangeAlt />
              </button>
            </div>
            {errors.destination && (
              <p className="text-red-500 text-xs mt-1">{errors.destination}</p>
            )}
          </div>
        </div>

        {/* Fechas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaCalendarAlt className="inline mr-2 text-primary-600" />
              Fecha de ida
            </label>
            <input
              type="date"
              name="departureDate"
              value={formData.departureDate}
              onChange={handleInputChange}
              min={getTodayDate()}
              className={`form-input ${errors.departureDate ? 'border-red-500' : ''}`}
            />
            {errors.departureDate && (
              <p className="text-red-500 text-xs mt-1">{errors.departureDate}</p>
            )}
          </div>

          {formData.tripType === 'round-trip' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaCalendarAlt className="inline mr-2 text-primary-600" />
                Fecha de vuelta
              </label>
              <input
                type="date"
                name="returnDate"
                value={formData.returnDate}
                onChange={handleInputChange}
                min={formData.departureDate || getTodayDate()}
                className={`form-input ${errors.returnDate ? 'border-red-500' : ''}`}
              />
              {errors.returnDate && (
                <p className="text-red-500 text-xs mt-1">{errors.returnDate}</p>
              )}
            </div>
          )}
        </div>

        {/* Pasajeros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FaUser className="inline mr-2 text-primary-600" />
              Pasajeros
            </label>
            <select
              name="passengers"
              value={formData.passengers}
              onChange={handleInputChange}
              className={`form-input ${errors.passengers ? 'border-red-500' : ''}`}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'pasajero' : 'pasajeros'}
                </option>
              ))}
            </select>
            {errors.passengers && (
              <p className="text-red-500 text-xs mt-1">{errors.passengers}</p>
            )}
          </div>
        </div>

        {/* Botón de búsqueda */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full btn-primary text-lg font-semibold py-4 flex items-center justify-center space-x-2"
          >
            <FaPlane />
            <span>Buscar Vuelos</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default FlightSearchForm;