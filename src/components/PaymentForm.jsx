import React, { useState } from 'react';
import { FaCreditCard, FaPaypal, FaLock, FaShieldAlt } from 'react-icons/fa';

const PaymentForm = ({ onPaymentDataChange, totalAmount }) => {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  });
  const [paypalEmail, setPaypalEmail] = useState('');
  const [errors, setErrors] = useState({});

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  const formatCardNumber = (value) => {
    // Eliminar todos los espacios y caracteres no numéricos
    const cleanValue = value.replace(/\D/g, '');
    // Agregar espacios cada 4 dígitos
    const formattedValue = cleanValue.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formattedValue;
  };

  const handleCardDataChange = (field, value) => {
    let processedValue = value;

    // Formatear según el campo
    switch (field) {
      case 'cardNumber': {
        processedValue = formatCardNumber(value);
        // Limitar a 19 caracteres (16 dígitos + 3 espacios)
        if (processedValue.length > 19) return;
        break;
      }
      case 'cardHolder': {
        // Solo letras y espacios
        processedValue = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '').toUpperCase();
        break;
      }
      case 'expiryDate': {
        // Formato MM/YY
        const cleanValue = value.replace(/\D/g, '');
        if (cleanValue.length >= 2) {
          processedValue = cleanValue.slice(0, 2) + '/' + cleanValue.slice(2, 4);
        } else {
          processedValue = cleanValue;
        }
        if (processedValue.length > 5) return;
        break;
      }
      case 'cvv': {
        // Solo números, máximo 4 dígitos
        processedValue = value.replace(/\D/g, '');
        if (processedValue.length > 4) return;
        break;
      }
      default:
        break;
    }

    setCardData(prev => ({
      ...prev,
      [field]: processedValue
    }));

    // Limpiar error del campo
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }

    // Notificar cambio al componente padre
    const updatedData = { ...cardData, [field]: processedValue };
    onPaymentDataChange({
      method: paymentMethod,
      data: paymentMethod === 'card' ? updatedData : { email: paypalEmail }
    });
  };

  const handlePaypalEmailChange = (value) => {
    setPaypalEmail(value);
    if (errors.paypalEmail) {
      setErrors(prev => ({
        ...prev,
        paypalEmail: ''
      }));
    }
    onPaymentDataChange({
      method: paymentMethod,
      data: { email: value }
    });
  };

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    setErrors({}); // Limpiar errores al cambiar método
    onPaymentDataChange({
      method,
      data: method === 'card' ? cardData : { email: paypalEmail }
    });
  };

  const validateCardData = () => {
    const newErrors = {};

    if (!cardData.cardNumber.replace(/\s/g, '')) {
      newErrors.cardNumber = 'Número de tarjeta requerido';
    } else if (cardData.cardNumber.replace(/\s/g, '').length < 13) {
      newErrors.cardNumber = 'Número de tarjeta inválido';
    }

    if (!cardData.cardHolder.trim()) {
      newErrors.cardHolder = 'Nombre del titular requerido';
    } else if (cardData.cardHolder.trim().length < 2) {
      newErrors.cardHolder = 'Nombre demasiado corto';
    }

    if (!cardData.expiryDate) {
      newErrors.expiryDate = 'Fecha de vencimiento requerida';
    } else {
      const [month, year] = cardData.expiryDate.split('/');
      const currentDate = new Date();
      const currentYear = currentDate.getFullYear() % 100;
      const currentMonth = currentDate.getMonth() + 1;

      if (!month || !year || month < 1 || month > 12) {
        newErrors.expiryDate = 'Fecha inválida';
      } else if (
        parseInt(year) < currentYear ||
        (parseInt(year) === currentYear && parseInt(month) < currentMonth)
      ) {
        newErrors.expiryDate = 'Tarjeta vencida';
      }
    }

    if (!cardData.cvv) {
      newErrors.cvv = 'CVV requerido';
    } else if (cardData.cvv.length < 3) {
      newErrors.cvv = 'CVV inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePaypalData = () => {
    const newErrors = {};

    if (!paypalEmail) {
      newErrors.paypalEmail = 'Email de PayPal requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paypalEmail)) {
      newErrors.paypalEmail = 'Email inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validate = () => {
    if (paymentMethod === 'card') {
      return validateCardData();
    } else {
      return validatePaypalData();
    }
  };

  // Exponer función de validación al componente padre
  React.useEffect(() => {
    onPaymentDataChange({
      method: paymentMethod,
      data: paymentMethod === 'card' ? cardData : { email: paypalEmail },
      validate
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentMethod, cardData, paypalEmail]);

  const getCardType = (number) => {
    const cleanNumber = number.replace(/\s/g, '');
    if (cleanNumber.startsWith('4')) return 'Visa';
    if (cleanNumber.startsWith('5') || cleanNumber.startsWith('2')) return 'Mastercard';
    if (cleanNumber.startsWith('3')) return 'Amex';
    return 'Tarjeta';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <FaLock className="mr-2 text-primary-600" />
          Método de Pago
        </h3>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600">
            {formatPrice(totalAmount)}
          </div>
          <div className="text-sm text-gray-500">Total a pagar</div>
        </div>
      </div>

      {/* Selector de método de pago */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => handlePaymentMethodChange('card')}
          className={`card p-4 text-left transition-all duration-200 ${
            paymentMethod === 'card'
              ? 'border-primary-500 ring-2 ring-primary-200 bg-primary-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center space-x-3">
            <FaCreditCard className={`text-2xl ${
              paymentMethod === 'card' ? 'text-primary-600' : 'text-gray-400'
            }`} />
            <div>
              <div className="font-semibold text-gray-900">Tarjeta de Crédito</div>
              <div className="text-sm text-gray-600">Visa, Mastercard, Amex</div>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handlePaymentMethodChange('paypal')}
          className={`card p-4 text-left transition-all duration-200 ${
            paymentMethod === 'paypal'
              ? 'border-primary-500 ring-2 ring-primary-200 bg-primary-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center space-x-3">
            <FaPaypal className={`text-2xl ${
              paymentMethod === 'paypal' ? 'text-primary-600' : 'text-gray-400'
            }`} />
            <div>
              <div className="font-semibold text-gray-900">PayPal</div>
              <div className="text-sm text-gray-600">Pago seguro con PayPal</div>
            </div>
          </div>
        </button>
      </div>

      {/* Formulario de tarjeta de crédito */}
      {paymentMethod === 'card' && (
        <div className="card p-6">
          <div className="space-y-4">
            {/* Número de tarjeta */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Número de Tarjeta *
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={cardData.cardNumber}
                  onChange={(e) => handleCardDataChange('cardNumber', e.target.value)}
                  className={`form-input pr-20 ${errors.cardNumber ? 'border-red-500' : ''}`}
                  placeholder="1234 5678 9012 3456"
                />
                {cardData.cardNumber && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs font-medium text-gray-600">
                    {getCardType(cardData.cardNumber)}
                  </div>
                )}
              </div>
              {errors.cardNumber && (
                <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>
              )}
            </div>

            {/* Nombre del titular */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Titular *
              </label>
              <input
                type="text"
                value={cardData.cardHolder}
                onChange={(e) => handleCardDataChange('cardHolder', e.target.value)}
                className={`form-input ${errors.cardHolder ? 'border-red-500' : ''}`}
                placeholder="JUAN PÉREZ"
              />
              {errors.cardHolder && (
                <p className="text-red-500 text-xs mt-1">{errors.cardHolder}</p>
              )}
            </div>

            {/* Fecha y CVV */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vencimiento *
                </label>
                <input
                  type="text"
                  value={cardData.expiryDate}
                  onChange={(e) => handleCardDataChange('expiryDate', e.target.value)}
                  className={`form-input ${errors.expiryDate ? 'border-red-500' : ''}`}
                  placeholder="MM/YY"
                />
                {errors.expiryDate && (
                  <p className="text-red-500 text-xs mt-1">{errors.expiryDate}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV *
                </label>
                <input
                  type="text"
                  value={cardData.cvv}
                  onChange={(e) => handleCardDataChange('cvv', e.target.value)}
                  className={`form-input ${errors.cvv ? 'border-red-500' : ''}`}
                  placeholder="123"
                />
                {errors.cvv && (
                  <p className="text-red-500 text-xs mt-1">{errors.cvv}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Formulario de PayPal */}
      {paymentMethod === 'paypal' && (
        <div className="card p-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email de PayPal *
            </label>
            <input
              type="email"
              value={paypalEmail}
              onChange={(e) => handlePaypalEmailChange(e.target.value)}
              className={`form-input ${errors.paypalEmail ? 'border-red-500' : ''}`}
              placeholder="tu@email.com"
            />
            {errors.paypalEmail && (
              <p className="text-red-500 text-xs mt-1">{errors.paypalEmail}</p>
            )}
            <p className="text-sm text-gray-600 mt-2">
              Serás redirigido a PayPal para completar el pago de forma segura.
            </p>
          </div>
        </div>
      )}

      {/* Información de seguridad */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <FaShieldAlt className="text-green-600 text-lg mt-0.5" />
          <div>
            <h4 className="font-medium text-green-800 mb-1">Pago 100% Seguro</h4>
            <div className="text-sm text-green-700 space-y-1">
              <p>• Todas las transacciones están protegidas con cifrado SSL</p>
              <p>• No almacenamos datos de tarjetas de crédito</p>
              <p>• Cumplimos con los estándares PCI DSS</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;