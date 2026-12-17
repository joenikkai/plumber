-- +goose Up


CREATE TABLE IF NOT EXISTS project_map(
    project_uuid TEXT PRIMARY KEY NOT NULL,
    project_path TEXT NOT NULL
);

-- +goose Down
DROP TABLE if EXISTS project_map;
