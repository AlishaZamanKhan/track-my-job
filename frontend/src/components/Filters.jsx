import { STATUS_OPTIONS, WORK_TYPE_OPTIONS, SORT_OPTIONS } from '../utils/constants';

const Filters = ({ filters, onFilterChange, onReset }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onFilterChange({ ...filters, [name]: value, page: 1 }); // Reset to page 1 on filter change
    };

    return (
        <div className="filter-container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Search */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Search
                    </label>
                    <input
                        type="text"
                        name="search"
                        value={filters.search}
                        onChange={handleChange}
                        placeholder="Company or position..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Status Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Status
                    </label>
                    <select
                        name="status"
                        value={filters.status}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">All Statuses</option>
                        {STATUS_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Work Type Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Work Type
                    </label>
                    <select
                        name="work_type"
                        value={filters.work_type}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">All Types</option>
                        {WORK_TYPE_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Sort By */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Sort By
                    </label>
                    <div className="flex gap-2">
                        <select
                            name="sort_by"
                            value={filters.sort_by}
                            onChange={handleChange}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            {SORT_OPTIONS.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                        <button
                            onClick={() => onFilterChange({
                                ...filters,
                                sort_dir: filters.sort_dir === 'asc' ? 'desc' : 'asc',
                            })}
                            className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                            title={`Sort ${filters.sort_dir === 'asc' ? 'Descending' : 'Ascending'}`}
                        >
                            {filters.sort_dir === 'asc' ? '↑' : '↓'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Reset Button */}
            <div className="mt-4 flex justify-end">
                <button
                    onClick={onReset}
                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
                >
                    Reset Filters
                </button>
            </div>
        </div>
    );
};

export default Filters;
