import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute';
import { AppProvider } from './context/AppContext';
import { PublicRoute } from './components/PublicRoute/PublicRoute';

import { Layout } from './components/Layout/Layout';
import { Welcome } from './components/Welcome/Welcome';
import { Register } from './components/Register/Register';
import { Login } from './components/Login/Login';
import { Feed } from './components/Feed/Feed';
import { NotFound } from './components/NotFound/NotFound';
import { PWAPrompt } from './components/PWAPrompt/PWAPrompt';

import './App.css';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            {/* Public Routes */}
            <Route element={<PublicRoute />}>
              <Route path="/" element={<Navigate to="/welcome" replace />} />
              <Route path="/welcome" element={<Welcome />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
            </Route>

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/feed" element={<Feed />} />
            </Route>

            {/* Not Found Routes */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <PWAPrompt />
    </AppProvider>
  );
}

export default App;
