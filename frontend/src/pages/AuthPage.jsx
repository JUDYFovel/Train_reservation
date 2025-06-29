import { useState, useContext, useEffect } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthPage({ type = "login" }) {
  const [form, setForm] = useState(
    type === "login"
      ? { email: "", password: "" }
      : { name: "", email: "", password: "", isAdmin: false }
  );
  const [isLogin, setIsLogin] = useState(type === "login");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  useEffect(() => {
    setIsLogin(type === "login");
  }, [type]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/register";
      const res = await API.post(endpoint, form);
      login(res.data);
      navigate("/");
    } catch (err) {
      alert(isLogin ? "Échec de la connexion" : "Erreur lors de l'inscription");
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        className="w-full max-w-6xl bg-white rounded-xl shadow-lg overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className={`flex flex-col md:flex-row ${isLogin ? "md:flex-row-reverse" : ""}`}>
          {/* Image Section - Animée */}
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login-image" : "register-image"}
              className="md:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-800 text-white p-8 md:p-12"
              initial={{ x: isLogin ? 100 : -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: isLogin ? -100 : 100, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="h-full flex flex-col justify-center">
                <motion.h1 
                  className="text-3xl md:text-4xl font-bold mb-6"
                  variants={itemVariants}
                >
                  {isLogin ? "Content de vous revoir !" : "Rejoignez-nous !"}
                </motion.h1>
                <motion.p 
                  className="text-lg mb-8"
                  variants={itemVariants}
                >
                  {isLogin
                    ? "Connectez-vous pour accéder à votre compte et réserver vos voyages."
                    : "Créez un compte pour bénéficier de nos services de réservation."}
                </motion.p>
                <motion.div variants={itemVariants}>
                  <Link
                    to={isLogin ? "/register" : "/login"}
                    className="inline-block mt-4 px-6 py-2 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-900 transition font-medium"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(isLogin ? "/register" : "/login");
                    }}
                  >
                    {isLogin ? "S'inscrire" : "Se connecter"}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Form Section */}
          <motion.div 
            className="md:w-1/2 p-8 md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div 
              className="max-w-md mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="show"
            >
              <motion.h2 className="text-2xl font-bold text-gray-800 mb-2" variants={itemVariants}>
                {isLogin ? "Connexion" : "Inscription"}
              </motion.h2>
              <motion.p className="text-gray-600 mb-8" variants={itemVariants}>
                {isLogin
                  ? "Entrez vos identifiants pour continuer"
                  : "Créez votre compte en 1 minute"}
              </motion.p>

              <form className="space-y-4" onSubmit={handleSubmit}>
                {!isLogin && (
                  <motion.div variants={itemVariants}>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Nom complet
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Votre nom"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required={!isLogin}
                    />
                  </motion.div>
                )}

                <motion.div variants={itemVariants}>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="exemple@email.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Mot de passe
                  </label>
                  <input
                    id="password"
                    type="password"
                    placeholder={isLogin ? "Votre mot de passe" : "Créez un mot de passe"}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                  />
                </motion.div>

                {!isLogin && (
                  <motion.div className="flex items-center" variants={itemVariants}>
                    <input
                      id="isAdmin"
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      checked={form.isAdmin}
                      onChange={(e) => setForm({ ...form, isAdmin: e.target.checked })}
                    />
                    <label htmlFor="isAdmin" className="ml-2 block text-sm text-gray-700">
                      Compte administrateur
                    </label>
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLogin ? "Se connecter" : "S'inscrire"}
                </motion.button>

                {isLogin && (
                  <motion.div className="text-center pt-2" variants={itemVariants}>
                    <a href="#" className="text-sm text-blue-600 hover:underline">
                      Mot de passe oublié ?
                    </a>
                  </motion.div>
                )}
              </form>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}