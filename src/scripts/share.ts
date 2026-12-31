// 汎用の共有ボタン。共有メニューがある端末ではそれを開き、なければEメールなどの選択肢を出す。
const more = document.querySelector<HTMLDetailsElement>(".share-more");
const summary = more?.querySelector("summary");
const copy = more?.querySelector("button");

if (more && summary && copy) {
  const { url = location.href, title = document.title } = more.dataset;
  const label = copy.textContent;

  summary.addEventListener("click", async (event) => {
    if (more.open || !navigator.share) return;
    event.preventDefault();
    try {
      await navigator.share({ title, url });
    } catch (error) {
      // 利用者が閉じただけなら何もしない。開けなかったときは選択肢を出す
      if (!(error instanceof DOMException && error.name === "AbortError")) more.open = true;
    }
  });

  if (navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(url);
        copy.textContent = "コピーしました";
      } catch {
        copy.textContent = "コピーできませんでした";
      }
    });
  }

  more.addEventListener("toggle", () => {
    if (!more.open) copy.textContent = label;
  });
  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !more.contains(event.target)) more.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !more.open) return;
    more.open = false;
    summary.focus();
  });
}
