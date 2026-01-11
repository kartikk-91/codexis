import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Landing from './pages/Landing';
import PrivateRoute from './components/PrivateRoute';
import { AuthProvider } from './providers/AuthProvider';
import Register from './pages/Register';
import CodeEditorWrapper from './components/editor/CodeEditorWrapper';
import InvitePage from './pages/InvitePage';
import WebEditorWrapper from './components/editor/WebEditorWrapper';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/code/:id"
            element={
              <PrivateRoute>
                <CodeEditorWrapper />
              </PrivateRoute>
            }
          />
          <Route
            path="/web/:id"
            element={
              <PrivateRoute>
                <WebEditorWrapper />
              </PrivateRoute>
            }
          />
          <Route
            path="/invite/:id"
            element={
              <PrivateRoute>
                <InvitePage />
              </PrivateRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
