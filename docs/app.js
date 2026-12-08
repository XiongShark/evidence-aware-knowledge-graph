"use strict";

const {courses, roles, sources, levels, terminal, courseStory, roleStory} = globalThis.courseAtlas;
const sound = globalThis.sceneSound;
const english = document.documentElement.lang.startsWith("en");
const ui = (chinese, translation) => english ? translation : chinese;
const $ = id => document.getElementById(id);
const courseById = new Map(courses.map(course => [course.id, course]));
const roleById = new Map(roles.map(role => [role.id, role]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const sceneByRoute = {
  match: "intro", "match-role": "match", "match-course": "match",
  "story-course": "story", "story-role": "story",
  scanner: "scanner", depth: "depth", technical: "technical",
};
const state = {
  route: null,
  direction: "course",
  goalRole: null,
  reviewRole: null,
  reviewCourse: null,
  selected: new Set(),
  roleCourses: new Set(),
  showGaps: false,
  level: 3,
  query: "gaps",
  format: "code",
  resultsReady: false,
};
const labels = {
  covered: ui("已覆盖", "Covered"),
  partial: ui("部分覆盖", "Partly covered"),
  related: ui("仅主题相关", "Related topic"),
  missing: ui("待补强", "Needs practice"),
};

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
function button(className, text, action) {
  const element = node("button", className, text);
  element.type = "button";
  element.addEventListener("click", action);
  return element;
}
function brief(item) {
  const element = node("span", "node-copy");
  element.append(node("strong", null, item.label ?? item.name));
  if (item.code) element.append(node("small", null, item.code));
  return element;
}
function pulse(element, keyframes, duration = 390) {
  if (!reduced.matches && element.animate) element.animate(keyframes, {duration, easing: "cubic-bezier(.2,.8,.2,1)"});
}
function quote(text, focus) {
  const element = node("blockquote");
  element.lang = "en";
  const start = focus ? text.indexOf(focus) : -1;
  if (start < 0 || !focus) element.textContent = text;
  else element.append(text.slice(0, start), node("mark", null, focus), text.slice(start + focus.length));
  return element;
}
function renderSound() {
  const control = $("sound");
  const playing = sound.isPlaying();
  control.setAttribute("aria-pressed", String(playing));
  control.title = playing ? ui("静音", "Mute sound") : ui("播放音乐和音效", "Turn sound on");
}
$("sound").addEventListener("click", () => {
  sound.setEnabled(!sound.isPlaying());
});
document.addEventListener("scene-sound-change", renderSound);
function unlockSoundOnInteraction(event) {
  if (event.isTrusted && !event.target.closest?.("#sound")) sound.unlock(true);
}
document.addEventListener("click", unlockSoundOnInteraction, true);
document.addEventListener("keydown", event => {
  if (!event.repeat && !event.metaKey && !event.ctrlKey && !event.altKey) {
    unlockSoundOnInteraction(event);
  }
}, true);
for (const entry of document.querySelectorAll(".intent")) {
  const preview = () => sound.play(entry.dataset.tone === "warm" ? "warmHover" : "coolHover");
  entry.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") preview(); });
  entry.addEventListener("focus", () => { if (entry.matches(":focus-visible")) preview(); });
}

const storyFrame = $("story-frame");
const storySteps = [...$("story-steps").children];
const storyToggle = $("story-toggle");
const storySummary = $("story-summary");
const storyContinue = $("story-continue");
const storyNodes = [...storyFrame.querySelectorAll(".story-node")];
const storyStars = storyNodes.map(item => item.querySelector(".story-star"));
const storyPaths = [...$("story-lines").children];
const storyDuration = 11000;
const stepStillTimes = [1900, 5750, 8780, storyDuration];
let storyElapsed = 0;
let storyStart = 0;
let storyFrameRequest;
let resumeStoryOnReturn = false;
let contextQuotes = [];

function createStory(route) {
  const courseFirst = route === "story-course";
  const data = courseFirst ? courseStory : roleStory;
  const source = sources[data.reference];
  const course = courseById.get(source.course);
  const role = roleById.get(data.role);
  const requirement = role.requirements.find(item => item.id === data.requirement);
  const jdExcerpt = requirement.parts[0].focus;
  return {
    courseFirst, data, source, course, role, jdExcerpt,
    title: courseFirst ? ui("从课程原文到岗位", "From a course outline to a role")
      : ui("从岗位 JD 到课程", "From a job description to a course"),
    nextRoute: courseFirst ? "match-role" : "match-course",
  };
}

function storyHeading(container, label, title) {
  container.replaceChildren(node("p", "story-label", label), node("h2", null, title));
}

function prepareStory(story) {
  const {courseFirst, data, source, course, role, jdExcerpt} = story;
  const courseName = `${course.code} · ${course.label}`;
  const first = $("story-source");
  const entity = $("story-entity");
  const last = $("story-target");
  contextQuotes = [];

  if (courseFirst) {
    storyHeading(first, ui("课程大纲", "Course outline"), courseName);
    const list = node("div", "story-excerpts");
    contextQuotes = data.context.map(excerpt => quote(excerpt));
    list.append(...contextQuotes);
    list.append(quote(source.quote, data.verb));
    first.append(list);
    storyHeading(entity, ui("课程能力", "Course outcome"), data.topic);
    const tags = node("div", "story-tags");
    tags.append(node("span", null, `Action · ${data.action}`),
      node("span", null, `Level · L${source.level} ${levels[source.level - 1].name}`));
    entity.append(tags);
    storyHeading(last, role.name, data.requirementLabel);
    last.append(quote(jdExcerpt));
  } else {
    storyHeading(first, ui("岗位 JD", "Job description"), role.name);
    first.append(quote(jdExcerpt, "full-stack applications"));
    storyHeading(entity, ui("拆出可对照的需求", "Requirement to compare"), data.topic);
    storyHeading(last, ui("课程大纲", "Course outline"), courseName);
    last.append(quote(source.quote, source.focus));
  }
  storySummary.textContent = data.summary;
}

function layoutStoryLines() {
  const frame = storyFrame.getBoundingClientRect();
  if (!frame.width) return;
  $("story-lines").setAttribute("viewBox", `0 0 ${frame.width} ${frame.height}`);
  const points = storyStars.map(star => {
    const box = star.getBoundingClientRect();
    return [box.left - frame.left + box.width / 2, box.top - frame.top + box.height / 2];
  });
  storyPaths.forEach((path, index) => {
    const [startX, startY] = points[index];
    const [endX, endY] = points[index + 1];
    path.setAttribute("d", `M ${startX} ${startY} L ${endX} ${endY}`);
  });
}

function paintStory(time) {
  const fade = (from, to) => {
    const progress = Math.max(0, Math.min(1, (time - from) / (to - from)));
    return progress * progress * (3 - 2 * progress);
  };
  const phase = time >= 9000 ? 3 : time >= 6000 ? 2 : time >= 3000 ? 1 : 0;
  const values = {
    "source-in": fade(80, 650),
    "quote-one": fade(310, 980),
    "quote-two": fade(660, 1350),
    "quote-three": fade(980, 1760),
    "context-out": fade(3000, 4340),
    "key-glow": fade(3180, 4120),
    "first-line": fade(3630, 4960),
    "entity-star": fade(4670, 5120),
    "entity-in": fade(4850, 5730),
    "second-line": fade(6090, 7660),
    "target-star": fade(7350, 7860),
    "target-in": fade(7620, 8720),
    "summary-in": fade(9110, 10260),
  };
  for (const [name, value] of Object.entries(values)) {
    storyFrame.style.setProperty(`--${name}`, value.toFixed(3));
  }
  storySummary.style.setProperty("--summary-in", values["summary-in"].toFixed(3));
  if (storyFrame.dataset.step !== String(phase)) {
    storyFrame.dataset.step = phase;
    storySteps.forEach((button, index) => {
      if (index === phase) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    storyContinue.textContent = phase === 3 ? ui("进入匹配", "Explore matches") : ui("跳到匹配", "Skip to matches");
  }
  setStoryVisibility(storyNodes[1], time >= 4850);
  setStoryVisibility(storyNodes[2], time >= 7620);
  setStoryVisibility(storySummary, time >= 9110);
  for (const passage of contextQuotes) setStoryVisibility(passage, time < 4340);
}

function setStoryVisibility(element, visible) {
  const hidden = String(!visible);
  if (element.getAttribute("aria-hidden") !== hidden) element.setAttribute("aria-hidden", hidden);
}

function renderStoryControls() {
  const finished = storyElapsed >= storyDuration;
  storyToggle.textContent = finished ? ui("重播", "Replay")
    : storyFrameRequest === undefined ? ui("播放", "Play") : ui("暂停", "Pause");
  storyToggle.hidden = reduced.matches && !finished;
}

function pauseStory() {
  cancelAnimationFrame(storyFrameRequest);
  storyFrameRequest = undefined;
  sound.setStoryPlaying(false);
  renderStoryControls();
}

function tickStory(now) {
  const previous = storyElapsed;
  storyElapsed = Math.min(storyDuration, now - storyStart);
  paintStory(storyElapsed);
  if (previous < 7780 && storyElapsed >= 7780) sound.play("arrival");
  if (storyElapsed < storyDuration) storyFrameRequest = requestAnimationFrame(tickStory);
  else pauseStory();
}

function playStory() {
  if (storyElapsed >= storyDuration) {
    storyElapsed = reduced.matches ? stepStillTimes[0] : 0;
    paintStory(storyElapsed);
    if (reduced.matches) storySteps[0].focus({preventScroll: true});
  }
  if (!reduced.matches && !document.hidden) {
    storyStart = performance.now() - storyElapsed;
    storyFrameRequest = requestAnimationFrame(tickStory);
    sound.setStoryPlaying(true);
  }
  renderStoryControls();
}

function openStory(route, returning) {
  const story = createStory(route);
  $("story-title").textContent = story.title;
  updateTitleLink("story-continue", story.nextRoute);
  prepareStory(story);
  storyElapsed = returning ? storyDuration : reduced.matches ? stepStillTimes[0] : 0;
  paintStory(storyElapsed);
  layoutStoryLines();
  if (!returning && !reduced.matches) playStory();
  else renderStoryControls();
}

storyToggle.addEventListener("click", () => storyFrameRequest === undefined ? playStory() : pauseStory());
storySteps.forEach((button, index) => button.addEventListener("click", () => {
  pauseStory();
  storyElapsed = stepStillTimes[index];
  paintStory(storyElapsed);
  renderStoryControls();
}));
document.addEventListener("visibilitychange", () => {
  if (!state.route?.startsWith("story-")) return;
  if (document.hidden) {
    resumeStoryOnReturn = storyFrameRequest !== undefined;
    pauseStory();
  } else if (resumeStoryOnReturn) {
    resumeStoryOnReturn = false;
    playStory();
  }
});
if ("ResizeObserver" in window) new ResizeObserver(layoutStoryLines).observe(storyFrame);
else window.addEventListener("resize", layoutStoryLines);

function linkState(links) {
  if (links.some(link => link.kind === "covered")) return "covered";
  if (links.some(link => link.kind === "partial")) return "partial";
  return links.length ? "related" : "missing";
}
function evaluate(role, ids) {
  const requirements = role.requirements.map(requirement => {
    const parts = requirement.parts.map(part => {
      const selectedLinks = part.links.filter(link => ids.has(sources[link.reference].course));
      return {...part, selectedLinks, status: linkState(selectedLinks)};
    });
    const covered = parts.filter(part => part.status === "covered").length;
    const status = covered === parts.length ? "covered"
      : covered || parts.some(part => part.status === "partial") ? "partial"
      : parts.some(part => part.status === "related") ? "related" : "missing";
    return {...requirement, parts, covered, status};
  });
  const covered = requirements.reduce((sum, req) => sum + req.covered, 0);
  const total = requirements.reduce((sum, req) => sum + req.parts.length, 0);
  return {requirements, covered, total, percent: Math.round(100 * covered / total)};
}
function rank(items, score) {
  return items.map(item => ({item, ...score(item)}))
    .sort((a, b) => b.covered * a.total - a.covered * b.total);
}

const comparisons = new Map(courses.map(course => [
  course.id,
  new Map(roles.map(role => [role.id, evaluate(role, new Set([course.id]))])),
]));

function courseRanking(role) {
  return role ? rank(courses, course => comparisons.get(course.id).get(role.id)) : [];
}

function roleRanking() {
  return state.selected.size ? rank(roles, role => evaluate(role, state.selected)) : [];
}

function winningItem(ranking) {
  return ranking.find(item => item.covered > 0)?.item ?? null;
}

function bestCourse(ranking) {
  return courseById.get(state.reviewCourse) ?? winningItem(ranking);
}

function bestRole(ranking) {
  return roleById.get(state.reviewRole) ?? winningItem(ranking);
}

function activeCourses() {
  return state.direction === "role" ? state.roleCourses : state.selected;
}

function updateTitleLink(id, route) {
  const link = $(id);
  link.href = `#${route}`;
  link.dataset.route = route;
}

function chooseRole(id) {
  if (state.goalRole === id) return;
  state.goalRole = id;
  state.reviewCourse = null;
  state.roleCourses.clear();
  state.showGaps = false;
  renderMatch();
  $("target-list").scrollLeft = 0;
  sound.play(winningItem(courseRanking(roleById.get(id))) ? "covered" : "select");
}

function renderMatch(reveal = false) {
  const fromRole = state.direction === "role";
  const role = roleById.get(state.goalRole);
  const ranking = fromRole ? courseRanking(role) : roleRanking();
  const current = fromRole ? bestCourse(ranking) : bestRole(ranking);
  const inputReady = fromRole ? Boolean(role) : Boolean(state.selected.size);
  $("match-title").textContent = fromRole ? ui("从岗位找课", "Find courses for a role") : ui("从课程找岗位", "Find roles from your courses");
  $("source-title").textContent = fromRole ? ui("感兴趣的岗位", "Choose a role") : ui("学过或感兴趣的课", "Choose your courses");
  $("target-title").textContent = fromRole ? ui("推荐课程", "Recommended courses") : ui("可尝试岗位", "Roles to explore");
  const count = state.selected.size;
  $("match-note").textContent = !inputReady
    ? (fromRole ? ui("先选一个岗位", "Choose a role first") : ui("先选至少一门课", "Choose at least one course"))
    : !winningItem(ranking)
      ? (fromRole ? ui("课库暂无明确匹配", "No direct matches in the course library")
        : ui("这组课程暂无明确匹配", "No direct matches for these courses"))
      : fromRole ? "" : ui(`已选 ${count} 门课`, `${count} ${count === 1 ? "course" : "courses"} selected`);
  $("enter-scanner").disabled = !inputReady;

  const makeTarget = ({item, covered, percent}) => ({
    item, score: percent, positive: covered > 0, selected: current?.id === item.id,
    action: () => enterMatch(item.id),
  });
  const inputs = fromRole ? roles : courses;
  const outputs = fromRole ? courses : roles;
  renderDeck($("source-list"), inputs.map(item => ({
    item,
    selected: fromRole ? state.goalRole === item.id : state.selected.has(item.id),
    action: () => fromRole ? chooseRole(item.id) : toggleCourse(item.id),
  })));
  renderDeck($("target-list"), inputReady ? ranking.map(makeTarget) : outputs.map(item => ({item})), true);
  if (reveal) {
    for (const id of ["source-list", "target-list"]) {
      const selected = $(id).querySelector('[aria-pressed="true"], [aria-current]');
      selected?.scrollIntoView({block: "nearest", inline: "nearest", behavior: "instant"});
    }
  }
  syncCourseDrift();
  scheduleBeams();
}

function renderDeck(track, entries, isResult = false) {
  const focus = track.contains(document.activeElement) ? document.activeElement.dataset.id : null;
  const oldCards = [...track.children];
  const previousOrder = oldCards.map(card => card.dataset.id).join(",");
  const previousPositions = new Map(oldCards.map(card => [card.dataset.id, card.offsetLeft]));
  const offset = track.scrollLeft;
  const cards = entries.map(({item, score, positive, selected, action}) => {
    const card = button("orbital-card", null, () => action?.());
    card.dataset.id = item.id;
    card.dataset.positive = String(Boolean(positive));
    if (!isResult) card.setAttribute("aria-pressed", String(Boolean(selected)));
    else if (selected) card.setAttribute("aria-current", "true");
    if (!action) card.setAttribute("aria-disabled", "true");
    if (score !== undefined) card.dataset.score = positive ? "positive" : "zero";
    const header = node("span", "card-meta");
    header.append(node("span", "card-code", item.code ?? ui("岗位", "Role")));
    if (score !== undefined) header.append(node("strong", "card-score", `${score}%`));
    card.append(header, node("strong", "card-title", item.label ?? item.name),
      score === undefined ? node("span", "card-description", item.what) : node("span", "card-evidence", ui("看匹配依据", "View evidence")));
    card.title = item.what;
    card.addEventListener("keydown", event => {
      const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      const children = [...track.children];
      const index = children.indexOf(card);
      const next = event.key === "Home" ? children[0]
        : event.key === "End" ? children.at(-1)
          : children[index + (event.key === "ArrowLeft" ? -1 : 1)];
      if (next) {
        next.focus({preventScroll: true});
        next.scrollIntoView({block: "nearest", inline: "nearest"});
      }
    });
    return card;
  });
  track.replaceChildren(...cards);
  const sameOrder = previousOrder === cards.map(card => card.dataset.id).join(",");
  track.scrollLeft = sameOrder || track.id === "source-list" ? offset : 0;
  if (!sameOrder && track.id === "target-list" && !reduced.matches && track.scrollLeft === offset) {
    for (const card of cards) {
      const from = previousPositions.get(card.dataset.id);
      if (from === undefined || from === card.offsetLeft || !card.animate) continue;
      const movement = card.animate([
        {translate: `${from - card.offsetLeft}px 0`, opacity: .65},
        {translate: "0 0", opacity: 1},
      ], {duration: 345, easing: "cubic-bezier(.2,.8,.2,1)"});
      movement.finished.then(scheduleBeams, () => {});
    }
  }
  if (focus) cards.find(card => card.dataset.id === focus)?.focus({preventScroll: true});
}

const pairing = $("pairing");
const tracks = [$("source-list"), $("target-list")];
const hoveredDecks = new Set();
let idleTrack;
let driftRequest;
let driftClock;
let driftPosition;
let driftDirection = 1;
let manualUntil = 0;
let heldDeck;

function runCourseDrift(now) {
  driftRequest = requestAnimationFrame(runCourseDrift);
  const elapsed = now - (driftClock ?? now);
  if (driftClock !== undefined && elapsed < 30) return;
  driftClock = now;
  const max = idleTrack.scrollWidth - idleTrack.clientWidth;
  const paused = hoveredDecks.size || heldDeck || now < manualUntil
    || tracks.some(track => track.contains(document.activeElement));
  if (paused || max <= 1 || !elapsed) {
    driftPosition = undefined;
    delete idleTrack.dataset.drifting;
    return;
  }
  const position = (driftPosition ?? idleTrack.scrollLeft) + Math.min(elapsed, 55) * driftDirection * .026;
  driftPosition = Math.max(0, Math.min(max, position));
  idleTrack.dataset.drifting = "";
  idleTrack.scrollLeft = driftPosition;
  if (position <= 0 || position >= max) driftDirection = -driftDirection;
}

function syncCourseDrift() {
  cancelAnimationFrame(driftRequest);
  if (idleTrack) delete idleTrack.dataset.drifting;
  driftClock = undefined;
  driftPosition = undefined;
  const fromRole = state.direction === "role";
  const unlocked = fromRole ? !state.goalRole : !state.selected.size;
  const visible = sceneByRoute[state.route] === "match" && !document.hidden;
  idleTrack = unlocked && visible && !reduced.matches ? tracks[fromRole ? 1 : 0] : null;
  if (idleTrack) driftRequest = requestAnimationFrame(runCourseDrift);
}

let beamFrame;
function scheduleBeams() {
  if (beamFrame !== undefined) return;
  beamFrame = requestAnimationFrame(() => {
    beamFrame = undefined;
    layoutOrbits();
  });
}

function layoutOrbits() {
  const box = pairing.getBoundingClientRect();
  if (!box.width) return;

  for (const track of tracks) {
    const center = track.scrollLeft + track.clientWidth / 2;
    const remaining = track.scrollWidth - track.clientWidth - track.scrollLeft;
    track.toggleAttribute("data-clip-start", track.scrollLeft > 1);
    track.toggleAttribute("data-clip-end", remaining > 1);
    for (const card of track.children) {
      const position = (card.offsetLeft + card.offsetWidth / 2 - center) / Math.max(track.clientWidth / 2, 1);
      card.style.setProperty("--tilt", `${Math.max(-1, Math.min(1, position)) * 7}deg`);
      card.style.setProperty("--sag", `${Math.min(position ** 2, 1) * 9}px`);
    }
  }
  const source = tracks[0];
  const target = tracks[1];
  const svg = $("connections");
  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  const paths = [];
  const visible = (card, track) => {
    const rect = card.getBoundingClientRect();
    const frame = track.getBoundingClientRect();
    const middle = rect.x + rect.width / 2;
    return middle >= frame.left && middle <= frame.right;
  };
  for (const right of target.querySelectorAll('[data-positive="true"]')) {
    if (!visible(right, target)) continue;
    const end = right.getBoundingClientRect();
    for (const left of source.querySelectorAll('[aria-pressed="true"]')) {
      if (!visible(left, source)) continue;
      if (state.direction === "course" && !comparisons.get(left.dataset.id).get(right.dataset.id).covered) continue;

      const start = left.getBoundingClientRect();
      const x1 = start.x + start.width / 2 - box.x;
      const x2 = end.x + end.width / 2 - box.x;
      const y1 = start.bottom - box.y - 3;
      const y2 = end.top - box.y + 3;
      const bend = (y1 + y2) / 2;
      const shape = `M ${x1} ${y1} C ${x1} ${bend} ${x2} ${bend} ${x2} ${y2}`;
      for (const style of ["beam-line", "beam-pulse"]) {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("class", style);
        path.setAttribute("d", shape);
        path.setAttribute("pathLength", "100");
        paths.push(path);
      }
    }
  }
  svg.replaceChildren(...paths);
}

for (const track of tracks) {
  track.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") hoveredDecks.add(track);
  });
  track.addEventListener("pointerleave", () => hoveredDecks.delete(track));
  track.addEventListener("wheel", event => {
    manualUntil = performance.now() + 1450;
    if (event.ctrlKey || !event.cancelable || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1;
    const max = track.scrollWidth - track.clientWidth;
    const position = Math.max(0, Math.min(max, track.scrollLeft + unit * event.deltaY));
    if (position === track.scrollLeft) return;
    event.preventDefault();
    track.scrollLeft = position;
  }, {passive: false});
  track.addEventListener("scroll", scheduleBeams, {passive: true});
  track.addEventListener("transitionend", event => {
    if (event.propertyName === "transform") scheduleBeams();
  });
  track.addEventListener("focusin", scheduleBeams);
  track.addEventListener("focusout", scheduleBeams);
  let drag;
  let suppressClick = false;
  track.addEventListener("pointerdown", event => {
    heldDeck = track;
    suppressClick = false;
    if (event.pointerType === "mouse" && event.button === 0) {
      drag = {x: event.clientX, scroll: track.scrollLeft, id: event.pointerId};
    }
  });
  track.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId || track.scrollWidth <= track.clientWidth) return;
    const distance = event.clientX - drag.x;
    if (Math.abs(distance) < 6 && !suppressClick) return;
    suppressClick = true;
    if (!track.hasPointerCapture(event.pointerId)) track.setPointerCapture(event.pointerId);
    track.dataset.dragging = "";
    track.scrollLeft = drag.scroll - distance;
  });
  for (const type of ["pointerup", "pointerleave", "pointercancel", "lostpointercapture"]) {
    track.addEventListener(type, () => {
      if (heldDeck === track) {
        heldDeck = undefined;
        manualUntil = performance.now() + 1450;
      }
      drag = null;
      delete track.dataset.dragging;
    });
  }
  track.addEventListener("click", event => {
    if (suppressClick && event.detail > 0) event.stopImmediatePropagation();
    suppressClick = false;
  }, true);
}
if ("ResizeObserver" in window) new ResizeObserver(scheduleBeams).observe(pairing);
else window.addEventListener("resize", scheduleBeams);
document.addEventListener("visibilitychange", syncCourseDrift);
reduced.addEventListener("change", () => {
  if (reduced.matches && state.route?.startsWith("story-")) {
    pauseStory();
    storyElapsed = stepStillTimes[Number(storyFrame.dataset.step)];
    paintStory(storyElapsed);
    renderStoryControls();
  }
  syncCourseDrift();
  scheduleBeams();
});

