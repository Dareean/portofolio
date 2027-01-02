import { ifest_kickoff, ifest_roadshow, ifest_puncak, ifest_pemateri, banua_landing, banua_daftar, banua_dashboard } from "@/components/case-study-images";
export type Chapter = { when: string; title: string; body: string; img?: string; imgAlt?: string };
export type Story = {
  id: string; kicker: string; title: string; role: string; year: string; status: string;
  lede: string; problem: string; myPart: string[]; outcome: string[];
  stats: { n: string; label: string }[]; chapters: Chapter[];
  links: { label: string; href: string }[]; heroImg: string; heroAlt: string;
};

/* Narasi ditulis ulang 2 Jan 2027 mengikuti struktur tulisan reel
   manusia pilihan user: mulai dari momen tengah lalu mundur, satu
   cerita samping yang nyata, sudut pandang abu-abu (yang belum beres
   disebut), akhir menggantung tanpa ceramah, pilihan detail spesifik.
   Fakta sama seperti versi sebelumnya, tidak ada yang dikarang. */

export const stories: Story[] = [
  {
    id: "ifest", kicker: "Case study · Festival & leadership",
    title: "I-FEST 2026 — Digital Symphony",
    role: "PIC / Project Lead, HMTI UNTAD", year: "2026", status: "Hari Puncak 3 Dec 2026",
    lede: "On 3 December the UNTAD auditorium was full and I was mostly watching other people run the day. That was the strange part. A year of my life had been this festival, and by peak day my job was to stay out of the way of the committee I had spent that year building.",
    problem: "It started with a simpler irritation. Informatics events at UNTAD mostly talk to informatics students. The schools around Palu, Sigi, and Donggala rarely get a session on keeping their own accounts and data safe, and deaf students almost never get invited into rooms like that at all. I wanted I-FEST to leave campus before it asked anyone to come to campus.",
    myPart: ["I led the committee for the whole year, which mostly meant keeping 18 roadshow points, five competition branches, and one peak day from colliding with each other", "Partners, speakers, venues, division leads. A lot of my year was other people's schedules", "I also directed the public website, because I did not want the only record of the year to be a report nobody opens"],
    outcome: ["18 roadshow points, each with its own documentation photos", "Arena Kompetisi Digital ran five branches: UI/UX Design, Competitive Programming, Digital Education Poster, Creative Video, Digital Business Plan", "3 Dec 2026: finals, a work expo, seminar, and talkshow in the UNTAD auditorium, hundreds of people through the day", "ifestuntad.my.id is still up, with the roadshow, peak day, committee, and partners on it"],
    stats: [{ n: "18", label: "roadshow points" }, { n: "5", label: "Arena branches" }, { n: "100s", label: "peak-day attendees" }, { n: "1 yr", label: "kick-off to peak day" }],
    chapters: [
      { when: "3 Dec 2026", title: "Peak day first, because that is how I remember it", body: "Finals in the morning, student work on expo tables, then a seminar and talkshow about young people in Palu facing AI disruption. Hundreds of participants, one auditorium, and me checking rundowns I had already checked. The day worked. I still notice the parts that only just worked.", img: ifest_puncak, imgAlt: "Peak day audience at Auditorium UNTAD" },
      { when: "Early 2026", title: "Rewind: one theme, one team", body: "Digital Symphony. Orchestrating global innovation for a sustainable future. Big words for a student festival, I know. What mattered to me was smaller: the year would be a sequence, not one loud day with nothing before it. Kick-off was where we agreed on that, and where I started learning how many people have to say yes before anything moves.", img: ifest_kickoff, imgAlt: "I-FEST 2026 kick-off" },
      { when: "Jul–Nov 2026", title: "The roadshow, including the day we planted trees", body: "Digital Symphony Tour went to 16 schools with digital literacy and cyber-safety material. Then it went sideways in a good way. At SDN Inpres 2 Kawatuna the session ended with planting trees. On 7 November we ran an inclusive Canva workshop for deaf friends, with sign-language interpreters in the room. That workshop is the one I would keep if I could only keep one agenda from the whole year.", img: ifest_roadshow, imgAlt: "Roadshow session at MAN 1 Palu" },
      { when: "Jul–Dec 2026", title: "Arena Kompetisi Digital", body: "Five branches, judged in public: UI/UX Design, Competitive Programming, Digital Education Poster, Creative Video, and Digital Business Plan. Student work usually dies in a drive folder after grading. Here it had finalists, an expo table, and strangers walking past it. Some of that work was better than work I have shipped myself. I am still fine with that." },
      { when: "After", title: "What is left standing", body: "The banners came down. The website did not. Roadshow points, peak day, the committee, the partners, all of it sits on ifestuntad.my.id where anyone can check it without asking me. Whether next year's committee keeps it alive is not my call anymore. That part I have to let go of.", img: ifest_pemateri, imgAlt: "Peak-day seminar speaker" },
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
    lede: "On the night of 22 December 2026 we demoed BanuaManu at Koperasi Saudara Unggas, and the farmers taught us about poultry while we taught them the dashboard. I remember that exchange more than the demo itself. It is also the part I cannot put in a feature list.",
    problem: "Layer farmers find coop problems by walking in. Temperature, humidity, ammonia, by the time a person notices, the birds have already been sitting in it. Tools exist, but most of them quietly assume a user who already enjoys technology. Our farmers did not ask for a dashboard. They asked, in effect, to stop guessing.",
    myPart: ["The beginner flow was mine: see the product with an example price clearly labelled, register yourself, answer one question about whether you already own a device, then pair it by QR or a one-time code. Nobody types an IP address. That was a rule, not a preference", "I built the web app and agreed the device-integration contract with the IoT side of Tim Kasubi", "I stood in the cooperative on demo night and explained it to the people it was built for, which is a different skill from shipping it"],
    outcome: ["banuamanu.id is live, with self-registration and QR / one-time-code device pairing", "A coop device reports telemetry online to the dashboard", "22 Dec 2026: socialisation and a live Smart Coop demonstration at Koperasi Saudara Unggas", "The honest part: the product is live, the field proof is still being gathered with farmers. I would rather write that than a bigger number"],
    stats: [{ n: "Live", label: "banuamanu.id" }, { n: "QR", label: "device pairing" }, { n: "22 Dec", label: "farmer demo night" }, { n: "2-way", label: "learning with farmers" }],
    chapters: [
      { when: "22 Dec 2026", title: "Demo night, told backwards", body: "We came to show a smart coop. The farmers showed us a real one. While the dashboard was on screen, the conversation kept drifting to feed, birds, and what actually goes wrong in a coop at night. That drift was the useful part. A product for farmers that cannot survive farmers talking is just a screen.", img: banua_daftar, imgAlt: "BanuaManu device pairing screen" },
      { when: "2026", title: "Before any screen existed", body: "Tim Kasubi, in the SEED incubator, framed the problem with layer farmers and their cooperative first. I like building interfaces, so starting without one was uncomfortable. It was also why the flow ended up simple. The coop came before the dashboard, and the dashboard had to earn its place." },
      { when: "2026", title: "One question, then a QR code", body: "The landing page shows the product and an example price, labelled as an example. Register yourself. One question: do you already have a device? Then pairing by QR or one-time code. Every step we removed was a step where a first-time user could quietly give up and never tell us.", img: banua_landing, imgAlt: "BanuaManu landing page" },
      { when: "Dec 2026", title: "The device started talking", body: "Coop telemetry now reaches the dashboard through the API contract we built with the IoT team. The device reports online, readings show per coop. Small sentence, long road. What I still do not know is how it behaves across a full season in a working coop. Nobody on the team pretends otherwise.", img: banua_dashboard, imgAlt: "BanuaManu dashboard with connected device" },
    ],
    links: [{ label: "banuamanu.id", href: "https://banuamanu.id" }],
    heroImg: banua_dashboard, heroAlt: "BanuaManu dashboard",
  },
];
