import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlane, FaSearch, FaHeadset, FaShieldAlt, FaStarHalfAlt } from 'react-icons/fa';
import FlightSearchForm from '../components/FlightSearchForm';
import { popularDestinations } from '../data/mock-flights';

const HomePage = () => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(price);
  };

  const benefits = [
    {
      icon: FaSearch,
      title: "Mejores Precios",
      description: "Comparamos cientos de aerolíneas para encontrar las mejores ofertas."
    },
    {
      icon: FaPlane,
      title: "Búsqueda Rápida",
      description: "Encuentra tu vuelo ideal en segundos con nuestro potente buscador."
    },
    {
      icon: FaHeadset,
      title: "Soporte 24/7",
      description: "Nuestro equipo está disponible las 24 horas para ayudarte."
    },
    {
      icon: FaShieldAlt,
      title: "Reserva Segura",
      description: "Tus datos y pagos están protegidos con la máxima seguridad."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop&crop=center"
            alt="Airplane"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Encuentra tu próximo destino
              <span className="block text-yellow-300">al mejor precio</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Compara vuelos de cientos de aerolíneas y ahorra hasta un 40% en tu próximo viaje
            </p>
          </div>

          {/* Flight Search Form */}
          <div className="max-w-4xl mx-auto">
            <FlightSearchForm className="shadow-2xl" />
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* CEO Image */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <img
                  src="/images/ceo-santi.jpg"
                  alt="Santiago - CEO de SantiVuelos"
                  className="w-full max-w-md mx-auto lg:mx-0 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face';
                  }}
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-4 rounded-xl shadow-lg">
                  <FaPlane className="text-2xl" />
                </div>
              </div>
            </div>

            {/* CEO Content */}
            <div className="order-1 lg:order-2">
              <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Conoce a nuestro CEO
                </h2>
                <div className="w-24 h-1 bg-primary-600 mb-6"></div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-primary-600 mb-2">Santiago</h3>
                  <p className="text-lg text-gray-600 font-medium">CEO y Fundador de SantiVuelos</p>
                </div>
                
                <blockquote className="text-lg text-gray-700 italic border-l-4 border-primary-600 pl-6">
                  "Mi misión es hacer que viajar sea accesible para todos. En SantiVuelos, trabajamos 
                  día a día para ofrecerte los mejores precios sin comprometer la calidad del servicio."
                </blockquote>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                    <p className="text-gray-600">
                      <strong>10+ años</strong> de experiencia en la industria de viajes
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                    <p className="text-gray-600">
                      <strong>1M+ clientes</strong> satisfechos en toda España
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                    <p className="text-gray-600">
                      <strong>Compromiso</strong> con la innovación y la excelencia
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-gray-600 font-medium">
                    "Cada vuelo que reservas con nosotros es una nueva aventura. 
                    ¡Te ayudamos a hacer realidad tus sueños de viaje!"
                  </p>
                  <p className="text-primary-600 font-semibold mt-2">— Santiago, CEO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir SantiVuelos?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Somos tu mejor opción para encontrar vuelos baratos y vivir experiencias increíbles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4 group-hover:bg-primary-200 transition-colors duration-200">
                  <benefit.icon className="text-2xl text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Destinos Populares
            </h2>
            <p className="text-lg text-gray-600">
              Descubre los destinos más buscados con las mejores ofertas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularDestinations.map((destination) => (
              <div key={destination.id} className="card overflow-hidden group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.city}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="text-2xl font-bold">{destination.city}</div>
                    <div className="text-sm opacity-90">{destination.country}</div>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 text-sm mb-3">
                    {destination.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-500">Desde</span>
                      <div className="text-2xl font-bold text-primary-600">
                        {formatPrice(destination.priceFrom)}
                      </div>
                    </div>
                    <Link
                      to={`/flights?destination=${destination.city}`}
                      className="btn-primary text-sm px-4 py-2"
                    >
                      Ver Vuelos
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-lg text-gray-600">
              Miles de viajeros confían en nosotros para sus aventuras
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                location: "Madrid, España",
                rating: 5,
                comment: "Increíble servicio! Encontré un vuelo a París 200€ más barato que en otras webs. Súper recomendado.",
                avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b789?w=100&h=100&fit=crop&crop=face"
              },
              {
                name: "Carlos Ruiz",
                location: "Barcelona, España",
                rating: 5,
                comment: "La plataforma es muy fácil de usar y el proceso de reserva fue súper rápido. Volveré a usarla sin duda.",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
              },
              {
                name: "Ana López",
                location: "Valencia, España",
                rating: 5,
                comment: "Excelente atención al cliente. Tuve un problema con mi reserva y lo resolvieron en menos de 10 minutos.",
                avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
              }
            ].map((testimonial, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.location}</div>
                  </div>
                </div>
                
                <div className="flex items-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStarHalfAlt key={i} className="text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 italic">
                  "{testimonial.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            ¿Listo para tu próxima aventura?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Únete a miles de viajeros que ya han descubierto la forma más fácil de volar
          </p>
          <Link
            to="/flights"
            className="inline-flex items-center bg-white text-primary-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <FaPlane className="mr-2" />
            Buscar Vuelos Ahora
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;