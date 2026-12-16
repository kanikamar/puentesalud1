import { notFound } from "next/navigation";

/** Any unknown path under a locale renders the localized 404 page (with site navigation). */
export default function CatchAll() {
  notFound();
}
