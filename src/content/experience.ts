export type ExperienceRow = {
  period: string;
  title: string;
  org: string;
  /** School years: on the homepage list, left off the About timeline. */
  school?: boolean;
  /** What the role produced, in a line (homepage list only). */
  note?: string;
};

export type ExperienceTab = {
  id: string;
  label: string;
  /** Width of the period column in px, per the Figma variant. */
  periodWidth: number;
  rows: ExperienceRow[];
};

export const experience: { label: string; title: string; tabs: ExperienceTab[] } = {
  label: "EXPERIENCE",
  title: "The road so far",
  tabs: [
    {
      id: "professional",
      label: "Professional",
      periodWidth: 240,
      rows: [
        { period: "2023 Nov — Now", title: "Sr. Product Designer", org: "Delhivery · Bengaluru", note: "Order Tracking, Delhivery Local, Cross Border, PTL, courier booking, Refer & Earn, Coins" },
        { period: "2020 Oct — 2021 July", title: "Product Designer", org: "Alternative Minds", note: "Yore, a fintech app, and the company website from concept to launch" },
        { period: "2020 Mar — 2020 Sep", title: "UI & Visual Designer", org: "Maxmobility", note: "Brand book and app screens for Go-Commerce" },
        { period: "2018 Oct — 2020 Feb", title: "Junior Designer", org: "Vawsum", note: "A school app revamp: exams, attendance and inventory" },
      ],
    },
    {
      id: "education",
      label: "Education",
      periodWidth: 160,
      rows: [
        { period: "2021 — 2023", title: "M. Des", org: "IIT Delhi" },
        { period: "2013 — 2017", title: "BE (Bachelor of Engineering)", org: "IIEST Shibpur · IT" },
        { period: "2010 — 2012", title: "HS - Science", org: "Jalpaiguri Zilla School, WB", school: true },
        { period: "2005 — 2010", title: "Secondary", org: "Belakoba High School, WB", school: true },
      ],
    },
  ],
};
