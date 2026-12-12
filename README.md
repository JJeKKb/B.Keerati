# Keerati Buchatip 
(<span lang="th">กีรติ บูชาทิพย์</span>)
This is an almost official personal website
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Keerati Buchatip | Academic Homepage</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;700&display=swap">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #faf9f6;
      color: #222928;
      font: 17px/1.65 system-ui, sans-serif;
    }
    [lang="th"] { font-family: "Noto Sans Thai", sans-serif; }
    a { color: #21665e; text-underline-offset: 0.2em; }
    .topbar { border-bottom: 1px solid #dddcd6; }
    .topbar-inner, main { max-width: 1080px; margin: auto; padding: 24px; }
    .topbar-inner, nav { display: flex; gap: 24px; flex-wrap: wrap; }
    .topbar-inner { justify-content: space-between; }
    main {
      display: grid;
      grid-template-columns: 240px minmax(0, 1fr);
      gap: 48px;
      padding-top: 48px;
    }
    aside { border-right: 1px solid #dddcd6; padding-right: 24px; }
    h1, h2 { line-height: 1.2; margin-top: 0; }
    h1 { font-size: 1.5rem; margin-bottom: 4px; }
    h2 { font-size: 1.9rem; }
    section + section { margin-top: 42px; }
    .thai-name, .fields { margin: 4px 0; }
    .fields { color: #515b57; }
    .profile-links { list-style: none; padding: 0; margin-top: 24px; }
    .profile-links li { margin-bottom: 8px; }
    .portrait { width: 144px; aspect-ratio: 1; object-fit: cover; border-radius: 16px; }
    @media (max-width: 680px) {
      main { grid-template-columns: 1fr; gap: 32px; padding-top: 24px; }
      aside { border-right: 0; border-bottom: 1px solid #dddcd6; padding: 0 0 12px; }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <strong>Keerati Buchatip</strong>
      <nav aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#publications">Publications</a>
        <!-- หลังอัปโหลด CV_Keerati.pdf ให้เปิดใช้บรรทัดนี้
        <a href="./CV_Keerati.pdf">CV (PDF)</a>
        -->
      </nav>
    </div>
  </header>

  <main>
    <aside aria-label="Profile">
      <!-- หลังอัปโหลด portrait.jpg ให้เปิดใช้บรรทัดนี้
      <img class="portrait" src="./portrait.jpg" alt="Keerati Buchatip">
      -->
      <h1>Keerati Buchatip</h1>
      <p class="thai-name" lang="th">กีรติ บูชาทิพย์</p>
      <p class="fields">Applied Mathematics<br>Mathematics Education</p>

      <ul class="profile-links">
        <!-- แทน URL แต่ละรายการด้วยลิงก์จริง แล้วนำเครื่องหมาย comment ออก
        <li><a href="GOOGLE_SCHOLAR_URL">Google Scholar</a></li>
        <li><a href="RESEARCHGATE_URL">ResearchGate</a></li>
        <li><a href="LINKEDIN_URL">LinkedIn</a></li>
        -->
        <li><a href="https://github.com/JJeKKb">GitHub</a></li>
      </ul>
    </aside>

    <article>
      <section id="about">
        <h2>About Me</h2>
        <p>I hold an M.Sc. in Applied Mathematics and a B.Ed. in Mathematics from Chiang Mai University, Thailand.</p>
        <p>My master’s research examined a conservative finite difference method for a Burgers-type equation. I studied a discrete energy relation for the method and tested its convergence in time and space.</p>
        <p>My experience as a calculus teaching assistant led me to ask how students use what they learned about functions and rates of change in secondary school when they first encounter derivatives at university.</p>
      </section>

      <section id="publications">
        <h2>Selected Publications</h2>
        <ul>
          <li><strong>Analysis of a Fourth-Order Conservative Compact Finite Difference Method for Benjamin–Bona–Mahony–Burgers Equation.</strong> <em>Mathematics</em>, 2026.</li>
          <li><strong>Analysis of a Conservative Finite Difference Method for Burgers-type Equation.</strong> With Nattapol Ploymaklam. AMM 2025 conference proceedings.</li>
        </ul>
      </section>
    </article>
  </main>
</body>
</html>
