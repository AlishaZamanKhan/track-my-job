import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Job API calls
export const jobsAPI = {
    // Get all jobs with filters, sorting, pagination
    getJobs: async (params = {}) => {
        const response = await api.get('/jobs', { params });
        return response.data;
    },

    // Get single job by ID
    getJobById: async (id) => {
        const response = await api.get(`/jobs/${id}`);
        return response.data;
    },

    // Create new job
    createJob: async (jobData) => {
        const response = await api.post('/jobs', jobData);
        return response.data;
    },

    // Update existing job
    updateJob: async (id, jobData) => {
        const response = await api.put(`/jobs/${id}`, jobData);
        return response.data;
    },

    // Delete job
    deleteJob: async (id) => {
        const response = await api.delete(`/jobs/${id}`);
        return response.data;
    },
};

// AI API calls
export const aiAPI = {
    // Generate resume bullets
    generateResumeBullets: async (jobDescription) => {
        const response = await api.post('/ai/resume-bullets', {
            job_description: jobDescription,
        });
        return response.data;
    },

    // Generate cover letter
    generateCoverLetter: async (jobDescription, userProfile = '') => {
        const response = await api.post('/ai/cover-letter', {
            job_description: jobDescription,
            user_profile: userProfile,
        });
        return response.data;
    },

    // Generate interview questions
    generateInterviewQuestions: async (jobDescription) => {
        const response = await api.post('/ai/interview-prep', {
            job_description: jobDescription,
        });
        return response.data;
    },
};

export default api;