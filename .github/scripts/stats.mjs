// Generates assets/stats.svg from the GitHub GraphQL API.
// Counts private contributions too: with "Include private contributions on my profile"
// enabled, GitHub exposes them in the contribution calendar as anonymous counts,
// so the default GITHUB_TOKEN of the workflow is enough.

import { mkdir, writeFile } from "node:fs/promises";

const LOGIN = process.env.STATS_USER || "ItsJxsper";
const TOKEN = process.env.GITHUB_TOKEN;
const OUT = process.env.STATS_OUT || "assets/stats.svg";

const C = {
  bg: "#17120F",
  border: "#3D3027",
  accent: "#E2733A",
  text: "#EDE3D3",
  green: "#A3B565",
};

if (!TOKEN) throw new Error("GITHUB_TOKEN is not set");

async function gql(query, variables = {}) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "profile-stats-card",
    },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(`GraphQL error: ${JSON.stringify(json.errors ?? json)}`);
  }
  return json.data;
}

const now = new Date();
const currentYear = now.getUTCFullYear();

const base = await gql(
  `query($login: String!) {
    user(login: $login) {
      createdAt
      pullRequests { totalCount }
      repositories(ownerAffiliations: OWNER, isFork: false, first: 100) {
        nodes { stargazerCount }
      }
      contributionsCollection {
        contributionCalendar {
          weeks { contributionDays { date contributionCount } }
        }
      }
    }
  }`,
  { login: LOGIN },
);

const user = base.user;
if (!user) throw new Error(`User ${LOGIN} not found`);

// contributionsCollection spans at most one year, so query each year as an alias.
const firstYear = new Date(user.createdAt).getUTCFullYear();
const years = [];
for (let y = firstYear; y <= currentYear; y++) years.push(y);

const yearFields = years
  .map((y) => {
    const from = `${y}-01-01T00:00:00Z`;
    const to = y === currentYear ? now.toISOString() : `${y}-12-31T23:59:59Z`;
    return `y${y}: contributionsCollection(from: "${from}", to: "${to}") {
      contributionCalendar { totalContributions }
    }`;
  })
  .join("\n");

const perYear = await gql(
  `query($login: String!) { user(login: $login) { ${yearFields} } }`,
  { login: LOGIN },
);

const yearTotals = Object.fromEntries(
  years.map((y) => [y, perYear.user[`y${y}`].contributionCalendar.totalContributions]),
);
const allTime = Object.values(yearTotals).reduce((a, b) => a + b, 0);
const thisYear = yearTotals[currentYear] ?? 0;
const lastYear = yearTotals[currentYear - 1] ?? 0;
const stars = user.repositories.nodes.reduce((a, r) => a + r.stargazerCount, 0);
const prs = user.pullRequests.totalCount;

// Streaks and monthly bars from the rolling 12-month calendar.
const days = user.contributionsCollection.contributionCalendar.weeks
  .flatMap((w) => w.contributionDays)
  .sort((a, b) => a.date.localeCompare(b.date));

let longest = 0;
let run = 0;
for (const d of days) {
  run = d.contributionCount > 0 ? run + 1 : 0;
  longest = Math.max(longest, run);
}

let current = 0;
let i = days.length - 1;
// Today without contributions yet does not break the streak.
if (i >= 0 && days[i].contributionCount === 0) i--;
for (; i >= 0 && days[i].contributionCount > 0; i--) current++;

const monthly = new Map();
for (const d of days) {
  const key = d.date.slice(0, 7);
  monthly.set(key, (monthly.get(key) ?? 0) + d.contributionCount);
}
const months = [...monthly.entries()].slice(-12);

// ---------- SVG ----------

const fmt = (n) => n.toLocaleString("en-US");
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]);
const MONTH_LETTERS = "JFMAMJJASOND";

const rows = [
  [`Contributions ${currentYear}`, fmt(thisYear)],
  [`Contributions ${currentYear - 1}`, fmt(lastYear)],
  [`All-time since ${firstYear}`, fmt(allTime)],
  ["Streak now / best", `${current} / ${longest} days`],
  ["Public PRs · Stars", `${fmt(prs)} · ${fmt(stars)}`],
];

