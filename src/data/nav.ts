// Site navigation, shared by the header and the section sub-nav / pager.
import { getCollection } from "astro:content";

export type NavLink = [label: string, href: string];
export interface NavSection {
  key: string;
  label: string;
  href: string;
  items?: NavLink[];
}

export async function getNav(): Promise<NavSection[]> {
  const science = (await getCollection("science")).sort(
    (a, b) => a.data.order - b.data.order,
  );
  return [
    {
      key: "about",
      label: "About",
      href: "/about/",
      items: [
        ["Overview", "/about/"],
        ["Timeline", "/about/timeline/"],
        ["Telescope and camera", "/about/telescope-and-camera/"],
        ["Partners", "/about/partners/"],
        ["Team", "/about/team/"],
        ["Acknowledgements and citing", "/about/acknowledgements/"],
        ["2025 Team Meeting", "/ls4-2025-team-meeting/"],
      ],
    },
    {
      key: "science",
      label: "Science",
      href: "/science/",
      items: science.map((g) => [g.data.title, `/science/${g.id}/`] as NavLink),
    },
    {
      key: "survey",
      label: "Survey",
      href: "/survey/",
      items: [
        ["Overview", "/survey/"],
        ["Public survey", "/survey/public-survey/"],
        ["Partnership survey", "/survey/partnership-survey/"],
        ["LS4 and Rubin", "/survey/rubin-synergy/"],
      ],
    },
    {
      key: "data",
      label: "For astronomers",
      href: "/data/",
      items: [
        ["Overview", "/data/"],
        ["Pipeline and alerts", "/data/pipeline/"],
      ],
    },
    { key: "publications", label: "Publications", href: "/publications/" },
    { key: "news", label: "News", href: "/news/" },
  ];
}

/** The nav section a path belongs to, or undefined (search, 404, ...). */
export function sectionOf(nav: NavSection[], path: string) {
  return nav.find((s) => path === s.href || path.startsWith(s.href));
}
