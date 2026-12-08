package projetorganizer

type ProjectOrganizer struct{}

type ProtectMetadata struct {
	Name  string   `json:"name"`
	Path  string   `json:"path"`
	Types []string `json:"type"`
}

func (o *ProjectOrganizer) GetRecentProjects(limit int) *[]ProtectMetadata {
	projects := []ProtectMetadata{
		{Name: "server", Path: "~/plumber/server/", Types: []string{"Console"}},
		{Name: "website", Path: "~/plumber/website/", Types: []string{"Web App"}},
		{Name: "calculator", Path: "~/plumber/calculator/", Types: []string{"Mobile"}},
		{Name: "notepad", Path: "~/plumber/notepad/", Types: []string{"Console", "Desktop"}},
	}
	return &projects
}
