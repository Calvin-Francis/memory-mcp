import { sendLogMessage } from './logger.js';

export function formatToolResponse(id, output) {
  return {
    jsonrpc: "2.0",
    id,
    result: {
      content: [{ type: "text", text: JSON.stringify(output, null, 2) }]
    }
  };
}

export function formatErrorResponse(id, code, message) {
  return {
    jsonrpc: "2.0",
    id,
    error: {
      code,
      message
    }
  };
}

export function sendResponse(response) {
  process.stdout.write(JSON.stringify(response) + '\n');
}
