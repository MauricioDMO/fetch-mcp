import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerFetchTool } from "./fetch";

export function registerTools(server: McpServer) {
  registerFetchTool(server)
}