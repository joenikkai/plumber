# home

This is a pane that is used to manage projects.

**It should be able to:**

- [ ] create a project structure.
- [ ] pull a project from a git server.
- [ ] open an existing project.
- [ ] show existing projects.

## File API

```JSON
// todo-list.plumber.json
{
    "project_uuid":"300eeda6-f936-11f1-8106-ec8eb5a445a9", // UUID V7
    "project_name":"todo-list",
    "company_name":"plumber team",
    "libraries":{
        "stdlib":["$signals",],
        "userlib":["#assets",],
        "external":["@github.com/joenikkai/plumber/previous-code,@somecoder/tic-tac-toe",],
    },
    "output_type":["desktop","web","mobile",],
    // ... incomplete
}
``
