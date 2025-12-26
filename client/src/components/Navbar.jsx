import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center px-6 py-3 bg-black text-white">
      <h1 className="text-lg font-bold">🧠 AI Assistant</h1>

      <button
        onClick={() => {
          logout();
          navigate("/");
        }}
        className="text-sm bg-red-500 px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}
