import type { Guide } from "../content";

export const starlinkTrains: Guide = {
  slug: "starlink-trains-explained",
  title: "Starlink Trains Explained: What's That Line of Lights in the Sky?",
  description:
    "Why a string of moving lights sometimes crosses the sky, why it's brightest just after a launch, how to predict one from the UK, and why astronomers are concerned.",
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  draft: false,
  sources: [
    {
      label: "Heavens-Above: Starlink passes for all objects from a launch",
      href: "https://www.heavens-above.com/StarlinkLaunchPasses.aspx",
    },
    {
      label: "Find Starlink: Starlink visibility predictions",
      href: "https://findstarlink.com/",
    },
    {
      label: "SpaceX: Starlink constellation altitudes",
      href: "https://space-safety.starlink.com/docs/space-safety-articles/constellation_altitudes",
    },
    {
      label: "SpaceX: Brightness mitigation for Gen2 Starlink satellites (PDF)",
      href: "https://starlink.com/public-files/Gen2StarlinkSatellites.pdf",
    },
    {
      label: "arXiv study: Brightness of Starlink satellites during orbit raising",
      href: "https://arxiv.org/abs/2405.12007",
    },
    {
      label: "Royal Astronomical Society: Statement on the Starlink constellation",
      href: "https://ras.ac.uk/news-and-press/news/ras-statement-starlink-satellite-constellation",
    },
    {
      label: "ASTRON: Starlink satellites leak radio signals",
      href: "https://www.astron.nl/starlink-satellites",
    },
    {
      label: "NOIRLab: IAU Centre for the Protection of the Dark and Quiet Sky",
      href: "https://noirlab.edu/public/news/noirlab2206",
    },
    {
      label: "arXiv study: Pilot reports of a Starlink train over the Pacific (2022)",
      href: "https://arxiv.org/abs/2403.08155",
    },
    {
      label: "Jonathan McDowell: Starlink statistics",
      href: "https://planet4589.org/space/con/star/stats.html",
    },
  ],
  related: [
    { label: "Upcoming launches", href: "/launch" },
    { label: "Track the ISS live", href: "/crew" },
  ],
  sections: [
    {
      heading: "That line of lights",
      paragraphs: [
        "Every so often someone in the UK looks up after dark and sees something that seems impossible: a string of evenly spaced lights gliding silently across the sky in single file, one after another. It's one of the most common reasons people report UFOs, and in 2022 even airline pilots over the Pacific reported one as an unidentified object.",
        "What they've almost certainly seen is a Starlink train: a batch of SpaceX's internet satellites, launched together and still travelling in a line a few days after reaching orbit. Other companies are now launching large constellations too, so not every train is Starlink, but the explanation is the same.",
      ],
    },
    {
      heading: "Why they travel in a line",
      paragraphs: [
        "SpaceX launches Starlink satellites in batches of dozens on a single rocket. They're released together, at the same height and speed, so for a while they follow each other around the planet like carriages on a train.",
        "They're deliberately released quite low, just a couple of hundred kilometres up, so that any satellite that fails its checks falls back and burns up in the atmosphere quickly instead of becoming long-lived space junk. Within days the healthy satellites start firing their thrusters to climb towards their working orbits, roughly 350 to 500 km up depending on the type. As each one climbs at its own pace, the train stretches out and breaks up.",
      ],
    },
    {
      heading: "Why trains are brightest just after a launch",
      paragraphs: [
        "A fresh train is far brighter than the same satellites a few weeks later, for three reasons. They're lower and therefore closer to you; they're bunched together; and during orbit-raising they aren't yet flying in the attitude SpaceX uses to keep them dim. One study measured the current generation at an average magnitude of about 2.7 while they were still low, easily visible to the naked eye, compared with about 6.5, close to the limit of human vision, once they'd climbed higher.",
        "SpaceX itself says the satellites may be somewhat bright at first, especially while raising their orbits. The practical upshot is that a train is usually only spectacular for the first few days after a launch.",
      ],
    },
    {
      heading: "When you can see one",
      paragraphs: [
        "Like the [International Space Station](/guides/how-to-see-the-iss-from-the-uk), Starlink satellites have no lights of their own. You see them because they reflect sunlight, so they show up shortly after sunset or before sunrise, when they're still lit by the Sun but your sky is dark. They circle the Earth roughly every 90 minutes, so you may get more than one pass in an evening.",
        "In the UK, summer nights make a difference. Around midsummer the Sun never sinks far below the horizon, so satellites can stay sunlit through the whole night. Not every train passes over the UK, though, as it depends on the orbit that particular batch was launched into. You'll need a clear sky, but no telescope or binoculars.",
      ],
    },
    {
      heading: "How to predict a Starlink train",
      paragraphs: [
        "Two free websites predict passes for your location:",
      ],
      list: [
        "[Heavens-Above](https://www.heavens-above.com/StarlinkLaunchPasses.aspx) lets you pick a recent launch and your location, then lists when each satellite will be visible, how bright it will be, and where it will appear, peak and disappear.",
        "[Find Starlink](https://findstarlink.com/), a fan-made site not run by SpaceX, rates upcoming morning and evening passes as good, average or poor. Its times can be out by around ten minutes, because the satellites change their orbits without notice, so get outside a little early.",
        "Our [launch schedule](/launch) lists upcoming Starlink missions, so you know when a fresh train is on its way.",
      ],
    },
    {
      heading: "Why astronomers are concerned",
      paragraphs: [
        "There are now more than 10,000 Starlink satellites in orbit, and the number keeps rising. As early as 2019 the Royal Astronomical Society warned that large constellations could make it much harder to take images of the sky without satellite streaks cutting across them. Radio astronomers have a separate worry: in 2024, a study using the LOFAR radio telescope found that current Starlink satellites leak unintended radio noise up to 32 times stronger than earlier models.",
        "SpaceX has worked to reduce the problem. It tried a darker coating, then sun visors, and now uses a mirror-like film that reflects sunlight away from Earth along with very dark paint, and it turns the solar panels away from the ground around dusk and dawn. Independent measurements show the current satellites are dimmer than the first generation despite being larger, but astronomers say they still affect observations, and in 2022 the International Astronomical Union set up a centre dedicated to protecting dark and radio-quiet skies.",
      ],
    },
  ],
};
