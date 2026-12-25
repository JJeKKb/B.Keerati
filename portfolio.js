const favicon = document.querySelector('link[rel="icon"]')
  ?? document.createElement("link");

favicon.rel = "icon";
favicon.type = "image/png";
favicon.href = "./favicon.png";
document.head.appendChild(favicon);
const sidebar = document.querySelector("#profile-sidebar");

if (sidebar) {
  sidebar.innerHTML = `
    <img class="portrait" alt="Keerati Buchatip"
         width="144" height="144" hidden>
    <p class="name">Keerati Buchatip</p>
    <p lang="th">กีรติ บูชาทิพย์</p>
    <p>Applied Mathematics<br>Mathematics Education</p>

    <ul class="links social-icons">
      <li>
        <a class="linkedin-icon" href="https://www.linkedin.com/in/jjekkb/"
           aria-label="LinkedIn" title="LinkedIn">in</a>
      </li>
      <li>
        <a class="researchgate-icon"
           href="https://www.researchgate.net/profile/Keerati-Buchatip-2"
           aria-label="ResearchGate" title="ResearchGate">R<sup>G</sup></a>
      </li>
    </ul>
  `;
}
const portrait = document.querySelector(".portrait");
portrait.addEventListener("load", () => { portrait.hidden = false; });
portrait.src = "./IMG_2662%202.JPG";
const cv = document.querySelector("#cv-link");
if (location.protocol !== "file:") {
  fetch(cv.href, { method: "HEAD" }).then((response) => {
    cv.hidden = !response.ok;
  }).catch(() => {});
}
const analyticsScript = document.createElement("script");
analyticsScript.src = "https://gc.zgo.at/count.js";
analyticsScript.async = true;
analyticsScript.dataset.goatcounter = "https://YOURCODE.goatcounter.com/count";
document.head.appendChild(analyticsScript);
