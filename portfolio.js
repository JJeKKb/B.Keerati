const portrait = document.querySelector(".portrait");
portrait.addEventListener("load", () => { portrait.hidden = false; });
portrait.src = "./IMG_2662%202.JPG";
const cv = document.querySelector("#cv-link");
if (location.protocol !== "file:") {
  fetch(cv.href, { method: "HEAD" }).then((response) => {
    cv.hidden = !response.ok;
  }).catch(() => {});
}

