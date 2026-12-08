import type { Guide } from "../content";

export const northernLights: Guide = {
  slug: "northern-lights-from-the-uk",
  title: "How to See the Northern Lights from the UK",
  description:
    "What causes the aurora, how often it reaches the UK, how to read the Met Office and AuroraWatch UK alerts, and how to catch it on your phone.",
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  draft: false,
  sources: [
    {
      label: "AuroraWatch UK (Lancaster University): Alert levels",
      href: "https://aurorawatch.lancs.ac.uk/alerts/",
    },
    {
      label: "Met Office: Space weather forecast",
      href: "https://weather.metoffice.gov.uk/specialist-forecasts/space-weather",
    },
    {
      label: "Met Office: What causes the Northern Lights?",
      href: "https://www.metoffice.gov.uk/blog/2025/what-causes-the-northern-lights",
    },
    {
      label: "British Geological Survey: Viewing the aurora",
      href: "https://geomag.bgs.ac.uk/education/viewing_aurora.html",
    },
    {
      label: "British Geological Survey: The May 2024 geomagnetic storm",
      href: "https://www.bgs.ac.uk/news/a-roaring-display/",
    },
    {
      label: "Royal Astronomical Society: Northern Lights put on a show across the UK (October 2024)",
      href: "https://ras.ac.uk/news-and-press/news/northern-lights-once-again-put-show-across-uk",
    },
    {
      label: "SIDC: Solar Cycle 25 reached its maximum in October 2024",
      href: "https://www.sidc.be/article/solar-cycle-25-reached-its-maximum-october-2024",
    },
    {
      label: "Met Office: The Northern Lights in January 2026",
      href: "https://www.metoffice.gov.uk/blog/2026/pictures-of-the-northern-lights-in-january-2026",
    },
    {
      label: "NOAA Space Weather Prediction Center: Tips on viewing the aurora",
      href: "https://www.spaceweather.gov/content/tips-viewing-aurora",
    },
    {
      label: "Royal Museums Greenwich: How to photograph the aurora",
      href: "https://www.rmg.co.uk/stories/topics/how-to-photograph-aurorae",
    },
  ],
  related: [
    { label: "Solar activity on our dashboard", href: "/" },
    { label: "Earth", href: "/planets/earth" },
  ],
  sections: [
    {
      heading: "Yes, you can see it from the UK",
      paragraphs: [
        "The UK sits south of the main aurora zone, the ring around the North Pole that passes over Norway, Iceland and Greenland. Even so, the Northern Lights reach us more often than many people think. The British Geological Survey suggests that, on average, you might see the aurora in the far north of Scotland every few months, and less often the further south you go.",
        "When the Sun is especially active, the lights can reach the whole country. In May 2024 an extreme geomagnetic storm put on a display seen across much of the UK, including southern England and even through the light pollution of London. A strong storm in October 2024 was photographed as far south as East Sussex, and another in January 2026 was seen from the Highlands to the south coast.",
      ],
    },
    {
      heading: "What causes the aurora",
      paragraphs: [
        "The Sun constantly streams charged particles into space, known as the solar wind. When that wind meets Earth's magnetic field in the right way, particles are channelled down towards the polar regions, where they collide with oxygen and nitrogen high in the atmosphere and make them glow.",
        "The biggest UK displays usually follow a coronal mass ejection, or CME: a huge cloud of solar material blasted out from the Sun. If one heads our way it can arrive anywhere from about 15 hours to several days later, and a strong one pushes the aurora much further south than usual. Fast streams of solar wind from 'coronal holes' on the Sun can also stir up activity. Our homepage [solar monitor](/) shows the latest solar flares; big flares often come with CMEs, though not every flare sends one towards Earth.",
        "The colours come from different gases. Green, the most common, is light from oxygen; a deep red, also from oxygen, appears higher up and is rarer; and purples and blues come from nitrogen.",
      ],
    },
    {
      heading: "How to read the alerts",
      paragraphs: [
        "Two free services do most of the work for UK skywatchers. The Met Office has run a 24-hour Space Weather Operations Centre since 2014, and its [space weather forecast](https://weather.metoffice.gov.uk/specialist-forecasts/space-weather) says when aurora might be visible and from where. [AuroraWatch UK](https://aurorawatch.lancs.ac.uk/alerts/), run by Lancaster University, uses magnetometers in the UK to measure what's actually happening and issues colour-coded alerts:",
      ],
      list: [
        "Green: no significant activity, so aurora is unlikely anywhere in the UK.",
        "Yellow: minor activity. Aurora may be visible by eye from Scotland, and by camera from Scotland, northern England and Northern Ireland.",
        "Amber: possible aurora. Likely to be visible by eye from Scotland, northern England and Northern Ireland, and in photos from anywhere in the UK.",
        "Red: aurora likely, by eye and camera, from anywhere in the UK.",
      ],
    },
    {
      heading: "The Kp index, and why forecasts aren't promises",
      paragraphs: [
        "Many apps quote the Kp index, a scale from 0 to 9 measuring disturbance in Earth's magnetic field. As a rough guide, a glow low on the northern horizon is possible from northern Scotland at around Kp 5; the rest of Scotland, northern England and Northern Ireland usually need Kp 6 or 7; and southern England generally needs Kp 8 or 9. AuroraWatch UK's readings, taken here in the UK, are often a better guide than the global Kp figure.",
        "Even a strong forecast is no guarantee. Whether a CME sets off a storm depends largely on the direction of its magnetic field, which can only be measured when it passes a spacecraft upstream of Earth, giving perhaps 15 to 60 minutes' notice. The practical advice is to sign up for alerts, keep an eye on the cloud forecast, and be ready to step outside at short notice.",
      ],
    },
    {
      heading: "Where and when to look",
      paragraphs: [
        "From the UK the aurora usually appears low in the northern sky, so what matters most is a dark spot with a clear, unobstructed view to the north, ideally on the coast or a hilltop, away from streetlights. Only the strongest storms bring it overhead.",
      ],
      list: [
        "The most active hours are usually around 10pm to 2am.",
        "Geomagnetic storms are more common around the equinoxes, in March and April and in September and October.",
        "A bright Moon washes out faint displays, and even thin cloud can hide one.",
        "Midsummer is the hardest time: the aurora only shows in darkness, and UK nights in June and July, especially in Scotland, never get fully dark.",
      ],
    },
    {
      heading: "Why your phone sees more than you do",
      paragraphs: [
        "Many people are surprised that the aurora looks grey or white to their eyes, while their phone shows vivid green and pink. In the dark our eyes rely on rod cells, which don't detect colour, whereas a camera collects light over a longer exposure and records the colour that's really there.",
        "To get the best photos, switch your phone to night mode, rest it on a wall or a small tripod so it stays perfectly still, and point it north even if you can't see much by eye. With a dedicated camera, Royal Museums Greenwich suggests starting at around 15 seconds, ISO 800 and f/2.8, with the focus set just short of infinity. And give your own eyes 20 minutes or more in the dark, without looking at a bright screen, to see as much as possible.",
      ],
    },
    {
      heading: "Common myths",
      paragraphs: [
        "A few misunderstandings stop people seeing the lights:",
      ],
      list: [
        "\"You have to go to the Arctic.\" Northern Scotland sees the aurora every few months, and strong storms reach the south coast.",
        "\"It will look like the photos.\" Faint displays often look pale to the eye; the camera reveals the colour.",
        "\"Solar maximum has passed, so it's over.\" Solar Cycle 25 peaked in October 2024, but strong storms still happen in the years after a peak, as January 2026 showed.",
        "\"Look straight up.\" From the UK, look north and low unless a storm is exceptionally strong.",
        "\"A storm forecast means a guaranteed show.\" It depends on conditions that can only be confirmed an hour or less ahead, and on clear skies.",
      ],
    },
  ],
};
