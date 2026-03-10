import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      // lưu token
      localStorage.setItem("token", res.data.token);

      // lưu user
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // cập nhật context
      login(res.data.user);

      alert("Đăng nhập thành công");

      navigate("/");
    } catch (error) {
      alert("Sai email hoặc mật khẩu");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 shadow-lg rounded w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Đăng nhập</h2>

        <input
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          className="border p-2 w-full mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-orange-500 hover:bg-orange-600 text-white w-full p-2 rounded"
        >
          Đăng nhập
        </button>

        <p className="text-center mt-4 text-sm">
          Chưa có tài khoản?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-orange-500 cursor-pointer font-semibold"
          >
            Đăng ký
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
