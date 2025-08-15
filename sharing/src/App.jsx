
import { Routes, Route } from 'react-router-dom';
import './App.css'
import Login from './loginPage/Login';
import Home from './adminPages/Home';
import Members from './adminPages/Members';
import Bills from './adminPages/Bills';
function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin-dashboard" element={<Home />} />
      <Route path="/members" element={<Members />} />
      <Route path="/bills" element={<Bills />} />
    </Routes>
  );
}

export default App;

