// ====================================
// 01. PERSONAL CONTACT DETAILS
// ====================================

const profile = {
    email: "sivakumar98palanivel@gmail.com",
    phone: "+918825430193",
    linkedin: "https://www.linkedin.com/in/sivakumar-palanivel-48838b259",
    github: "https://github.com/siva3398"
};

document.addEventListener("DOMContentLoaded", () => {

    // ====================================
    // 02. CONTACT PUZZLE GAME
    // ====================================

    const arena = document.querySelector("#contacts");

    if (arena) {

        const data = [
            ["Mobile", "📱", profile.phone,
                "tel:" + profile.phone, "#38bdf8"],

            ["Gmail", "✉️", profile.email,
                "mailto:" + profile.email, "#fb7185"],

            ["GitHub", "💻", "siva3398",
                profile.github, "#c084fc"],

            ["LinkedIn", "in", "Sivakumar Palanivel",
                profile.linkedin, "#60a5fa"],

            ["Instagram", "📸", "@angel_of_mine_you",
                "https://www.instagram.com/angel_of_mine_you/",
                "#e1306c"],

            ["WhatsApp", "💬", profile.phone,
                "https://wa.me/" + profile.phone.replace(/\D/g, ""),
                "#25d366"]
        ];

        const core = document.querySelector("#gameCore");
        const wire = document.querySelector("#connectWire");
        const progress = document.querySelector("#gameProgress");
        const reward = document.querySelector("#contactReward");

        const connected = new Set();

        let angle = -Math.PI / 2;
        let last = 0;
        let drag = null;

        // UNLOCK CONTACT DETAILS

        function unlock(i) {
            const [name, , value, url] = data[i];

            connected.add(i);
            nodes[i].classList.add("unlocked");

            progress.textContent =
                `${connected.size} / ${data.length} Connected`;

            document.querySelector("#rewardTitle").textContent =
                name + " Unlocked!";

            document.querySelector("#rewardValue").textContent =
                value;

            document.querySelector("#rewardLink").href = url;

            reward.hidden = false;
        }

        // DIRECT CLICK CONTACT LINK

        function openContact(i) {
            unlock(i);

            const url = data[i][3];

            if (/^(tel:|mailto:)/.test(url)) {
                location.href = url;
            } else {
                window.open(
                    url,
                    "_blank",
                    "noopener,noreferrer"
                );
            }
        }

        // CREATE SIX CONTACT ICONS

        const nodes = data.map(
            ([name, icon, value, url, color], i) => {

                const node = document.createElement("button");

                node.type = "button";
                node.className = "game-node";

                node.style.setProperty("--glow", color);

                node.setAttribute(
                    "aria-label",
                    "Connect with " + name
                );

                node.innerHTML = `
                    <span>${icon}</span>
                    <b>${name}</b>
                `;

                arena.append(node);

                // START DRAG

                node.addEventListener("pointerdown", e => {

                    if (!e.isPrimary || e.button !== 0) return;

                    drag = {
                        node,
                        x: e.clientX,
                        y: e.clientY,
                        moved: false
                    };

                    node.setPointerCapture(e.pointerId);
                });

                // MOVE ICON WITH CURSOR

                node.addEventListener("pointermove", e => {

                    if (drag?.node !== node) return;

                    if (
                        Math.hypot(
                            e.clientX - drag.x,
                            e.clientY - drag.y
                        ) > 7
                    ) {
                        drag.moved = true;
                    }

                    if (!drag.moved) return;

                    const r = arena.getBoundingClientRect();

                    const x = e.clientX - r.left;
                    const y = e.clientY - r.top;

                    node.style.left = x + "px";
                    node.style.top = y + "px";

                    wire.setAttribute("x1", r.width / 2);
                    wire.setAttribute("y1", r.height / 2);
                    wire.setAttribute("x2", x);
                    wire.setAttribute("y2", y);

                    wire.style.opacity = "1";
                });

                // DROP ICON OR DIRECT CLICK

                node.addEventListener("pointerup", e => {

                    if (drag?.node !== node) return;

                    const moved = drag.moved;

                    drag = null;
                    wire.style.opacity = "0";

                    const r = core.getBoundingClientRect();

                    if (!moved) {
                        openContact(i);

                    } else if (
                        Math.hypot(
                            e.clientX - r.left - r.width / 2,
                            e.clientY - r.top - r.height / 2
                        ) < r.width / 2 + 12
                    ) {
                        unlock(i);
                    }
                });

                // CANCEL DRAG

                node.addEventListener("pointercancel", () => {
                    drag = null;
                    wire.style.opacity = "0";
                });

                // KEYBOARD ACCESSIBILITY

                node.addEventListener("click", e => {
                    if (e.detail === 0) {
                        openContact(i);
                    }
                });

                return node;
            }
        );

        // SLOW CIRCULAR ROTATION ANIMATION

        function orbit(time) {

            const dt = last
                ? Math.min(time - last, 50)
                : 0;

            last = time;

            if (
                !arena.matches(":hover") &&
                !arena.querySelector(":focus-visible") &&
                !drag &&
                !matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches
            ) {
                angle += dt * 0.00018;
            }

            nodes.forEach((node, i) => {

                if (drag?.node === node) return;

                const a =
                    angle + i * Math.PI * 2 / nodes.length;

                node.style.left =
                    50 + Math.cos(a) * 36 + "%";

                node.style.top =
                    50 + Math.sin(a) * 36 + "%";
            });

            requestAnimationFrame(orbit);
        }

        requestAnimationFrame(orbit);
    }


    // ====================================
    // 03. AUTOMATIC COPYRIGHT YEAR
    // ====================================

    const year = document.querySelector("#year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ====================================
    // 04. ANIMATED DEVELOPER TITLE
    // ====================================

    const roles = [
        "Flutter Developer",
        "Front-End Developer",
        "Software Developer"
    ];

    const roleElement = document.querySelector("#role");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let roleIndex = 0;

    if (roleElement && !reducedMotion) {

        setInterval(() => {

            roleIndex = (roleIndex + 1) % roles.length;

            roleElement.textContent = roles[roleIndex];

        }, 2400);
    }


    // ====================================
    // 05. 3D MOUSE HOVER EFFECT
    // ====================================

    if (!reducedMotion) {

        document.querySelectorAll(".tilt").forEach(element => {

            element.addEventListener("pointermove", event => {

                if (event.pointerType !== "mouse") return;

                const rect = element.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left) / rect.width - 0.5;

                const y =
                    (event.clientY - rect.top) / rect.height - 0.5;

                element.style.transform = `
                    perspective(900px)
                    rotateX(${-y * 12}deg)
                    rotateY(${x * 12}deg)
                `;
            });

            element.addEventListener("pointerleave", () => {
                element.style.transform = "";
            });
        });
    }


    // ====================================
    // 06. PORTFOLIO LIVE SEARCH
    // ====================================

    const dialog = document.querySelector("#searchDialog");
    const input = document.querySelector("#searchInput");
    const results = document.querySelector("#results");
    const searchOpen = document.querySelector("#searchOpen");
    const closeSearch = document.querySelector("#closeSearch");

    const entries = [
        ...document.querySelectorAll("main section")
    ].flatMap(section => {

        const cards = [
            ...section.querySelectorAll("article")
        ];

        if (cards.length) {

            return cards.map(card => ({

                title: card.querySelector("h3")?.textContent || "",
                text: card.textContent,
                id: section.id

            }));
        }

        return [{
            title: section.querySelector("h2")?.textContent
                || section.id,

            text: section.textContent,

            id: section.id
        }];
    });

    // SEARCH MATCHING RESULTS

    function search() {

        if (!input || !results) return;

        results.replaceChildren();

        const query = input.value.trim().toLowerCase();

        const matches = entries.filter(entry =>

            (entry.title + " " + entry.text)
                .toLowerCase()
                .includes(query)
        );

        matches.forEach(entry => {

            const link = document.createElement("a");

            link.href = "#" + entry.id;
            link.textContent = entry.title;

            link.addEventListener("click", () => {

                if (dialog?.open) {
                    dialog.close();
                }
            });

            results.appendChild(link);
        });

        if (!matches.length) {
            results.textContent = "No matching results found.";
        }
    }

    // OPEN SEARCH BOX

    if (searchOpen && dialog && input) {

        searchOpen.addEventListener("click", () => {

            if (!dialog.open) {
                dialog.showModal();
            }

            input.value = "";

            search();

            input.focus();
        });
    }

    // CLOSE SEARCH BOX

    if (closeSearch && dialog) {

        closeSearch.addEventListener("click", () => {
            dialog.close();
        });
    }

    // LIVE SEARCH INPUT

    if (input) {
        input.addEventListener("input", search);
    }

});


