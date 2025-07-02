import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/theme.css';
import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Signup from './pages/Signup';
import Admin from './pages/admin/Admin';
import AdminCourses from './pages/admin/AdminCourses';
import AdminFormations from './pages/admin/AdminFormations';
import AdminUsers from './pages/admin/AdminUsers';
import AdminStats from './pages/admin/AdminStats';
import NavBar from './components/NavBar';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin-courses" element={<AdminCourses />} />
        <Route path="/admin-formations" element={<AdminFormations />} />
        <Route path="/admin-users" element={<AdminUsers />} />
        <Route path="/admin-stats" element={<AdminStats />} />
      </Routes>
    </Router>
  );
}

export default App;
