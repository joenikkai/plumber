package projectorganizer

import (
	"encoding/json"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"
)

type ProjectOrganizer struct{}

type LibrariesUsed struct {
	StdLib  *[]string `json:"stdlib"`
	UserLib *[]string `json:"userlib"`
	ExtLib  *[]string `json:"external"`
}
type ProjectMetadata struct {
	ProjectUUID string         `json:"project_uuid"`
	ProjectName string         `json:"project_name"`
	CompanyName *string        `json:"company_name"`
	Libraries   *LibrariesUsed `json:"libraries"`
	OutputTypes *[]string      `json:"output_type"`
}

type ProjectMap struct {
	ProjectPath string          `json:"project_path"`
	Metadata    ProjectMetadata `json:"metadata"`
}

func (o *ProjectOrganizer) GetRecentProjects(limit int) *[]ProjectMap {
	var projects []ProjectMap
	return &projects
}

func readRootFile(path string) error {
	b, err := os.ReadFile(path)
	if err != nil {
		return err
	}
	var pm ProjectMetadata
	if err := json.Unmarshal(b, &pm); err != nil {
		return err
	}
	fmt.Println("[ DATA ] ", pm)
	return nil
}

func handleWalkdir(path string, entry fs.DirEntry, _err error) error {
	if !entry.IsDir() {
		matched, err := filepath.Match("*.plumber.json", entry.Name())
		if err != nil {
			return err
		}
		if matched {
			if err := readRootFile(path); err != nil {
				fmt.Printf("[ ERR ] %s\n", err)
			}
		}
	}
	return nil
}

func (o *ProjectOrganizer) Organize() error {
	root_path, err := os.UserHomeDir()
	if err != nil {
		return err
	}
	if err := filepath.WalkDir(root_path, handleWalkdir); err != nil {
		return err
	}
	return nil
}
