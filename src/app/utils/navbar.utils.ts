export const navigation = [
  {
    id: 0,
    name: "HOME",
    href: "/",
  },
  {
    id: 1,
    name: "PLANETS",
    href: "/planets",
  },
  {
    id: 2,
    name: "CREW",
    href: "/crew",
  },
  {
    id: 3,
    name: "LAUNCH",
    href: "/launch",
  },
  {
    id: 4,
    name: "NEWS",
    href: "/news",
  },
  {
    id: 5,
    name: "AGENCIES",
    href: "/agencies",
  },
  {
    id: 6,
    name: "STATIONS",
    href: "/stations",
  },
  {
    id: 7,
    name: "GUIDES",
    href: "/guides",
  },
];

// GUIDES only shows once a guide is published. layout.tsx works that out on
// the server and passes the flag down, so the guide text itself never ends
// up in the client bundle.
export const getNavigation = (showGuides: boolean) =>
  showGuides ? navigation : navigation.filter((item) => item.href !== "/guides");