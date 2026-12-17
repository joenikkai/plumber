
-- get recent projects
-- name: GetRecentProjects :many
-- <<
SELECT * FROM project_map LIMIT ?;
-- >>