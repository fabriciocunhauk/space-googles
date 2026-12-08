import type { Guide } from "../content";

export const launchDelays: Guide = {
  slug: "why-rocket-launches-get-delayed",
  title: "Why Rocket Launches Get Delayed: Launch Windows, Scrubs and Static Fires",
  description:
    "Launch dates slip all the time, and it's rarely a sign that something is wrong. What launch windows, scrubs, holds and static fire tests really mean.",
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  draft: false,
  sources: [
    {
      label: "NASA: Lightning launch commit criteria (NASA-STD-4010A, PDF)",
      href: "https://standards.nasa.gov/sites/default/files/standards/NASA/A/0/NASA-STD-4010A-Approved.pdf",
    },
    {
      label: "NASA: Curiosity's launch windows",
      href: "https://mars.nasa.gov/msl/timeline/launch/launch-windows/",
    },
    {
      label: "NASA: Artemis I wet dress rehearsal update (April 2022)",
      href: "https://www.nasa.gov/blogs/artemis/2022/04/14/artemis-i-wdr-update-third-test-attempt-concluded",
    },
    {
      label: "NASA: Artemis I mission",
      href: "https://www.nasa.gov/mission/artemis-i/",
    },
    {
      label: "Space.com: RFA One first stage explodes during test at SaxaVord",
      href: "https://www.space.com/rocket-factory-augsburg-explosion-saxavord-spaceport",
    },
    {
      label: "Civil Aviation Authority: UK's first vertical launch approved",
      href: "https://www.caa.co.uk/newsroom/news/uks-first-vertical-launch-approved-by-civil-aviation-authority/",
    },
  ],
  related: [
    { label: "Upcoming launches", href: "/launch" },
    { label: "Who's in orbit now", href: "/crew" },
  ],
  sections: [
    {
      heading: "A launch date is a target, not a promise",
      paragraphs: [
        "If you follow rocket launches, you'll notice that dates move constantly. A launch listed for Tuesday happens on Thursday; a mission due in March flies in June. It's easy to read that as trouble, but most delays are routine: the result of a system built to call off a launch at the first sign that something isn't right.",
        "Launch providers often publish dates as \"NET\", short for \"no earlier than\", a deliberate hint that the date can only move one way. This guide explains the main reasons why, so the next time a countdown stops at T-minus 40 seconds you'll know what's going on.",
      ],
    },
    {
      heading: "Launch windows: why timing is everything",
      paragraphs: [
        "A rocket can't simply launch whenever it's ready. It has to leave at a moment when Earth's rotation carries the launch pad into the right position for the orbit it's aiming for. That period is called the launch window.",
        "Some windows are generous: a satellite heading to a high orbit might have a window lasting a couple of hours. Others are instantaneous. Missions that need to meet the International Space Station often have a single moment in which to launch, because Earth's rotation carries the launch site under the plane of the station's orbit only briefly each day. Miss it by a few seconds and the attempt is over until the next opportunity, usually a day or more later.",
        "Missions to other planets have the rarest windows of all. Earth and Mars line up favourably only about once every 26 months, so a Mars mission that misses its window can face a wait of more than two years. That's exactly what happened to NASA's Curiosity rover, which missed its 2009 window and launched 26 months later, in 2011.",
      ],
    },
    {
      heading: "Scrubs: calling it off for the day",
      paragraphs: [
        "When a launch attempt is abandoned and moved to another day, it's called a scrub. The most common causes are:",
      ],
      list: [
        "Weather at the launch site: thick cloud, lightning nearby or strong ground winds. Rockets have strict rules about flying through certain clouds, because a rocket climbing through a charged cloud can trigger a lightning strike.",
        "Upper-level winds. Even on a clear day, strong winds high in the atmosphere can put too much stress on a rocket as it punches through them.",
        "Weather far from the pad. Reusable boosters often land on drone ships at sea, so rough water in the landing zone can stop a launch even when the sky over the pad is perfect.",
        "A technical reading out of limits: a sensor, a valve or a piece of ground equipment behaving unexpectedly. Engineers would rather stand down and check than risk the vehicle.",
        "A \"fouled range\": a boat or aircraft straying into the restricted area under the rocket's flight path.",
      ],
    },
    {
      heading: "Why a scrub is a good sign",
      paragraphs: [
        "A scrub can feel like an anticlimax, but it's the system working as designed. Launch rules are agreed long before launch day, so nobody has to make a risky judgement call with the clock ticking. When the limits are crossed, the answer is already written down: stop, fix, try again.",
      ],
    },
    {
      heading: "Holds and recycles",
      paragraphs: [
        "Not every pause is a scrub. Countdowns include planned holds, built-in pauses at set points that give the team time to catch up on checks. An unplanned hold happens when something needs a closer look: the clock stops, engineers investigate, and if the issue is resolved the countdown resumes.",
        "If the window is long enough, a team may \"recycle\": wind the clock back to an earlier point and try again later the same day. With an instantaneous window there's no time for that, which is why missions to the space station are more likely to slip by a full day.",
      ],
    },
    {
      heading: "Static fires and dress rehearsals",
      paragraphs: [
        "Some of the biggest schedule changes happen before a rocket ever reaches launch day. A static fire is a test in which the rocket is fuelled and its engines are ignited, usually for a few seconds, while it stays clamped to the pad. It's the closest thing to a real launch without leaving the ground, and it catches problems with engines, plumbing and ground equipment while they can still be fixed.",
        "A wet dress rehearsal runs through the full countdown and fuelling process but stops short of igniting the engines. NASA's Space Launch System, the rocket behind the Artemis Moon missions, needed four attempts at its wet dress rehearsal in spring 2022. A hydrogen leak, a faulty valve and problems with ground equipment sent it back to its hangar for repairs, and after further leaks on launch day its first flight slipped to 16 November 2022.",
        "Tests like these can be dramatic. In August 2024, the first stage of Rocket Factory Augsburg's RFA One rocket was destroyed by a fire and explosion during an engine test at SaxaVord Spaceport in Shetland. It was a setback for a company aiming to make the first vertical launch to orbit from UK soil, but exactly the kind of failure engineers would far rather find on the ground than in flight. At the time of writing, RFA expects its first launch in 2027.",
      ],
    },
    {
      heading: "How to read a launch schedule",
      paragraphs: [
        "With all this in mind, a launch schedule is best read as a forecast. Dates more than a few weeks out are rough targets; dates in the final week are firmer, and the time of day usually reflects the launch window. When a mission's date changes, it's normally for one of the reasons above.",
        "Our [launch schedule](/launch) refreshes every 30 minutes from Launch Library 2, so slips and new dates show up soon after providers announce them. If a launch you're watching moves, don't worry: short slips of a day or two are the most common kind.",
      ],
    },
  ],
};
