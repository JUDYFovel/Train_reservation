import { useState, useContext } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    isAdmin: false, // facultatif
  });

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      login(res.data); // Mise à jour contexte + localStorage
      navigate("/"); // Redirige vers la page d’accueil ou autre
    } catch (err) {
      alert("Erreur lors de l'inscription");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <form className="space-y-4 w-80" onSubmit={handleRegister}>
        <h2 className="text-xl font-bold">Inscription</h2>

        <input
          type="text"
          placeholder="Nom"
          className="w-full p-2 border"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full p-2 border"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {/* Facultatif : champ admin */}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            onChange={(e) => setForm({ ...form, isAdmin: e.target.checked })}
          />
          Compte admin ?
        </label>

        <button className="w-full bg-green-600 text-white p-2">
          Créer le compte
        </button>
      </form>
    </div>
  );
}
