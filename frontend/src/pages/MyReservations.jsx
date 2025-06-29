import { useEffect, useState } from "react";
import API from "../services/api";
import QRCode from "qrcode";
import { FiDownload, FiClock, FiMapPin, FiUsers, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaTrain, FaQrcode } from "react-icons/fa";
import { motion } from "framer-motion";
import { jsPDF } from "jspdf";

export default function MyReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qrCodes, setQrCodes] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const reservationsPerPage = 4;
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    API.get("/reservations/me")
      .then((res) => {
        setReservations(res.data);
        generateQrCodes(res.data.slice(0, reservationsPerPage));
        setLoading(false);
      })
      .catch((err) => {
        setError("Erreur lors de la récupération des réservations");
        setLoading(false);
        console.error(err);
      });
  }, []);

  const generateQrCodes = async (reservationsToDisplay) => {
    const qrCodesMap = {};
    
    for (const res of reservationsToDisplay) {
      const qrData = {
        reservationId: res.id,
        train: res.Train.name,
        departure: res.Train.departure,
        arrival: res.Train.arrival,
        departureTime: res.Train.departureTime,
        seats: res.seatsBooked,
        passenger: user.name
      };

      try {
        const qrCodeUrl = await QRCode.toDataURL(JSON.stringify(qrData), {
          width: 100,
          margin: 1,
          color: { dark: "#1E3A8A", light: "#FFFFFF" }
        });
        qrCodesMap[res.id] = qrCodeUrl;
      } catch (err) {
        console.error("Erreur génération QR code", err);
        qrCodesMap[res.id] = null;
      }
    }

    setQrCodes(qrCodesMap);
  };

  const indexOfLastReservation = currentPage * reservationsPerPage;
  const indexOfFirstReservation = indexOfLastReservation - reservationsPerPage;
  const currentReservations = reservations.slice(indexOfFirstReservation, indexOfLastReservation);
  const totalPages = Math.ceil(reservations.length / reservationsPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    const startIdx = (pageNumber - 1) * reservationsPerPage;
    const endIdx = startIdx + reservationsPerPage;
    generateQrCodes(reservations.slice(startIdx, endIdx));
  };

  const generatePDF = async (res) => {
    try {
      const qrData = {
        reservationId: res.id,
        train: res.Train.name,
        departure: res.Train.departure,
        arrival: res.Train.arrival,
        departureTime: res.Train.departureTime,
        seats: res.seatsBooked,
        passenger: user.name
      };

      // Génération du QR Code
      const qrCodeUrl = await QRCode.toDataURL(JSON.stringify(qrData), {
        width: 200,
        margin: 2,
        color: { dark: "#1E3A8A", light: "#FFFFFF" },
        errorCorrectionLevel: 'H'
      });

      // Création du PDF en mode paysage
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm'
      });

      // Couleurs
      const primaryColor = '#1E3A8A'; // Bleu foncé
      const secondaryColor = '#EFF6FF'; // Bleu très clair
      const accentColor = '#3B82F6'; // Bleu vif

      // Fond
      doc.setFillColor(secondaryColor);
      doc.rect(0, 0, doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight(), 'F');

      // En-tête avec effet de vague
      doc.setFillColor(primaryColor);
      doc.roundedRect(10, 10, doc.internal.pageSize.getWidth() - 20, 20, 3, 3, 'F');
      
      // Logo et titre
      doc.setFontSize(20);
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.text("Billet de Train Électronique", 105, 22, { align: 'center' });

      // Carte de billet
      doc.setDrawColor(primaryColor);
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(15, 35, doc.internal.pageSize.getWidth() - 30, 50, 5, 5, 'FD');
      
      // Informations du passager
      doc.setFontSize(14);
      doc.setTextColor(primaryColor);
      doc.setFont('helvetica', 'bold');
      doc.text("INFORMATIONS DU PASSAGER", 25, 45);
      
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'normal');
      doc.text(`Nom: ${user.name}`, 25, 55);
      doc.text(`N° Réservation: ${res.id}`, 25, 65);
      
      // Détails du trajet
      doc.setFontSize(14);
      doc.setTextColor(primaryColor);
      doc.setFont('helvetica', 'bold');
      doc.text("DÉTAILS DU TRAJET", 25, 80);
      
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'normal');
      doc.text(`Train: ${res.Train.name}`, 25, 90);
      doc.text(`Trajet: ${res.Train.departure} → ${res.Train.arrival}`, 25, 100);
      doc.text(`Départ: ${new Date(res.Train.departureTime).toLocaleString('fr-FR')}`, 25, 110);
      doc.text(`Places: ${res.seatsBooked}`, 25, 120);
      
      // QR Code avec style moderne
      doc.addImage(qrCodeUrl, 'PNG', 160, 50, 50, 50);
      doc.setDrawColor(primaryColor);
      doc.setLineWidth(0.5);
      doc.roundedRect(160, 50, 50, 50, 3, 3, 'D');
      
      // Texte sous le QR Code
      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text("Scanner pour vérification", 185, 105, { align: 'center' });

      // Pied de page stylisé
      doc.setFillColor(primaryColor);
      doc.roundedRect(10, doc.internal.pageSize.getHeight() - 20, doc.internal.pageSize.getWidth() - 20, 15, 3, 3, 'F');
      
      doc.setFontSize(10);
      doc.setTextColor(255, 255, 255);
      doc.text(`Billet généré le ${new Date().toLocaleString('fr-FR')}`, 105, doc.internal.pageSize.getHeight() - 12, { align: 'center' });

      // Sauvegarde du PDF
      doc.save(`Billet_Train_${res.id}.pdf`);
    } catch (err) {
      console.error("Erreur génération PDF", err);
      alert("Erreur lors de la génération du PDF");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (reservations.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Aucune réservation trouvée</h2>
          <p className="text-gray-500">Vous n'avez pas encore effectué de réservation.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Mes réservations
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            {reservations.length} billet{reservations.length !== 1 ? 's' : ''} au total
          </p>
        </div>

        <div className="space-y-8 mb-12">
          {currentReservations.map((res, index) => (
            <motion.div 
              key={res.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            >
              <div className="w-1/3 bg-blue-50 flex flex-col items-center justify-center p-6 border-r border-blue-100">
                {qrCodes[res.id] ? (
                  <>
                    <img 
                      src={qrCodes[res.id]} 
                      alt="QR Code" 
                      className="w-32 h-32 mb-4"
                    />
                    <div className="flex items-center text-blue-600">
                      <FaQrcode className="mr-2" />
                      <span className="text-sm font-medium">Scanner ce code</span>
                    </div>
                  </>
                ) : (
                  <div className="text-center text-gray-400">
                    <FaQrcode className="text-4xl mx-auto mb-2" />
                    <p>QR Code non disponible</p>
                  </div>
                )}
              </div>

              <div className="w-2/3 p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center mb-2">
                      <FaTrain className="text-blue-600 mr-2" />
                      <h3 className="text-xl font-bold text-gray-800">{res.Train.name}</h3>
                    </div>
                    <p className="text-gray-600 mb-1">
                      <FiMapPin className="inline mr-2 text-blue-600" />
                      {res.Train.departure} → {res.Train.arrival}
                    </p>
                    <p className="text-gray-600 mb-1">
                      <FiClock className="inline mr-2 text-blue-600" />
                      {new Date(res.Train.departureTime).toLocaleDateString('fr-FR', { 
                        weekday: 'long', 
                        day: 'numeric', 
                        month: 'long',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    <p className="text-gray-600">
                      <FiUsers className="inline mr-2 text-blue-600" />
                      {res.seatsBooked} place{res.seatsBooked > 1 ? 's' : ''} réservée{res.seatsBooked > 1 ? 's' : ''}
                    </p>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    Confirmé
                  </span>
                </div>

                <div className="mt-6 flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => generatePDF(res)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <FiDownload className="mr-2" />
                    Télécharger le PDF
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={() => paginate(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`p-2 rounded-full ${currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
            >
              <FiChevronLeft className="h-5 w-5" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
              <button
                key={number}
                onClick={() => paginate(number)}
                className={`w-10 h-10 rounded-full flex items-center justify-center ${currentPage === number ? 'bg-blue-600 text-white' : 'text-blue-600 hover:bg-blue-50'}`}
              >
                {number}
              </button>
            ))}

            <button
              onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-full ${currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
            >
              <FiChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}