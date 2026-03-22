import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const DocumentChecker = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [documentType, setDocumentType] = useState('aadhaar');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [verificationStatus, setVerificationStatus] = useState({});
  const { t } = useTranslation();

  useEffect(() => {
    fetchVerificationStatus();
  }, []);

  const fetchVerificationStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5001/api/documents/status', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setVerificationStatus(response.data);
    } catch (error) {
      console.error('Failed to fetch verification status:', error);
    }
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setResult(null);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('Please select a file');
      return;
    }

    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append('document', selectedFile);
    formData.append('documentType', documentType);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:5001/api/documents/upload',
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      setResult(response.data);
      fetchVerificationStatus();
    } catch (error) {
      setResult({
        success: false,
        verified: false,
        message: error.response?.data?.message || 'Upload failed'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gov-blue mb-8">Document Verification</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gov-blue mb-6">{t('uploadDocument')}</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('documentType')}
              </label>
              <select
                value={documentType}
                onChange={(e) => setDocumentType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue"
              >
                <option value="aadhaar">{t('aadhaar')}</option>
                <option value="income">{t('incomeCert')}</option>
                <option value="community">{t('communityCert')}</option>
                <option value="disability">{t('disabilityCert')}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('selectFile')}
              </label>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-blue"
              />
            </div>

            <button
              onClick={handleUpload}
              disabled={loading || !selectedFile}
              className="w-full bg-gov-blue text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? t('loading') : t('verify')}
            </button>
          </div>

          {result && (
            <div className={`mt-6 p-4 rounded-lg ${result.verified ? 'bg-green-100 border border-green-400' : 'bg-red-100 border border-red-400'}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-lg">
                  {result.verified ? '✔ ' + t('verified') : '❌ ' + t('notVerified')}
                </h3>
                {result.confidence !== undefined && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">Confidence:</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${result.confidence >= 60 ? 'bg-green-500' : 'bg-red-500'}`}
                        style={{ width: `${result.confidence}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold">{result.confidence}%</span>
                  </div>
                )}
              </div>
              {result.matches && result.matches.length > 0 && (
                <div className="mb-2">
                  <p className="font-semibold text-green-700 mb-1">Matches:</p>
                  <ul className="list-none space-y-1">
                    {result.matches.map((match, i) => (
                      <li key={i} className="text-green-700 text-sm">{match}</li>
                    ))}
                  </ul>
                </div>
              )}
              {result.mismatches && result.mismatches.length > 0 && (
                <div>
                  <p className="font-semibold text-red-700 mb-1">Issues:</p>
                  <ul className="list-none space-y-1">
                    {result.mismatches.map((mismatch, i) => (
                      <li key={i} className="text-red-700 text-sm">{mismatch}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gov-blue mb-6">{t('verificationStatus')}</h2>

          <div className="space-y-4">
            {[
              { key: 'aadhaar', label: t('aadhaar') },
              { key: 'income', label: t('incomeCert') },
              { key: 'community', label: t('communityCert') },
              { key: 'disability', label: t('disabilityCert') }
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <span className="font-medium">{label}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  verificationStatus[key] 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {verificationStatus[key] ? '✔ ' + t('verified') : t('notVerified')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentChecker;