const library = $("library");
function openLibrary() {
  $("library-hint").textContent = ui("点课程加入，或移除已选课程。", "Select a course to add or remove it.");
  const items = courses.map(course => {
    const item = button("library-item", null, () => toggleCourse(course.id));
    item.dataset.course = course.id;
    item.append(brief(course), node("span", "tray-mark"));
    item.title = course.name;
    return item;
  });
  $("library-list").replaceChildren(...items);
  updateLibrary();
  library.showModal();
  sound.play("paper");
}

function updateLibrary() {
  const selected = activeCourses();
  for (const item of $("library-list").children) {
    const added = selected.has(item.dataset.course);
    item.setAttribute("aria-pressed", String(added));
    item.lastElementChild.textContent = added ? "✓" : "+";
  }
  $("library-status").textContent = ui(`已选 ${selected.size} 门`, `${selected.size} selected`);
}

$("open-scan-library").addEventListener("click", openLibrary);

function coverageTotal(selected) {
  const pool = state.direction === "role" && state.goalRole ? [roleById.get(state.goalRole)] : roles;
  return pool.reduce((total, role) => total + evaluate(role, selected).covered, 0);
}

function toggleCourse(id) {
  const selected = activeCourses();
  const before = coverageTotal(selected);
  if (selected.has(id)) selected.delete(id);
  else selected.add(id);
  state.reviewRole = null;
  if (state.direction === "role") state.reviewCourse = null;

  if (state.route === "scanner") renderScan();
  else {
    renderMatch();
    $("target-list").scrollLeft = 0;
  }
  updateLibrary();
  sound.play(coverageTotal(selected) > before ? "covered" : "select");
}

