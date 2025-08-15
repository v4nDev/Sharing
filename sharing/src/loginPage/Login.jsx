import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
function Login() {
  const [pin, setPin] = useState("");
  const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault(); 
    navigate("/admin-dashboard")
  };

  return (
    <div className="bg-gray-700 min-h-screen w-full flex justify-center items-center p-4">
      <form 
        onSubmit={handleSubmit} 
        className="bg-gray-600 w-full max-w-sm p-6 rounded-md shadow-md"
      >
        <header>
          <h1 className="text-white font-semibold text-2xl text-center mb-4">
            Login to BillZplitter
          </h1>
        </header>
        <main className="space-y-4">
          <div>
            <label htmlFor="pin" className="block text-white text-lg mb-1">
              Enter your 4-digit PIN
            </label>
            <input
              id="pin"
              type="number"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Ex. 1234"
              className="w-full py-2 px-3 border-2 border-gray-900 rounded-md text-white bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
            />
          </div>
          <button 
            type="submit" 
            className="w-full py-2 bg-blue-500 rounded-md text-white text-lg hover:bg-blue-600 transition"
          >
            Login
          </button>
        </main>
      </form>
    </div>
  );
}

export default Login;
