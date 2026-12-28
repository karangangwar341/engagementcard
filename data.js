/* ==========================================================================
   SINGLE SOURCE OF TRUTH — EDIT ALL INVITATION DETAILS HERE
   --------------------------------------------------------------------------
   Everything shown on the website (names, dates, venues, family blessings,
   countdown target, RSVP labels, colors, and images) is read from this file.
   After saving changes, simply refresh index.html in your browser.
   ========================================================================== */

window.INVITATION_DATA = {
  // Browser tab metadata
  meta: {
    title: "Aman & Deepali — Bariksha & Engagement Invitation",
    description: "With the blessings of our elders, join us for Aman & Deepali's Bariksha and Engagement Ceremony on 29 January 2027."
  },

  // Calm Indian theme colors: ivory, deep maroon & antique gold
  // (You can fine-tune any hex color here without touching styles.css)
  theme: {
    parchment: "#FBF7EE",
    parchmentLight: "#FFFDF8",
    parchmentWarm: "#F3EAD7",
    surface: "#FFFDF9",
    border: "#DFCCA6",
    borderSoft: "#ECDFC3",
    oliveDark: "#352323",
    olivePrimary: "#6D1F28",
    oliveMuted: "#6C504F",
    sageDark: "#54151D",
    sagePrimary: "#7A242F",
    sageLight: "#A8545B",
    sageMist: "#D8C29A",
    goldAccent: "#B58833",
    slateAccent: "#5A3838"
  },

  // Couple details
  couple: {
    partner1First: "Aman",
    partner1Last: "",
    partner2First: "Deepali",
    partner2Last: "",
    ampersand: "&",
    monogram: "A·D"
  },

  // Folded-card wax-seal / satin bow entrance screen
  gate: {
    blessing: "॥ श्री गणेशाय नमः ॥",
    shlok: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
    subtitle: "Bariksha & Engagement · 29 January 2027",
    hint: "",
    buttonLabel: "Tap the Bow to Untie"
  },

  // Top navigation bar
  nav: {
    links: [
      { label: "Blessings", href: "#blessings" },
      { label: "Celebrations", href: "#events" }
    ],
    ctaLabel: "Celebrations",
    ctaHref: "#events"
  },

  // Parallax Hero & Scroll-to-Reveal Date Section
  hero: {
    blessingPill: "॥ श्री गणेशाय नमः ॥",
    eyebrow: "Shubh Bariksha & Engagement",
    shlokLine: "आपकी उपस्थिति प्रार्थनीय है",
    invitationLine: "With the blessings of our elders, we joyfully invite you to celebrate with us.",
    scrollPrompt: "Scroll to reveal details",
    cardDateDay: "29",
    cardDateMonth: "JANUARY",
    cardDateYear: "2027",
    cardTimeText: "At 7:00 PM onwards",
    cardVenueName: "Shree Lakshmi Vatika Marriage Garden",
    cardVenueAddress: "Pakka Talab, Purbia Tola, Etawah, UP 206001",
    quickSchedule: [
      { label: "Bariksha", value: "29 Jan · 4:00 PM onwards" },
      { label: "Engagement", value: "29 Jan · 7:00 PM onwards" }
    ],
    // ISO timestamp used for the live countdown timer (IST +05:30)
    countdownTargetISO: "2027-01-29T19:00:00+05:30",
    countdownLabels: {
      days: "Days",
      hours: "Hours",
      minutes: "Mins",
      seconds: "Secs"
    },
    countdownDoneMessage: "The celebration is here. Welcome!",
    exploreLabel: "Explore Celebrations"
  },

  // Family Blessings section
  blessings: {
    eyebrow: "With Infinite Love & Blessings",
    heading: "The Verma Family",
    shlok: "",
    cards: [
      {
        label: "With Blessings of Elders",
        names: "Late Shri Ram Singh Verma & Late Smt. Nandkishori",
        relation: "Grandfather & Grandmother"
      },
      {
        label: "Cordially Invited By",
        names: "Shri Arvind Kumar Verma & Smt. Madhuri Verma",
        relation: "Parents"
      }
    ],
    awaitingHeading: "Awaiting Your Warm Presence",
    awaitingColumns: [
      [
        "With warmth, love, and heartfelt blessings from all elders & family"
      ]
    ]
  },

  // Auspicious Celebrations / Events cards
  events: {
    heading: "Auspicious Celebrations",
    shlok: "",
    subtitle: "Join us at Shree Lakshmi Vatika Marriage Garden for Bariksha at 4:00 PM followed by the Engagement Ceremony at 7:00 PM.",
    items: [
      {
        id: "bariksha",
        dayTag: "Afternoon Ritual",
        title: "Bariksha",
        description: "An auspicious afternoon of traditional blessings, sweet offerings, and joyous family warmth welcoming the union.",
        dateLabel: "Friday, 29 January 2027",
        timeLabel: "4:00 PM onwards",
        venueName: "Shree Lakshmi Vatika Marriage Garden",
        venueAddress: "Pakka Talab, Purbia Tola, Etawah, Uttar Pradesh 206001",
        mapUrl: "https://www.google.com/maps/place/Shree+Lakshmi+Vatika+Marriage+Garden/@26.7799695,79.0110036,17z/data=!3m1!4b1!4m6!3m5!1s0x3975df4266b9a919:0x1fb38a2aeee787e0!8m2!3d26.7799695!4d79.0110036!16s%2Fg%2F11gy1wmld7",
        image: "images/event-ring-ceremony-vivid.jpg",
        imageAlt: "Watercolor illustration of an auspicious brass thali with rings, white blossoms, and diya",
        addToCalendar: true,
        calendar: {
          title: "Aman & Deepali — Bariksha",
          startUTC: "20270129T103000Z",
          endUTC: "20270129T130000Z",
          location: "Shree Lakshmi Vatika Marriage Garden, Pakka Talab, Purbia Tola, Etawah, Uttar Pradesh 206001",
          description: "Bariksha ceremony for Aman & Deepali at Shree Lakshmi Vatika Marriage Garden."
        }
      },
      {
        id: "engagement",
        dayTag: "Evening Celebration",
        title: "Engagement Ceremony",
        description: "An evening of ring exchange, joyful music, warm hospitality, and heartfelt blessings as we celebrate together.",
        dateLabel: "Friday, 29 January 2027",
        timeLabel: "7:00 PM onwards",
        venueName: "Shree Lakshmi Vatika Marriage Garden",
        venueAddress: "Pakka Talab, Purbia Tola, Etawah, Uttar Pradesh 206001",
        mapUrl: "https://www.google.com/maps/place/Shree+Lakshmi+Vatika+Marriage+Garden/@26.7799695,79.0110036,17z/data=!3m1!4b1!4m6!3m5!1s0x3975df4266b9a919:0x1fb38a2aeee787e0!8m2!3d26.7799695!4d79.0110036!16s%2Fg%2F11gy1wmld7",
        image: "images/event-celebration-vivid.jpg",
        imageAlt: "Watercolor illustration of a celebration mandap draped with ivory silk, flowers, and warm lights",
        addToCalendar: true,
        calendar: {
          title: "Aman & Deepali — Engagement Ceremony",
          startUTC: "20270129T133000Z",
          endUTC: "20270129T173000Z",
          location: "Shree Lakshmi Vatika Marriage Garden, Pakka Talab, Purbia Tola, Etawah, Uttar Pradesh 206001",
          description: "Join us for Aman & Deepali's Engagement Ceremony at Shree Lakshmi Vatika Marriage Garden."
        }
      }
    ]
  },

  // Footer details
  footer: {
    shlok: "",
    dateLine: "29 January 2027 · Made With Love",
    replayLabel: "Replay Entrance"
  },

  // Background music (place your MP3 file at audio/baandha-naino-se.mp3)
  music: {
    src: "audio/baandha-naino-se.mp3",
    title: "Baandha Naino Se Naino Ka Dera",
    volume: 0.45
  },

  // Shared artwork paths (true transparent PNG cutouts for seamless layering)
  assets: {
    parchmentTexture: "images/parchment-texture.jpg?v=4",
    floralCorner: "images/floral-corner.png?v=4",
    cloudLeft: "images/cloud-left.png?v=4",
    cloudRight: "images/cloud-right.png?v=4",
    mountainsFar: "images/mountains-far.png?v=4",
    mountainsMid: "images/mountains-mid.png?v=4",
    meadowEmpty: "images/meadow-empty.png?v=7",
    groomFigure: "images/groom-figure-indian.png?v=3",
    brideFigure: "images/bride-figure-indian.png?v=3",
    angelPetals: "images/angel-petals.png?v=1",
    rosePetalBed: "images/rose-petal-bed.png?v=2"
  }
};
