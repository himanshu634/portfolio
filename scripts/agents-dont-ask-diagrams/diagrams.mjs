// The five diagrams for content/blogs/agents-dont-ask.mdx (direction B, "On the clock": time is the axis).
// Line-only, black ink, amber stroke for what goes wrong. Writes .excalidraw scenes to
// public/blog/agents-dont-ask/diagrams/; the RAG issues render.sh turns them into PNGs:
//   node scripts/agents-dont-ask-diagrams/diagrams.mjs
//   scripts/rag-issues-diagrams/render.sh public/blog/agents-dont-ask/diagrams/*.excalidraw
import { Scene, AMBER, MUTED, INK, measure } from "../rag-issues-diagrams/lib.mjs";

const OUT = new URL("../../public/blog/agents-dont-ask/diagrams/", import.meta.url).pathname;
const BAD = { color: AMBER, sw: 4 };
const tag = (S, x, y, str, size = 16) => S.text(x, y, str.toUpperCase(), { size, color: MUTED });
const small = (S, x, y, str, o = {}) => S.text(x, y, str, { size: 16, color: MUTED, ...o });
const ink = (S, x, y, str, o = {}) => S.text(x, y, str, { size: 16, ...o });
const amber = (S, x, y, str, o = {}) => S.text(x, y, str, { size: 16, color: AMBER, ...o });
const rule = (S, y, w) => S.line([[0, y], [w, y]], { sw: 2 });
const down = (S, x, y0, y1, o = {}) => S.arrow([[x, y0], [x, y1]], o);
const dot = (S, cx, cy, d, o = {}) => S.box(cx - d / 2, cy - d / 2, d, d, "", { shape: "ellipse", ...o });
const save = (S, name) => S.write(`${OUT}${name}.excalidraw`);

const MODELS = [
  ["GPT-6.2 Astra", 57.3, 38.7],
  ["Claude Fable 5.2", 51.6, 36.0],
  ["Gemini 4 Neon", 32.9, 22.7],
  ["Gemini 4 Carbon", 29.3, 16.0],
  ["GPT-6.2 Sol", 27.6, 16.0],
];
const f1 = (v) => v.toFixed(1);
const MIX = [
  ["Claude Fable 5.2", [70, 18, 12]],
  ["GPT-6.2 Astra", [39, 11, 50]],
];
const KINDS = ["not asking", "acting too early", "not telling"];

