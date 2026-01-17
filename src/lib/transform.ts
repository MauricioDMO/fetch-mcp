export async function transformData(callback: () => Promise<string>) {
  try {
    return await callback()
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return `Error during transformation: ${message}`
  }
}
