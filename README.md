# cluster_node

A small Node.js application that uses the built-in `cluster` module to start one Express worker per CPU core.

## What it does

- Starts a primary process with Node.js cluster.
- Forks one worker for each available CPU core.
- Each worker runs an Express server on port `8000`.
- The root route `/` returns a JSON response with the worker process ID.

## Requirements

- Node.js 18 or newer
- npm

## Install

```bash
npm install
```

## Run

```bash
npm start
```

## Development

```bash
npm run dev
```

## Example response

```json
{
  "message": "Hello from Express server 12345 total cpus : 8"
}
```

## Project structure

- `index.js` - application entry point and cluster logic
- `package.json` - project metadata and scripts
