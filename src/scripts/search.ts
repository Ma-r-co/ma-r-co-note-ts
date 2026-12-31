// 検索結果ページ。HTMLに入っている全記事の行を、?q= の文字で絞り込む。
const query = (new URLSearchParams(location.search).get("q") ?? "").trim();
const needle = query.toLowerCase();
const rows = [...document.querySelectorAll<HTMLElement>(".row[data-search]")];

const fill = (element: Element, chars: string[], marked: boolean[]) => {
  element.textContent = "";
  let index = 0;
  while (index < chars.length) {
    let end = index;
    while (end < chars.length && marked[end] === marked[index]) end++;
    const text = chars.slice(index, end).join("");
    if (marked[index]) {
      const mark = document.createElement("mark");
      mark.textContent = text;
      element.append(mark);
    } else {
      element.append(text);
    }
    index = end;
  }
};

const highlight = (row: HTMLElement) => {
  const chars = [...(row.dataset.title ?? "")];
  const marked = chars.map(() => false);
  const length = [...needle].length;
  for (let i = 0; i + length <= chars.length; i++) {
    if (chars.slice(i, i + length).join("").toLowerCase() === needle) marked.fill(true, i, i + length);
  }
  const head = row.querySelector(".head");
  const tail = row.querySelector(".tail");
  if (!head || !tail) return;
  fill(head, chars.slice(0, -1), marked.slice(0, -1));
  fill(tail, chars.slice(-1), marked.slice(-1));
};

if (needle) {
  let count = 0;
  for (const row of rows) {
    const hit = row.dataset.search?.includes(needle) ?? false;
    row.hidden = !hit;
    if (!hit) continue;
    count++;
    highlight(row);
  }
  const heading = document.querySelector("h1");
  if (heading) heading.textContent = `「${query}」の検索結果 ${count}件`;
  document.title = `「${query}」の検索結果 | Ma-r-co note`;
  for (const input of document.querySelectorAll<HTMLInputElement>("input[name=q]")) input.value = query;
}