$("clear").addEventListener("click", () => {
  activeCourses().clear();
  state.reviewRole = null;
  renderScan();
  $("open-scan-library").focus({preventScroll: true});
  sound.play("select");
});

$("gap-filter").addEventListener("click", () => {
  state.showGaps = !state.showGaps;
  renderScan();
  sound.play("select");
});

function renderRanking(container, list, selected, activate) {
  const focus = container.contains(document.activeElement) ? document.activeElement.dataset.id : null;
  const offset = container.scrollTop;
  const entries = list.map(entry => {
    const row = button("rank-item", null, () => activate(entry.item.id));
    row.dataset.id = entry.item.id;
    row.dataset.zero = String(!entry.covered);
    row.setAttribute("aria-pressed", String(entry.item.id === selected?.id));
    row.append(brief(entry.item), node("strong", "card-score", `${entry.percent}%`));
    return row;
  });
  container.replaceChildren(...entries);
  container.scrollTop = offset;
  if (focus) entries.find(row => row.dataset.id === focus)?.focus({preventScroll: true});
}

function renderTray() {
  const selected = activeCourses();
  const tray = $("course-tray");
  const focused = tray.contains(document.activeElement) ? document.activeElement.dataset.course : null;
  const existing = new Map([...tray.querySelectorAll("[data-course]")].map(el => [el.dataset.course, el]));
  for (const [id, el] of existing) {
    if (!selected.has(id)) el.remove();
  }
  if (selected.size) {
    tray.querySelector(".empty-courses")?.remove();
    for (const id of selected) {
      if (existing.has(id)) continue;
      const course = courseById.get(id);
      const item = button("tray-item", null, () => toggleCourse(id));
      item.dataset.course = id;
      item.title = course.name;
      item.setAttribute("aria-label", ui(`移除 ${course.label}`, `Remove ${course.label}`));
      item.append(brief(course), node("span", "tray-mark", "×"));
      tray.append(item);
    }
  } else if (!tray.childElementCount) {
    tray.append(node("p", "empty-courses", ui("还没加课", "No courses selected")));
  }
  if (focused && !selected.has(focused)) $("open-scan-library").focus({preventScroll: true});
  $("selected-count").textContent = selected.size;
  $("clear").disabled = !selected.size;
}

