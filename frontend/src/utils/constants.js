export const STATUS_OPTIONS = [
    { value: 'applied', label: 'Applied' },
    { value: 'interview', label: 'Interview' },
    { value: 'offer', label: 'Offer' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'accepted', label: 'Accepted' },
];

export const WORK_TYPE_OPTIONS = [
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
    { value: 'onsite', label: 'Onsite' },
];

export const SORT_OPTIONS = [
    { value: 'date_applied', label: 'Date Applied' },
    { value: 'company_name', label: 'Company Name' },
    { value: 'salary_min', label: 'Salary' },
    { value: 'position_title', label: 'Position' },
];

export const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

export const DEFAULT_FILTERS = {
    status: '',
    work_type: '',
    search: '',
    sort_by: 'date_applied',
    sort_dir: 'desc',
    page: 1,
    limit: 10,
};