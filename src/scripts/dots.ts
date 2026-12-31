// カテゴリの丸。マウスを乗せる、タップする、キーボードで選ぶと、名前つきのバッジに変わる。
const PIP_LEFT = 13;
const EDGE = 8;

const closeAll = (except?: Element | null) => {
  for (const dot of document.querySelectorAll(".dot.on")) if (dot !== except) dot.classList.remove("on");
};

const dotOf = (event: Event) =>
  event.target instanceof Element ? event.target.closest<HTMLElement>(".dot") : null;

/** 画面の右端からはみ出す分だけ左へずらす */
const place = (dot: HTMLElement) => {
  const width = Number.parseFloat(dot.style.getPropertyValue("--w"));
  const over = dot.getBoundingClientRect().left + PIP_LEFT + width - (document.documentElement.clientWidth - EDGE);
  dot.style.setProperty("--dx", `${Math.max(0, over)}px`);
};

document.addEventListener("pointerover", (event) => {
  const dot = dotOf(event);
  if (dot) place(dot);
});

for (const type of ["click", "focusin"] as const) {
  document.addEventListener(type, (event) => {
    const dot = dotOf(event);
    closeAll(dot);
    if (!dot) return;
    place(dot);
    dot.classList.add("on");
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAll();
});