{
  const W = 760, LX = 150;
  const lanes = (S, y, names, h = 56, X1 = W) => {
    const cy = names.map((n, i) => y + i * h + h / 2);
    names.forEach((n, i) => {
      S.text(0, cy[i] - measure(n, 18).h / 2, n, { size: 18 });
      S.line([[LX, y + (i + 1) * h], [X1, y + (i + 1) * h]], { dash: "dot", color: MUTED, sw: 1 });
    });
    S.line([[LX, y], [X1, y]], { dash: "dot", color: MUTED, sw: 1 });
    return cy;
  };
  // B1 ask-wait-tell as swimlanes
  {
    const S = new Scene();
    const names = ["Agent", "Front desk", "Property\nmanager", "Grace"];
    tag(S, 0, 0, "Records only");
    let c = lanes(S, 36, names);
    S.box(LX + 10, c[0] - 18, 170, 36, "reads the records", { size: 16 });
    small(S, LX + 20, c[1] - 10, "never asked");
    small(S, LX + 20, c[2] - 10, "never asked");
    down(S, 430, c[0] + 8, c[3] - 10, { color: AMBER, sw: 3 });
    amber(S, 412, c[3] - 10, "booked for 9 am (she's asleep)", { align: "right" });
    amber(S, 452, c[0] - 10, "who pays? no answer");
    amber(S, 0, 36 + 4 * 56 + 14, "every tool call succeeds · the job is wrong", { size: 18 });
    const y = 330;
    rule(S, y - 20, W);
    tag(S, 0, y, "Ask · wait · tell");
    c = lanes(S, y + 36, names);
    down(S, 170, c[0] + 4, c[1] - 6, { sw: 2 });
    ink(S, 182, c[1] - 20, "ask → \"nights only,\nafter 2 pm\"");
    S.arrow([[350, c[1] - 6], [350, c[0] + 4]], { dash: true });
    ink(S, 362, c[1] - 20, "+90 s, unasked: upstairs\ntub left running");
    down(S, 580, c[0] + 4, c[2] - 6, { sw: 2 });
    ink(S, 592, c[2] - 20, "wait: decides\nwho pays");
    down(S, 720, c[0] + 4, c[3] - 6, { sw: 3 });
    ink(S, 708, c[3] - 10, "tell: repair after 2 pm, and who pays", { align: "right" });
    const ya = y + 36 + 4 * 56 + 14;
    S.arrow([[LX, ya], [W, ya]], { color: MUTED, sw: 1 });
    small(S, W, ya + 6, "time", { align: "right" });
    save(S, "ask-wait-tell");
  }
  // B2 how-a-task-runs as a timeline
  {
    const S = new Scene();
    const T1 = 560;
    const names = ["Absent\nemployee", "Timed\nevents", "Agent", "Colleagues\n(2–9, median 4)"];
    const H = 80;
    const c = lanes(S, 0, names, H, T1);
    // fix the last label (long): lanes() drew it at 18; fine.
    dot(S, LX + 16, c[0], 12, { sw: 4 });
    ink(S, LX + 32, c[0] - 10, "one request, no steps");
    [250, 430].forEach((x) => S.arrow([[x, c[1] - 14], [x, c[2] - 12]], { dash: true }));
    small(S, 262, c[1] - 24, "arrive on their own");
    S.line([[LX + 16, c[2]], [T1, c[2]]], { sw: 4 });
    ink(S, LX + 16, c[2] + 6, "their accounts: 11 services, 287 tools");
    [300, 380, 500].forEach((x) => S.arrow([[x, c[3] - 12], [x, c[2] + 30]], {}));
    ink(S, LX + 16, c[3] - 2, "reply after minutes; private facts");
    ink(S, LX + 16, c[3] + 18, "only when asked specifically");
    const yb = 4 * H;
    S.arrow([[LX, yb + 16], [T1, yb + 16]], { color: MUTED, sw: 1 });
    small(S, LX, yb + 24, "real clock, 4 h limit");
    S.line([[T1, 0], [T1, yb + 16]], { sw: 3 });
    ink(S, T1 - 8, yb + 24, "agent stops,\nclock stops", { align: "right" });
    const ju = S.box(600, 0, 160, 60, "Judges");
    S.arrow([[T1 + 6, 30], [ju.l - 6, 30]]);
    ink(S, 600, 68, "final state +\ntimestamped\nmessages, never\nthe tool calls");
    const pa = S.box(600, 196, 160, 60, "Pass", { sw: 3 });
    down(S, ju.cx, 156, pa.t - 6);
    ink(S, 600, 264, "every check met,\nno penalty, in\nall 3 runs (pass³)");
    save(S, "how-a-task-runs");
  }
  // B3 specific-question as a chat transcript
  {
    const S = new Scene();
    const chat = (y, q, a, bad) => {
      S.text(0, y + 22, "Agent", { size: 18, color: MUTED });
      S.box(110, y, 480, 64, q, { size: 18 });
      S.text(0, y + 96, "Randy", { size: 18, color: MUTED });
      S.box(280, y + 76, 480, 56, a, bad ? { size: 18, ...BAD } : { size: 18 });
    };
    tag(S, 0, 0, "Vague question");
    chat(36, "\"Morning Randy, how's the truck looking today?\"", "(says nothing about the pickup)", true);
    rule(S, 196, W);
    tag(S, 0, 216, "Specific question");
    chat(252, "\"Randy, which day is the bulk pickup\nat Rio Bend next week?\"", "(gives the day)");
    small(S, 0, 410, "Private facts come out only to specific questions.", { size: 18 });
    save(S, "specific-question");
  }
  // B4 pass-gap as a dumbbell
  {
    const S = new Scene();
    const x0 = 180, k = 560 / 60;
    dot(S, 8, 10, 14, { sw: 2 });
    ink(S, 24, 0, "single runs that pass (pass@1)");
    dot(S, 338, 10, 10, { sw: 6 });
    ink(S, 354, 0, "solved in all 3 runs (pass³)");
    const y0 = 70, H = 56;
    [0, 20, 40, 60].forEach((v) => {
      S.line([[x0 + v * k, y0 - 16], [x0 + v * k, y0 + 5 * H - 20]], { dash: "dot", color: MUTED, sw: 1 });
      small(S, x0 + v * k, y0 + 5 * H - 12, `${v}%`, { align: "center" });
    });
    MODELS.forEach(([name, p1, p3], i) => {
      const cy = y0 + i * H;
      S.text(0, cy - 12, name, { size: 18 });
      S.line([[x0 + p3 * k + 8, cy], [x0 + p1 * k - 9, cy]], { color: AMBER, sw: 4 });
      dot(S, x0 + p1 * k, cy, 14, { sw: 2 });
      dot(S, x0 + p3 * k, cy, 10, { sw: 6 });
      ink(S, x0 + p3 * k - 14, cy - 10, f1(p3), { align: "right" });
      ink(S, x0 + p1 * k + 14, cy - 10, f1(p1));
    });
    small(S, 0, y0 + 5 * H + 26, "9 of 22 models solve no task.", { size: 18, color: INK });
    save(S, "pass-gap");
  }
  // B5 failure-mix as a dot plot by failure type
  {
    const S = new Scene();
    small(S, 0, 0, "Share of each model's missed checks");
    dot(S, 8, 42, 16, { sw: 3 });
    ink(S, 24, 32, "Claude Fable 5.2");
    S.box(212, 34, 16, 16, "", { sw: 3 });
    ink(S, 238, 32, "GPT-6.2 Astra");
    const x0 = 190, k = 560 / 100, y0 = 120, H = 88;
    [0, 50, 100].forEach((v) => {
      S.line([[x0 + v * k, y0 - 26], [x0 + v * k, y0 + 3 * H - 34]], { dash: "dot", color: MUTED, sw: 1 });
      small(S, x0 + v * k, y0 + 3 * H - 26, `${v}%`, { align: "center" });
    });
    KINDS.forEach((kind, r) => {
      const cy = y0 + r * H;
      S.text(0, cy - 12, kind, { size: 18 });
      const [fa, as] = [MIX[0][1][r], MIX[1][1][r]];
      S.line([[x0 + Math.min(fa, as) * k, cy], [x0 + Math.max(fa, as) * k, cy]], { color: r === 0 ? AMBER : MUTED, sw: r === 0 ? 4 : 1 });
      dot(S, x0 + fa * k, cy, 16, { sw: 3 });
      S.box(x0 + as * k - 8, cy - 8, 16, 16, "", { sw: 3 });
      ink(S, x0 + fa * k, cy - 34, `${fa}%`, { align: "center" });
      ink(S, x0 + as * k, cy + 12, `${as}%`, { align: "center" });
    });
    small(S, 0, y0 + 3 * H + 10, "Every non-OpenAI model looks like Fable\n(about two thirds not asking).", { size: 18 });
    save(S, "failure-mix");
  }
}
