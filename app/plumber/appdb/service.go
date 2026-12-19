package appdb

import (
	"context"
	"database/sql"
	"fmt"
	"os"
	"path"

	"github.com/joenikkai/plumber/app/plumber/appdb_gen"
	_ "modernc.org/sqlite"
)

var LOCAL_DB string = "___local.sqlite3"

/*
Plumber uses environment variables to get paths
*/
type AppDB struct {
	ctx       context.Context
	l_db      *sql.DB // localdb
	l_queries *appdb_gen.Queries
}

func getLocalDBPath() (*string, error) {
	app_path, err := os.Executable()
	if err != nil {
		return nil, fmt.Errorf("[ CRIT ] couldn't get executable path: %s\n", err)
	}
	db_dir := path.Dir(app_path)
	db_path := path.Join(db_dir, LOCAL_DB)
	return &db_path, nil
}

// don't oneline this
func localDBExists(db_path string) bool {
	if _, err := os.Stat(db_path); err != nil {
		return false
	}
	return true
}

func createLocalBD(db_path string) (*sql.DB, error) {
	db, err := sql.Open("sqlite", db_path)
	if err != nil {
		return nil, fmt.Errorf("[ CRIT ] error when creating database: %s\n", err)
	}
	return db, nil
}

func (s *AppDB) Start(ctx context.Context) error {
	s.ctx = ctx

	// == get local databae path
	db, err := getLocalDBPath()
	if err != nil {
		return err
	}

	// == check if database exists ==
	db_exists := localDBExists(*db)
	if !db_exists {
		s.l_db, err = createLocalBD(*db)
	}

	// == initialize schema ==
	if err = s.RunMigrations(); err != nil {
		return err
	}

	// == check db health ==
	if err = s.l_db.Ping(); err != nil {
		return err
	}

	// == initialize sqlc queries ==
	s.l_queries = appdb_gen.New(s.l_db)
	if s.l_queries == nil {
		return fmt.Errorf("[ CRIT ] sqlc query struct not initialized\n")
	}
	return nil
}
