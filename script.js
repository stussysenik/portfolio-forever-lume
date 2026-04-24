// Portfolio Forever — Lume Interactive Layer
// Theme switching, font cycling, command palette, terminal

(function () {
  "use strict";

  // ---- STATE ----
  const themes = ["minimal", "bw", "terminal", "darkroom", "accessible"];
  const fonts = ["sans", "mono", "serif", "grotesk", "ibm"];
  let themeIndex = 0;
  let fontIndex = 0;

  // ---- DOM ----
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const fontBtn = document.getElementById("font-toggle");
  const cmdBtn = document.getElementById("cmd-toggle");
  const palette = document.getElementById("command-palette");
  const paletteInput = palette?.querySelector(".palette-input");
  const paletteOverlay = palette?.querySelector(".palette-overlay");
  const paletteItems = palette?.querySelectorAll(".palette-list li");

  // ---- HELPERS ----
  function setTheme(name) {
    root.setAttribute("data-theme", name);
    localStorage.setItem("theme", name);
  }

  function setFont(name) {
    root.setAttribute("data-font", name);
    localStorage.setItem("font", name);
  }

  function loadPreferences() {
    const savedTheme = localStorage.getItem("theme");
    const savedFont = localStorage.getItem("font");
    if (savedTheme && themes.includes(savedTheme)) {
      themeIndex = themes.indexOf(savedTheme);
      setTheme(savedTheme);
    }
    if (savedFont && fonts.includes(savedFont)) {
      fontIndex = fonts.indexOf(savedFont);
      setFont(savedFont);
    }
  }

  // ---- EVENTS: Theme & Font ----
  themeBtn?.addEventListener("click", () => {
    themeIndex = (themeIndex + 1) % themes.length;
    setTheme(themes[themeIndex]);
  });

  fontBtn?.addEventListener("click", () => {
    fontIndex = (fontIndex + 1) % fonts.length;
    setFont(fonts[fontIndex]);
  });

  // ---- EVENTS: Command Palette ----
  function openPalette() {
    palette?.removeAttribute("hidden");
    paletteInput?.focus();
  }

  function closePalette() {
    palette?.setAttribute("hidden", "");
    if (paletteInput) paletteInput.value = "";
  }

  cmdBtn?.addEventListener("click", openPalette);
  paletteOverlay?.addEventListener("click", closePalette);

  document.addEventListener("keydown", (e) => {
    if (e.key === "?" || e.key === "/") {
      e.preventDefault();
      openPalette();
    }
    if (e.key === "Escape") {
      closePalette();
    }
    if (e.key.toLowerCase() === "t" && document.activeElement !== paletteInput) {
      themeIndex = (themeIndex + 1) % themes.length;
      setTheme(themes[themeIndex]);
    }
    if (e.key.toLowerCase() === "f" && document.activeElement !== paletteInput) {
      fontIndex = (fontIndex + 1) % fonts.length;
      setFont(fonts[fontIndex]);
    }
  });

  paletteInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const val = paletteInput.value.trim().toLowerCase();
      const item = Array.from(paletteItems || []).find(
        (li) => li.getAttribute("data-cmd") === val
      );
      if (item) item.click();
    }
  });

  paletteItems?.forEach((item) => {
    item.addEventListener("click", () => {
      const cmd = item.getAttribute("data-cmd");
      const map = {
        "g h": "/",
        "g w": "/works/",
        "g t": "/talks/",
        "g c": "/cv/",
        "g p": "/process/",
        "g x": "/terminal/",
        t: () => {
          themeIndex = (themeIndex + 1) % themes.length;
          setTheme(themes[themeIndex]);
        },
        f: () => {
          fontIndex = (fontIndex + 1) % fonts.length;
          setFont(fonts[fontIndex]);
        },
      };
      const action = map[cmd];
      if (typeof action === "string") {
        window.location.href = action;
      } else if (typeof action === "function") {
        action();
        closePalette();
      }
    });
  });

  // ---- TERMINAL ----
  const terminalBody = document.querySelector(".terminal-body");
  const terminalInput = document.querySelector(".terminal-input");

  if (terminalBody && terminalInput) {
    const commands = {
      help: `Available commands:
  help      Show this message
  whoami    Display profile info
  works     List recent works
  skills    Show skills matrix
  contact   Display contact info
  theme     Cycle theme
  font      Cycle font
  clear     Clear terminal
  neofetch  System info`,
      whoami: `MENGXUAN "SENIK" ZOU
Design Engineer & Creative Producer
Location: NYC / PRAGUE
Status: AVAILABLE FOR WORK
Email: itsmxzou@gmail.com`,
      works: `Recent works:
  2026.01  mymind.com clone
  2026.01  iPod emulator
  2026.01  spinning wheel AR face filter lottery
  2025.12  uyr-problem
  2025.12  infinite checklist
  2025.12  typewriter that doesn't delete
  2025.12  ARE YOU HAVING A CREATIVE BLOCK?
  2025.12  AR b-boy filter`,
      skills: `Skills:
  Creative Coding    ████████░░ 90%
  Visual Design      ████████░░ 90%
  Three.js & WebGL   ████████▓░ 85%
  Motion Design      ████████▓░ 85%
  Art Direction      ████████▓░ 85%
  WebGPU & WASM      ████████░░ 80%
  Filmmaking         ████████░░ 80%
  3D & CGI           ████████░░ 80%
  UX & Product       ███████▓░░ 75%`,
      contact: `Contact:
  Email:    itsmxzou@gmail.com
  GitHub:   github.com/stussysenik
  LinkedIn: linkedin.com/in/mxzou
  X:        x.com/mx_zou
  IG:       instagram.com/mx.zou`,
      theme: () => {
        themeIndex = (themeIndex + 1) % themes.length;
        setTheme(themes[themeIndex]);
        return `Theme set to: ${themes[themeIndex]}`;
      },
      font: () => {
        fontIndex = (fontIndex + 1) % fonts.length;
        setFont(fonts[fontIndex]);
        return `Font set to: ${fonts[fontIndex]}`;
      },
      clear: () => {
        const outputs = terminalBody.querySelectorAll(".terminal-output");
        outputs.forEach((el) => el.remove());
        return null;
      },
      neofetch: `    ___     
   (o o)    OS: Portfolio Forever (Lume Edition)
  (  V  )   Kernel: Deno + Vento
   /--m-\\   Uptime: Since 2026
  /     \\\   Packages: Creativity, Code, Film`,
    };

    function writeOutput(text, type = "") {
      if (text === null) return;
      const div = document.createElement("div");
      div.className = `terminal-output ${type}`;
      div.textContent = text;
      terminalBody.insertBefore(div, terminalBody.lastElementChild);
    }

    terminalInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const val = terminalInput.value.trim();
        if (!val) return;

        // Echo command
        const echo = document.createElement("div");
        echo.className = "terminal-line";
        echo.innerHTML = `<span class="terminal-prompt">$</span><span>${val}</span>`;
        terminalBody.insertBefore(echo, terminalBody.lastElementChild);

        const cmd = commands[val];
        if (cmd === undefined) {
          writeOutput(`command not found: ${val}`, "error");
        } else if (typeof cmd === "function") {
          writeOutput(cmd(), "success");
        } else {
          writeOutput(cmd, "success");
        }

        terminalInput.value = "";
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }
    });

    // Initial focus
    terminalInput.focus();
    terminalBody.addEventListener("click", () => terminalInput.focus());
  }

  // ---- INIT ----
  loadPreferences();
})();
