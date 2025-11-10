# Coding Agent

An autonomous AI-powered coding agent that uses OpenAI's GPT-4o-mini to execute shell commands and build applications based on natural language task descriptions.

## Overview

This agent operates through a reasoning loop where it receives tasks, thinks through solutions step-by-step, and executes shell commands to accomplish objectives. It includes safety features to prevent execution of dangerous commands.

## Features

- Autonomous task execution through shell commands
- JSON-based structured reasoning and action format
- Command blacklist for system safety
- Conversation history tracking for context retention
- Auto-reload development mode

## Project Structure

```
coding_agent/
├── index.js                  # Main agent loop
├── prompts/
│   └── system-prompt.js      # Agent instructions and response format
├── tools/
│   ├── check-blacklisted-commands.js    # Command safety validation
│   └── execute-command.js               # Shell command execution
└── package.json
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file with your OpenAI API key:

```
OPENAI_API_KEY=your_api_key_here
```

## Usage

Run the agent with auto-reload:

```bash
npm run dev
```

Or run directly:

```bash
node index.js
```

Modify the task in `index.js` (line 13-14) to specify what you want the agent to build.

## How It Works

1. Agent receives a task description
2. Uses GPT-4o-mini to reason about next steps
3. Generates JSON responses with thought process and actions
4. Executes shell commands (after safety checks)
5. Receives command output and continues until task completion

## Response Format

The agent responds in structured JSON:

```json
{
  "thought": "reasoning about what to do next",
  "action": "command | done",
  "command": "shell command to execute",
  "message": "completion message"
}
```

## Safety

The agent includes command blacklisting to prevent execution of destructive operations like recursive file deletion on system directories.

## Dependencies

- `openai` - OpenAI API client
- `dotenv` - Environment variable management

## Requirements

- Node.js (ES modules supported)
- OpenAI API key
