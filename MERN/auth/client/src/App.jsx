import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup1 from './components/Signup1';
import Dashboard from './components/DashBoard';
import AuthRoute from './components/AuthRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
        <Route path="/signup" element={<AuthRoute><Signup1 /></AuthRoute>} />
        <Route path="/dashboard" element={<AuthRoute><Dashboard /></AuthRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
