import { renderToStaticMarkup } from "react-dom/server"
import { PAGES } from "./pages"
import { Whole } from "./whole"

/** The markup of every page, for the plain-text copies. Used only by plain.ts at build time. */
export const render = () =>
    Object.entries(PAGES).map(([path, { view: View }]) => ({
        path,
        markup: renderToStaticMarkup(
            <Whole value={true}>
                <View />
            </Whole>
        ),
    }))
