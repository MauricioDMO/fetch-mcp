#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js"
import { registerTools } from "@/tools/register"

// Creating MCP server
const server = new McpServer({
  name: "Fetch MCP Server",
  version: "0.1.0"
})

// Registering tools
registerTools(server)

// Starting server
async function main() {
  const transport = new StdioServerTransport()
  await server.connect(transport)

  // NOTE: use stderr for logs (not stdout)
  console.error("MCP server ready (stdio)")
}

main().catch((err) => {
  console.error("Fatal:", err)
  process.exit(1)
})
