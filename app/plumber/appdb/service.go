package appdb

import "database/sql"

/*
Plumber uses environment variables to get paths
*/
type AppDB struct {
	db *sql.DB
}