let tilesFor = null;
const tiles = new Map();
function buildTiles(role) {
  tilesFor = role.id;
  tiles.clear();
  const elements = role.requirements.map(req => {
    const tile = button("task", null, () => openEvidence(role, req.id));
    tile.setAttribute("aria-haspopup", "dialog");
    const marks = node("span", "task-marks");
    marks.setAttribute("aria-hidden", "true");
    const bits = req.parts.map(() => node("i"));
    marks.append(...bits);
    const caption = node("span");
    tile.append(node("strong", null, req.title), marks, caption);
    tiles.set(req.id, {tile, bits, caption});
    return tile;
  });
  $("requirements").replaceChildren(...elements);
}

function renderScan() {
  const fromRole = state.direction === "role";
  const roleList = fromRole ? [] : roleRanking();
  const role = fromRole ? roleById.get(state.goalRole) : bestRole(roleList);
  const courseList = fromRole ? courseRanking(role) : [];
  const course = bestCourse(courseList);
  const selected = activeCourses();
  const ids = fromRole && state.reviewCourse ? new Set([state.reviewCourse])
    : fromRole && !selected.size && course ? new Set([course.id]) : selected;

  $("scanner-title").textContent = fromRole ? ui("这个岗位该选什么课？", "Which courses suit this role?")
    : ui("我能尝试哪些岗位？", "Which roles could I explore?");
  updateTitleLink("back-to-pair", fromRole ? "match-role" : "match-course");
  $("course-recommendations").hidden = !fromRole;
  $("role-recommendations").hidden = fromRole || !selected.size;
  renderRanking($("role-ranking"), roleList, role, id => {
    state.reviewRole = id;
    state.showGaps = false;
    renderScan();
    sound.play("select");
  });
  renderRanking($("course-ranking"), courseList, course, id => {
    state.reviewCourse = id;
    state.showGaps = false;
    renderScan();
    sound.play("select");
  });

  const empty = $("scan-empty");
  empty.hidden = Boolean(role) && (fromRole || Boolean(winningItem(roleList)));
  empty.textContent = fromRole ? ui("先回卡牌选一个岗位", "Go back to the cards and choose a role")
    : selected.size ? ui("这组课程暂无明确匹配", "No direct matches for these courses")
      : ui("先加一门课，看看有哪些岗位", "Add a course to explore roles");
  $("result-detail").hidden = !role;
  renderTray();
  if (!role) {
    $("scan-status").textContent = empty.textContent;
    return;
  }

  const result = evaluate(role, ids);
  if (tilesFor !== role.id) buildTiles(role);
  $("comparison-caption").textContent = fromRole && course && (state.reviewCourse || !selected.size)
    ? ui(`课程对比 · ${course.label}`, `Course comparison · ${course.label}`) : ui("课程组合", "Course combination");
  $("role-name").textContent = role.name;
  $("role-description").textContent = role.what;
  $("coverage-percent").textContent = `${result.percent}%`;
  $("coverage-meter").style.transform = `scaleX(${result.covered / result.total})`;
  $("gap-filter").setAttribute("aria-pressed", String(state.showGaps));
  $("gap-filter").textContent = state.showGaps ? ui("显示全部", "Show all") : ui("看怎么补", "Show gaps");
  for (const req of result.requirements) {
    const {tile, bits, caption} = tiles.get(req.id);
    tile.dataset.state = req.status;
    tile.hidden = state.showGaps && req.status === "covered";
    const gaps = req.parts.length - req.covered;
    caption.textContent = state.showGaps ? ui(`${gaps} 项待补强`, `${gaps} ${gaps === 1 ? "gap" : "gaps"}`) : labels[req.status];
    req.parts.forEach((part, index) => {
      bits[index].dataset.state = part.status;
      bits[index].hidden = state.showGaps && part.status === "covered";
    });
  }
  $("no-gaps").hidden = !state.showGaps || result.requirements.some(req => req.status !== "covered");
  $("scan-status").textContent = ui(`${role.name}，岗位需求覆盖 ${result.percent}%`, `${role.name}, ${result.percent}% of requirements covered`);
}

