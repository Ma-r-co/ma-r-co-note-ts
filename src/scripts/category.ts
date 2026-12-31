// 一覧のカテゴリのアイコン。タップする、キーボードで選ぶと、名前つきのバッジに変わる。マウスを乗せたときはCSSだけで変わる。
const closeAll = (except?: Element | null) => {
  for (const cat of document.querySelectorAll(".cat.on")) if (cat !== except) cat.classList.remove("on");
};

for (const type of ["click", "focusin"] as const) {
  document.addEventListener(type, (event) => {
    const cat = event.target instanceof Element ? event.target.closest(".cat") : null;
    closeAll(cat);
    cat?.classList.add("on");
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAll();
});
