// reCAPTCHAにチェックがないまま送信すると、Netlify側で受け付けられないため先に知らせる。
declare global {
  interface Window {
    grecaptcha?: { getResponse?: () => string };
  }
}

const form = document.querySelector<HTMLFormElement>("form[name=contact]");
const error = document.querySelector<HTMLElement>("#captcha-error");

form?.addEventListener("submit", (event) => {
  if (window.grecaptcha?.getResponse?.()) return;
  event.preventDefault();
  if (error) error.textContent = "「私はロボットではありません」にチェックを入れてください。";
});

export {};
