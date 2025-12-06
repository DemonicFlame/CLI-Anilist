#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const file = path.join(__dirname, "anime.json");

function load() {
  if (!fs.existsSync(file)) fs.writeFileSync(file, "[]");
  return JSON.parse(fs.readFileSync(file));
}

function save(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function addCmd(args) {
  let titleEndIndex = args.length;
  for (let i = 0; i < args.length; i++) {
    if (!isNaN(args[i])) {
      titleEndIndex = i;
      break;
    }
  }

  const title = args.slice(0, titleEndIndex).join(" ");
  const year = parseInt(args[titleEndIndex]);
  const rating = parseInt(args[titleEndIndex + 1]);

  if (!title || isNaN(year) || isNaN(rating)) {
    console.log("Please provide: <title> <year> <rating>");
    console.log("Example: anime add attack on titan 2012 10");
    return;
  }

  const data = load();
  data.push({ title, year, rating });
  save(data);

  console.log(`Added: ${title} (${year}) with rating ${rating}`);
}

function listCmd(args) {
  const data = load();
  const field = args[0];

  if (!field || !(field in data[0])) {
    console.log("Invalid or missing field");
    return;
  }

  const sorted = [...data].sort((a, b) => {
    if (typeof a[field] === "number") return a[field] - b[field];
    return a[field].toLowerCase().localeCompare(b[field].toLowerCase());
  });

  sorted.forEach((item) => {
    console.log(`${item.title} (${item.year}) ${item.rating}`);
  });
}

function avgCmd(args) {
  const data = load();
  const field = args[0];

  if (!field || !(field in data[0]) || typeof data[0][field] !== "number") {
    console.log("Invalid or missing numeric field");
    return;
  }

  const avg = data.reduce((sum, item) => sum + item[field], 0) / data.length;

  console.log(`Average ${field}: ${avg.toFixed(2)}`);
}

function removeCmd(args) {
  const title = args.join(" ").trim();
  const data = load();

  if (!title) {
    console.log("Please provide a title to remove.");
    return;
  }

  const index = data.findIndex(
    (item) => item.title.toLowerCase() === title.toLowerCase()
  );

  if (index === -1) {
    console.log(`Anime titled "${title}" not found.`);
    return;
  }

  const removed = data.splice(index, 1)[0];
  save(data);

  console.log(
    `Removed: ${removed.title} (${removed.year}) with rating ${removed.rating}`
  );
}

function searchCmd(args) {
  const query = args.join(" ").trim().toLowerCase();
  const data = load();

  if (!query) {
    console.log("Please provide a search query.");
    return;
  }

  const results = data.filter((item) =>
    item.title.toLowerCase().includes(query)
  );

  if (results.length === 0) {
    console.log(`No results found for "${query}".`);
    return;
  }

  results.forEach((item) => {
    console.log(`${item.title} (${item.year}) ${item.rating}`);
  });
}

function updateCmd(args) {
  const data = load();
  const originalTitle = args[0];

  if (!originalTitle) {
    console.log("Please provide the original title of the anime to update.");
    return;
  }

  const flags = {};
  for (let i = 1; i < args.length; i++) {
    if (args[i].startsWith("--")) {
      const key = args[i].slice(2);
      const value = args[i + 1];
      flags[key] = value;
      i++;
    }
  }

  if (Object.keys(flags).length === 0) {
    console.log("Please provide at least one field to update.");
    return;
  }

  const index = data.findIndex(
    (item) => item.title.toLowerCase() === originalTitle.toLowerCase()
  );

  if (index === -1) {
    console.log(`Anime titled "${originalTitle}" not found.`);
    return;
  }

  const anime = data[index];

  for (const [key, value] of Object.entries(flags)) {
    const numeric = Number(value);
    anime[key] = isNaN(numeric) ? value : numeric;
  }

  data[index] = anime;
  save(data);

  console.log(`Updated: ${anime.title} (${anime.year}) ${anime.rating}`);
}

function helpCmd() {
  console.log(`
AniList CLI - Anime Management Tool

Commands:
  add <title> <year> <rating>        Add a new anime
  list <field>                       List anime sorted by a field
  search <query>                     Search anime by title
  remove <title>                     Remove anime by title
  update <title> --field <value>     Update fields of an anime
  avg <field>                        Average of numeric field
  help                               Show this message
`);
}

const COMMANDS = {
  add: addCmd,
  list: listCmd,
  avg: avgCmd,
  remove: removeCmd,
  search: searchCmd,
  update: updateCmd,
  help: helpCmd,
};

const [cmd, ...args] = process.argv.slice(2);

function main() {
  const handler = COMMANDS[cmd];

  if (!handler) {
    console.log(`Unknown command: ${cmd}`);
    return;
  }

  handler(args);
}

main();
