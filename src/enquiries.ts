export const KINDS = ["Website", "Android app", "Both"] as const
export type Enquiry = { kind: string; message: string; name: string; email: string }

const KEY = "compilage-enquiries"

/**
 * Saves an enquiry in this browser only; Compilage does not receive it.
 * To use Supabase, replace the body with an insert into `enquiries`. That table
 * has name, email and message, and needs a `kind` column. Then update the
 * wording in src/pages/Start.tsx that says the query is only saved here.
 */
export async function saveEnquiry(enquiry: Enquiry): Promise<void> {
    let saved: unknown
    try {
        saved = JSON.parse(localStorage.getItem(KEY) ?? "[]")
    } catch {
        saved = []
    }
    const row = { id: crypto.randomUUID?.() ?? String(Date.now()), created_at: new Date().toISOString(), ...enquiry }
    localStorage.setItem(KEY, JSON.stringify([...(Array.isArray(saved) ? saved : []), row]))
}
