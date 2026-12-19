package appdb

import (
	"embed"
	"fmt"

	"github.com/pressly/goose/v3"
)

//go:embed schema/*.sql
var emededMigrations embed.FS

func (s *AppDB) RunMigrations() error {
	if s.l_db == nil {
		return fmt.Errorf("[ CRIT ] database not initialized.\n")
	}
	goose.SetBaseFS(emededMigrations)
	if err := goose.SetDialect("sqlite3"); err != nil {
		return err
	}
	if err := goose.Up(s.l_db, "schema"); err != nil {
		return fmt.Errorf("[ CRIT ] failed to initialize database: %s\n", err)
	}
	return nil
}
