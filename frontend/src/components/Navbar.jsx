import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ta' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="bg-gov-blue text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold">
            {t('appTitle')}
          </Link>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 bg-white text-gov-blue rounded hover:bg-gray-100 transition"
            >
              {i18n.language === 'en' ? 'தமிழ்' : 'English'}
            </button>

            {user ? (
              <>
                <Link to="/dashboard" className="hover:text-gov-light transition">
                  {t('dashboard')}
                </Link>
                <Link to="/schemes" className="hover:text-gov-light transition">
                  {t('schemes')}
                </Link>
                <Link to="/documents" className="hover:text-gov-light transition">
                  {t('documents')}
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-gov-light transition">
                  {t('login')}
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-white text-gov-blue rounded hover:bg-gray-100 transition"
                >
                  {t('register')}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
