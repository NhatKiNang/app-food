import { useState } from "react";
import axios from "axios";

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    if (isLogin) {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Đăng nhập thành công");

      onClose();
    } else {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      alert("Đăng ký thành công");

      setIsLogin(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl font-bold mb-4">
          {isLogin ? "Đăng nhập" : "Đăng ký"}
        </h2>

        {!isLogin && (
          <input
            placeholder="Tên"
            className="border p-2 w-full mb-3"
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          placeholder="Email"
          className="border p-2 w-full mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          className="border p-2 w-full mb-3"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="bg-red-500 text-white w-full p-2 rounded"
        >
          {isLogin ? "Đăng nhập" : "Đăng ký"}
        </button>

        <p className="text-sm mt-3 text-center">
          {isLogin ? "Chưa có tài khoản?" : "Đã có tài khoản?"}

          <span
            className="text-red-500 cursor-pointer ml-1"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Đăng ký" : "Đăng nhập"}
          </span>
        </p>

        <button onClick={onClose} className="text-gray-500 text-sm mt-2">
          Đóng
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
