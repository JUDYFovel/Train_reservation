import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// Import des 3 images statiques
import trainImage1 from "../assets/images/train1.jpeg";
import trainImage2 from "../assets/images/train2.jpg";
import trainImage3 from "../assets/images/train3.jpg";

export default function Trains() {
  const [trains, setTrains] = useState([]);
  const [filteredTrains, setFilteredTrains] = useState([]);
  const [seatsBooked, setSeatsBooked] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // États pour les filtres de recherche
  const [searchTerm, setSearchTerm] = useState("");
  const [departureStation, setDepartureStation] = useState("");
  const [arrivalStation, setArrivalStation] = useState("");
  const [departureDate, setDepartureDate] = useState("");

  // Les 3 mêmes images pour tous les trains
  const staticTrainImages = [trainImage1, trainImage2, trainImage3];

  useEffect(() => {
    const fetchTrains = async () => {
      try {
        const res = await API.get("/trains");
        setTrains(res.data);
        setFilteredTrains(res.data);
      } catch (err) {
        alert("Erreur lors du chargement des trains");
      } finally {
        setLoading(false);
      }
    };

    fetchTrains();
  }, []);

  // Filtrer les trains
  useEffect(() => {
    let results = trains.filter(train => {
      const matchesSearch = searchTerm 
        ? train.name.toLowerCase().includes(searchTerm.toLowerCase())
        : true;
      
      const matchesDeparture = departureStation
        ? train.departure.toLowerCase().includes(departureStation.toLowerCase())
        : true;
      
      const matchesArrival = arrivalStation
        ? train.arrival.toLowerCase().includes(arrivalStation.toLowerCase())
        : true;
      
      const matchesDate = departureDate
        ? new Date(train.departureTime).toDateString() === new Date(departureDate).toDateString()
        : true;
      
      return matchesSearch && matchesDeparture && matchesArrival && matchesDate;
    });

    setFilteredTrains(results);
  }, [searchTerm, departureStation, arrivalStation, departureDate, trains]);

  const handleReserve = async (trainId) => {
    const seats = parseInt(seatsBooked[trainId]) || 0;
    if (seats <= 0) return alert("Veuillez sélectionner au moins une place");
    
    const train = trains.find(t => t.id === trainId);
    if (seats > train.seats) {
      return alert("Nombre de places demandées supérieur aux places disponibles");
    }

    try {
      await API.post("/reservations", {
        trainId,
        seatsBooked: seats,
      });
      alert("Réservation confirmée !");
      navigate("/my-reservations");
    } catch (err) {
      alert(err.response?.data?.message || "Erreur lors de la réservation");
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setDepartureStation("");
    setArrivalStation("");
    setDepartureDate("");
    setFilteredTrains(trains);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec recherche */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Réservez votre train</h1>
            <p className="text-blue-100">Trouvez le train parfait pour votre voyage</p>
          </div>
          
          {/* Section de recherche */}
          <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom du train</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="TGV, Intercités..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Départ</label>
                <input
                  type="text"
                  value={departureStation}
                  onChange={(e) => setDepartureStation(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Paris, Lyon..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Arrivée</label>
                <input
                  type="text"
                  value={arrivalStation}
                  onChange={(e) => setArrivalStation(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Marseille, Bordeaux..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <div className="flex">
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <button
                    onClick={resetFilters}
                    className="ml-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                    aria-label="Réinitialiser les filtres"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Trains disponibles</h2>
          <p className="text-gray-600">
            {filteredTrains.length} résultat{filteredTrains.length !== 1 ? 's' : ''} trouvé{filteredTrains.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="space-y-8">
          {filteredTrains.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="mt-4 text-lg text-gray-500">Aucun train ne correspond à votre recherche</p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            filteredTrains.map((train) => (
              <motion.div
                key={train.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Slider d'images automatique avec les 3 images statiques */}
                <div className="h-64 bg-gray-200 relative">
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    autoplay={{
                      delay: 3000,
                      disableOnInteraction: false,
                    }}
                    pagination={{ 
                      clickable: true,
                      dynamicBullets: true
                    }}
                    loop={true}
                    className="h-full"
                  >
                    {staticTrainImages.map((img, index) => (
                      <SwiperSlide key={index}>
                        <img 
                          src={img} 
                          alt={`Train ${train.name}`}
                          className="w-full h-full object-cover"
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                {/* Détails du train */}
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl font-bold text-gray-800">{train.name}</h3>
                      <div className="flex items-center mt-2 text-gray-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span>{train.departure} → {train.arrival}</span>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div className="text-right mr-6">
                        <p className="text-sm text-gray-500">Places disponibles</p>
                        <p className="text-2xl font-bold text-blue-600">{train.seats}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span>
                          {new Date(train.departureTime).toLocaleString("fr-FR", {
                            day: "numeric",
                            month: "numeric",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>

                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        <span>Vitesse: {train.speed || 300} km/h</span>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="flex-1">
                        <label htmlFor={`seats-${train.id}`} className="sr-only">
                          Nombre de places
                        </label>
                        <input
                          id={`seats-${train.id}`}
                          type="number"
                          min="1"
                          max={train.seats}
                          value={seatsBooked[train.id] || ""}
                          onChange={(e) =>
                            setSeatsBooked({
                              ...seatsBooked,
                              [train.id]: e.target.value,
                            })
                          }
                          className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Nombre de places"
                        />
                      </div>
                      <button
                        onClick={() => handleReserve(train.id)}
                        className="w-full sm:w-auto px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
                      >
                        Réserver maintenant
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}