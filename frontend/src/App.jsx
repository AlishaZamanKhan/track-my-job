import { useState, useEffect } from 'react';
import { jobsAPI } from './services/api';
import { DEFAULT_FILTERS } from './utils/constants';
import JobForm from './components/JobForm';
import JobTable from './components/JobTable';
import Filters from './components/Filters';
import Pagination from './components/Pagination';
import Stats from './components/Stats';
import AIAssistant from './components/AIAssistant';

function App() {
  const [jobs, setJobs] = useState([]);
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  });
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [selectedJobDescription, setSelectedJobDescription] = useState('');

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  useEffect(() => {
    fetchAllJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = await jobsAPI.getJobs(filters);
      setJobs(response.jobs || []);
      setPagination({
        total: response.total,
        page: response.page,
        limit: response.limit,
        totalPages: response.total_pages,
      });
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllJobs = async () => {
    try {
      const response = await jobsAPI.getJobs({ limit: 1000 });
      setAllJobs(response.jobs || []);
    } catch (error) {
      console.error('Failed to fetch all jobs:', error);
    }
  };

  const handleCreateJob = async (jobData) => {
    try {
      await jobsAPI.createJob(jobData);
      setShowForm(false);
      fetchJobs();
      fetchAllJobs();
    } catch (error) {
      console.error('Failed to create job:', error);
      alert('Failed to create job');
    }
  };

  const handleUpdateJob = async (jobData) => {
    try {
      await jobsAPI.updateJob(editingJob.id, jobData);
      setShowForm(false);
      setEditingJob(null);
      fetchJobs();
      fetchAllJobs();
    } catch (error) {
      console.error('Failed to update job:', error);
      alert('Failed to update job');
    }
  };

  const handleDeleteJob = async (id) => {
    if (!window.confirm('Delete this job application?')) return;
    try {
      await jobsAPI.deleteJob(id);
      fetchJobs();
      fetchAllJobs();
    } catch (error) {
      console.error('Failed to delete job:', error);
      alert('Failed to delete job');
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setSelectedJobDescription(job.job_description || '');
    setShowForm(true);
  };

  return (
    <div className="min-h-screen">
      {/* Modern Header */}
      <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Track My Job 🚀
              </h1>
              <p className="text-blue-100">
                Manage applications with AI-powered assistance
              </p>
            </div>
            <button
              onClick={() => {
                setEditingJob(null);
                setSelectedJobDescription('');
                setShowForm(true);
              }}
              className="btn-primary whitespace-nowrap"
            >
              <span className="text-lg mr-2">+</span> Add New Job
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics */}
        <Stats jobs={allJobs} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Jobs Section */}
          <div className="lg:col-span-2 space-y-6">
            <Filters
              filters={filters}
              onFilterChange={(newFilters) => setFilters(newFilters)}
              onReset={() => setFilters(DEFAULT_FILTERS)}
            />

            <div className="card overflow-hidden">
              <JobTable
                jobs={jobs}
                onEdit={handleEdit}
                onDelete={handleDeleteJob}
                loading={loading}
              />
              {!loading && jobs.length > 0 && (
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  limit={pagination.limit}
                  total={pagination.total}
                  onPageChange={(page) => setFilters({ ...filters, page })}
                  onLimitChange={(limit) => setFilters({ ...filters, limit, page: 1 })}
                />
              )}
            </div>
          </div>

          {/* AI Assistant */}
          <div className="lg:col-span-1">
            <AIAssistant jobDescription={selectedJobDescription} />
          </div>
        </div>
      </main>

      {/* Job Form Modal */}
      {showForm && (
        <JobForm
          job={editingJob}
          onSubmit={editingJob ? handleUpdateJob : handleCreateJob}
          onClose={() => {
            setShowForm(false);
            setEditingJob(null);
          }}
        />
      )}
    </div>
  );
}

export default App;