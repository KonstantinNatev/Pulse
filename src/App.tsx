import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { Welcome } from './components/Welcome/Welcome';
import { Register } from './components/Register/Register';
import { Login } from './components/Login/Login';
import { Feed } from './components/Feed/Feed';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
         <Route path="/welcome" element={<Welcome />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
