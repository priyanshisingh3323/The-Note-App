import React from "react";
import { useAuth } from "../context/ContextProvider";
import { Link } from "react-router-dom";
const Navbar = ({setQuery}) => {
const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between items-center">
      <div className="text-xl font-bold ml-6">
        <Link to="/">NoteApp</Link>
      </div>

      <input
        type="text"
        placeholder="Search notes..."
        className="bg-gray-600 px-4 py-2 rounded"
        onChange={(e) => setQuery(e.target.value)}
      />

      <div>
        {!user ? (
          <>
            <Link to="/login" className="bg-blue-500 mr-4 px-4 py-2 rounded">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-green-500 mr-4 px-4 py-2 rounded"
            >
              Signup
            </Link>
          </>
        ) : (
          <>
            <span className="mr-8 capatalize">Hi! {user.name}</span>
            <button
              className="bg-red-500 px-4 py-2 mr-4 rounded"
              onClick={logout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