const rowSvg = rows
  .map(([label, value], idx) => {
    const y = 66 + idx * 24;
    return `<g transform="translate(25 ${y})">
      <circle cx="4" cy="-4.5" r="3.5" fill="${C.green}"/>
      <text x="16" class="label">${esc(label)}</text>
      <text x="182" class="value">${esc(value)}</text>
    </g>`;
  })
  .join("\n    ");

// Bar chart on the right
const chartX = 318;
const chartW = 152;
const chartBase = 166;
const chartH = 52;
const slot = chartW / Math.max(months.length, 1);
const barW = Math.min(9, slot - 3);
const max = Math.max(1, ...months.map(([, v]) => v));

const bars = months
  .map(([key, value], idx) => {
    const h = Math.max(2, Math.round((value / max) * chartH));
    const x = chartX + idx * slot + (slot - barW) / 2;
    const isLast = idx === months.length - 1;
    const month = Number(key.slice(5, 7)) - 1;
    return `<rect x="${x.toFixed(1)}" y="${chartBase - h}" width="${barW.toFixed(1)}" height="${h}" rx="1.5" fill="${C.accent}" opacity="${isLast ? 1 : 0.55}"><title>${key}: ${value}</title></rect>
      <text x="${(x + barW / 2).toFixed(1)}" y="${chartBase + 12}" class="month">${MONTH_LETTERS[month]}</text>`;
  })
  .join("\n      ");

const updated = now.toISOString().slice(0, 10);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="495" height="195" viewBox="0 0 495 195" role="img" aria-labelledby="title desc">
  <title id="title">${esc(LOGIN)}'s GitHub Stats</title>
  <desc id="desc">${fmt(thisYear)} contributions in ${currentYear}, ${fmt(lastYear)} in ${currentYear - 1}, ${fmt(allTime)} all-time, including private contributions.</desc>
  <style>
    text { font-family: 'Segoe UI', Ubuntu, 'Helvetica Neue', Arial, sans-serif; }
    .title { font-size: 18px; font-weight: 600; fill: ${C.accent}; }
    .label { font-size: 13.5px; font-weight: 600; fill: ${C.text}; }
    .value { font-size: 13.5px; font-weight: 700; fill: ${C.text}; }
    .big { font-size: 30px; font-weight: 700; fill: ${C.accent}; text-anchor: middle; }
    .sub { font-size: 11px; fill: ${C.text}; opacity: 0.7; text-anchor: middle; }
    .month { font-size: 9px; fill: ${C.text}; opacity: 0.55; text-anchor: middle; }
    .foot { font-size: 10px; fill: ${C.text}; opacity: 0.45; }
  </style>
  <rect x="0.5" y="0.5" width="494" height="194" rx="4.5" fill="${C.bg}" stroke="${C.border}"/>
  <text x="25" y="35" class="title">${esc(LOGIN)}'s GitHub Stats</text>
  <g>
    ${rowSvg}
  </g>
  <g>
    <text x="${chartX + chartW / 2}" y="62" class="big">${fmt(thisYear)}</text>
    <text x="${chartX + chartW / 2}" y="80" class="sub">contributions in ${currentYear}</text>
    <line x1="${chartX}" y1="${chartBase + 0.5}" x2="${chartX + chartW}" y2="${chartBase + 0.5}" stroke="${C.border}"/>
      ${bars}
  </g>
  <text x="25" y="184" class="foot">incl. private contributions · updated ${updated}</text>
</svg>
`;

await mkdir(OUT.split("/").slice(0, -1).join("/") || ".", { recursive: true });
await writeFile(OUT, svg);
console.log(
  `Wrote ${OUT}: ${currentYear}=${thisYear}, ${currentYear - 1}=${lastYear}, all-time=${allTime}, streak=${current}/${longest}, PRs=${prs}, stars=${stars}`,
);
