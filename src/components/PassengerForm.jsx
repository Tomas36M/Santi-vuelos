import React, { useState } from 'react';
import { FaUser, FaIdCard, FaEnvelope, FaPlus, FaTrash, FaPhone } from 'react-icons/fa';

const PassengerForm = ({ passengers, onPassengersChange }) => {
  const [errors, setErrors] = useState({});

  const addPassenger = () => {
    const newPassenger = {
      id: Date.now(),
      firstName: '',
      lastName: '',
      document: '',
      email: '',
      phone: '',
      dateOfBirth: ''
    };
    onPassengersChange([...passengers, newPassenger]);
  };

  const removePassenger = (id) => {
    if (passengers.length > 1) {
      onPassengersChange(passengers.filter(p => p.id !== id));
      // Limpiar errores del pasajero eliminado
      const newErrors = { ...errors };
      Object.keys(newErrors).forEach(key => {
        if (key.startsWith(`passenger_${id}`)) {
          delete newErrors[key];
        }
      });
      setErrors(newErrors);
    }
  };

  const updatePassenger = (id, field, value) => {
    const updatedPassengers = passengers.map(passenger =>
      passenger.id === id ? { ...passenger, [field]: value } : passenger
    );
    onPassengersChange(updatedPassengers);

    // Limpiar error del campo actualizado
    const errorKey = `passenger_${id}_${field}`;
    if (errors[errorKey]) {
      setErrors(prev => ({
        ...prev,
        [errorKey]: ''
      }));
    }
  };

  const validateField = (passengerId, field, value) => {
    const errorKey = `passenger_${passengerId}_${field}`;
    let error = '';

    switch (field) {
      case 'firstName':
      case 'lastName':
        if (!value.trim()) {
          error = 'Este campo es obligatorio';
        } else if (value.trim().length < 2) {
          error = 'Mínimo 2 caracteres';
        }
        break;
      case 'document':
        if (!value.trim()) {
          error = 'Documento obligatorio';
        } else if (value.trim().length < 8) {
          error = 'Documento inválido';
        }
        break;
      case 'email':
        if (!value.trim()) {
          error = 'Email obligatorio';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Email inválido';
        }
        break;
      case 'phone':
        if (!value.trim()) {
          error = 'Teléfono obligatorio';
        } else if (!/^\+?[\d\s-()]{9,}$/.test(value)) {
          error = 'Teléfono inválido';
        }
        break;
      case 'dateOfBirth':
        if (!value) {
          error = 'Fecha de nacimiento obligatoria';
        } else {
          const birthDate = new Date(value);
          const today = new Date();
          const age = today.getFullYear() - birthDate.getFullYear();
          if (age < 0 || age > 120) {
            error = 'Fecha inválida';
          }
        }
        break;
      default:
        break;
    }

    setErrors(prev => ({
      ...prev,
      [errorKey]: error
    }));

    return !error;
  };

  const handleBlur = (passengerId, field, value) => {
    validateField(passengerId, field, value);
  };

  const getMaxDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getMinDate = () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 120);
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <FaUser className="mr-2 text-primary-600" />
          Datos de los Pasajeros
        </h3>
        {passengers.length < 9 && (
          <button
            type="button"
            onClick={addPassenger}
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            <FaPlus />
            <span>Agregar Pasajero</span>
          </button>
        )}
      </div>

      {passengers.map((passenger, index) => (
        <div key={passenger.id} className="card p-6 relative">
          {/* Header del pasajero */}
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-800">
              Pasajero {index + 1}
              {index === 0 && <span className="text-sm text-gray-500 ml-2">(Contacto principal)</span>}
            </h4>
            {passengers.length > 1 && (
              <button
                type="button"
                onClick={() => removePassenger(passenger.id)}
                className="text-red-500 hover:text-red-700 p-1"
                title="Eliminar pasajero"
              >
                <FaTrash />
              </button>
            )}
          </div>

          {/* Formulario del pasajero */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre *
              </label>
              <input
                type="text"
                value={passenger.firstName}
                onChange={(e) => updatePassenger(passenger.id, 'firstName', e.target.value)}
                onBlur={(e) => handleBlur(passenger.id, 'firstName', e.target.value)}
                className={`form-input ${errors[`passenger_${passenger.id}_firstName`] ? 'border-red-500' : ''}`}
                placeholder="Nombre"
              />
              {errors[`passenger_${passenger.id}_firstName`] && (
                <p className="text-red-500 text-xs mt-1">
                  {errors[`passenger_${passenger.id}_firstName`]}
                </p>
              )}
            </div>

            {/* Apellidos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Apellidos *
              </label>
              <input
                type="text"
                value={passenger.lastName}
                onChange={(e) => updatePassenger(passenger.id, 'lastName', e.target.value)}
                onBlur={(e) => handleBlur(passenger.id, 'lastName', e.target.value)}
                className={`form-input ${errors[`passenger_${passenger.id}_lastName`] ? 'border-red-500' : ''}`}
                placeholder="Apellidos"
              />
              {errors[`passenger_${passenger.id}_lastName`] && (
                <p className="text-red-500 text-xs mt-1">
                  {errors[`passenger_${passenger.id}_lastName`]}
                </p>
              )}
            </div>

            {/* Documento */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaIdCard className="inline mr-1" />
                DNI/Pasaporte *
              </label>
              <input
                type="text"
                value={passenger.document}
                onChange={(e) => updatePassenger(passenger.id, 'document', e.target.value)}
                onBlur={(e) => handleBlur(passenger.id, 'document', e.target.value)}
                className={`form-input ${errors[`passenger_${passenger.id}_document`] ? 'border-red-500' : ''}`}
                placeholder="12345678A"
              />
              {errors[`passenger_${passenger.id}_document`] && (
                <p className="text-red-500 text-xs mt-1">
                  {errors[`passenger_${passenger.id}_document`]}
                </p>
              )}
            </div>

            {/* Fecha de nacimiento */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Nacimiento *
              </label>
              <input
                type="date"
                value={passenger.dateOfBirth}
                onChange={(e) => updatePassenger(passenger.id, 'dateOfBirth', e.target.value)}
                onBlur={(e) => handleBlur(passenger.id, 'dateOfBirth', e.target.value)}
                min={getMinDate()}
                max={getMaxDate()}
                className={`form-input ${errors[`passenger_${passenger.id}_dateOfBirth`] ? 'border-red-500' : ''}`}
              />
              {errors[`passenger_${passenger.id}_dateOfBirth`] && (
                <p className="text-red-500 text-xs mt-1">
                  {errors[`passenger_${passenger.id}_dateOfBirth`]}
                </p>
              )}
            </div>

            {/* Email (solo pasajero principal) */}
            {index === 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaEnvelope className="inline mr-1" />
                  Email *
                </label>
                <input
                  type="email"
                  value={passenger.email}
                  onChange={(e) => updatePassenger(passenger.id, 'email', e.target.value)}
                  onBlur={(e) => handleBlur(passenger.id, 'email', e.target.value)}
                  className={`form-input ${errors[`passenger_${passenger.id}_email`] ? 'border-red-500' : ''}`}
                  placeholder="email@ejemplo.com"
                />
                {errors[`passenger_${passenger.id}_email`] && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors[`passenger_${passenger.id}_email`]}
                  </p>
                )}
              </div>
            )}

            {/* Teléfono (solo pasajero principal) */}
            {index === 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <FaPhone className="inline mr-1" />
                  Teléfono *
                </label>
                <input
                  type="tel"
                  value={passenger.phone}
                  onChange={(e) => updatePassenger(passenger.id, 'phone', e.target.value)}
                  onBlur={(e) => handleBlur(passenger.id, 'phone', e.target.value)}
                  className={`form-input ${errors[`passenger_${passenger.id}_phone`] ? 'border-red-500' : ''}`}
                  placeholder="+34 600 123 456"
                />
                {errors[`passenger_${passenger.id}_phone`] && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors[`passenger_${passenger.id}_phone`]}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      ))}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-800 mb-2">Información importante:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Asegúrate de que los nombres coincidan exactamente con tu documento de identidad</li>
          <li>• El documento debe estar vigente durante todo el viaje</li>
          <li>• Para viajes internacionales, verifica los requisitos de visado</li>
        </ul>
      </div>
    </div>
  );
};

export default PassengerForm;