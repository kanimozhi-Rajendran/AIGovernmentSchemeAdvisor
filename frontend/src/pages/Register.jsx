import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '', email: '', password: '', age: '', gender: 'Male',
    income: '', occupation: '', education: 'Graduate', state: 'Tamil Nadu',
    district: '', category: 'General', disabilityStatus: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await register({
      ...formData,
      age: parseInt(formData.age),
      income: parseInt(formData.income)
    });
    
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-gov-blue mb-8">
          {t('createAccount')}
        </h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('fullName')}</label>
              <input type="text" name="fullName" required value={formData.fullName} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('email')}</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('password')}</label>
              <input type="password" name="password" required value={formData.password} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('age')}</label>
              <input type="number" name="age" required value={formData.age} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('gender')}</label>
              <select name="gender" value={formData.gender} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue">
                <option value="Male">{t('male')}</option>
                <option value="Female">{t('female')}</option>
                <option value="Other">{t('other')}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('income')}</label>
              <input type="number" name="income" required value={formData.income} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('occupation')}</label>
              <input type="text" name="occupation" required value={formData.occupation} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('education')}</label>
              <select name="education" value={formData.education} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue">
                <option value="Below 10th">Below 10th</option>
                <option value="10th Pass">10th Pass</option>
                <option value="12th Pass">12th Pass</option>
                <option value="Graduate">Graduate</option>
                <option value="Post Graduate">Post Graduate</option>
                <option value="Doctorate">Doctorate</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('state')}</label>
              <input type="text" name="state" required value={formData.state} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('district')}</label>
              <input type="text" name="district" required value={formData.district} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('category')}</label>
              <select name="category" value={formData.category} onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue">
                <option value="General">{t('general')}</option>
                <option value="OBC">{t('obc')}</option>
                <option value="SC">{t('sc')}</option>
                <option value="ST">{t('st')}</option>
              </select>
            </div>

            <div className="flex items-center">
              <input type="checkbox" name="disabilityStatus" checked={formData.disabilityStatus} onChange={handleChange}
                className="h-4 w-4 text-gov-blue focus:ring-gov-blue border-gray-300 rounded" />
              <label className="ml-2 text-sm text-gray-700">{t('disabilityStatus')}</label>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-gov-blue text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50">
            {loading ? t('loading') : t('signUp')}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600">
          {t('alreadyHaveAccount')}{' '}
          <Link to="/login" className="text-gov-blue hover:underline font-medium">{t('signIn')}</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
