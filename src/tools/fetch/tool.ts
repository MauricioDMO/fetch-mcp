import { respond } from "@/lib/respond";
import { transformData } from "@/lib/transform";
import type { ToolCallback } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export const fetchSchema = z.object({
  url: z.url().describe("The URL to fetch data from"),
  method: z.enum(["GET", "POST", "PUT", "DELETE"]).default("GET").describe("HTTP method to use"),
  headers: z.record(z.string(), z.string()).optional().describe("Optional HTTP headers"),
  body: z.string().optional().describe("Optional body for POST/PUT requests")
})

export const fetchUrl: ToolCallback<typeof fetchSchema> = async ({
  url,
  method,
  headers,
  body,
}) => {
  try {
    const response = await fetch(url, {
      method,
      headers,
      body,
    });

    const responseInfo = {
      ok: response.ok,
      status: response.status,
      statusText: response.statusText,
      url: response.url,
      redirected: response.redirected,
      headers: Object.fromEntries(response.headers.entries()),
    };


    const contentType = response.headers.get("content-type") || ""

    if (contentType.includes("application/json")) {
      const transformed = await transformData(async () => {
        const data = await response.json()
        return JSON.stringify(data)
      })

      return respond({
        response: responseInfo,
        body: transformed
      })
    }

    if (contentType.includes("text/")) {
      const transformed = await transformData(async () => await response.text())

      return respond({
        response: responseInfo,
        body: transformed
      })
    }

    if (contentType.includes("image/")) {
      const size = response.headers.get("content-length") || "unknown"

      return respond({
        response: responseInfo,
        body: `Fetched an image with content type: ${contentType} and size: ${size} bytes.`
      })
    }

    if (contentType.includes("application/pdf")) {
      const size = response.headers.get("content-length") || "unknown"

      return respond({
        response: responseInfo,
        body: `Fetched a PDF document with size: ${size} bytes.`
      })
    }

    return respond({
      response: responseInfo,
      body: `Fetched resource with unsupported content type: ${contentType}`
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)

    return respond({ error: message, response: null })
  }
}
