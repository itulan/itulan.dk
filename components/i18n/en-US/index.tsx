// adding new keys to i18n is just as easy as adding them here
//
// please try and keep them sorted alphabetically

import links from "@/config/links";

import SponsorPdf from "@assets/docs/ITU-LAN-sponsor-folder-S20.pdf?url"; // we want href url
import sponsors from "./sponsors";

const address = {
  location: "Rued Langgaards Vej 7",
  name: "ITU LAN",
  partOf: "part of",
  studentCouncil: "Student Council of IT University of Copenhagen",
  itu: "IT University of Copenhagen",
  zipCode: "2300, København S",
};

export default {
  meta: {
    name: "English",
  },
  common: {
    buttons: {
      close: "Close",
    },
    tournaments: [
      {
        title: "Commit Con",
        url: "",
        day: "saturday",
        startTime: "14.00",
        duration: "~3h",
        location: "2A20*",
        platform: "IRL",
        description: (
          <p>
            Do you want to feel a sense of accomplishment from your gaming
            knowledge? Well then you should stop by CommIT Con’s quiz at ITU
            LAN! The quiz will be about guessing the video games based on a
            screenshot from the game. All you need to participate is a device
            with internet connection and to physically show up on 24/10/26 at
            14:00 in 2A20!
            <br />
            <br />
            Do not know who CommIT Con is? We are a student organization that
            hosts an event celebrating pop-culture at ITU. If you want to know
            more then why not stop by and talk to us? We hope to see you!
          </p>
        ),
        logoPath: "",
      },
      /* {
        title: "",
        url: "",
        day: "",
        startTime: "",
        duration: "",
        location: "",
        platform: " ",
        description: <p></p>,
        logoPath: "",
      }, */
    ],
    tournamentDays: ["friday", "saturday"],
    sponsors,
  },
  errors: {
    notFound: {
      panda: "Animated git of a panda destroying a computer",
      text: "Oh snap! You ran into panda! QUICK - run away before he wrecks your HP!",
      title: "404",
    },
    unknown: {
      title: "Error Error!",
      text: "Uh oh! Something bad happened :C — Perchance try again later",
    },
  },
  layout: {
    navbar: {
      buyTickets: "Buy tickets",
      faq: "FAQ",
      gallery: "Gallery",
      partner: "Partner with us",
      schedule: "Schedule",
      sponsor: "Sponsors",
      toggleNavigation: "Toggle navigation",
      tournaments: "Tournaments",
    },
    footer: {
      address,
      cvr: "CVR NR: 32481809",
      email: "info@itulan.dk",
    },
  },
  page: {
    gallery: {
      collection: {
        back: "Back to gallery",
        notFound: { title: "Gallery", text: "Collection not found" },
        photoAlt: "%%TITLE%% at ITU LAN",
      },
      description: "Photos from ITU LAN events.",
      preview: "%%GALLERY%% gallery preview",
      photos: "%%PHOTOS%% photos",
      title: "Gallery",
    },
    home: {
      buyTickets: "Buy tickets",
      date: "23 - 25 October",
      schedule: "Schedule",
      season: "ITULAN Fall",
      poweredBy: "powered by",
      tournaments: "Tournaments",
    },
    information: {
      disclaimer: "N.B.: The information on this page are subject to change.",
      subjects: [
        {
          topic: "Can I sleep at ITU?",
          id: "sleep",
          paragraphs: [
            <p key={0}>
              There is no sleeping accommodations at ITU LAN. This is because of
              a strict fire code set for the building. We recommend going home
              and sleep there. We provide free storage for your gear in the
              meantime.
            </p>,
          ],
        },
        {
          topic: "Where and when is the LAN?",
          id: "where",
          paragraphs: [
            <p key={0}>
              ITU LAN Fall 2026 takes place from October the 23th to the 25th at
              the IT University of Copenhagen.
            </p>,
            <p key={1}>Stay tuned for announcement of the next LAN.</p>,
          ],
        },
        {
          topic: "Alcohol",
          id: "Alcohol",
          paragraphs: [
            <p key={0}>
              Alcohol consumption is prohibited above the ground floor as per
              ITU policy. People with open cups, e.g., ScrollBar cups, at LAN
              premises will be asked to move to ScrollBar, Atrium or the outdoor
              areas to protect the participants&apos; personal belongings such
              as desktop computers.
            </p>,
          ],
        },
        {
          topic: "Can I buy drinks in ScrollBar?",
          id: "scrollbar",
          paragraphs: [
            <p key={0}>
              Yes - ScrollBar is open Friday 15.00-02.00 and is well-stocked
              with beers, soda, drinks, RedBull, etc. at student-friendly
              prices.
            </p>,
            <p key={1}>
              Please note that alcoholic beverages can only be enjoyed in the
              ScrollBar area, and you have to be 18 years of age to buy them.
            </p>,
            <p key={2}>Please drink responsibly.</p>,
          ],
        },
        {
          topic: "How do I get in?",
          id: "getting-in",
          paragraphs: [
            <p key={0}>
              You can get in through the various entrances in the building.
              We&apos;ve coordinated with facilities management, that you can
              get in with either a valid student ID or with an ITU LAN ticket.
              Please have it ready upon entry.
            </p>,
            <p key={1}>
              You get your wristband to use for access at the check-in area (1st
              floor).
            </p>,
          ],
        },
        {
          topic: "Where can I park my car?",
          id: "parking",
          paragraphs: [
            <p key={0}>
              There&apos;s a parking lot on the east side of ITU. If you&apos;re
              affiliated with ITU, you can get a parking permit at the
              information desk by the main entrance. You have to pay a deposit
              of 300 DKK for the permit and you should get it before arriving at
              LAN.
            </p>,
            <p key={1}>
              If you&apos;re not affiliated with ITU, you can use the parking
              meter at the parking lot, or find another place to park. ITU LAN
              is not taking any responsibility for any parking charges.
            </p>,
          ],
        },
        {
          topic: "How do I contact the crew?",
          id: "contact",
          paragraphs: [
            <p key={0}>
              Before LAN, the best way to contact us if you have any questions
              related to LAN is through our Discord page, which you can find{" "}
              <a target="_blank" rel="noreferrer" href={links.discord}>
                here
              </a>
              .
            </p>,
            <p key={1}>
              During the LAN, the primary platform for contact is our Discord
              server — join it{" "}
              <a target="_blank" rel="noreferrer" href={links.discord}>
                here
              </a>
              ! Here you can contact us directly, ask game- or event-specific
              questions, and get updates on the different tournaments.
            </p>,
            <p key={2}>
              If you need in-person help during the LAN, swing by the check-in
              area on the 1st floor or the crew area located at the check-in
              area, most crew members are wearing blue t-shirt or black hoodies
              with ITU-LAN print.
            </p>,
          ],
        },
        {
          topic: "How do I find my table?",
          id: "table",
          paragraphs: [
            <p key={0}>
              You have chosen your table and seat during the booking process.
              The table number from your booking is final. Ignore any other
              table numbers, than the ones posted on ITU LAN posters on the
              tables.
            </p>,
          ],
        },
        {
          topic: "Where do I find information about tournaments? ",
          id: "tournaments",
          paragraphs: [
            <p key={0}>
              For info or support please contact the tournament responsible,
              which can be seen on the tournament&apos;s signup-page, or by
              writing in the tournament&apos;s{" "}
              <a target="_blank" rel="noreferrer" href={links.discord}>
                Discord
              </a>
              -channel.
            </p>,
            <p key={1}>
              Deadlines for sign-up for tournaments and events can be found at
              the signup-page for each tournament. See the{" "}
              <a href="/tournaments">Tournament</a> page for more info.
            </p>,
          ],
        },
        {
          topic: "Do you provide food and drinks?",
          id: "free-food",
          paragraphs: [
            <p key={0}>
              No - you have to stock yourself up with food, but there are
              several supermarkets around.
            </p>,
            <p key={1}>
              Usually our sponsors will provide a limited amount of drinks
              during the LAN, but is not always guaranteed.
            </p>,
            <p key={2}>
              You can, however, order food online. Order your food to: <br />
              <br />
              <b>{address.itu}</b>
              <br />
              <b>{address.location}</b>
              <br />
              <b>{address.zipCode}</b>
            </p>,
          ],
        },
        {
          topic: "Are there any facilities to prepare my own food?",
          id: "kitchens",
          paragraphs: [
            <p key={0}>
              Yes - you can bring your own food and heat it up in the kitchen on
              each floor. There are refrigerators and microwave ovens.
            </p>,
          ],
        },
        {
          topic: "Did you say storage?",
          id: "storage",
          paragraphs: [
            <p key={0}>
              Yes - there will be storage on each floor in 2A12-14, 3A12-14, and
              4A12-14
            </p>,
            <p key={1}>
              If you need to store or pickup your gear please contact the crew
              at the check-in area (1st floor) or write @keywarden on{" "}
              <a target="_blank" rel="noreferrer" href={links.discord}>
                our Discord channel
              </a>
              .
            </p>,
          ],
        },
      ],
      title: "FAQ",
    },
    joinUs: {
      title: "Join Us",
      subtitle: "Become part of the crew",
    },
    meet: { title: "Meet n' Greet" },
    news: {
      title: "News",
      followUsLabel: "Follow us",
      loadingLabel: "Loading...",
      scrollMoreLabel: "Scroll for more",
    },
    partner: {
      aboutUs: {
        description: (
          <>
            <p>
              ITU LAN is a non-profit university organization. We host a
              biannual LAN party at the IT University of Copenhagen with more
              than 200 students participating in each event.
            </p>
            <p>
              Sponsorships are a key part of making each LAN party a fun event,
              which is why we are looking for companies or organizations of
              interest to either sponsor tournament prizes or activities for all
              ITU LAN participants.{" "}
              {/* eslint-disable-next-line react/jsx-no-target-blank -- sponsor pdf is fine to be opened by SEO */}
              <a target="_blank" href={SponsorPdf}>
                Read more (PDF)
              </a>
              .
            </p>

            <br />
            <p>
              Interested? Please write an email to{" "}
              <a href="mailto:pr@itulan.dk">pr@itulan.dk</a>.
            </p>
          </>
        ),
        title: "About us",
      },
      title: "Partner with us",
      subtitle: "Become a sponsor",
    },
    schedule: {
      comingSoon: "The schedule for ITU LAN will be coming soon",
      signupButton: "Sign up here",
      tba: "Schedule to be announced...",
      title: "Schedule",
    },
    servers: {
      title: "Servers",
      description:
        "This page will give you an overview of what game servers we are hosting at the moment.",
      games: {
        minecraft: {
          title: "Minecraft",
          versionLabel: "Version",
          ipLabel: "IP/Hostname",
          portLabel: "Port",
          onlinePlayersLabel: "Players online",
          statusLabel: "Status",
        },
      },
    },
    sponsors: {
      title: "Sponsors",
      interested(href: unknown) {
        return (
          <>
            Interested? Please take a look at their
            <a
              href={typeof href === "string" ? href : ""}
              target="_blank"
              rel="noopener noreferrer"
            >
              website
            </a>
          </>
        );
      },
    },
    tickets: {
      title: "Buy Tickets",
      sleeping: "Sleeping is not allowed at ITU.",
      steps: {
        findSeat: {
          title: "1. Find seat",
          text: "Choose your table and seat number during the booking process. The table number from your booking is final. Ignore any other table numbers than the ones posted on ITU LAN posters on the tables.",
        },
        buyTicket: {
          title: "2. Buy Tickets",
          text: "Buy your tickets here",
        },
        checkIn: {
          title: "3. Check-in",
          text: "When you arrive, please check-in on the 1st floor. Here you will also receive your exclusive ITU LAN wristband.",
        },
      },
    },
    tournaments: {
      title: "Tournaments",
      description:
        "ITU LAN is hosting several tournaments and events during the weekend, and here you can see an overview over the tournaments and event. Are you up for the challenge?",
      notPublic: "Tournaments to be announced...",
      clickAndRegister: "Click and register",
      by: "powered by",
      tournamentCards: {
        descriptionTBA: "Description TBA",
        platformLabel: "Platform: ",
      },
    },
  },
};
