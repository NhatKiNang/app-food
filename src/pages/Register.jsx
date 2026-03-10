import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (password !== confirmPassword) {
      alert("Mật khẩu không khớp");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      alert("Đăng ký thành công");

      navigate("/login");
    } catch (error) {
      alert("Email đã tồn tại");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-xl rounded-lg p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">
          Đăng ký tài khoản
        </h2>

        <input
          type="text"
          placeholder="Họ và tên"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Mật khẩu"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Xác nhận mật khẩu"
          className="border p-2 w-full mb-4 rounded"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="bg-orange-500 hover:bg-orange-600 text-white w-full p-2 rounded font-semibold"
        >
          Đăng ký
        </button>

        <p className="text-center mt-4 text-sm">
          Đã có tài khoản?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-orange-500 cursor-pointer font-semibold"
          >
            Đăng nhập
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