const evidence = $("evidence");
function openEvidence(role, id) {
  const selected = activeCourses();
  const preview = state.direction === "role" && (state.reviewCourse || !selected.size)
    ? bestCourse(courseRanking(role)) : null;
  const ids = preview ? new Set([preview.id]) : selected;
  const req = evaluate(role, ids).requirements.find(item => item.id === id);
  $("evidence-role").textContent = role.name;
  $("evidence-title").textContent = req.title;
  const sections = req.parts.filter(part => !state.showGaps || part.status !== "covered").map(part => {
    const section = node("section", "evidence-part");
    const header = node("div", "part-head");
    header.append(node("h3", null, part.label), node("span", null, labels[part.status]));
    const columns = node("div", "quotes");
    const courseQuote = node("div", "quote");
    const jdQuote = node("div", "quote");
    jdQuote.append(node("h4", null, ui("岗位 JD", "Job description")), quote(req.quote, part.focus));
    columns.append(courseQuote, jdQuote);

    const gap = node("div", "evidence-gap");
    const gapText = node("p");
    gap.append(node("h4", null, ui("岗位还要求什么", "What the role still requires")), gapText);
    const next = node("div", "evidence-next");
    next.append(node("h4", null, ui("下一步怎么补", "What to practise next")), node("p", null, part.gap));
    const priority = {covered: 0, partial: 1, related: 2};
    const links = [...part.links].sort((a, b) =>
      Number(ids.has(sources[b.reference].course)) - Number(ids.has(sources[a.reference].course))
      || priority[a.kind] - priority[b.kind]);
    const picks = node("div", "query-controls quote-switch");

    function showLink(index) {
      const link = links[index];
      const source = sources[link.reference];
      const course = courseById.get(source.course);
      courseQuote.replaceChildren(node("h4", null, ui("课程大纲", "Course outline")),
        node("p", "quote-origin", `${course.code} ${course.label} · ${source.origin}`), quote(source.quote, source.focus));
      if (source.level) {
        const level = levels[source.level - 1];
        const explanation = node("details", "evidence-level");
        explanation.append(node("summary", null, ui(`课程 L${source.level} · ${level.name}`, `Course L${source.level} · ${level.name}`)),
          node("p", null, level.reference === link.reference ? level.reason
            : ui(`本条大纲以「${source.focus}」为依据，归入「${level.name}」。`, `The phrase “${source.focus}” supports the level ${level.name}.`)));
        explanation.addEventListener("toggle", () => { if (explanation.open) sound.play("dial", source.level); });
        courseQuote.append(explanation);
      }
      gapText.textContent = ui(`${part.label}。 ${link.note}`, `${part.label}. ${link.note}`);
      gap.hidden = part.status === "covered" && link.kind === "covered" && ids.has(course.id);
      next.hidden = gap.hidden;
      courseQuote.querySelector(".add-course")?.remove();
      if (!selected.has(course.id)) {
        const add = button("button quiet add-course", ui("加入这门课", "Add this course"), () => {
          evidence.close();
          state.reviewCourse = null;
          toggleCourse(course.id);
        });
        courseQuote.append(add);
      }
      [...picks.children].forEach((item, i) => item.setAttribute("aria-pressed", String(i === index)));
    }

    if (links.length) {
      if (links.length > 1) links.forEach((link, i) => {
        const course = courseById.get(sources[link.reference].course);
        picks.append(button(null, `${course.label} · ${labels[link.kind]}`, () => {
          showLink(i);
          sound.play("select");
        }));
      });
      showLink(0);
    } else {
      courseQuote.append(node("h4", null, ui("课程大纲", "Course outline")),
        node("p", null, ui("课库暂无对应片段。", "No matching excerpt in the course library.")));
      gapText.textContent = ui("现有课程片段中没有找到这一项的证据。", "The course excerpts do not show evidence for this requirement.");
    }
    section.append(header);
    if (picks.childElementCount) section.append(picks);
    section.append(columns, gap, next);
    return section;
  });
  const levelsLink = node("a", "plain-link level-link", ui("课程怎么分级？", "How are course levels assigned?"));
  levelsLink.href = "#depth";
  levelsLink.dataset.route = "depth";
  levelsLink.addEventListener("click", () => evidence.close());
  $("evidence-content").replaceChildren(...sections, levelsLink);
  evidence.showModal();
  $("evidence-content").scrollTop = 0;
  sound.play("paper");
}
for (const dialog of [library, evidence]) {
  dialog.querySelector(".close").addEventListener("click", () => sound.play("paper"));
}
$("library-done").addEventListener("click", () => sound.play("select"));

