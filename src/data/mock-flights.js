// Datos mock para simular una API de vuelos
export const mockFlights = [
  {
    id: 1,
    airline: "Iberia",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "IB6621",
    origin: "Madrid",
    destination: "Barcelona",
    originCode: "MAD",
    destinationCode: "BCN",
    departureTime: "08:30",
    arrivalTime: "09:45",
    duration: "1h 15m",
    stops: 0,
    price: 89,
    date: "2025-09-25"
  },
  {
    id: 2,
    airline: "Vueling",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "VY1004",
    origin: "Madrid",
    destination: "Barcelona",
    originCode: "MAD",
    destinationCode: "BCN",
    departureTime: "10:15",
    arrivalTime: "11:35",
    duration: "1h 20m",
    stops: 0,
    price: 75,
    date: "2025-09-25"
  },
  {
    id: 3,
    airline: "Ryanair",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "FR1234",
    origin: "Madrid",
    destination: "Barcelona",
    originCode: "MAD",
    destinationCode: "BCN",
    departureTime: "14:20",
    arrivalTime: "15:40",
    duration: "1h 20m",
    stops: 0,
    price: 45,
    date: "2025-09-25"
  },
  {
    id: 4,
    airline: "Air Europa",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "UX9876",
    origin: "Madrid",
    destination: "Cancún",
    originCode: "MAD",
    destinationCode: "CUN",
    departureTime: "22:30",
    arrivalTime: "04:15+1",
    duration: "10h 45m",
    stops: 0,
    price: 485,
    date: "2025-09-25"
  },
  {
    id: 5,
    airline: "Lufthansa",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "LH1789",
    origin: "Madrid",
    destination: "Cancún",
    originCode: "MAD",
    destinationCode: "CUN",
    departureTime: "11:30",
    arrivalTime: "20:45",
    duration: "13h 15m",
    stops: 1,
    price: 425,
    date: "2025-09-25"
  },
  {
    id: 6,
    airline: "KLM",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "KL1567",
    origin: "Madrid",
    destination: "Cancún",
    originCode: "MAD",
    destinationCode: "CUN",
    departureTime: "09:45",
    arrivalTime: "18:30",
    duration: "12h 45m",
    stops: 1,
    price: 395,
    date: "2025-09-25"
  },
  {
    id: 7,
    airline: "Iberia",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "IB6789",
    origin: "Madrid",
    destination: "París",
    originCode: "MAD",
    destinationCode: "CDG",
    departureTime: "07:15",
    arrivalTime: "09:20",
    duration: "2h 05m",
    stops: 0,
    price: 120,
    date: "2025-09-25"
  },
  {
    id: 8,
    airline: "Air France",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "AF1234",
    origin: "Madrid",
    destination: "París",
    originCode: "MAD",
    destinationCode: "CDG",
    departureTime: "13:45",
    arrivalTime: "15:55",
    duration: "2h 10m",
    stops: 0,
    price: 135,
    date: "2025-09-25"
  },
  {
    id: 9,
    airline: "Vueling",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "VY2567",
    origin: "Madrid",
    destination: "París",
    originCode: "MAD",
    destinationCode: "CDG",
    departureTime: "19:30",
    arrivalTime: "21:40",
    duration: "2h 10m",
    stops: 0,
    price: 98,
    date: "2025-09-25"
  },
  {
    id: 10,
    airline: "British Airways",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "BA4567",
    origin: "Madrid",
    destination: "Londres",
    originCode: "MAD",
    destinationCode: "LHR",
    departureTime: "12:20",
    arrivalTime: "13:35",
    duration: "2h 15m",
    stops: 0,
    price: 145,
    date: "2025-09-25"
  },
  {
    id: 11,
    airline: "Ryanair",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "FR8901",
    origin: "Madrid",
    destination: "Londres",
    originCode: "MAD",
    destinationCode: "STN",
    departureTime: "16:45",
    arrivalTime: "18:00",
    duration: "2h 15m",
    stops: 0,
    price: 85,
    date: "2025-09-25"
  },
  {
    id: 12,
    airline: "Iberia",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "IB3456",
    origin: "Madrid",
    destination: "Londres",
    originCode: "MAD",
    destinationCode: "LHR",
    departureTime: "08:10",
    arrivalTime: "09:25",
    duration: "2h 15m",
    stops: 0,
    price: 165,
    date: "2025-09-25"
  },
  {
    id: 13,
    airline: "Turkish Airlines",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "TK1890",
    origin: "Madrid",
    destination: "Estambul",
    originCode: "MAD",
    destinationCode: "IST",
    departureTime: "23:15",
    arrivalTime: "05:30+1",
    duration: "4h 15m",
    stops: 0,
    price: 275,
    date: "2025-09-25"
  },
  {
    id: 14,
    airline: "Pegasus",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "PC1234",
    origin: "Madrid",
    destination: "Estambul",
    originCode: "MAD",
    destinationCode: "SAW",
    departureTime: "15:30",
    arrivalTime: "21:50",
    duration: "4h 20m",
    stops: 0,
    price: 195,
    date: "2025-09-25"
  },
  {
    id: 15,
    airline: "Emirates",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "EK5678",
    origin: "Madrid",
    destination: "Dubái",
    originCode: "MAD",
    destinationCode: "DXB",
    departureTime: "14:45",
    arrivalTime: "23:30",
    duration: "6h 45m",
    stops: 0,
    price: 525,
    date: "2025-09-25"
  },
  {
    id: 16,
    airline: "Qatar Airways",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "QR7890",
    origin: "Madrid",
    destination: "Dubái",
    originCode: "MAD",
    destinationCode: "DXB",
    departureTime: "01:20",
    arrivalTime: "11:45",
    duration: "8h 25m",
    stops: 1,
    price: 485,
    date: "2025-09-25"
  },
  {
    id: 17,
    airline: "TAP Portugal",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "TP4567",
    origin: "Madrid",
    destination: "Lisboa",
    originCode: "MAD",
    destinationCode: "LIS",
    departureTime: "11:30",
    arrivalTime: "12:15",
    duration: "1h 45m",
    stops: 0,
    price: 95,
    date: "2025-09-25"
  },
  {
    id: 18,
    airline: "Ryanair",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "FR9876",
    origin: "Madrid",
    destination: "Lisboa",
    originCode: "MAD",
    destinationCode: "LIS",
    departureTime: "18:40",
    arrivalTime: "19:20",
    duration: "1h 40m",
    stops: 0,
    price: 65,
    date: "2025-09-25"
  },
  {
    id: 19,
    airline: "Alitalia",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "AZ1234",
    origin: "Madrid",
    destination: "Roma",
    originCode: "MAD",
    destinationCode: "FCO",
    departureTime: "09:15",
    arrivalTime: "11:30",
    duration: "2h 15m",
    stops: 0,
    price: 155,
    date: "2025-09-25"
  },
  {
    id: 20,
    airline: "Vueling",
    airlineLogo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=50&h=50&fit=crop&crop=center",
    flightNumber: "VY6789",
    origin: "Madrid",
    destination: "Roma",
    originCode: "MAD",
    destinationCode: "FCO",
    departureTime: "15:45",
    arrivalTime: "18:05",
    duration: "2h 20m",
    stops: 0,
    price: 125,
    date: "2025-09-25"
  }
];

