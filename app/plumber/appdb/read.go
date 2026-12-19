package appdb

import (
	"context"

	"github.com/joenikkai/plumber/app/plumber/appdb_gen"
)

type Wrapper[Args, RetVal any] func(ctx context.Context, arg Args) (RetVal, error)

func (s *AppDB) GetRecentProjects(limit int) ([]appdb_gen.ProjectMap, error) {
	return s.l_queries.GetRecentProjects(s.ctx, int64(limit))
}
