export const EMAIL = "compilage.dev@gmail.com"
export const YOUTUBE = "https://www.youtube.com/@compilage"
export const GITHUB = "https://github.com/compilage"
export const BYNOX = "https://bynox.compilage.com"
export const PLAY_APP = "https://play.google.com/store/apps/details?id=com.satya.bpm"
export const PLAY_DEV = "https://play.google.com/store/apps/developer?id=Compilage"

export const mailto = (subject: string, body = "") =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body && `&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`}`
