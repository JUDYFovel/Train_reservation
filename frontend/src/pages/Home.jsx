import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { motion } from "framer-motion";

// Animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5
    }
  }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8 }
  }
};

const slideInFromLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6 }
  }
};

const slideInFromRight = {
  hidden: { x: 100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6 }
  }
};

const scaleUp = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

export default function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-20 px-6 overflow-hidden">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-7xl mx-auto text-center"
        >
          <motion.h1 
            variants={fadeIn}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Voyagez avec <motion.span 
              className="text-yellow-300"
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                repeat: Infinity, 
                repeatType: "reverse", 
                duration: 2 
              }}
            >
              Réserv'Train
            </motion.span> 🚄
          </motion.h1>
          
          <motion.p 
            variants={fadeIn}
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
          >
            Une expérience de réservation de train simple, rapide et sécurisée. 
            Trouvez votre prochain trajet en quelques clics.
          </motion.p>
          
          <motion.div 
            variants={containerVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {!user && (
              <>
                <motion.div variants={itemVariants}>
                  <Link 
                    to="/register" 
                    className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg hover:bg-yellow-300 transition-all font-bold shadow-lg hover:shadow-xl block"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    S'inscrire gratuitement
                  </Link>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <Link 
                    to="/login" 
                    className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-blue-900 transition-all font-bold block"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Se connecter
                  </Link>
                </motion.div>
              </>
            )}

            {user && (
              <motion.div variants={itemVariants}>
                <Link 
                  to="/trains" 
                  className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg hover:bg-yellow-300 transition-all font-bold shadow-lg hover:shadow-xl block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Réserver un train
                </Link>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white transform skew-y-1 origin-top-left"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800"
          >
            Pourquoi choisir Réserv'Train ?
          </motion.h2>
          
          <motion.div 
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-10"
          >
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Réservation instantanée</h3>
              <p className="text-gray-600">
                Obtenez vos billets en quelques secondes avec notre processus simplifié.
              </p>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Paiement sécurisé</h3>
              <p className="text-gray-600">
                Transactions cryptées pour protéger vos informations financières.
              </p>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-gray-50 p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-blue-600 text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Accès mobile</h3>
              <p className="text-gray-600">
                Vos billets disponibles sur tous vos appareils, à tout moment.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-50 overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              variants={slideInFromLeft}
              className="md:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
                À propos de Réserv'Train
              </h2>
              <p className="text-lg text-gray-600 mb-4">
                Fondé en 2023, Réserv'Train révolutionne l'expérience de réservation de billets de train en France.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Notre mission est de rendre les voyages en train accessibles à tous grâce à une plateforme intuitive, 
                transparente et centrée sur l'utilisateur.
              </p>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Link 
                  to="/about" 
                  className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  En savoir plus
                </Link>
              </motion.div>
            </motion.div>
            <motion.div 
              variants={slideInFromRight}
              className="md:w-1/2"
            >
              <img 
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Train en voyage" 
                className="rounded-xl shadow-lg w-full h-auto"
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-blue-600 text-white overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleUp}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à voyager ?
          </h2>
          <p className="text-xl mb-8">
            Rejoignez des milliers de voyageurs satisfaits qui utilisent Réserv'Train chaque jour.
          </p>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to={user ? "/trains" : "/register"} 
              className="inline-block px-8 py-4 bg-yellow-400 text-blue-900 rounded-lg hover:bg-yellow-300 transition font-bold text-lg shadow-lg hover:shadow-xl"
            >
              {user ? "Réserver maintenant" : "Commencer gratuitement"}
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white overflow-hidden">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-800"
          >
            Contactez-nous
          </motion.h2>
          
          <motion.div 
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-12"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-xl font-bold mb-4 text-gray-800">Informations de contact</h3>
              <p className="text-gray-600 mb-6">
                Notre équipe est disponible pour répondre à toutes vos questions.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">📧</span>
                  <span>contact@reservtrain.com</span>
                </div>
                <div className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">📞</span>
                  <span>+33 1 23 45 67 89</span>
                </div>
                <div className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">🏢</span>
                  <span>15 Rue du Rail, 75000 Paris, France</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              variants={itemVariants}
              className="bg-gray-50 p-8 rounded-xl shadow-sm"
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800">Envoyez-nous un message</h3>
              <form className="space-y-4">
                <motion.div variants={itemVariants}>
                  <input 
                    type="text" 
                    placeholder="Votre nom" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <input 
                    type="email" 
                    placeholder="Votre email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </motion.div>
                <motion.div variants={itemVariants}>
                  <textarea 
                    placeholder="Votre message" 
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </motion.div>
                <motion.div variants={itemVariants}>
                  <button 
                    type="submit" 
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium w-full"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Envoyer le message
                  </button>
                </motion.div>
              </form>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}