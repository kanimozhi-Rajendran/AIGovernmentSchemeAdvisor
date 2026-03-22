import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [stats, setStats] = useState({
    totalEligible: 0,
    verifiedDocs: 0,
    accuracy: 85
  });
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch user profile
      const profileRes = await axios.get('http://localhost:5001/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(profileRes.data);

      // Fetch recommendations to get count
      const schemesRes = await axios.get('http://localhost:5001/api/schemes/recommendations', {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Fetch document verification status
      const docsRes = await axios.get('http://localhost:5001/api/documents/status', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const verifiedCount = Object.values(docsRes.data).filter(v => v).length;

      setStats({
        totalEligible: schemesRes.data.totalEligible || 0,
        verifiedDocs: verifiedCount,
        accuracy: 85
      });
    } catch (error) {
      console.error('Dashboard data fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">{t('loading')}</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gov-blue mb-2">
          {t('welcome')}, {profile?.fullName}!
        </h1>
        <p className="text-gray-600">Manage your schemes and documents</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
          <h3 className="text-gray-600 text-sm font-medium mb-2">{t('totalEligibleSchemes')}</h3>
          <p className="text-4xl font-bold text-gov-blue">{stats.totalEligible}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
          <h3 className="text-gray-600 text-sm font-medium mb-2">{t('verifiedDocuments')}</h3>
          <p className="text-4xl font-bold text-green-600">{stats.verifiedDocs}/4</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
          <h3 className="text-gray-600 text-sm font-medium mb-2">{t('recommendationAccuracy')}</h3>
          <p className="text-4xl font-bold text-purple-600">{stats.accuracy}%</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold text-gov-blue mb-4">{t('profileSummary')}</h2>
        {profile && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><span className="font-medium">Age:</span> {profile.age} years</div>
            <div><span className="font-medium">Gender:</span> {profile.gender}</div>
            <div><span className="font-medium">Income:</span> ₹{profile.income.toLocaleString()}</div>
            <div><span className="font-medium">Occupation:</span> {profile.occupation}</div>
            <div><span className="font-medium">Education:</span> {profile.education}</div>
            <div><span className="font-medium">State:</span> {profile.state}</div>
            <div><span className="font-medium">District:</span> {profile.district}</div>
            <div><span className="font-medium">Category:</span> {profile.category}</div>
          </div>
        )}
      </div>

      <div className="text-center">
        <button
          onClick={() => navigate('/schemes')}
          className="bg-gov-blue text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
        >
          {t('viewRecommendedSchemes')}
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
