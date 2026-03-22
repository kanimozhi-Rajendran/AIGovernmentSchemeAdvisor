import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const SchemeList = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [showDocumentsModal, setShowDocumentsModal] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5001/api/schemes/recommendations', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSchemes(response.data.schemes || []);
    } catch (err) {
      setError('Failed to fetch schemes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyNow = (scheme) => {
    setSelectedScheme(scheme);
    setShowDocumentsModal(true);
  };

  const closeModal = () => {
    setShowDocumentsModal(false);
    setSelectedScheme(null);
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
      <h1 className="text-4xl font-bold text-gov-blue mb-8">Recommended Schemes</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {schemes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">{t('noSchemesFound')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {schemes.map((scheme, index) => (
            <div key={scheme._id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-gov-blue text-white px-3 py-1 rounded-full text-sm font-semibold">
                      #{index + 1}
                    </span>
                    <h2 className="text-2xl font-bold text-gov-blue">{scheme.name}</h2>
                  </div>
                  <p className="text-gray-600 mt-2">{scheme.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="font-semibold text-gray-700">Age Range:</span>
                  <span className="ml-2">{scheme.ageMin} - {scheme.ageMax} years</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Income Limit:</span>
                  <span className="ml-2">₹{scheme.incomeLimit.toLocaleString()}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">Category:</span>
                  <span className="ml-2">{scheme.category.join(', ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-gray-700">State:</span>
                  <span className="ml-2">{scheme.state}</span>
                </div>
              </div>

              {scheme.eligibilityScore !== undefined && (
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-700">{t('eligibilityScore')}</span>
                    <span className="text-gov-blue font-bold">{(scheme.eligibilityScore * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gov-blue h-3 rounded-full transition-all"
                      style={{ width: `${scheme.eligibilityScore * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <div className="mb-4">
                <h3 className="font-semibold text-gray-700 mb-2">{t('benefits')}</h3>
                <p className="text-gray-600">{scheme.benefits}</p>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold text-gray-700 mb-2">{t('requiredDocuments')}</h3>
                <ul className="list-disc list-inside text-gray-600">
                  {scheme.requiredDocuments.map((doc, i) => (
                    <li key={i}>{doc}</li>
                  ))}
                </ul>
              </div>

              {scheme.officialWebsite && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleApplyNow(scheme)}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                  >
                    📄 Apply Now
                  </button>
                  <a
                    href={scheme.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-gov-blue text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Visit Website
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Documents Modal */}
      {showDocumentsModal && selectedScheme && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gov-blue text-white p-6 rounded-t-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{selectedScheme.name}</h2>
                  <p className="text-blue-100">Required Documents for Application</p>
                </div>
                <button
                  onClick={closeModal}
                  className="text-white hover:text-gray-200 text-3xl font-bold"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  📋 Documents Checklist
                </h3>
                <p className="text-gray-600 mb-4">
                  Please ensure you have the following documents ready before applying:
                </p>
              </div>

              <div className="space-y-3">
                {selectedScheme.requiredDocuments && selectedScheme.requiredDocuments.map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition"
                  >
                    <span className="text-green-600 text-xl mt-1">✔</span>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{doc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">💡 Important Notes:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                  <li>All documents must be valid and up-to-date</li>
                  <li>Keep both original and photocopies ready</li>
                  <li>Ensure all documents are clearly legible</li>
                  <li>Self-attested copies may be required</li>
                </ul>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={closeModal}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
                >
                  Close
                </button>
                {selectedScheme.officialWebsite && (
                  <a
                    href={selectedScheme.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gov-blue text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold text-center"
                  >
                    Proceed to Apply →
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchemeList;
