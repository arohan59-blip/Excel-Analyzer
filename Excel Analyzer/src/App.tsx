import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { store, RootState } from './store';
import { loginSuccess } from './store/slices/authSlice';
import LoginForm from './components/Auth/LoginForm';
import DashboardPage from './pages/DashboardPage';
import UploadPage from './pages/UploadPage';
import ChartPage from './pages/ChartPage';

const AppContent: React.FC = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, token } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Check for existing token on app start
    if (token && !isAuthenticated) {
      // In a real app, validate token with backend
      const mockUser = {
        id: '1',
        email: 'user@example.com',
        name: 'John Doe',
        role: 'user' as const,
        createdAt: new Date().toISOString(),
      };
      dispatch(loginSuccess({ user: mockUser, token }));
    }
  }, [dispatch, token, isAuthenticated]);

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/chart" element={<ChartPage />} />
        <Route path="/history" element={<Navigate to="/" replace />} />
        <Route path="/insights" element={<Navigate to="/" replace />} />
        <Route path="/admin/*" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;