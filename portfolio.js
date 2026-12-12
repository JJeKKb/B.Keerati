const portrait = document.querySelector(".portrait");
portrait.addEventListener("load", () => { portrait.hidden = false; });
portrait.src = "./portrait.jpg";
const cv = document.querySelector("#cv-link");
if (location.protocol !== "file:") {
  fetch(cv.href, { method: "HEAD" }).then((response) => {
    cv.hidden = !response.ok;
  }).catch(() => {});
}

