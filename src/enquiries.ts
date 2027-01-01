export const KINDS = ["Website", "Android app", "Both"] as const
export type Enquiry = { kind: string; message: string; name: string; email: string }

const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/**
 * Adds a row to the Supabase `enquiries` table. Throws if it is not saved.
 * The key is public. Row Level Security lets it add rows but not read them, so
 * this must not ask for the new row back.
 */
export async function sendEnquiry({ kind, message, name, email }: Enquiry): Promise<void> {
    if (!URL || !KEY) throw new Error("VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not set")
    const reply = await fetch(`${URL.replace(/\/$/, "")}/rest/v1/enquiries`, {
        method: "POST",
        headers: { apikey: KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ kind, message, name, email }),
        signal: AbortSignal.timeout(20000),
    })
    if (!reply.ok) throw new Error(`Supabase replied ${reply.status}: ${await reply.text()}`)
}
