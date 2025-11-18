import { useState, useEffect } from 'react';
import { STATUS_OPTIONS, WORK_TYPE_OPTIONS } from '../utils/constants';

const JobForm = ({ job, onSubmit, onClose }) => {
    const [formData, setFormData] = useState({
        company_name: '',
        position_title: '',
        job_description: '',
        salary_min: '',
        salary_max: '',
        location: '',
        work_type: 'remote',
        status: 'applied',
        date_applied: new Date().toISOString().split('T')[0],
        application_deadline: '',
        contact_person: '',
        notes: '',
    });

    // Populate form if editing existing job
    useEffect(() => {
        if (job) {
            setFormData(job);
        }
    }, [job]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Convert salary strings to numbers
        const submitData = {
            ...formData,
            salary_min: formData.salary_min ? parseInt(formData.salary_min) : 0,
            salary_max: formData.salary_max ? parseInt(formData.salary_max) : 0,
        };

        onSubmit(submitData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="p-8">
                    <h2 className="text-2xl font-bold mb-6 text-slate-800">
                        {job ? 'Edit Job Application' : 'Add New Job Application'}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        {/* Company Name & Position Title */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label>Company Name *</label>
                                <input
                                    type="text"
                                    name="company_name"
                                    value={formData.company_name}
                                    onChange={handleChange}
                                    required
                                    className="input"
                                    placeholder="e.g., Google"
                                />
                            </div>

                            <div>
                                <label>Position Title *</label>
                                <input
                                    type="text"
                                    name="position_title"
                                    value={formData.position_title}
                                    onChange={handleChange}
                                    required
                                    className="input"
                                    placeholder="e.g., Software Engineer"
                                />
                            </div>
                        </div>

                        {/* Location & Work Type */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label>Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g., San Francisco, CA"
                                    className="input"
                                />
                            </div>

                            <div>
                                <label>Work Type</label>
                                <select
                                    name="work_type"
                                    value={formData.work_type}
                                    onChange={handleChange}
                                    className="select"
                                >
                                    {WORK_TYPE_OPTIONS.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Salary Range */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label>Min Salary ($)</label>
                                <input
                                    type="number"
                                    name="salary_min"
                                    value={formData.salary_min}
                                    onChange={handleChange}
                                    placeholder="80000"
                                    className="input"
                                />
                            </div>

                            <div>
                                <label>Max Salary ($)</label>
                                <input
                                    type="number"
                                    name="salary_max"
                                    value={formData.salary_max}
                                    onChange={handleChange}
                                    placeholder="120000"
                                    className="input"
                                />
                            </div>
                        </div>

                        {/* Status & Date Applied */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label>Status</label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="select"
                                >
                                    {STATUS_OPTIONS.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label>Date Applied *</label>
                                <input
                                    type="date"
                                    name="date_applied"
                                    value={formData.date_applied}
                                    onChange={handleChange}
                                    required
                                    className="input"
                                />
                            </div>
                        </div>

                        {/* Application Deadline & Contact Person */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label>Application Deadline</label>
                                <input
                                    type="date"
                                    name="application_deadline"
                                    value={formData.application_deadline}
                                    onChange={handleChange}
                                    className="input"
                                />
                            </div>

                            <div>
                                <label>Contact Person</label>
                                <input
                                    type="text"
                                    name="contact_person"
                                    value={formData.contact_person}
                                    onChange={handleChange}
                                    placeholder="e.g., John Smith"
                                    className="input"
                                />
                            </div>
                        </div>

                        {/* Job Description */}
                        <div className="mb-4">
                            <label>Job Description</label>
                            <textarea
                                name="job_description"
                                value={formData.job_description}
                                onChange={handleChange}
                                rows="4"
                                placeholder="Paste the job description here..."
                                className="textarea"
                            />
                        </div>

                        {/* Notes */}
                        <div className="mb-6">
                            <label>Notes</label>
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                rows="3"
                                placeholder="Additional notes..."
                                className="textarea"
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3 pt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn-primary"
                            >
                                {job ? 'Update Job' : 'Create Job'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default JobForm;