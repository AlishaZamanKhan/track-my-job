import { useState } from 'react';
import { aiAPI } from '../services/api';

const AIAssistant = ({ jobDescription }) => {
    const [activeTab, setActiveTab] = useState('resume');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState('');
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!jobDescription) {
            setError('Please provide a job description');
            return;
        }

        setLoading(true);
        setError('');
        setResult('');

        try {
            let response;
            if (activeTab === 'resume') {
                response = await aiAPI.generateResumeBullets(jobDescription);
                setResult(response.bullets);
            } else if (activeTab === 'cover') {
                response = await aiAPI.generateCoverLetter(jobDescription);
                setResult(response.cover_letter);
            } else if (activeTab === 'interview') {
                response = await aiAPI.generateInterviewQuestions(jobDescription);
                setResult(response.questions);
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to generate. Check if Claude API key is set.');
        } finally {
            setLoading(false);
        }
    };

    const tabs = [
        { id: 'resume', label: 'Resume Bullets' },
        { id: 'cover', label: 'Cover Letter' },
        { id: 'interview', label: 'Interview Prep' },
    ];

    return (
        <div className="ai-assistant">
            <h2 className="text-xl font-bold mb-4">🤖 AI Assistant</h2>

            {/* Tabs */}
            <div className="flex border-b mb-4">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => {
                            setActiveTab(tab.id);
                            setResult('');
                            setError('');
                        }}
                        className={`px-4 py-2 font-medium text-sm ${activeTab === tab.id
                            ? 'border-b-2 border-blue-500 text-blue-600'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Job Description Input */}
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Job Description
                </label>
                <textarea
                    value={jobDescription}
                    readOnly
                    placeholder="Select a job or paste job description here..."
                    rows="4"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                />
            </div>

            {/* Generate Button */}
            <button
                onClick={handleGenerate}
                disabled={loading || !jobDescription}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition mb-4"
            >
                {loading ? 'Generating...' : `Generate ${tabs.find(t => t.id === activeTab)?.label}`}
            </button>

            {/* Error Message */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                    {error}
                </div>
            )}

            {/* Result */}
            {result && (
                <div className="ai-result">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium text-gray-900">Result:</h3>
                        <button
                            onClick={() => navigator.clipboard.writeText(result)}
                            className="text-sm text-blue-600 hover:text-blue-800"
                        >
                            Copy
                        </button>
                    </div>
                    <div className="text-sm text-gray-700 whitespace-pre-wrap">
                        {result}
                    </div>
                </div>
            )}

            {/* Info message when no result */}
            {!result && !loading && !error && (
                <div className="text-sm text-gray-500 text-center py-8">
                    {activeTab === 'resume' && '📝 Generate tailored resume bullet points'}
                    {activeTab === 'cover' && '✉️ Create a personalized cover letter'}
                    {activeTab === 'interview' && '💡 Get likely interview questions'}
                </div>
            )}
        </div>
    );
};

export default AIAssistant;