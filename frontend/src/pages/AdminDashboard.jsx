import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { FaTrain, FaTicketAlt, FaChartBar, FaSignOutAlt, FaTrash, FaPlus, FaEdit, FaCheck, FaTimes, FaUserAlt } from "react-icons/fa";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const [trains, setTrains] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [form, setForm] = useState({ name: "", departure: "", arrival: "", departureTime: "", seats: "" });
  const [editForm, setEditForm] = useState({ name: "", departure: "", arrival: "", departureTime: "", seats: "" });
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentTrainId, setCurrentTrainId] = useState(null);
  const [users, setUsers] = useState([]);


  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.isAdmin) navigate("/");

    fetchTrains();
    fetchReservations();
    fetchUsers();
  }, []);

  const fetchTrains = async () => {
    try {
      const res = await API.get("/trains");
      setTrains(res.data);
    } catch (err) {
      alert("Erreur chargement trains");
    }
  };

  const fetchReservations = async () => {
    try {
      const res = await API.get("/reservations");
      setReservations(res.data);
    } catch (err) {
      alert("Erreur chargement réservations");
    }
  };
    const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      alert("Erreur chargement utilisateurs");
    }
  };


  const handleAddTrain = async (e) => {
    e.preventDefault();
    try {
      await API.post("/trains", form);
      setForm({ name: "", departure: "", arrival: "", departureTime: "", seats: "" });
      setShowAddModal(false);
      fetchTrains();
    } catch {
      alert("Erreur ajout train");
    }
  };

  const handleDeleteTrain = async (id) => {
    if (!confirm("Supprimer ce train ?")) return;
    try {
      await API.delete(`/trains/${id}`);
      fetchTrains();
    } catch {
      alert("Erreur suppression");
    }
  };

  const handleEditTrain = (train) => {
    setCurrentTrainId(train.id);
    setEditForm({
      name: train.name,
      departure: train.departure,
      arrival: train.arrival,
      departureTime: train.departureTime.slice(0, 16),
      seats: train.seats
    });
    setShowEditModal(true);
  };

  const handleUpdateTrain = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/trains/${currentTrainId}`, editForm);
      setShowEditModal(false);
      fetchTrains();
    } catch {
      alert("Erreur modification train");
    }
  };

  const handleValidateReservation = async (id) => {
    try {
      await API.put(`/reservations/${id}/validate`);
      fetchReservations();
    } catch {
      alert("Erreur validation réservation");
    }
  };

  const handleDeleteReservation = async (id) => {
    if (!confirm("Supprimer cette réservation ?")) return;
    try {
      await API.delete(`/reservations/${id}`);
      fetchReservations();
    } catch {
      alert("Erreur suppression réservation");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // Données pour les graphiques
  const trainData = trains.map(train => {
    const trainReservations = reservations.filter(r => r.trainId === train.id);
    const seatsBooked = trainReservations.reduce((sum, r) => sum + r.seatsBooked, 0);
    return {
      name: train.name,
      capacity: train.seats,
      booked: seatsBooked,
      available: train.seats - seatsBooked
    };
  });

  const reservationStats = [
    { name: "Total", value: reservations.length },
    { name: "Aujourd'hui", value: reservations.filter(r => new Date(r.createdAt).toDateString() === new Date().toDateString()).length },
    { name: "Ce mois", value: reservations.filter(r => new Date(r.createdAt).getMonth() === new Date().getMonth()).length }
  ];

  // Fonction pour formater la date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-800 text-white p-4 flex flex-col">
        <h1 className="text-2xl font-bold mb-8">Admin Dashboard</h1>
        
        <nav className="flex-1">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={`flex items-center w-full p-3 mb-2 rounded-lg ${activeTab === "dashboard" ? "bg-blue-700" : "hover:bg-blue-700"}`}
          >
            <FaChartBar className="mr-3" />
            Tableau de bord
          </button>
          <button 
            onClick={() => setActiveTab("trains")}
            className={`flex items-center w-full p-3 mb-2 rounded-lg ${activeTab === "trains" ? "bg-blue-700" : "hover:bg-blue-700"}`}
          >
            <FaTrain className="mr-3" />
            Gestion des trains
          </button>
          <button 
            onClick={() => setActiveTab("reservations")}
            className={`flex items-center w-full p-3 mb-2 rounded-lg ${activeTab === "reservations" ? "bg-blue-700" : "hover:bg-blue-700"}`}
          >
            <FaTicketAlt className="mr-3" />
            Réservations
          </button>
          <button 
            onClick={() => setActiveTab("users")}
            className={`flex items-center w-full p-3 mb-2 rounded-lg ${activeTab === "users" ? "bg-blue-700" : "hover:bg-blue-700"}`}
          >
            <FaUserAlt className="mr-3" />
            Utilisateurs
          </button>
        </nav>
        
        <button 
          onClick={handleLogout}
          className="flex items-center p-3 mt-auto rounded-lg hover:bg-blue-700"
        >
          <FaSignOutAlt className="mr-3" />
          Déconnexion
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-8">
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">📊 Tableau de bord</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {reservationStats.map(stat => (
                <div key={stat.name} className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-gray-500">{stat.name}</h3>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow mb-8">
              <h3 className="text-lg font-semibold mb-4">Occupation des trains</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trainData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="capacity" fill="#8884d8" name="Capacité totale" />
                    <Bar dataKey="booked" fill="#82ca9d" name="Places réservées" />
                    <Bar dataKey="available" fill="#ffc658" name="Places disponibles" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === "trains" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">🚆 Gestion des trains</h2>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
              >
                <FaPlus className="mr-2" />
                Ajouter un train
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Itinéraire</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Départ</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Places</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {trains.map((train) => (
                      <tr key={train.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">{train.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-gray-600">{train.departure} → {train.arrival}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-gray-600">{formatDate(train.departureTime)}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                            {train.seats} places
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEditTrain(train)}
                              className="text-indigo-600 hover:text-indigo-900"
                              title="Modifier"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteTrain(train.id)}
                              className="text-red-600 hover:text-red-900"
                              title="Supprimer"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "reservations" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">🎫 Gestion des réservations</h2>
            
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Utilisateur</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Train</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Itinéraire</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Places</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {reservations.map((r) => (
                      <tr key={r.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">{r.User.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{r.Train.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{r.Train.departure} → {r.Train.arrival}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{r.seatsBooked}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{formatDate(r.createdAt)}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${r.status === 'validated' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                            {r.status === 'validated' ? 'Validée' : 'En attente'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex space-x-2">
                            {r.status !== 'validated' && (
                              <button
                                onClick={() => handleValidateReservation(r.id)}
                                className="text-green-600 hover:text-green-900"
                                title="Valider"
                              >
                                <FaCheck />
                              </button>
                            )}
                            <button
                              onClick={() => handleDeleteReservation(r.id)}
                              className="text-red-600 hover:text-red-900"
                              title="Supprimer"
                            >
                              <FaTimes />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {activeTab === "users" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">👥 Gestion des utilisateurs</h2>
            
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rôle</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {user.isAdmin ? (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">Administrateur</span>
                          ) : (
                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Utilisateur</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        
      </div>

      {/* Modal d'ajout de train */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Ajouter un nouveau train</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FaTimes />
                </button>
              </div>
              <form onSubmit={handleAddTrain} className="space-y-4">
                {["name", "departure", "arrival", "departureTime", "seats"].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field === "departureTime" ? "Date et heure de départ" : 
                       field === "seats" ? "Nombre de places" : 
                       field === "name" ? "Nom du train" : 
                       field === "departure" ? "Gare de départ" : "Gare d'arrivée"}
                    </label>
                    <input
                      type={field === "departureTime" ? "datetime-local" : 
                            field === "seats" ? "number" : "text"}
                      className="w-full border px-3 py-2 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      value={form[field]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      required
                    />
                  </div>
                ))}
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Ajouter
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal de modification de train */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Modifier le train</h3>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FaTimes />
                </button>
              </div>
              <form onSubmit={handleUpdateTrain} className="space-y-4">
                {["name", "departure", "arrival", "departureTime", "seats"].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field === "departureTime" ? "Date et heure de départ" : 
                       field === "seats" ? "Nombre de places" : 
                       field === "name" ? "Nom du train" : 
                       field === "departure" ? "Gare de départ" : "Gare d'arrivée"}
                    </label>
                    <input
                      type={field === "departureTime" ? "datetime-local" : 
                            field === "seats" ? "number" : "text"}
                      className="w-full border px-3 py-2 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      value={editForm[field]}
                      onChange={(e) => setEditForm({ ...editForm, [field]: e.target.value })}
                      required
                    />
                  </div>
                ))}
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Enregistrer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}