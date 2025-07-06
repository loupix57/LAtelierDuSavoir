import React, { Suspense, lazy, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/theme.css';
import NavBar from './components/NavBar';
import Snackbar from './components/Snackbar';
import useSnackbar from './hooks/useSnackbar';

export const SnackbarContext = createContext();

const Home = lazy(() => import('./pages/Home'));
const Catalogue = lazy(() => import('./pages/Catalogue'));
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Profile = lazy(() => import('./pages/Profile'));
const Admin = lazy(() => import('./pages/admin/Admin'));
const AdminCourses = lazy(() => import('./pages/admin/AdminCourses'));
const AdminFormations = lazy(() => import('./pages/admin/AdminFormations'));
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'));
const AdminStats = lazy(() => import('./pages/admin/AdminStats'));

function App() {
  const snackbar = useSnackbar();

  return (
    <SnackbarContext.Provider value={snackbar.showSnackbar}>
    <Router>
      <NavBar />
        <Suspense fallback={<div style={{padding: 32}}>Chargement de la page...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin-courses" element={<AdminCourses />} />
        <Route path="/admin-formations" element={<AdminFormations />} />
        <Route path="/admin-users" element={<AdminUsers />} />
        <Route path="/admin-stats" element={<AdminStats />} />
      </Routes>
        </Suspense>
        <Snackbar {...snackbar} onClose={snackbar.hideSnackbar} />
    </Router>
    </SnackbarContext.Provider>
  );
}

export default App;