const range = $("level");
const ticks = levels.map((level, index) => {
  const tick = button(null, null, () => setLevel(index + 1));
  tick.setAttribute("aria-label", `L${index + 1} ${level.name}`);
  tick.append(node("strong", null, `L${index + 1}`), node("span", "tick-wide", level.name),
    node("span", "tick-compact", ui(level.name.replace("与", ""), ["Know", "Explain", "Apply", "Evaluate", "Design"][index])));
  return tick;
});
$("ticks").append(...ticks);
function renderDepth() {
  const value = state.level;
  const level = levels[value - 1];
  const source = sources[level.reference];
  const course = courseById.get(source.course);
  range.value = value;
  range.setAttribute("aria-valuetext", `L${value} ${level.name}`);
  range.style.setProperty("--dial", `${(value - 1) * 25}%`);
  $("depth-panel").style.setProperty("--rings", .62 + value * .18);
  $("depth-index").textContent = `L${value}`;
  $("level-action").textContent = `${level.name} · ${level.action}`;
  $("level-title").textContent = level.title;
  $("level-source").textContent = `${course.code} ${course.name} · ${source.origin}`;
  $("level-quote").replaceChildren(quote(source.quote, level.focus ?? source.focus));
  $("level-reason").textContent = level.reason;
  ticks.forEach((item, index) => item.setAttribute("aria-pressed", String(value === index + 1)));
}
function setLevel(value) {
  if (state.level === value) return;
  state.level = value;
  renderDepth();
  pulse($("level-title"), [{transform: "translateX(5px)", opacity: .45}, {transform: "none", opacity: 1}], 260);
  sound.play("dial", value);
}
range.addEventListener("input", () => setLevel(Number(range.value)));

