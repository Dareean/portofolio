import { ifest_kickoff, ifest_roadshow, ifest_puncak, ifest_pemateri, banua_landing, banua_daftar, banua_dashboard } from "@/components/case-study-images";
export type Chapter = { when: string; title: string; body: string; img?: string; imgAlt?: string };
export type Story = {
  id: string; kicker: string; title: string; role: string; year: string; status: string;
  lede: string; problem: string; myPart: string[]; outcome: string[];
  stats: { n: string; label: string }[]; chapters: Chapter[];
  links: { label: string; href: string }[]; heroImg: string; heroAlt: string;
};

export const stories: Story[] = [
  {
    id: "ifest", kicker: "Case study · Festival & leadership",
    title: "I-FEST 2026 — Digital Symphony",
    role: "PIC / Project Lead, HMTI UNTAD", year: "2026", status: "Completed · Hari Puncak 3 Dec 2026",
    lede: "A year-long informatics festival I led end to end: school roadshows, an inclusive workshop, a five-branch digital competition arena, and one peak day that filled the UNTAD auditorium.",
    problem: "Informatics events often stay inside campus. Schools around Palu, Sigi, and Donggala — including deaf students — rarely get hands-on digital literacy and cyber-safety sessions, and student work rarely meets a public stage.",
    myPart: ["Led the committee and the year-long agenda, from kick-off to peak day", "Coordinated partners, speakers, venues, and division leads", "Directed the public website as the festival's living archive"],
    outcome: ["18 roadshow points reached, documented with real photos per visit", "Arena Kompetisi Digital ran across five branches", "Peak day: finals, work expo, seminar, and talkshow with hundreds attending", "ifestuntad.my.id stays live as public evidence of the whole year"],
    stats: [{ n: "18", label: "roadshow points" }, { n: "5", label: "Arena branches" }, { n: "100s", label: "peak-day attendees" }, { n: "1 yr", label: "kick-off to peak day" }],
    chapters: [
      { when: "Early 2026", title: "Kick-off: one theme, one team", body: "Digital Symphony — orchestrating global innovation for a sustainable future. The year was planned as a sequence, not a single event day.", img: ifest_kickoff, imgAlt: "I-FEST 2026 kick-off" },
      { when: "Jul–Nov 2026", title: "Roadshow: Digital Symphony Tour", body: "Digital literacy and cyber safety taken to 16 schools, SDN Inpres 2 Kawatuna with tree planting, and an inclusive Canva workshop for deaf friends with sign-language interpreters.", img: ifest_roadshow, imgAlt: "Roadshow session at MAN 1 Palu" },
      { when: "Jul–Dec 2026", title: "Arena Kompetisi Digital", body: "Five branches — UI/UX Design, Competitive Programming, Digital Education Poster, Creative Video, and Digital Business Plan — giving student work a judged public stage." },
      { when: "3 Dec 2026", title: "Hari Puncak at Auditorium UNTAD", body: "Finals, a work expo, seminar, and talkshow on young people in Palu facing AI disruption — hundreds of participants in one full day.", img: ifest_puncak, imgAlt: "Peak day audience at Auditorium UNTAD" },
      { when: "After", title: "The website as evidence", body: "Roadshow, peak day, committee, and partners documented on ifestuntad.my.id, so the results stay checkable after the banners come down.", img: ifest_pemateri, imgAlt: "Peak-day seminar speaker" },
    ],
    links: [
      { label: "ifestuntad.my.id", href: "https://ifestuntad.my.id/" },
      { label: "Roadshow evidence", href: "https://ifestuntad.my.id/roadshow" },
      { label: "Hari Puncak", href: "https://ifestuntad.my.id/hari-puncak" },
      { label: "Committee", href: "https://ifestuntad.my.id/panitia" },
    ],
    heroImg: ifest_puncak, heroAlt: "I-FEST 2026 peak day at Auditorium UNTAD",
  },
  {
    id: "banuamanu", kicker: "Case study · IoT product for farmers",
    title: "BanuaManu — Smart Coop",
    role: "Co-builder, web & product flow · Tim Kasubi (SEED)", year: "2026", status: "Live at banuamanu.id · still developing",
    lede: "A smart-coop system for layer-hen farmers: coop conditions monitored from a phone, built with the farmers who would actually use it — not just for them.",
    problem: "Layer farmers check coops by walking in, again and again. Temperature, humidity, and ammonia problems are found late, and existing tools assume users who are already comfortable with technology.",
    myPart: ["Designed the beginner flow: see the product, register yourself, connect a device by QR / one-time code — never typing an IP address", "Built the web app and the device-integration contract with the IoT team", "Demoed it with farmers at their cooperative and learned poultry farming back from them"],
    outcome: ["banuamanu.id live with self-registration and device pairing", "Coop device telemetry reporting online to the dashboard", "Socialisation and live Smart Coop demonstration held 22 Dec 2026 at Koperasi Saudara Unggas", "Honest status: product live, field proof still being gathered with farmers"],
    stats: [{ n: "Live", label: "banuamanu.id" }, { n: "QR", label: "device pairing" }, { n: "22 Dec", label: "farmer demo night" }, { n: "2-way", label: "learning with farmers" }],
    chapters: [
      { when: "2026", title: "Start from the coop, not the dashboard", body: "Tim Kasubi in the SEED incubator: the problem was framed with layer farmers and their cooperative before any screen was drawn." },
      { when: "2026", title: "A flow a first-timer can finish", body: "Landing shows the product and example price, then one question — do you already have a device? — then pairing by QR or one-time code.", img: banua_landing, imgAlt: "BanuaManu landing page" },
      { when: "Dec 2026", title: "Device talks to the web", body: "Coop telemetry reaches the dashboard through the API contract built with the IoT team; the device reports online and its readings are visible per coop.", img: banua_dashboard, imgAlt: "BanuaManu dashboard with connected device" },
      { when: "22 Dec 2026", title: "Demo night at the cooperative", body: "Socialisation and demonstration at Koperasi Saudara Unggas — farmers learned BanuaManu, and the team learned poultry farming. Both directions counted.", img: banua_daftar, imgAlt: "BanuaManu device pairing screen" },
    ],
    links: [{ label: "banuamanu.id", href: "https://banuamanu.id" }],
    heroImg: banua_dashboard, heroAlt: "BanuaManu dashboard",
  },
];
