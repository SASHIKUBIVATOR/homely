import createMiddleware from "next-intl/middleware"
import { locales } from "./src/app/i18n"

const defaultLocale = "ru"

export default createMiddleware({
  locales,
  defaultLocale
})

export const config = {
  matcher: ["/((?!_next|icons|api|public|design.png).*)"]
}
