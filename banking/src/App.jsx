import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Transactions from './pages/Transactions';
import Settings from './pages/settings';
import Dashboard from './pages/Dashboard';
import Accounts from './pages/accounts';
import Cards from './pages/cards';
import Login from './pages/Login';
import Forget from './pages/forget';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Login />} />
          <Route path="forget" element={<Forget />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
          <Route path="accounts" element={<Accounts />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="cards" element={<Cards />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;