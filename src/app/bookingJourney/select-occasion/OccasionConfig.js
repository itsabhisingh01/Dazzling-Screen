// OccasionConfig.js
export const OCCASION_CONFIG = {
  Birthday: {
    icon: "/icons/birthday.png",
    fields: [{ key: "name", label: "Birthday Person Name" }],
  },

  Anniversary: {
    icon: "/icons/anniversary.png",
    fields: [
      { key: "partner1", label: "Partner 1 Name" },
      { key: "partner2", label: "Partner 2 Name" },
    ],
  },

  Proposal: {
    icon: "/icons/proposal.png",
    fields: [{ key: "name", label: "Partner Name" }],
  },

  "Romantic Date": {
    icon: "/icons/romantic.png",
    fields: [{ key: "name", label: "Partner Name" }],
  },

  "Bride to be": {
    icon: "/icons/bride.png",
    fields: [{ key: "name", label: "Bride Name" }],
  },

  Farewell: {
    icon: "/icons/farewell.png",
    fields: [{ key: "name", label: "Person Leaving" }],
  },

  Congratulations: {
    icon: "/icons/congratulations.png",
    fields: [{ key: "name", label: "Recipient Name" }],
  },

  "Baby Shower": {
    icon: "/icons/baby.png",
    fields: [{ key: "name", label: "Mother's Name" }],
  },
};
