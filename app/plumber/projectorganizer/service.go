package projectorganizer

import (
	"context"
	"encoding/json"
	"fmt"
	"io/fs"
	"os"
	"path/filepath"

	"github.com/joenikkai/plumber/app/plumber/appdb"
)

type ProjectOrganizer struct {
	ctx *context.Context
	db  *appdb.AppDB
}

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

func readRootFile(path string) (*ProjectMap, error) {
	b, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}
	var pm ProjectMap
	pm.ProjectPath = path
	if err := json.Unmarshal(b, &pm.ProjectPath); err != nil {
		return nil, err
	}
	fmt.Println("[ DATA ] ", path)
	fmt.Println("[ DATA ] ", pm)
	return &pm, nil
}

func handleWalkdir(path string, entry fs.DirEntry, _err error) error {
	if !entry.IsDir() {
		matched, err := filepath.Match("*.plumber.json", entry.Name())
		if err != nil {
			return err
		}
		if matched {
			readRootFile(path)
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

func (o *ProjectOrganizer) Start(ctx context.Context, db appdb.AppDB) error {
	o.ctx = &ctx
	o.db = &db
	return nil
}
