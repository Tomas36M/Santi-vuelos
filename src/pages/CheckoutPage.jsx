import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaPlane, FaArrowLeft, FaCheck, FaInfoCircle } from 'react-icons/fa';
import PassengerForm from '../components/PassengerForm';
import PaymentForm from '../components/PaymentForm';

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [passengers, setPassengers] = useState([
    {
      id: 1,
      firstName: '',
      lastName: '',
      document: '',
      email: '',
      phone: '',
      dateOfBirth: ''
    }
  ]);
  const [paymentData, setPaymentData] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [reservationCode, setReservationCode] = useState('');

  useEffect(() => {
    // Obtener el vuelo seleccionado del state de la navegación
    if (location.state?.selectedFlight) {
      setSelectedFlight(location.state.selectedFlight);
    } else {
      // Si no hay vuelo seleccionado, redirigir a la página de vuelos
      navigate('/flights');
    }
  }, [location.state, navigate]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  const formatDateTime = (date, time) => {
    if (!date || !time) return time;
    const dateObj = new Date(date);
    return `${time} - ${dateObj.toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    })}`;
  };

  const calculateTotal = () => {
    if (!selectedFlight) return 0;
    const basePrice = selectedFlight.price * passengers.length;
    const taxes = basePrice * 0.12; // 12% de tasas e impuestos
    return basePrice + taxes;
  };

  const getTaxes = () => {
    if (!selectedFlight) return 0;
    return selectedFlight.price * passengers.length * 0.12;
  };

  const validatePassengers = () => {
    return passengers.every(passenger => 
      passenger.firstName &&
      passenger.lastName &&
      passenger.document &&
      passenger.dateOfBirth &&
      (passengers.indexOf(passenger) === 0 ? passenger.email && passenger.phone : true)
    );
  };

  const generateReservationCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handlePayment = async () => {
    if (!validatePassengers()) {
      alert('Por favor, completa todos los datos de los pasajeros');
      return;
    }

    if (!paymentData.validate || !paymentData.validate()) {
      alert('Por favor, completa los datos de pago correctamente');
      return;
    }

    setIsProcessing(true);

    // Simular procesamiento de pago
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Generar código de reserva
      const code = generateReservationCode();
      setReservationCode(code);
      setShowConfirmation(true);
    } catch {
      alert('Error al procesar el pago. Inténtalo de nuevo.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  if (showConfirmation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheck className="text-2xl text-green-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            ¡Reserva Confirmada!
          </h1>
          
          <p className="text-gray-600 mb-6">
            Tu vuelo ha sido reservado exitosamente. Recibirás un email de confirmación en breve.
          </p>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="text-sm text-gray-600 mb-1">Código de reserva</div>
            <div className="text-2xl font-bold text-primary-600">{reservationCode}</div>
          </div>
          
          <div className="text-left space-y-2 mb-6 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Vuelo:</span>
              <span>{selectedFlight?.flightNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>Ruta:</span>
              <span>{selectedFlight?.origin} → {selectedFlight?.destination}</span>
            </div>
            <div className="flex justify-between">
              <span>Fecha:</span>
              <span>{selectedFlight?.date}</span>
            </div>
            <div className="flex justify-between">
              <span>Pasajeros:</span>
              <span>{passengers.length}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total:</span>
              <span>{formatPrice(calculateTotal())}</span>
            </div>
          </div>
          
          <button
            onClick={handleBackToHome}
            className="w-full btn-primary"
          >
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  if (!selectedFlight) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FaPlane className="text-6xl text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            No hay vuelo seleccionado
          </h2>
          <p className="text-gray-600 mb-4">
            Por favor selecciona un vuelo antes de continuar
          </p>
          <button
            onClick={() => navigate('/flights')}
            className="btn-primary"
          >
            Buscar Vuelos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/flights')}
              className="flex items-center text-gray-600 hover:text-primary-600 transition-colors duration-200"
            >
              <FaArrowLeft className="mr-2" />
              <span className="hidden sm:inline">Volver a resultados</span>
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">
              Completar Reserva
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formularios */}
          <div className="lg:col-span-2 space-y-6">
            {/* Datos de los pasajeros */}
            <div className="card p-6">
              <PassengerForm
                passengers={passengers}
                onPassengersChange={setPassengers}
              />
            </div>

            {/* Método de pago */}
            <div className="card p-6">
              <PaymentForm
                onPaymentDataChange={setPaymentData}
                totalAmount={calculateTotal()}
              />
            </div>
          </div>

          {/* Resumen de la reserva */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FaPlane className="mr-2 text-primary-600" />
                Resumen del vuelo
              </h3>

              {/* Información del vuelo */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3">
                  <img
                    src={selectedFlight.airlineLogo}
                    alt={selectedFlight.airline}
                    className="w-10 h-10 rounded object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/40x40?text=AL';
                    }}
                  />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {selectedFlight.airline}
                    </div>
                    <div className="text-sm text-gray-600">
                      {selectedFlight.flightNumber}
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <div className="font-semibold text-gray-900">
                        {formatDateTime(selectedFlight.date, selectedFlight.departureTime)}
                      </div>
                      <div className="text-sm text-gray-600">
                        {selectedFlight.origin} ({selectedFlight.originCode})
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center my-3">
                    <div className="flex-1 border-t border-gray-300 relative">
                      <FaPlane className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary-600 bg-white text-sm" />
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-gray-900">
                        {formatDateTime(selectedFlight.date, selectedFlight.arrivalTime)}
                      </div>
                      <div className="text-sm text-gray-600">
                        {selectedFlight.destination} ({selectedFlight.destinationCode})
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 text-sm">
                  <div className="flex justify-between mb-1">
                    <span>Duración:</span>
                    <span>{selectedFlight.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Escalas:</span>
                    <span>{selectedFlight.stops === 0 ? 'Directo' : `${selectedFlight.stops} escala${selectedFlight.stops > 1 ? 's' : ''}`}</span>
                  </div>
                </div>
              </div>

              {/* Desglose de precios */}
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <h4 className="font-semibold text-gray-900">Desglose de precios</h4>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>
                      Vuelo ({passengers.length} {passengers.length === 1 ? 'pasajero' : 'pasajeros'})
                    </span>
                    <span>{formatPrice(selectedFlight.price * passengers.length)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tasas e impuestos</span>
                    <span>{formatPrice(getTaxes())}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-primary-600">
                      {formatPrice(calculateTotal())}
                    </span>
                  </div>
                </div>
              </div>

              {/* Información importante */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-6">
                <div className="flex items-start space-x-2">
                  <FaInfoCircle className="text-blue-600 text-sm mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-blue-700">
                    <p className="font-medium mb-1">Información importante:</p>
                    <ul className="space-y-1">
                      <li>• Equipaje de mano incluido</li>
                      <li>• Cambios sujetos a disponibilidad</li>
                      <li>• Verifica requisitos de documentación</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Botón de pago */}
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className={`w-full mt-6 py-4 text-lg font-semibold rounded-lg transition-all duration-200 ${
                  isProcessing
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'btn-primary hover:shadow-lg'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Procesando...</span>
                  </div>
                ) : (
                  `Pagar ${formatPrice(calculateTotal())}`
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;