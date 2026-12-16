package projectorganizer

type ProjectOrganizer struct{}

type LibrariesUsed struct {
	StdLib  string `json:"stdlib"`
	UserLib string `json:"userlib"`
	ExtLib  string `json:"extlib"`
}
type ProjectMetadata struct {
	ProjectName string         `json:"project_name"`
	CompanyName *string        `json:"company_name"`
	Libraries   *LibrariesUsed `json:"libraries"`
	OutputTypes []string       `json:"output_type"`
}

type ProjectMap struct {
	ProjectPath string          `json:"project_path"`
	Metadata    ProjectMetadata `json:"metadata"`
}

func (o *ProjectOrganizer) GetRecentProjects(limit int) *[]ProjectMap {
	projects := []ProjectMap{
		{ProjectPath: "~/plumber/server/", Metadata: ProjectMetadata{ProjectName: "server", OutputTypes: []string{"Console"}}},
		{ProjectPath: "~/plumber/website/", Metadata: ProjectMetadata{ProjectName: "website", OutputTypes: []string{"Web App"}}},
		{ProjectPath: "~/plumber/calculator/", Metadata: ProjectMetadata{ProjectName: "calculator", OutputTypes: []string{"Mobile"}}},
		{ProjectPath: "~/plumber/notepad/", Metadata: ProjectMetadata{ProjectName: "notepad", OutputTypes: []string{"Console", "Desktop"}}},
	}
	return &projects
}
