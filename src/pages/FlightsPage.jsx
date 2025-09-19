import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaFilter, FaSort, FaPlane, FaArrowLeft } from 'react-icons/fa';
import FlightCard from '../components/FlightCard';
import FilterSidebar from '../components/FilterSidebar';
import { mockFlights, filterFlights, sortFlights } from '../data/mock-flights';

const FlightsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [flights] = useState(mockFlights);
  const [filteredFlights, setFilteredFlights] = useState(mockFlights);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('price-asc');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchParams, setSearchParams] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Parsear parámetros de búsqueda de la URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const params = {};
    for (let [key, value] of urlParams.entries()) {
      params[key] = value;
    }
    setSearchParams(params);
  }, [location.search]);

  // Aplicar filtros cuando cambien
  const handleFiltersChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  // Aplicar filtros y ordenamiento
  useEffect(() => {
    setIsLoading(true);
    
    // Simular delay de carga
    const timeout = setTimeout(() => {
      let filtered = filterFlights(flights, {
        ...filters,
        origin: searchParams.origin,
        destination: searchParams.destination
      });
      
      filtered = sortFlights(filtered, sortBy);
      setFilteredFlights(filtered);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, [flights, filters, sortBy, searchParams]);

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
  };

  const toggleFilters = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const getSearchSummary = () => {
    if (!searchParams.origin || !searchParams.destination) {
      return 'Resultados de búsqueda';
    }
    
    const cityNames = {
      'MAD': 'Madrid',
      'BCN': 'Barcelona', 
      'CDG': 'París',
      'LHR': 'Londres',
      'FCO': 'Roma',
      'LIS': 'Lisboa',
      'DXB': 'Dubái',
      'CUN': 'Cancún',
      'IST': 'Estambul'
    };

    const origin = cityNames[searchParams.origin] || searchParams.origin;
    const destination = cityNames[searchParams.destination] || searchParams.destination;
    
    return `Vuelos de ${origin} a ${destination}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  };

  const sortOptions = [
    { value: 'price-asc', label: 'Precio: menor a mayor' },
    { value: 'price-desc', label: 'Precio: mayor a menor' },
    { value: 'duration-asc', label: 'Duración: menor a mayor' },
    { value: 'departure-asc', label: 'Hora de salida' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <FaArrowLeft className="mr-2" />
                <span className="hidden sm:inline">Volver</span>
              </button>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                  {getSearchSummary()}
                </h1>
                {searchParams.departureDate && (
                  <p className="text-sm text-gray-600">
                    {formatDate(searchParams.departureDate)}
                    {searchParams.returnDate && (
                      <span> - {formatDate(searchParams.returnDate)}</span>
                    )}
                    {searchParams.passengers && (
                      <span> • {searchParams.passengers} {searchParams.passengers === '1' ? 'pasajero' : 'pasajeros'}</span>
                    )}
                  </p>
                )}
              </div>
            </div>

            {/* Mobile filter button */}
            <button
              onClick={toggleFilters}
              className="lg:hidden flex items-center space-x-2 btn-secondary"
            >
              <FaFilter />
              <span>Filtros</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar with filters */}
          <div className="lg:w-80 flex-shrink-0">
            <FilterSidebar
              onFiltersChange={handleFiltersChange}
              isOpen={isFilterOpen}
              onToggle={toggleFilters}
            />
          </div>

          {/* Main content */}
          <div className="flex-1">
            {/* Results header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 bg-white rounded-lg p-4 shadow-sm">
              <div className="mb-4 sm:mb-0">
                <h2 className="text-lg font-semibold text-gray-900">
                  {isLoading ? 'Buscando...' : `${filteredFlights.length} vuelos encontrados`}
                </h2>
                {filteredFlights.length > 0 && !isLoading && (
                  <p className="text-sm text-gray-600">
                    Precios desde {Math.min(...filteredFlights.map(f => f.price))}€
                  </p>
                )}
              </div>

              {/* Sort options */}
              <div className="flex items-center space-x-2">
                <FaSort className="text-gray-400" />
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="form-input py-2 text-sm min-w-0 w-full sm:w-auto"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Loading state */}
            {isLoading && (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="card p-6 animate-pulse">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/6"></div>
                      </div>
                      <div className="w-24 h-8 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* No results */}
            {!isLoading && filteredFlights.length === 0 && (
              <div className="text-center py-12">
                <FaPlane className="text-6xl text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No se encontraron vuelos
                </h3>
                <p className="text-gray-600 mb-6">
                  Intenta ajustar tus filtros de búsqueda o cambiar las fechas
                </p>
                <button
                  onClick={() => navigate('/')}
                  className="btn-primary"
                >
                  Nueva Búsqueda
                </button>
              </div>
            )}

            {/* Flight results */}
            {!isLoading && filteredFlights.length > 0 && (
              <div className="space-y-4">
                {filteredFlights.map((flight) => (
                  <FlightCard key={flight.id} flight={flight} />
                ))}
              </div>
            )}

            {/* Load more button (if needed) */}
            {!isLoading && filteredFlights.length > 10 && (
              <div className="text-center mt-8">
                <button className="btn-secondary">
                  Cargar más resultados
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightsPage;