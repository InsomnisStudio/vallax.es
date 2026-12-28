// Christmas 2026 look (snow, the logo's hat). It goes on its own past `end`,
// even without a rebuild. The 50% first-month offer that came with it was
// dropped on 2026-12-28: Pro's 7-day free trial is the offer.
export const christmas = {
  end: "2027-01-15T23:59:59+01:00",
};

export const isChristmasLive = (now = new Date()) => now < new Date(christmas.end);
