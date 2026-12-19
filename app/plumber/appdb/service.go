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
	ctx      context.Context
	l_db     *sql.DB // localdb
	LQueries *appdb_gen.Queries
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

	path, err := getLocalDBPath()
	if err != nil {
		return err
	}

	// mode=rwc: create the file if missing, open it if present.
	// One code path for first run and subsequent runs; no exists-check race.
	dsn := fmt.Sprintf(
		"file:%s?mode=rwc&_journal_mode=WAL&_busy_timeout=5000&_foreign_keys=on",
		*path,
	)

	db, err := sql.Open("sqlite", dsn) // driver name per your import (sqlite3 / sqlite)
	if err != nil {
		return fmt.Errorf("appdb: open: %w", err)
	}

	// SQLite: one writer at a time.
	db.SetMaxOpenConns(1)
	db.SetMaxIdleConns(1)

	// Force the file open/create and validate it before anything uses it.
	if err := db.PingContext(ctx); err != nil {
		db.Close()
		return fmt.Errorf("appdb: ping: %w", err)
	}

	s.l_db = db

	if err := s.RunMigrations(); err != nil {
		db.Close()
		s.l_db = nil
		return fmt.Errorf("appdb: migrations: %w", err)
	}

	s.LQueries = appdb_gen.New(db)
	return nil
}
