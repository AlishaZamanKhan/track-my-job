package handlers

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"os"
)

// Claude API request structure
type ClaudeRequest struct {
	Model     string          `json:"model"`
	MaxTokens int             `json:"max_tokens"`
	Messages  []ClaudeMessage `json:"messages"`
}

type ClaudeMessage struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

// Claude API response structure
type ClaudeResponse struct {
	Content []struct {
		Text string `json:"text"`
	} `json:"content"`
}

// Request body for AI endpoints
type AIRequest struct {
	JobDescription string `json:"job_description"`
	UserProfile    string `json:"user_profile,omitempty"`
}

// GenerateResumeBullets - POST /api/ai/resume-bullets
func GenerateResumeBullets(w http.ResponseWriter, r *http.Request) {
	var req AIRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		sendError(w, http.StatusBadRequest, "Invalid request body")
		return
	}

	if req.JobDescription == "" {
		sendError(w, http.StatusBadRequest, "job_description is required")
		return
	}

	prompt := `Based on this job description, generate 5 impactful resume bullet points that would make a candidate stand out. 
Make them specific, quantifiable where possible, and action-oriented.

Job Description:
` + req.JobDescription + `

Return only the bullet points, one per line, without numbering.`

	response, err := callClaudeAPI(prompt)
	if err != nil {
		sendError(w, http.StatusInternalServerError, "AI service error: "+err.Error())
		return
	}

	sendJSON(w, http.StatusOK, map[string]string{"bullets": response})
}

// GenerateCoverLetter - POST /api/ai/cover-letter
func GenerateCoverLetter(w http.ResponseWriter, r *http.Request) {
	var req AIRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		sendError(w, http.StatusBadRequest, "Invalid request body")
		return
	}

	if req.JobDescription == "" {
		sendError(w, http.StatusBadRequest, "job_description is required")
		return
	}

	prompt := `Write a professional cover letter for this job. Make it compelling and personalized.

Job Description:
` + req.JobDescription

	if req.UserProfile != "" {
		prompt += `

Candidate Background:
` + req.UserProfile
	}

	prompt += `

Write a concise, impactful cover letter (250-300 words).`

	response, err := callClaudeAPI(prompt)
	if err != nil {
		sendError(w, http.StatusInternalServerError, "AI service error: "+err.Error())
		return
	}

	sendJSON(w, http.StatusOK, map[string]string{"cover_letter": response})
}

// GenerateInterviewQuestions - POST /api/ai/interview-prep
func GenerateInterviewQuestions(w http.ResponseWriter, r *http.Request) {
	var req AIRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		sendError(w, http.StatusBadRequest, "Invalid request body")
		return
	}

	if req.JobDescription == "" {
		sendError(w, http.StatusBadRequest, "job_description is required")
		return
	}

	prompt := `Based on this job description, predict 8-10 likely interview questions the hiring manager might ask. 
Include a mix of technical, behavioral, and role-specific questions.

Job Description:
` + req.JobDescription + `

Return only the questions, one per line, without numbering.`

	response, err := callClaudeAPI(prompt)
	if err != nil {
		sendError(w, http.StatusInternalServerError, "AI service error: "+err.Error())
		return
	}

	sendJSON(w, http.StatusOK, map[string]string{"questions": response})
}

// Helper function to call Claude API
func callClaudeAPI(prompt string) (string, error) {
	apiKey := os.Getenv("CLAUDE_API_KEY")
	if apiKey == "" {
		return "", http.ErrNoCookie // Using as a generic error
	}

	reqBody := ClaudeRequest{
		Model:     "claude-sonnet-4-20250514",
		MaxTokens: 1024,
		Messages: []ClaudeMessage{
			{
				Role:    "user",
				Content: prompt,
			},
		},
	}

	jsonData, err := json.Marshal(reqBody)
	if err != nil {
		return "", err
	}

	req, err := http.NewRequest("POST", "https://api.anthropic.com/v1/messages", bytes.NewBuffer(jsonData))
	if err != nil {
		return "", err
	}

	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("x-api-key", apiKey)
	req.Header.Set("anthropic-version", "2023-06-01")

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return "", err
	}

	var claudeResp ClaudeResponse
	if err := json.Unmarshal(body, &claudeResp); err != nil {
		return "", err
	}

	if len(claudeResp.Content) > 0 {
		return claudeResp.Content[0].Text, nil
	}

	return "", http.ErrNoLocation // Generic error
}