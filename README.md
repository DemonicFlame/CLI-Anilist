# AniList CLI

A command-line tool for managing your anime list locally. Add, search, update, and organize your anime collection with ease.

## Installation

Run this inside the project root folder after cloning the repository locally.

```bash
npm install -g .
```

This will link the `anime` command globally so you can use it from anywhere.

## Usage

### Add an anime

```bash
anime add attack on titan 2012 10
```

Adds "attack on titan" from 2012 with a rating of 10.

### List anime

```bash
anime list title
```

Lists all anime sorted by a field (title, year, or rating).

### Search anime

```bash
anime search jujutsu
```

Searches for anime containing "jujutsu" in the title.

### Remove anime

```bash
anime remove attack on titan
```

Removes "attack on titan" from your list.

### Update anime

```bash
anime update attack on titan --rating 9
```

Updates the rating of "attack on titan" to 9. You can update any field (title, year, rating).

### Calculate average

```bash
anime avg rating
```

Calculates the average rating of all anime in your list.

### Help

```bash
anime help
```

Displays all available commands and usage information.

## Data Storage

Your anime list is stored in `anime.json` in the same directory as the script. This file is automatically created when you add your first anime and is ignored by git (see `.gitignore`).

## Commands Reference

| Command  | Usage                            | Description                        |
| -------- | -------------------------------- | ---------------------------------- |
| `add`    | `add <title> <year> <rating>`    | Add a new anime                    |
| `list`   | `list <field>`                   | List anime sorted by field         |
| `search` | `search <query>`                 | Search anime by title              |
| `remove` | `remove <title>`                 | Remove anime by title              |
| `update` | `update <title> --field <value>` | Update anime fields                |
| `avg`    | `avg <field>`                    | Calculate average of numeric field |
| `help`   | `help`                           | Show help message                  |
