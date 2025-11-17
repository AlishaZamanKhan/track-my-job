package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"
	"track-my-job/database"
	"track-my-job/models"

	"github.com/gorilla/mux"
)

// Helper function to send JSON response
func sendJSON(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

// Helper function to send error response
func sendError(w http.ResponseWriter, status int, message string) {
	sendJSON(w, status, map[string]string{"error": message})
}

// CreateJob - POST /api/jobs
func CreateJob(w http.ResponseWriter, r *http.Request) {
	var job models.Job

	// Decode JSON from request body
	if err := json.NewDecoder(r.Body).Decode(&job); err != nil {
		sendError(w, http.StatusBadRequest, "Invalid request body")
		return
	}

	// Validate required fields
	if job.CompanyName == "" || job.PositionTitle == "" || job.DateApplied == "" {
		sendError(w, http.StatusBadRequest, "Missing required fields: company_name, position_title, date_applied")
		return
	}

	// Set default status if not provided
	if job.Status == "" {
		job.Status = "applied"
	}

	// Create job in database
	if err := database.CreateJob(&job); err != nil {
		sendError(w, http.StatusInternalServerError, "Failed to create job: "+err.Error())
		return
	}

	sendJSON(w, http.StatusCreated, job)
}

// GetJobs - GET /api/jobs?status=applied&page=1&limit=10&sort_by=date_applied&sort_dir=desc&search=google
func GetJobs(w http.ResponseWriter, r *http.Request) {
	// Parse query parameters
	query := models.JobQuery{
		Status:   r.URL.Query().Get("status"),
		WorkType: r.URL.Query().Get("work_type"),
		Search:   r.URL.Query().Get("search"),
		SortBy:   r.URL.Query().Get("sort_by"),
		SortDir:  r.URL.Query().Get("sort_dir"),
	}

	// Parse pagination parameters
	if pageStr := r.URL.Query().Get("page"); pageStr != "" {
		if page, err := strconv.Atoi(pageStr); err == nil {
			query.Page = page
		}
	}

	if limitStr := r.URL.Query().Get("limit"); limitStr != "" {
		if limit, err := strconv.Atoi(limitStr); err == nil {
			query.Limit = limit
		}
	}

	// Get jobs from database
	response, err := database.GetJobs(query)
	if err != nil {
		sendError(w, http.StatusInternalServerError, "Failed to fetch jobs: "+err.Error())
		return
	}

	sendJSON(w, http.StatusOK, response)
}

// GetJobByID - GET /api/jobs/{id}
func GetJobByID(w http.ResponseWriter, r *http.Request) {
	// Get ID from URL parameters
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		sendError(w, http.StatusBadRequest, "Invalid job ID")
		return
	}

	// Get job from database
	job, err := database.GetJobByID(id)
	if err != nil {
		sendError(w, http.StatusNotFound, "Job not found")
		return
	}

	sendJSON(w, http.StatusOK, job)
}

// UpdateJob - PUT /api/jobs/{id}
func UpdateJob(w http.ResponseWriter, r *http.Request) {
	// Get ID from URL
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		sendError(w, http.StatusBadRequest, "Invalid job ID")
		return
	}

	// Check if job exists
	existingJob, err := database.GetJobByID(id)
	if err != nil {
		sendError(w, http.StatusNotFound, "Job not found")
		return
	}

	// Decode updated job data
	var job models.Job
	if err := json.NewDecoder(r.Body).Decode(&job); err != nil {
		sendError(w, http.StatusBadRequest, "Invalid request body")
		return
	}

	// Set ID from URL (prevent ID change)
	job.ID = existingJob.ID

	// Validate required fields
	if job.CompanyName == "" || job.PositionTitle == "" || job.DateApplied == "" {
		sendError(w, http.StatusBadRequest, "Missing required fields")
		return
	}

	// Update job in database
	if err := database.UpdateJob(&job); err != nil {
		sendError(w, http.StatusInternalServerError, "Failed to update job: "+err.Error())
		return
	}

	sendJSON(w, http.StatusOK, job)
}

// DeleteJob - DELETE /api/jobs/{id}
func DeleteJob(w http.ResponseWriter, r *http.Request) {
	// Get ID from URL
	vars := mux.Vars(r)
	id, err := strconv.Atoi(vars["id"])
	if err != nil {
		sendError(w, http.StatusBadRequest, "Invalid job ID")
		return
	}

	// Check if job exists
	_, err = database.GetJobByID(id)
	if err != nil {
		sendError(w, http.StatusNotFound, "Job not found")
		return
	}

	// Delete job from database
	if err := database.DeleteJob(id); err != nil {
		sendError(w, http.StatusInternalServerError, "Failed to delete job: "+err.Error())
		return
	}

	sendJSON(w, http.StatusOK, map[string]string{"message": "Job deleted successfully"})
}