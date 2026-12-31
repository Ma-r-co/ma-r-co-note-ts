// 記事ページ: ヘッダーが画面の外に出たら、サイト名と検索欄を別の場所に出す。
// 広い画面では左に固定し、狭い画面では上へ戻したときだけ上端に出す(見た目はCSS側)。
const header = document.querySelector<HTMLElement>("header.top");
const nav = document.querySelector<HTMLElement>(".nav");

if (header && nav) {
  let last = window.scrollY;
  const update = () => {
    const y = window.scrollY;
    if (Math.abs(y - last) > 4) {
      nav.classList.toggle("up", y < last);
      last = y;
    }
    nav.classList.toggle("past", header.getBoundingClientRect().bottom < 0);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}
