// adding new keys to i18n is just as easy as adding them here
//
// please try and keep them sorted alphabetically

import config from "@/config";

const address = {
  location: "Rued Langgaards Vej 7",
  name: "ITU LAN",
  partOf: "part of",
  studentCouncil: "Student Council of IT University of Copenhagen",
  itu: "IT University of Copenhagen",
  zipCode: "2300, København S",
};

export default {
  common: {
    buttons: {
      close: "Close",
    },
    cookieNotice:
      "Hey, GAMER! We use cookies, but ONLY to level up the user experience. By clicking 'Got it!' or using our site, you consent to the use of cookies unless you have disabled them.",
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
              <a target="_blank" rel="noreferrer" href={config.links.discord}>
                here
              </a>
              .
            </p>,
            <p key={1}>
              During the LAN, the primary platform for contact is our Discord
              server — join it{" "}
              <a target="_blank" rel="noreferrer" href={config.links.discord}>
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
              <a target="_blank" rel="noreferrer" href={config.links.discord}>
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
              <a target="_blank" rel="noreferrer" href={config.links.discord}>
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
              <a target="_blank" href="pdf">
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
        tournaments: [
          {
            title: "Escape Room",
            url: "https://calendly.com/escapeit-itu/escape-room?back=1&month=2026-10&date=2026-10-23",
            platform: "IRL",
            description: (
              <p>
                Welcome to the Psychedelic Circus! Step into a strange and
                colourful world full of quirky questions, curious commodities,
                and a touch of marvelous madness.
                <br />
                <br />
                Explore the room, look for shrooms, solve the madness, and work
                together to figure out what is going on (in life?). Keep your
                eyes open and your mind contagious, because things might not
                always be what they seem!
                <br />
                <br />
                Can you figure out what is going on and make it out before time
                runs out?
                <br />
                <br />
                We hope so... (cough cough coffin)... good luck!
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Commit Con",
            url: "",
            platform: "IRL",
            description: (
              <p>
                Do you want to feel a sense of accomplishment from your gaming
                knowledge? Well then you should stop by CommIT Con’s quiz at ITU
                LAN! The quiz will be about guessing the video games based on a
                screenshot from the game. All you need to participate is a
                device with internet connection and to physically show up on
                24/10/26 at 14:00 in 2A20!
                <br />
                <br />
                Do not know who CommIT Con is? We are a student organization
                that hosts an event celebrating pop-culture at ITU. If you want
                to know more then why not stop by and talk to us? We hope to see
                you!
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Karaoke by Node",
            url: "",
            platform: "IRL",
            description: (
              <p>
                Come Join us in Aud 2 from 16 to 21 for a night of karaoke, sing
                your heart out at this collaboratory event between ITU LAN and
                Node.
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Tetris",
            url: "https://play.toornament.com/en_GB/tournaments/2576220543104374783/",
            platform: "Switch",
            description: (
              <p>
                Welcome to ITU LANs first ever Tetris tournament!
                <br />
                <br />
                The tournament will be played on the Tetris 99 version for the
                switch. The matches will be 1v1 local multiplayer battles.
                Winning a match will advance you in the double elimination
                bracket towards becoming the ITU Tetris champion.
                <br />
                <br />
                The tournament will take place in the console corner on the
                first floor at 19:00 on friday.
                <br />
                <br />
                The controls are a bit unusual, so if anyone wants to try it out
                or warmup, you can come to the console corner between 18-19
                before the tournament start.
                <br />
                Organized by Thøger and Mie
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Trackmainia",
            url: "https://play.toornament.com/en_GB/tournaments/2575593857279864831/",
            platform: "PC",
            description: (
              <p>
                Do you like going fast? Do you know how to hit racing lines? Are
                you a fan of the hit free-to-play racing game Trackmania:
                Nations forever?
                <br />
                <br />
                If you answered yes to any of these questions, then come and
                join us for the ITU LAN Trackmania: Nations forever Cup on the
                23rd of October at 21:00 / 9pm Friday for a friendly competition
                (With prizes!)
                <br />
                Organized by Daniel Holm Larsen
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Magic The Gathering, Semi-chaos Draft",
            url: "https://play.toornament.com/en_GB/tournaments/2586607504255979519/",
            platform: "Table Top",
            description: (
              <p>
                MtG Semi-chaos Draft
                <br />
                Join us for a 12-player Magic: The Gathering draft!
                <br />
                We&apos;ll play Swiss rounds for as long as time allows, with
                everyone competing for the best possible score. Once time runs
                out, the final standings will be determined by normalized score.
                <br />
                <br />
                Bring your best brainpower, expect some tense games, and may the
                best planeswalker win!
                <br />
                Organized by ITU LAN
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Rock, Paper,  & scissors",
            url: "https://play.toornament.com/en_GB/tournaments/2577859218090424319/",
            platform: " ",
            description: (
              <p>
                Do you like to play games ?<br />
                Do you suck at playing games ?<br />
                Do you have 1 hand (or able to burrow one) ?<br />
                <br />
                If you answered yes to the above you&apos;re at the right place
                gang.
                <br />
                <br />
                Welcome to the first bi-annual ROCK, PAPER, SCISSORS tournament,
                where we will be competing in THE most competitive game known to
                man.
                <br />
                <br />
                We will CROWN our FIRST champion of lady luck at this upcoming
                LAN.
                <br />
                <br />
                Cya lads and lasses
                <br />
                Organized by Simon Due Kristensen
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Just Dance",
            url: "https://play.toornament.com/en_GB/tournaments/2576263795364710399/",
            platform: " ",
            description: (
              <p>
                Welcome back to another great Just Dance Tournament!
                <br />
                <br />
                We will be battling it out in the Just Dance 2023 version,
                giving you plenty of sparkles and fun choreos - both for
                experienced and newcomers to the version. Get your game on and
                get ready for a blast!
                <br />
                <br />
                Meet us in the Console Corner at ITU LAN on Saturday 24th of
                October at 12:00
                <br />
                Organized by Mie & Lukas
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Rocket League",
            url: "https://play.toornament.com/en_GB/tournaments/2577882927299033087/",
            platform: "PC",
            description: (
              <p>
                THIS IS ROCKET LEAAAAAGUE!!!
                <br />
                <br />
                Ever had that feeling of ecstasy, you and your teammates
                becoming one symbiote of mechanical efficiency???
                <br />
                <br />
                Me neither :/
                <br />
                <br /> But maybe if we all find 2 buddies that can drive rocket
                cars (somewhat reliably), we might get to experience it first
                hand.
                <br />
                <br /> So join us for this semesters 3v3 rocket league
                tournament, where we go insano mode to find the bestests rocket
                car drivers on ITU.
                <br />
                <br />
                Cya in the thunderdome gamers
                <br />
                Organized by Simon Due Kristensen
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Star Realms",
            url: "https://play.toornament.com/en_GB/tournaments/2585709070821822463/",
            platform: " ",
            description: (
              <p>
                A new expanse of space has been found and you want to expand
                your Star Realm. But other leaders have also claimed this area
                as theirs. Can your Star Realm be the winner?
                <br />
                <br />
                The Star Realms tournament will be elimination based with a
                loser bracket. Winner of Loser bracket and of the normal bracket
                will duel for the finals.
                <br />
                <br />
                When the tournament starts, there will be 8 tables of 1 VS 1
                matches with each table having a different set of star realms.
                Whenever you win against an opponent, you report to me.
                <br />
                <br />
                Star realms will be provided at the tournament. If you have any
                questions, write to VeeBee on our discord server.
                <br />
                <br />
                Tournament starts at 14 on Saturday 24th of October.
                <br />
                Organized by: Vee Larsen
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Mario Kart 8 Deluxe",
            url: "https://play.toornament.com/en_GB/tournaments/2575577890438971391/",
            platform: "Switch",
            description: (
              <p>
                Welcome to this semester&apos;s Mario Kart tournament!
                <br />
                Are you ready to throw your friends out the map? Race yourself
                to the top? Then come join us at the Fall 2026 LAN at console
                corner on 24/10/26 at 17:00!
                <br />
                <br />
                Grab your friends by the hand, and signup for the tournament!
                <br />
                <br />
                As always we will provide soda and snacks during the tournament,
                and of course we will bring a lot of fun!
                <br />
                <br />
                This tournament is part of the ITU LAN event and you must have a
                ticket to enter the event, otherwise the tournament is free to
                participate in
                <br />
                <br />
                Make sure to arrive on time, if you end up changing plans and
                cant attend then make sure to inform me in due time. Otherwise
                any missing attendants will lose their spot and will be up for
                grabs for anyone. No-Show&apos;s spots will be free to grab.
                <br />
                Organized by KaramTNC
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Marvel Rivals",
            url: "https://play.toornament.com/en_GB/tournaments/2585718623856424959/",
            platform: "PC",
            description: (
              <p>
                Get ready to assemble your team and prepare to fight for glory!
                <br />
                <br />
                Teamwork, strategy, and skill is what it takes to win!
                <br />
                <br />
                Do you have what it takes to become the ultimate Marvel Rivals
                champions?
                <br />
                Organized by:
                <br />
                Rosa Engelbrecht Wesseltoft (KirbyCake on Discord)
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Team Fight Tactics",
            url: "https://play.toornament.com/en_GB/tournaments/2575590525817020415/",
            platform: "PC",
            description: (
              <p>
                Welcome back to another TFT tournament at ITU LAN!
                <br />
                <br />
                The tournament consists of games of TFT where you get points
                based on placements, which will ultimately decide the winner,
                who gets to decide their prize first.
                <br />
                <br />
                The games are played on EU West.
                <br />
                <br />
                Before the tournament starts (19:45) we will meet in the atrium
                to organize the lobby and meet the competitors, after which the
                first game will start at 20:00.
                <br />
                <br />
                Communication and score keeping will happen on the ITU Lan
                discord so please join the link at the bottom of the page.
                <br />
                <br />A seating ticket and your own computer to play on is
                required in order to participate.
                <br />
                Organized by Thøger (Same on discord)
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Beat Saber",
            url: "https://play.toornament.com/en_GB/tournaments/2584194122988562431/",
            platform: " ",
            description: (
              <p>
                Do you know how to slice blocks accurately and fast? Are you
                looking for a fun activity at the LAN that involves moving your
                body rather than sitting in a chair?
                <br />
                <br />
                Then come join us at the ITU LAN Beat saber tournament at ITU
                LAN Fall 2026 in the console corner on the 24th of October at
                15:00 / 3PM Saturday, and try your hand at becoming the official
                ITU LAN Beat saber champion!
                <br />
                <br />
                Registration is first-come-first-served.
                <br />- Remember to read the rules before signing up!
                <br />- Please arrive in the console corner 5-10 minutes before
                the tournament <br />
                starts so we can get everything started on time!
                <br />
                Organized by Daniel Holm Larsen
              </p>
            ),
            logoPath: "",
          },
          {
            title: "Tekken 8",
            url: "https://play.toornament.com/en_GB/tournaments/2586515577016406015/",
            platform: "PC*",
            description: (
              <p>
                Welcome to the TEKKEN 8 tournament!
                <br />
                <br />
                We&apos;re doing double elimination, meaning you will have more
                than one shot to get a price!
                <br />
                <br />
                So get ready to duke it out with friendly competitors in TEKKEN
                8! No previous fighting game experience is required for
                participation, so grab a friend and join in on the fun!
                <br />
                <br />
                The tournament will be held in aud 1<br />
                <br />
                It&apos;s okay if you didn&apos;t sign up before; just show up
                and we&apos;ll figure it out.
              </p>
            ),
            logoPath: "",
          },
          {
            title: "",
            url: "",
            platform: " ",
            description: <p></p>,
            logoPath: "",
          },
        ],
      },
    },
  },
};
