import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-2xl font-bold text-indigo-600 flex items-center">
            <span className="mr-2">🚄</span>
            <span>Réserv'Train</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              Accueil
            </Link>
            <Link 
              to="/trains" 
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              Trains
            </Link>
            {/* <Link 
              to="/about" 
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              À propos
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
            >
              Contact
            </Link> */}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link 
                to="/my-reservations" 
                className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Mes réservations
              </Link>
              {user.isAdmin && (
                <Link 
                  to="/admin" 
                  className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="ml-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium"
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-gray-700 hover:text-indigo-600 transition-colors font-medium"
              >
                Connexion
              </Link>
              <Link 
                to="/register" 
                className="ml-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium"
              >
                Inscription
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}