// Destinos populares para la landing page
export const popularDestinations = [
  {
    id: 1,
    city: "Barcelona",
    country: "España",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&h=600&fit=crop&crop=center",
    priceFrom: 45,
    description: "Ciudad cosmopolita con arquitectura única"
  },
  {
    id: 2,
    city: "París",
    country: "Francia",
    image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=800&h=600&fit=crop&crop=center",
    priceFrom: 98,
    description: "La ciudad del amor y la cultura"
  },
  {
    id: 3,
    city: "Londres",
    country: "Reino Unido",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop&crop=center",
    priceFrom: 85,
    description: "Historia, cultura y tradición británica"
  },
  {
    id: 4,
    city: "Roma",
    country: "Italia",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop&crop=center",
    priceFrom: 125,
    description: "La ciudad eterna llena de historia"
  },
  {
    id: 5,
    city: "Dubái",
    country: "Emiratos Árabes",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop&crop=center",
    priceFrom: 485,
    description: "Lujo y modernidad en el desierto"
  },
  {
    id: 6,
    city: "Cancún",
    country: "México",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop&crop=center",
    priceFrom: 395,
    description: "Playas paradisíacas del Caribe"
  }
];

// Lista de aerolíneas para filtros
export const airlines = [
  "Iberia",
  "Vueling", 
  "Ryanair",
  "Air Europa",
  "Lufthansa",
  "KLM",
  "Air France",
  "British Airways",
  "Turkish Airlines",
  "Pegasus",
  "Emirates",
  "Qatar Airways",
  "TAP Portugal",
  "Alitalia"
];

// Función para filtrar vuelos
export const filterFlights = (flights, filters) => {
  return flights.filter(flight => {
    // Filtro por precio
    if (filters.maxPrice && flight.price > filters.maxPrice) {
      return false;
    }
    
    // Filtro por escalas
    if (filters.stops !== undefined && flight.stops !== filters.stops) {
      return false;
    }
    
    // Filtro por aerolínea
    if (filters.airline && flight.airline !== filters.airline) {
      return false;
    }
    
    // Filtro por origen y destino
    if (filters.origin && flight.originCode !== filters.origin) {
      return false;
    }
    
    if (filters.destination && flight.destinationCode !== filters.destination) {
      return false;
    }
    
    return true;
  });
};

// Función para ordenar vuelos
export const sortFlights = (flights, sortBy) => {
  const sortedFlights = [...flights];
  
  switch (sortBy) {
    case 'price-asc':
      return sortedFlights.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sortedFlights.sort((a, b) => b.price - a.price);
    case 'duration-asc':
      return sortedFlights.sort((a, b) => {
        const aDuration = parseInt(a.duration.replace(/[^\d]/g, ''));
        const bDuration = parseInt(b.duration.replace(/[^\d]/g, ''));
        return aDuration - bDuration;
      });
    case 'departure-asc':
      return sortedFlights.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
    default:
      return sortedFlights;
  }
};