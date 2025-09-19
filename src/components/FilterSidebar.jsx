import React, { useState, useEffect } from 'react';
import { FaFilter, FaTimes, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { airlines } from '../data/mock-flights';

const FilterSidebar = ({ onFiltersChange, isOpen, onToggle }) => {
  const [filters, setFilters] = useState({
    maxPrice: 1000,
    stops: null,
    airline: '',
    departureTime: ''
  });

  const [expandedSections, setExpandedSections] = useState({
    price: true,
    stops: true,
    airline: true,
    time: false
  });

  useEffect(() => {
    onFiltersChange(filters);
  }, [filters, onFiltersChange]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      maxPrice: 1000,
      stops: null,
      airline: '',
      departureTime: ''
    });
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const stopOptions = [
    { value: 0, label: 'Directo', count: 8 },
    { value: 1, label: '1 escala', count: 7 },
    { value: 2, label: '2+ escalas', count: 5 }
  ];

  const timeRanges = [
    { value: 'morning', label: '06:00 - 12:00', count: 6 },
    { value: 'afternoon', label: '12:00 - 18:00', count: 8 },
    { value: 'evening', label: '18:00 - 24:00', count: 6 }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  const FilterSection = ({ title, isExpanded, onToggle, children }) => (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left font-semibold text-gray-900 mb-3 hover:text-primary-600 transition-colors duration-200"
      >
        <span>{title}</span>
        {isExpanded ? <FaChevronUp className="text-sm" /> : <FaChevronDown className="text-sm" />}
      </button>
      {isExpanded && children}
    </div>
  );

  return (
    <>
      {/* Overlay para mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:relative top-0 left-0 h-full lg:h-auto w-80 lg:w-full 
        bg-white shadow-lg lg:shadow-none z-50 lg:z-auto
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <FaFilter className="mr-2 text-primary-600" />
            Filtros
          </h2>
          <button
            onClick={onToggle}
            className="text-gray-500 hover:text-gray-700"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <div className="p-4">
          {/* Desktop header */}
          <div className="hidden lg:flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <FaFilter className="mr-2 text-primary-600" />
              Filtros
            </h2>
            <button
              onClick={clearFilters}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Limpiar todo
            </button>
          </div>

          {/* Filtro de precio */}
          <FilterSection
            title="Precio máximo"
            isExpanded={expandedSections.price}
            onToggle={() => toggleSection('price')}
          >
            <div className="space-y-3">
              <div className="px-3 py-2 bg-gray-50 rounded-lg text-center">
                <span className="text-lg font-semibold text-primary-600">
                  {formatPrice(filters.maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="25"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>50€</span>
                <span>1000€</span>
              </div>
            </div>
          </FilterSection>

          {/* Filtro de escalas */}
          <FilterSection
            title="Escalas"
            isExpanded={expandedSections.stops}
            onToggle={() => toggleSection('stops')}
          >
            <div className="space-y-2">
              {stopOptions.map(option => (
                <label key={option.value} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="stops"
                      value={option.value}
                      checked={filters.stops === option.value}
                      onChange={(e) => handleFilterChange('stops', parseInt(e.target.value))}
                      className="mr-3 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">
                      {option.label}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">({option.count})</span>
                </label>
              ))}
              <label className="flex items-center cursor-pointer group">
                <input
                  type="radio"
                  name="stops"
                  value=""
                  checked={filters.stops === null}
                  onChange={() => handleFilterChange('stops', null)}
                  className="mr-3 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700 group-hover:text-gray-900">
                  Todos
                </span>
              </label>
            </div>
          </FilterSection>

          {/* Filtro de aerolínea */}
          <FilterSection
            title="Aerolínea"
            isExpanded={expandedSections.airline}
            onToggle={() => toggleSection('airline')}
          >
            <div className="space-y-2 max-h-48 overflow-y-auto">
              <label className="flex items-center cursor-pointer group">
                <input
                  type="radio"
                  name="airline"
                  value=""
                  checked={filters.airline === ''}
                  onChange={() => handleFilterChange('airline', '')}
                  className="mr-3 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700 group-hover:text-gray-900">
                  Todas las aerolíneas
                </span>
              </label>
              {airlines.map(airline => (
                <label key={airline} className="flex items-center cursor-pointer group">
                  <input
                    type="radio"
                    name="airline"
                    value={airline}
                    checked={filters.airline === airline}
                    onChange={(e) => handleFilterChange('airline', e.target.value)}
                    className="mr-3 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-gray-900">
                    {airline}
                  </span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Filtro de hora de salida */}
          <FilterSection
            title="Hora de salida"
            isExpanded={expandedSections.time}
            onToggle={() => toggleSection('time')}
          >
            <div className="space-y-2">
              <label className="flex items-center justify-between cursor-pointer group">
                <div className="flex items-center">
                  <input
                    type="radio"
                    name="departureTime"
                    value=""
                    checked={filters.departureTime === ''}
                    onChange={() => handleFilterChange('departureTime', '')}
                    className="mr-3 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700 group-hover:text-gray-900">
                    Cualquier hora
                  </span>
                </div>
              </label>
              {timeRanges.map(range => (
                <label key={range.value} className="flex items-center justify-between cursor-pointer group">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="departureTime"
                      value={range.value}
                      checked={filters.departureTime === range.value}
                      onChange={(e) => handleFilterChange('departureTime', e.target.value)}
                      className="mr-3 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-gray-900">
                      {range.label}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">({range.count})</span>
                </label>
              ))}
            </div>
          </FilterSection>

          {/* Mobile clear button */}
          <div className="lg:hidden pt-4 border-t border-gray-200">
            <button
              onClick={clearFilters}
              className="w-full btn-secondary"
            >
              Limpiar Filtros
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;