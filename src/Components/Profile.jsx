import { useContext } from "react";
import { AuthContext } from "./Provider/AuthProvider";
import { Link } from "react-router";

const Profile = () => {
  const { user, SignOut } = useContext(AuthContext);

  return (
    <div>
    <div className="flex justify-end">
        <Link to='/'>
        <button 
        onClick={SignOut}
        className="btn btn-outline btn-error">Logout</button></Link>
    </div>
    <div className="max-w-lg mx-auto p-4">
    
      <h2 className="text-2xl font-bold mb-4">User Profile</h2>
      <p><strong>Name:</strong> {user?.displayName || "N/A"}</p>
      <p><strong>Email:</strong> {user?.email || "N/A"}</p>
    </div>

    </div>
  );
};

export default Profile;

