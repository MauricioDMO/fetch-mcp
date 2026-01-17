import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { fetchSchema, fetchUrl } from "./tool";

export function registerFetchTool(server: McpServer) {
  server.registerTool(
    'fetch',
    {
      description: "Fetch data from a URL using HTTP methods",
      inputSchema: fetchSchema,
    },
    fetchUrl
  );
}