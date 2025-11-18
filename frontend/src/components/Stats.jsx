const Stats = ({ jobs }) => {
    const stats = {
        total: jobs.length,
        applied: jobs.filter((j) => j.status === 'applied').length,
        interview: jobs.filter((j) => j.status === 'interview').length,
        offer: jobs.filter((j) => j.status === 'offer').length,
        rejected: jobs.filter((j) => j.status === 'rejected').length,
    };

    const statCards = [
        { label: 'Total Applications', value: stats.total, color: 'bg-blue-500' },
        { label: 'Applied', value: stats.applied, color: 'bg-gray-500' },
        { label: 'Interviews', value: stats.interview, color: 'bg-yellow-500' },
        { label: 'Offers', value: stats.offer, color: 'bg-green-500' },
        { label: 'Rejected', value: stats.rejected, color: 'bg-red-500' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            {statCards.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center">
                        <div className={`flex-shrink-0 ${stat.color} rounded-md p-3`}>
                            <svg
                                className="h-6 w-6 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                            </svg>
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">
                                    {stat.label}
                                </dt>
                                <dd className="text-2xl font-bold text-gray-900">{stat.value}</dd>
                            </dl>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Stats;