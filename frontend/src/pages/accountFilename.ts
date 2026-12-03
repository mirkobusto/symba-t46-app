/** symba-account-export-YYYY-MM-DD.json, the date in UTC like the server's own name
 * for the file (the browser cannot always read the server's header). */
export function accountExportFilename(today = new Date()): string {
  return `symba-account-export-${today.toISOString().slice(0, 10)}.json`
}
