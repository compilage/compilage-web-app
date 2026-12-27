import { createContext, useContext, type AnchorHTMLAttributes, type MouseEvent } from "react"

export const NavContext = createContext<{ path: string; go: (to: string) => void }>({ path: "/", go: () => {} })
export const useNav = () => useContext(NavContext)

export const clean = (p: string) => p.replace(/\.html$/, "").replace(/\/index$/, "/").replace(/(.)\/$/, "$1") || "/"

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

export function Link({ to, onClick, ...rest }: Props) {
    const { go } = useNav()
    const click = (e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e)
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        go(to)
    }
    return <a href={to} onClick={click} {...rest} />
}

/** For links to a section of the same page. A plain hash link would trigger the page transition. */
export const jump = (id: string, reduced: boolean) => (e: MouseEvent) => {
    e.preventDefault()
    const section = document.getElementById(id)!
    section.scrollIntoView({ behavior: reduced ? "auto" : "smooth" })
    section.querySelector<HTMLElement>("[tabindex]")!.focus({ preventScroll: true })
}
