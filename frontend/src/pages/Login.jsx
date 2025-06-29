import { useState, useContext } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", form);
      login(res.data);  // Mise à jour du contexte + localStorage
      navigate("/");
    } catch (err) {
      alert("Échec connexion");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <form className="space-y-4 w-80" onSubmit={handleLogin}>
        <h2 className="text-xl font-bold">Connexion</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full p-2 border"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button className="w-full bg-blue-600 text-white p-2 rounded">
          Se connecter
        </button>

        <p className="text-sm mt-2 text-center">
          Pas encore inscrit ?{" "}
          <a href="/register" className="text-blue-600 underline">
            Créer un compte
          </a>
        </p>
      </form>
    </div>
  );
}
