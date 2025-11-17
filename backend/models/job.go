package models

import "time"
type Job struct {
		ID                  int       `json:"id"`
	CompanyName         string    `json:"company_name"`
	PositionTitle       string    `json:"position_title"`
	JobDescription      string    `json:"job_description"`
	SalaryMin           int       `json:"salary_min"`
	SalaryMax           int       `json:"salary_max"`
	Location            string    `json:"location"`
	WorkType            string    `json:"work_type"` // remote, hybrid, onsite
	Status              string    `json:"status"`    // applied, interview, rejected, offer, accepted
	DateApplied         string    `json:"date_applied"`
	ApplicationDeadline string    `json:"application_deadline"`
	ContactPerson       string    `json:"contact_person"`
	Notes               string    `json:"notes"`
	CreatedAt           time.Time `json:"created_at"`
	UpdatedAt           time.Time `json:"updated_at"`
}

type JobQuery struct {
	Status   string `json:"status"`
	WorkType string `json:"work_type"`
	Page     int    `json:"page"`
	Limit    int    `json:"limit"`
	SortBy   string `json:"sort_by"`   // date_applied, company_name, salary_min
	SortDir  string `json:"sort_dir"`  // asc, desc
	Search   string `json:"search"`
}

type JobListResponse struct {
	Jobs       []Job `json:"jobs"`
	Total      int   `json:"total"`
	Page       int   `json:"page"`
	Limit      int   `json:"limit"`
	TotalPages int   `json:"total_pages"`
}