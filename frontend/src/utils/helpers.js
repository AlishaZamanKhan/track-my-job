// Format date to readable string
export const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

// Format salary range
export const formatSalary = (min, max) => {
    if (!min && !max) return 'Not specified';
    if (!max) return `$${min.toLocaleString()}+`;
    if (!min) return `Up to $${max.toLocaleString()}`;
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
};

// Get status badge color
export const getStatusColor = (status) => {
    const colors = {
        applied: 'bg-blue-100 text-blue-800',
        interview: 'bg-yellow-100 text-yellow-800',
        offer: 'bg-green-100 text-green-800',
        rejected: 'bg-red-100 text-red-800',
        accepted: 'bg-purple-100 text-purple-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
};

// Get work type badge color
export const getWorkTypeColor = (workType) => {
    const colors = {
        remote: 'bg-green-100 text-green-800',
        hybrid: 'bg-blue-100 text-blue-800',
        onsite: 'bg-orange-100 text-orange-800',
    };
    return colors[workType] || 'bg-gray-100 text-gray-800';
};

// Capitalize first letter
export const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
};