// ====================================
// 07. PROJECT IMAGE CAROUSEL
// ====================================

(() => {

    const projects = document.querySelectorAll(".project-slide");
    const tabs = document.querySelectorAll(".project-tabs button");

    const count = document.getElementById("imageCount");
    const progress = document.getElementById("projectProgress");
    const pause = document.getElementById("projectPause");

    let projectIndex = 0;
    let imageIndex = 0;
    let timer;

    let paused = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = 3000;

    // GET PROJECT IMAGES

    function getImages() {
        return projects[projectIndex]
            .querySelectorAll(".project-gallery img");
    }

    // DISPLAY PROJECT AND IMAGE

    function showSlide() {

        projects.forEach((project, i) => {

            project.classList.toggle(
                "active",
                i === projectIndex
            );
        });

        getImages().forEach((image, i) => {

            image.classList.toggle(
                "active",
                i === imageIndex
            );
        });

        tabs.forEach((tab, i) => {

            tab.classList.toggle(
                "active",
                i === projectIndex
            );
        });

        count.textContent =
            String(imageIndex + 1).padStart(2, "0") +
            " / " +
            String(getImages().length).padStart(2, "0");

        startTimer();
    }

    // NEXT IMAGE OR NEXT PROJECT

    function nextSlide() {

        imageIndex++;

        if (imageIndex >= getImages().length) {

            imageIndex = 0;

            projectIndex =
                (projectIndex + 1) % projects.length;
        }

        showSlide();
    }

    // PREVIOUS IMAGE OR PREVIOUS PROJECT

    function previousSlide() {

        imageIndex--;

        if (imageIndex < 0) {

            projectIndex =
                (projectIndex - 1 + projects.length)
                % projects.length;

            imageIndex = getImages().length - 1;
        }

        showSlide();
    }

    // AUTOMATIC IMAGE SLIDE

    function startTimer() {

        clearTimeout(timer);

        progress.style.transition = "none";
        progress.style.width = "0%";

        void progress.offsetWidth;

        if (paused) return;

        progress.style.transition =
            `width ${duration}ms linear`;

        progress.style.width = "100%";

        timer = setTimeout(nextSlide, duration);
    }

    // NEXT AND PREVIOUS BUTTON CONTROLS

    document.getElementById("nextImage").onclick =
        nextSlide;

    document.getElementById("prevImage").onclick =
        previousSlide;

    // SELECT PROJECT DIRECTLY

    tabs.forEach((tab, i) => {

        tab.onclick = () => {

            projectIndex = i;
            imageIndex = 0;

            showSlide();
        };
    });

    // PAUSE AND PLAY BUTTON

    function updatePause() {

        pause.textContent = paused
            ? "▶ Play"
            : "⏸ Pause";
    }

    pause.onclick = () => {

        paused = !paused;

        updatePause();

        startTimer();
    };

    updatePause();
    showSlide();

})();


