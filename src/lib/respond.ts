
/*
* Convert into a text response
*/
export function respond(data: unknown): { content: Array<{ type: 'text'; text: string }> } {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(data)
      },
    ],
  }
}