const formats = [...$("formats").querySelectorAll("[data-format]")];
const queries = [...document.querySelectorAll("[data-query]")];
function renderTerminal() {
  const result = terminal[state.query];
  const container = $("terminal-content");
  const language = state.query === "shacl" ? "SHACL" : "SPARQL";
  const count = result.rows.length;
  $("terminal-status").textContent = state.resultsReady
    ? ui(`${language} · ${count} 行构建结果`, `${language} · ${count} saved ${count === 1 ? "result" : "results"}`) : language;
  $("run").textContent = state.query === "shacl" ? ui("核验", "Validate") : ui("运行", "Run");
  for (const option of queries) option.setAttribute("aria-pressed", String(option.dataset.query === state.query));
  for (const option of formats) {
    option.disabled = option.dataset.format !== "code" && !state.resultsReady;
    option.setAttribute("aria-pressed", String(option.dataset.format === state.format));
  }
  if (state.format === "code") {
    const pre = node("pre");
    pre.append(node("code", null, result.code));
    container.replaceChildren(pre);
  } else if (state.format === "json") {
    const rows = result.rows.map(row => Object.fromEntries(result.columns.map((column, i) => [column, row[i]])));
    container.replaceChildren(node("pre", null, JSON.stringify(rows, null, 2)));
  } else {
    const table = node("table");
    const head = table.createTHead().insertRow();
    for (const column of result.columns) {
      const th = node("th", null, column);
      th.scope = "col";
      head.append(th);
    }
    const body = table.createTBody();
    for (const row of result.rows) {
      const tr = body.insertRow();
      for (const value of row) tr.insertCell().textContent = value;
    }
    container.replaceChildren(table);
  }
  container.scrollTop = 0;
}
for (const option of queries) option.addEventListener("click", () => {
  state.query = option.dataset.query;
  state.format = "code";
  state.resultsReady = false;
  renderTerminal();
  sound.play("select");
});
for (const option of formats) option.addEventListener("click", () => {
  state.format = option.dataset.format;
  renderTerminal();
  sound.play("select");
});
$("run").addEventListener("click", () => {
  state.resultsReady = true;
  state.format = "table";
  renderTerminal();
  pulse($("terminal-content"), [{opacity: .25}, {opacity: 1}], 240);
  sound.play("finish");
});