// ====================================
// 08. GALAXY BACKGROUND ANIMATION
// ====================================

(() => {

    const canvas = document.getElementById("galaxyCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let width, height;

    let stars = [];
    let particles = [];
    let shootingStars = [];

    let mouseX = 0;
    let mouseY = 0;

    let moveX = 0;
    let moveY = 0;

    let rotation = 0;
    let lastTime = 0;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ====================================
    // RESPONSIVE CANVAS SIZE
    // ====================================

    function resize() {

        width = window.innerWidth;
        height = window.innerHeight;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createStars();
        createGalaxy();
    }


    // ====================================
    // CREATE BACKGROUND STARS
    // ====================================

    function createStars() {

        const count = width < 768 ? 100 : 250;

        stars = Array.from({ length: count }, () => ({

            x: Math.random() * width,
            y: Math.random() * height,

            size: Math.random() * 1.6 + 0.3,

            phase: Math.random() * Math.PI * 2,

            speed: Math.random() * 0.002 + 0.001

        }));
    }


    // ====================================
    // CREATE SPIRAL GALAXY PARTICLES
    // ====================================

    function createGalaxy() {

        const count = width < 768 ? 700 : 2200;

        particles = Array.from({ length: count }, () => ({

            radius: Math.pow(Math.random(), 0.65),

            angle: Math.random() * 0.8,

            arm: Math.floor(Math.random() * 3),

            size: Math.random() * 1.7 + 0.4,

            opacity: Math.random() * 0.6 + 0.1,

            color: Math.random() > 0.5
                ? "#a78bfa"
                : "#72e6ff"

        }));
    }


    // ====================================
    // DRAW TWINKLING STARS
    // ====================================

    function drawStars(time) {

        stars.forEach(star => {

            const glow =
                (Math.sin(time * star.speed + star.phase) + 1) / 2;

            ctx.globalAlpha = 0.25 + glow * 0.75;

            ctx.fillStyle = "#e0ecff";

            ctx.beginPath();

            ctx.arc(
                star.x + moveX * 0.3,
                star.y + moveY * 0.3,
                star.size,
                0,
                Math.PI * 2
            );

            ctx.fill();
        });

        ctx.globalAlpha = 1;
    }


    // ====================================
    // DRAW ROTATING SPIRAL GALAXY
    // ====================================

    function drawGalaxy(delta) {

        if (!reducedMotion) {
            rotation += delta * 0.000035;
        }

        const centerX = width * 0.72 + moveX;
        const centerY = height * 0.45 + moveY;

        const radius = Math.min(width * 0.55, height * 0.65);

        // GALAXY CENTER GLOW

        const glow = ctx.createRadialGradient(
            centerX, centerY, 0,
            centerX, centerY, radius
        );

        glow.addColorStop(0, "#e2d1ff55");
        glow.addColorStop(0.15, "#9355ff33");
        glow.addColorStop(0.5, "#275bdb18");
        glow.addColorStop(1, "#00000000");

        ctx.fillStyle = glow;

        ctx.fillRect(0, 0, width, height);

        // SPIRAL GALAXY ARMS

        particles.forEach(p => {

            const angle =
                p.arm * (Math.PI * 2 / 3) +
                p.radius * 5 +
                p.angle +
                rotation;

            const distance = p.radius * radius;

            const x =
                centerX + Math.cos(angle) * distance;

            const y =
                centerY + Math.sin(angle) * distance * 0.65;

            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;

            ctx.beginPath();

            ctx.arc(x, y, p.size, 0, Math.PI * 2);

            ctx.fill();
        });

        ctx.globalAlpha = 1;
    }


    // ====================================
    // CREATE SHOOTING STARS
    // ====================================

    function createShootingStar() {

        shootingStars.push({

            x: Math.random() * width,

            y: Math.random() * height * 0.5,

            vx: -5 - Math.random() * 5,

            vy: 3 + Math.random() * 4,

            life: 1

        });
    }


    // ====================================
    // SHOOTING STAR ANIMATION
    // ====================================

    function drawShootingStars(delta) {

        if (Math.random() < delta * 0.00015) {
            createShootingStar();
        }

        shootingStars.forEach(star => {

            star.x += star.vx * delta / 16.67;
            star.y += star.vy * delta / 16.67;

            star.life -= delta * 0.0008;

            const gradient = ctx.createLinearGradient(

                star.x,
                star.y,

                star.x - star.vx * 12,
                star.y - star.vy * 12
            );

            gradient.addColorStop(0, "#ffffff");
            gradient.addColorStop(0.3, "#72e6ff");
            gradient.addColorStop(1, "transparent");

            ctx.globalAlpha = Math.max(0, star.life);

            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1.5;

            ctx.beginPath();

            ctx.moveTo(star.x, star.y);

            ctx.lineTo(
                star.x - star.vx * 12,
                star.y - star.vy * 12
            );

            ctx.stroke();
        });

        shootingStars = shootingStars.filter(
            star => star.life > 0
        );

        ctx.globalAlpha = 1;
    }


    // ====================================
    // CURSOR PARALLAX MOVEMENT
    // ====================================

    window.addEventListener("pointermove", event => {

        if (reducedMotion) return;

        mouseX = (event.clientX - width / 2) * 0.06;

        mouseY = (event.clientY - height / 2) * 0.06;

    }, { passive: true });


    // ====================================
    // MAIN GALAXY ANIMATION LOOP
    // ====================================

    function animate(time) {

        const delta = lastTime
            ? Math.min(time - lastTime, 50)
            : 16.67;

        lastTime = time;

        ctx.clearRect(0, 0, width, height);

        moveX += (mouseX - moveX) * 0.025;

        moveY += (mouseY - moveY) * 0.025;

        drawGalaxy(delta);

        drawStars(time);

        if (!reducedMotion) {

            drawShootingStars(delta);

            requestAnimationFrame(animate);
        }
    }


    // ====================================
    // START GALAXY ANIMATION
    // ====================================

    window.addEventListener("resize", () => {

        resize();

        if (reducedMotion) animate(0);
    });

    resize();

    requestAnimationFrame(animate);

})();
/* PERSONAL BRAND INTRO */
(() => {
    const $ = id => document.getElementById(id);
    const intro = $("spIntro"), mirror = $("spMirror"), music = $("spMusic");
    const sound = $("spSound"), replay = $("spReplay"), glass = mirror.querySelector(".sp-glass");
    let timer, autoBreak, crackTimer, enabled = false, oldOverflow = "";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Irregular triangular glass fragments
    const points = Array.from({length: 17}, (_, i) => {
        const a = i * Math.PI * 2 / 16;
        return [50 + 72 * Math.cos(a), 50 + 72 * Math.sin(a)];
    });
    const center = [47, 43];
    const ring = points.map(([x,y],i) => [47+(x-47)*(.35+(i%3)*.08),43+(y-43)*(.35+(i%3)*.08)]);
    ring[16] = ring[0]; points[16] = points[0];
    const cracks = [];
    function piece(vertices) {
        const el = document.createElement("span");
        el.className = "sp-piece";
        el.style.clipPath = `polygon(${vertices.map(([x,y])=>`${x}% ${y}%`).join(",")})`;
        const x = vertices.reduce((s,p)=>s+p[0],0)/3-50;
        const y = vertices.reduce((s,p)=>s+p[1],0)/3-50;
        el.style.setProperty("--x", `${x*5}px`);
        el.style.setProperty("--y", `${y*5+35}px`);
        el.style.setProperty("--z", `${Math.random()*180}px`);
        el.style.setProperty("--r", `${Math.random()*300-150}deg`);
        glass.append(el);
        cracks.push(vertices.map(p=>p.join(",")).join(" "));
    }
    for(let i=0;i<16;i++) {
        piece([center,ring[i],ring[i+1]]);
        piece([ring[i],points[i],points[i+1]]);
        piece([ring[i],points[i+1],ring[i+1]]);
    }
    glass.insertAdjacentHTML("beforeend", `<svg class="sp-cracks" viewBox="0 0 100 100" fill="none" stroke="#e8faff" stroke-width=".55">${cracks.map(p=>`<polygon points="${p}"/>`).join("")}</svg>`);
    function breakMirror() {
        if(intro.classList.contains("hide") || mirror.matches(".cracking,.broken")) return;
        clearTimeout(autoBreak);
        mirror.classList.add("cracking");
        crackTimer = setTimeout(()=>mirror.classList.add("broken"), reduced ? 0 : 220);
    }
    mirror.addEventListener("pointerenter", e=>{if(e.pointerType==="mouse") breakMirror();});
    mirror.addEventListener("click", breakMirror);
    for(let i=0;i<50;i++) {
        const p=document.createElement("span"); p.className="sp-particle";
        p.style.left=Math.random()*100+"%"; p.style.top=60+Math.random()*60+"%";
        p.style.animationDuration=4+Math.random()*6+"s";
        p.style.animationDelay=-Math.random()*8+"s"; $("spParticles").append(p);
    }
    function updateSound() {
        sound.textContent=enabled?"🔊 Sound ON":"🔇 Sound OFF";
        sound.setAttribute("aria-pressed",String(enabled));
    }
    async function playMusic() {
        try { await music.play(); if(!enabled || intro.classList.contains("hide")) music.pause(); }
        catch { enabled=false; updateSound(); sound.title="Check theme.mp3 or browser audio permission"; }
    }
    sound.onclick=()=>{enabled=!enabled; updateSound(); enabled?playMusic():music.pause();};
    function openPortfolio() {
        clearTimeout(timer); clearTimeout(autoBreak); clearTimeout(crackTimer);
        intro.classList.add("hide"); document.body.style.overflow=oldOverflow;
        music.pause(); music.currentTime=0; replay.style.display="block";
    }
    function startIntro() {
        clearTimeout(timer); clearTimeout(autoBreak); clearTimeout(crackTimer);
        oldOverflow=document.body.style.overflow; document.body.style.overflow="hidden";
        replay.style.display="none"; intro.style.display="none";
        mirror.classList.remove("cracking","broken"); void intro.offsetHeight;
        intro.style.display="grid"; intro.classList.remove("hide");
        if(enabled) playMusic();
        autoBreak=setTimeout(breakMirror,reduced?300:6500);
        timer=setTimeout(openPortfolio,reduced?1500:10000);
    }
    $("spSkip").onclick=openPortfolio; replay.onclick=startIntro;
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!intro.classList.contains("hide"))openPortfolio();});
    startIntro();
})();

// Interactive Lab
(()=>{const d=document.querySelector('#labDialog'),f=document.querySelector('#labFrame'),title=document.querySelector('#labTitle');let src='';document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=()=>{src=b.dataset.demo;title.textContent=b.dataset.title;f.src=src;d.showModal()});document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelectorAll('.lab-card').forEach(c=>c.hidden=b.dataset.filter!=='All'&&c.dataset.category!==b.dataset.filter)});document.querySelector('#labRestart').onclick=()=>{f.src=src};document.querySelector('#labClose').onclick=()=>d.close();document.querySelector('#labFull').onclick=async()=>{if(document.fullscreenElement===d){await document.exitFullscreen();return}if(d.classList.contains('lab-expanded')){d.classList.remove('lab-expanded');return}try{await d.requestFullscreen()}catch{d.classList.add('lab-expanded')}};d.addEventListener('close',()=>{f.src='about:blank';d.classList.remove('lab-expanded');if(document.fullscreenElement===d)document.exitFullscreen().catch(()=>{})});window.addEventListener('message',e=>{if(e.source===f.contentWindow&&e.data==='close-mini-demo'&&d.open)d.close()});})();
