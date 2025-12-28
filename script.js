// ==========================================
// 1. DATA
// ==========================================

const SKILLS = [
  "C++", "KiCad", "Fusion 360", "Python",
  "Three.js", "GLSL", "React", "Embedded Systems",
  "PCB Design", "Prototyping", "HTML5/JS"
];

const PROJECTS = [
  {
        title: "My complete Resume",
        type: "Resume",
        desc: "Click here to view my complete Resume",
        tech: ["HTML"],
        link: "https://www.rudrajadaun.me/resume/"
    },
    {
        title: "Wisper",
        type: "Flagship / IoT",
        desc: "ESP8266-powered desktop assistant. Hosts a local web server for task management and Pomodoro timing, displayed on a physical OLED screen. Features persistent storage and 3D printed case.",
        tech: ["ESP8266", "C++", "WebSockets", "OLED"],
        link: "https://github.com/RudraJadaun1/Wisper"
    },
    {
        title: "Project AEGIS",
        type: "Hardware Security",
        desc: "Offline, air-gapped device for generating TOTP tokens (2FA). Designed with a custom PCB in KiCad and zero-trust firmware philosophy.",
        tech: ["KiCad", "C++", "Cryptography"],
        link: "https://github.com/RudraJadaun1/AEGIS"
    },
    {
        title: "Black Hole Sim",
        type: "Scientific Visualization",
        desc: "Interactive simulation of a black hole's gravitational lensing effect. Uses custom GLSL shaders to bend light based on general relativity.",
        tech: ["Three.js", "GLSL", "Physics"],
        link: "https://www.rudrajadaun.me/blackhole/"
    },
    {
        title: "Molecular Bonding",
        type: "Physics Engine",
        desc: "A simulation exploring atomic interactions and bonding forces in a browser environment.",
        tech: ["JavaScript", "Physics", "Canvas"],
        link: "https://www.rudrajadaun.me/bonding/"
    },
    {
        title: "HackPad",
        type: "Product Design",
        desc: "Custom mechanical macropad designed in Fusion 360 to streamline workflow. Powered by MicroPython.",
        tech: ["Fusion 360", "MicroPython", "Soldering"],
        link: "http://github.com/RudraJadaun1/Rudra-s-HackPad"
    },
    {
        title: "Space Simulator",
        type: "WebGL Demo",
        desc: "Browser-based 3D space environment focusing on orbital mechanics and visual scale.",
        tech: ["Three.js", "WebGL"],
        link: "https://www.rudrajadaun.me/space_simulator/"
    },
    {
        title: "Questimer",
        type: "EdTech Tool",
        desc: "Study aid combining question timers with Spotify integration for focused exam prep.",
        tech: ["JS", "Spotify API"],
        link: "https://www.rudrajadaun.me/QuestionTimer/"
    },
    {
        title: "Kanban Board",
        type: "Productivity",
        desc: "A clean, drag-and-drop task management board for organizing personal projects.",
        tech: ["HTML5", "Local Storage"],
        link: "https://www.rudrajadaun.me/kanban/"
    },
    {
        title: "Work To Afford",
        type: "Economic Utility",
        desc: "Calculates the real labor-cost of purchases based on your salary data.",
        tech: ["JavaScript", "Math"],
        link: "https://www.rudrajadaun.me/worktoafford1/"
    }
];

// ==========================================
// 2. RENDER CONTENT
// ==========================================

// Render Skills
const skillContainer = document.getElementById('skill-list');
if(skillContainer) {
    skillContainer.innerHTML = SKILLS.map(skill => `
        <span class="px-3 py-2 text-xs font-mono text-gray-400 bg-white/5 border border-white/10 rounded hover:border-[#ffaa00] hover:text-white transition-colors cursor-default">
            ${skill}
        </span>
    `).join('');
}

// Render Projects
const projectContainer = document.getElementById('project-grid');
if(projectContainer) {
    projectContainer.innerHTML = PROJECTS.map(p => `
        <a href="${p.link}" target="_blank" class="project-card block border border-white/10 p-8 rounded-lg text-left group relative overflow-hidden">
            <div class="flex justify-between items-start mb-6">
                <span class="text-xs font-mono text-[#ffaa00] uppercase tracking-widest">${p.type}</span>
                <i class="ri-arrow-right-up-line text-gray-600 group-hover:text-white transition-colors"></i>
            </div>
            
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-[#ffaa00] transition-colors">${p.title}</h3>
            
            <p class="text-sm text-gray-400 leading-relaxed mb-6">
                ${p.desc}
            </p>
            
            <div class="flex flex-wrap gap-2 mt-auto">
                ${p.tech.map(t => `<span class="text-[10px] font-mono text-gray-500 before:content-['#']">${t}</span>`).join('')}
            </div>
        </a>
    `).join('');
}

// ==========================================
// 3. BACKGROUND ANIMATION
// ==========================================

function initBackground() {
    if (typeof THREE === 'undefined') {
        console.error("Three.js not loaded");
        return;
    }

    const canvas = document.getElementById('bg-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.z = 5;

    // Particles
    const particlesGeo = new THREE.BufferGeometry();
    const particlesCount = 600;
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15;
    }
    
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.02,
        color: 0xffaa00, 
        transparent: true,
        opacity: 0.6
    });
    
    const particlesMesh = new THREE.Points(particlesGeo, material);
    scene.add(particlesMesh);

    let mouseX = 0;
    let mouseY = 0;
    
    const animate = () => {
        requestAnimationFrame(animate);
        
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.0005;

        // Parallax
        particlesMesh.rotation.y += mouseX * 0.05;
        particlesMesh.rotation.x += mouseY * 0.05;

        renderer.render(scene, camera);
    };

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) - 0.5;
        mouseY = (event.clientY / window.innerHeight) - 0.5;
    });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
}

initBackground();

// ==========================================
// 4. "AND MUCH MORE" BUTTON LOGIC
// ==========================================

const moreBtn = document.getElementById('more-btn');
if (moreBtn) {
    moreBtn.addEventListener('click', () => {
        // Open GitHub immediately
        window.open('https://github.com/RudraJadaun1', '_blank');
        
        // Open LinkedIn with a tiny delay
        setTimeout(() => {
            window.open('https://www.linkedin.com/in/rudra-jadaun/', '_blank');
        }, 100);
    });

}