const nav = document.querySelector(".topbar nav");
const scenes = [...document.querySelectorAll(".scene")];
let evidenceOnArrival;
function validRoute(hash) {
  const route = hash.replace(/^#/, "");
  if (route === "levels") return "depth";
  return Object.hasOwn(sceneByRoute, route) ? route : "match";
}
function showScene(route, returning = false) {
  pauseStory();
  resumeStoryOnReturn = false;
  state.route = route;
  sound.setScene(sceneByRoute[route]);
  if (route === "match-role" || route === "story-course") state.direction = "role";
  if (route === "match-course" || route === "story-role") state.direction = "course";
  document.body.dataset.scene = sceneByRoute[route];
  document.body.dataset.tone = state.direction === "role" ? "warm" : "cool";
  const scene = $(`scene-${sceneByRoute[route]}`);
  for (const item of scenes) {
    item.hidden = scene !== item;
  }
  const current = route === "technical" ? "technical" : "match";
  for (const item of nav.querySelectorAll("[data-route]")) {
    if (item.dataset.route === current) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  }
  if (sceneByRoute[route] === "match") {
    renderMatch(true);
    pulse(pairing, [{opacity: 0, transform: "translateY(10px)"}, {opacity: 1, transform: "none"}], 440);
  } else {
    hoveredDecks.clear();
    heldDeck = undefined;
    syncCourseDrift();
  }
  if (sceneByRoute[route] === "story") openStory(route, returning);
  if (route === "scanner") renderScan();
  if (route === "depth") renderDepth();
  if (route === "technical") renderTerminal();
  scene.scrollTop = 0;
  return scene;
}
function present(route, {trigger, focus = true, animate = true, returning = false} = {}) {
  if (route === state.route) return;
  const canAnimate = animate && !reduced.matches;
  const origin = canAnimate && trigger?.querySelector(".intent-label")?.getBoundingClientRect();
  const sharedLight = $("arrival-light");
  sharedLight.getAnimations?.().forEach(animation => animation.cancel());
  const scene = showScene(route, returning);
  if (canAnimate) pulse(scene, [{opacity: .28}, {opacity: 1}], 470);
  if (origin?.width && scene.id === "scene-story") {
    const stage = $("stage").getBoundingClientRect();
    const star = $("story-source-spark").getBoundingClientRect();
    const fromX = origin.left - stage.left + origin.width * .64;
    const fromY = origin.top - stage.top + origin.height / 2;
    const toX = star.left - stage.left + star.width / 2;
    const toY = star.top - stage.top + star.height / 2;
    sharedLight.animate?.([
      {transform: `translate(${fromX}px, ${fromY}px) scale(1.48)`, opacity: .55},
      {transform: `translate(${toX}px, ${toY}px) scale(.64)`, opacity: .36, offset: .75},
      {transform: `translate(${toX}px, ${toY}px) scale(.24)`, opacity: 0},
    ], {duration: 820, easing: "cubic-bezier(.22,.68,.29,1)"});
  }
  if (focus) scene.querySelector("h1")?.focus({preventScroll: true});
  if (scene.id === "scene-scanner" && evidenceOnArrival) {
    const {role, requirement} = evidenceOnArrival;
    evidenceOnArrival = undefined;
    openEvidence(role, requirement);
  }
}

function navigate(route, {trigger, cue = "change"} = {}) {
  if (location.hash !== `#${route}`) {
    try {
      history.pushState({direction: state.direction}, "", `#${route}`);
    } catch (error) {
      if (error.name !== "SecurityError") throw error;
      location.hash = route;
    }
  }
  const changed = route !== state.route;
  present(route, {trigger});
  if (cue && changed) sound.play(cue);
}
document.addEventListener("click", event => {
  const action = event.target.closest("[data-route]");
  if (!action || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate(action.dataset.route, {trigger: action, cue: action.dataset.tone});
});
function enterMatch(target) {
  const fromRole = state.direction === "role";
  state.reviewCourse = fromRole ? target ?? null : null;
  state.reviewRole = fromRole ? null : target ?? null;
  state.showGaps = false;
  if (target) {
    const role = roleById.get(fromRole ? state.goalRole : target);
    const selected = fromRole ? new Set([target]) : activeCourses();
    const {requirements} = evaluate(role, selected);
    const requirement = requirements.find(req => req.covered && req.status === "partial")
      ?? requirements.find(req => req.status === "covered")
      ?? requirements.find(req => req.status === "partial")
      ?? requirements.find(req => req.status === "related")
      ?? requirements[0];
    evidenceOnArrival = {role, requirement: requirement.id};
  }
  navigate("scanner", {cue: target ? null : "change"});
}
$("enter-scanner").addEventListener("click", () => enterMatch());
function fromHistory() {
  evidenceOnArrival = undefined;
  const route = validRoute(location.hash);
  if (library.open) library.close();
  if (evidence.open) evidence.close();
  if (route === "scanner" || route === "depth") {
    state.direction = history.state?.direction ?? state.direction;
  }
  present(route, {animate: false, returning: true});
}
window.addEventListener("popstate", fromHistory);
window.addEventListener("hashchange", fromHistory);
state.direction = history.state?.direction ?? state.direction;
showScene(validRoute(location.hash));
sound.unlock();
