CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name TEXT NOT NULL,
    position_title TEXT NOT NULL,
    job_description TEXT,
    salary_min INTEGER,
    salary_max INTEGER,
    location TEXT,
    work_type TEXT,
    status TEXT DEFAULT 'applied',
    date_applied DATE NOT NULL,
    application_deadline DATE,
    contact_person TEXT,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);