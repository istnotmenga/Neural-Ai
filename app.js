const app = document.getElementById("app");

const tools = [
  { icon: "🎬", name: "Video Studio", desc: "Create AI videos" },
  { icon: "🎨", name: "Design Studio", desc: "Create stunning designs" },
  { icon: "✍️", name: "Content Engine", desc: "Ideas, scripts and captions" },
  { icon: "📈", name: "Trend Intelligence", desc: "Discover new trends" },
  { icon: "🚀", name: "Campaign Generator", desc: "Build complete campaigns" },
  { icon: "🧠", name: "NEURAL Assistant", desc: "Your personal AI chat" },
  { icon: "💎", name: "Brand Builder", desc: "Build your creator brand" },
  { icon: "📦", name: "Digital Product Studio", desc: "Create digital products" },
  { icon: "🛍️", name: "AI Store Studio", desc: "Build online store concepts" },
  { icon: "📁", name: "Project Hub", desc: "Manage your creations" }
];

function renderDashboard() {
  app.innerHTML = `
    <main class="dashboard">
      <header class="topbar">
        <div>
          <div class="brand">NEURAL<span> AI</span></div>
          <small>Your creative intelligence</small>
        </div>
        <button class="profile" onclick="showPage('Profile')">N</button>
      </header>

      <section class="welcome">
        <p class="eyebrow">YOUR CREATOR SPACE</p>
        <h1>Create something<br><span>extraordinary.</span></h1>
        <p class="subtitle">Your ideas. Your creativity. Powered by AI.</p>
      </section>

      <section class="quick-card">
        <div>
          <p class="eyebrow">NEURAL AI</p>
          <h2>What will you create today?</h2>
          <p>Turn your next idea into something real.</p>
        </div>
        <button class="primary-button" onclick="showPage('Create')">
          Start creating →
        </button>
      </section>

      <section class="section">
        <div class="section-heading">
          <h2>Your AI Studio</h2>
          <span>EXPLORE</span>
        </div>
        <div class="tool-grid">
          ${tools.map((tool, i) => `
            <button class="tool-card" onclick="openTool(${i})">
              <span class="tool-icon">${tool.icon}</span>
              <strong>${tool.name}</strong>
              <small>${tool.desc}</small>
              <span class="arrow">↗</span>
            </button>
          `).join("")}
        </div>
      </section>

      <nav class="bottom-nav">
        <button class="active" onclick="renderDashboard()">⌂<small>Home</small></button>
        <button onclick="showPage('Create')">✦<small>Create</small></button>
        <button onclick="showPage('Projects')">▤<small>Projects</small></button>
        <button onclick="showPage('Profile')">◉<small>Profile</small></button>
      </nav>
    </main>
  `;
}

function openTool(index) {
  showPage(tools[index].name);
}

function showPage(name) {
  app.innerHTML = `
    <main class="page">
      <button class="back-button" onclick="renderDashboard()">← Back</button>
      <p class="eyebrow">NEURAL AI STUDIO</p>
      <h1>${name}</h1>
      <p class="subtitle">Your workspace is being prepared.</p>
      <div class="card">
        <h2>Coming soon</h2>
        <p>This module will be connected to its real AI services in a later development phase.</p>
      </div>
    </main>
  `;
}

renderDashboard();
