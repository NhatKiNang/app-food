import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="bg-white shadow p-8 rounded w-96">
        <h2 className="text-2xl font-bold mb-4">Thông tin tài khoản</h2>

        <p>
          <strong>Email:</strong> {user?.email}
        </p>
      </div>
    </div>
  );
};

export default Profile;
