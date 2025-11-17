package database

import (
	"database/sql"
	"fmt"
	"strings"
	"track-my-job/models"
)

// Create a new job
func CreateJob(job *models.Job) error {
	query := `
		INSERT INTO jobs (
			company_name, position_title, job_description, 
			salary_min, salary_max, location, work_type, 
			status, date_applied, application_deadline, 
			contact_person, notes
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
	`

	result, err := DB.Exec(query,
		job.CompanyName, job.PositionTitle, job.JobDescription,
		job.SalaryMin, job.SalaryMax, job.Location, job.WorkType,
		job.Status, job.DateApplied, job.ApplicationDeadline,
		job.ContactPerson, job.Notes,
	)

	if err != nil {
		return err
	}

	id, err := result.LastInsertId()
	if err != nil {
		return err
	}

	job.ID = int(id)
	return nil
}

// Get all jobs with filtering, sorting, and pagination
func GetJobs(query models.JobQuery) (*models.JobListResponse, error) {
	// Build WHERE clause
	whereClauses := []string{}
	args := []interface{}{}

	if query.Status != "" {
		whereClauses = append(whereClauses, "status = ?")
		args = append(args, query.Status)
	}

	if query.WorkType != "" {
		whereClauses = append(whereClauses, "work_type = ?")
		args = append(args, query.WorkType)
	}

	if query.Search != "" {
		whereClauses = append(whereClauses, "(company_name LIKE ? OR position_title LIKE ?)")
		searchTerm := "%" + query.Search + "%"
		args = append(args, searchTerm, searchTerm)
	}

	whereSQL := ""
	if len(whereClauses) > 0 {
		whereSQL = "WHERE " + strings.Join(whereClauses, " AND ")
	}

	// Build ORDER BY clause
	orderBy := "date_applied DESC" // default
	if query.SortBy != "" {
		direction := "ASC"
		if query.SortDir == "desc" {
			direction = "DESC"
		}
		orderBy = fmt.Sprintf("%s %s", query.SortBy, direction)
	}

	// Get total count
	countQuery := fmt.Sprintf("SELECT COUNT(*) FROM jobs %s", whereSQL)
	var total int
	err := DB.QueryRow(countQuery, args...).Scan(&total)
	if err != nil {
		return nil, err
	}

	// Set defaults for pagination
	if query.Limit == 0 {
		query.Limit = 10
	}
	if query.Page == 0 {
		query.Page = 1
	}

	offset := (query.Page - 1) * query.Limit

	// Get jobs
	jobsQuery := fmt.Sprintf(`
		SELECT id, company_name, position_title, job_description, 
			salary_min, salary_max, location, work_type, status, 
			date_applied, application_deadline, contact_person, 
			notes, created_at, updated_at
		FROM jobs
		%s
		ORDER BY %s
		LIMIT ? OFFSET ?
	`, whereSQL, orderBy)

	args = append(args, query.Limit, offset)
	rows, err := DB.Query(jobsQuery, args...)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	jobs := []models.Job{}
	for rows.Next() {
		var job models.Job
		var appDeadline sql.NullString

		err := rows.Scan(
			&job.ID, &job.CompanyName, &job.PositionTitle, &job.JobDescription,
			&job.SalaryMin, &job.SalaryMax, &job.Location, &job.WorkType,
			&job.Status, &job.DateApplied, &appDeadline, &job.ContactPerson,
			&job.Notes, &job.CreatedAt, &job.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}

		if appDeadline.Valid {
			job.ApplicationDeadline = appDeadline.String
		}

		jobs = append(jobs, job)
	}

	totalPages := (total + query.Limit - 1) / query.Limit

	return &models.JobListResponse{
		Jobs:       jobs,
		Total:      total,
		Page:       query.Page,
		Limit:      query.Limit,
		TotalPages: totalPages,
	}, nil
}

// Get single job by ID
func GetJobByID(id int) (*models.Job, error) {
	query := `
		SELECT id, company_name, position_title, job_description, 
			salary_min, salary_max, location, work_type, status, 
			date_applied, application_deadline, contact_person, 
			notes, created_at, updated_at
		FROM jobs WHERE id = ?
	`

	var job models.Job
	var appDeadline sql.NullString

	err := DB.QueryRow(query, id).Scan(
		&job.ID, &job.CompanyName, &job.PositionTitle, &job.JobDescription,
		&job.SalaryMin, &job.SalaryMax, &job.Location, &job.WorkType,
		&job.Status, &job.DateApplied, &appDeadline, &job.ContactPerson,
		&job.Notes, &job.CreatedAt, &job.UpdatedAt,
	)

	if err != nil {
		return nil, err
	}

	if appDeadline.Valid {
		job.ApplicationDeadline = appDeadline.String
	}

	return &job, nil
}

// Update a job
func UpdateJob(job *models.Job) error {
	query := `
		UPDATE jobs SET
			company_name = ?, position_title = ?, job_description = ?,
			salary_min = ?, salary_max = ?, location = ?, work_type = ?,
			status = ?, date_applied = ?, application_deadline = ?,
			contact_person = ?, notes = ?, updated_at = CURRENT_TIMESTAMP
		WHERE id = ?
	`

	_, err := DB.Exec(query,
		job.CompanyName, job.PositionTitle, job.JobDescription,
		job.SalaryMin, job.SalaryMax, job.Location, job.WorkType,
		job.Status, job.DateApplied, job.ApplicationDeadline,
		job.ContactPerson, job.Notes, job.ID,
	)

	return err
}

// Delete a job
func DeleteJob(id int) error {
	query := "DELETE FROM jobs WHERE id = ?"
	_, err := DB.Exec(query, id)
	return err
}