# Todo CLI

A simple command-line Todo application built with Node.js and the Commander.js library. Add, view, complete and delete tasks directly from your terminal. Tasks are stored locally in a JSON file.

## Features

- Add a new todo
- View all todos
- Mark a todo as completed
- Delete a todo by ID
- Auto-creates `todos.json` on first use
- Auto-incrementing unique IDs

## Tech Stack

- Node.js
- [Commander.js]([https://github.com/tj/commander.js](https://www.npmjs.com/package/commander)) for CLI parsing
- Node `fs` module for file-based storage

## Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- npm

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git

# 2. Move into the project folder
cd <your-repo-name>

# 3. Install dependencies
npm install
```

## Usage

```bash
node index.js <command> [argument]
```

### Commands

| Command | Description | Example |
|---------|-------------|---------|
| `add <todoName>` | Add a new todo | `node index.js add "Buy groceries"` |
| `view` | Show all todos | `node index.js view` |
| `completed <id>` | Mark a todo as completed | `node index.js completed 1` |
| `delete <id>` | Delete a todo by its ID | `node index.js delete 1` |

Use `--help` to see all commands and `--version` to see the current version:

```bash
node index.js --help
node index.js --version
```

### Example Session

```bash
$ node index.js add "Learn Node.js"
The file doesn't exists, Creating a new file for Todos
Successfully Added the Todo

$ node index.js add "Solve 2 LeetCode problems"
Successfully Added the Todo

$ node index.js view
Here is the Todo List ->

[
  {
    "id": 1,
    "Task": "Learn Node.js",
    "status": false
  },
  {
    "id": 2,
    "Task": "Solve 2 LeetCode problems",
    "status": false
  }
]

$ node index.js completed 1
The todo Learn Node.js is marked as completed.

$ node index.js delete 2
The todo Solve 2 LeetCode problems is deleted from the List.
```

## Data Storage

Todos are saved in a `todos.json` file in the directory where you run the command. Each todo looks like this:

```json
{
  "id": 1,
  "Task": "Learn Node.js",
  "status": false
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Unique ID (last ID + 1) |
| `Task` | string | Name of the todo |
| `status` | boolean | `true` if completed, `false` otherwise |

## Project Structure

```
.
├── index.js        # CLI entry point with all commands
├── todos.json      # Auto-generated data file
├── package.json
└── README.md
```

## Error Handling

- Running `completed` or `delete` with an ID that doesn't exist prints a "No Todo with the provided ID" message.
- Running `view`, `completed` or `delete` before any todo is added prints a "no such file" message.
- File write failures are reported in the terminal.
