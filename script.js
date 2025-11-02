// Three.js Scene Setup
let scene, camera, renderer, earth, skylab, stars;
let earthGroup, skylabGroup;
let animationSpeed = 1;
let isAnimating = true;
let skylabAngle = 0;
let earthRotation = 0;


// Scene dimensions
const EARTH_RADIUS = 10;
const SKYLAB_ORBIT_RADIUS = 15;
const SKYLAB_ORBIT_INCLINATION = 0.5; // radians

// Initialize the scene
function init() {
    // Create scene
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 50, 100);

    // Create camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(15, 10, 15);

    // Create renderer
    renderer = new THREE.WebGLRenderer({ 
        canvas: document.getElementById('three-canvas'),
        antialias: true,
        alpha: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Add orbit controls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 10;
    controls.maxDistance = 50;

    // Create starfield
    createStarfield();

    // Create Earth
    createEarth();

    // Create Skylab
    createSkylab();

    // Add lighting
    addLighting();

    // Start animation loop
    animate();

    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loading-screen').style.display = 'none';
        }, 1000);
    }, 3000);

    // Setup event listeners
    setupEventListeners();
}

function createStarfield() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.3,
        sizeAttenuation: false
    });

    const starsVertices = [];
    const EARTH_EXCLUSION_RADIUS = 25; // Keep stars away from Earth area
    const MIN_STAR_DISTANCE = 60;     // Minimum distance from origin
    
    for (let i = 0; i < 15000; i++) {
        let x, y, z, distance;
        let attempts = 0;
        
        // Keep generating positions until we find one far enough from Earth/Skylab area
        do {
            // Generate stars in a large sphere, but push them to outer edges
            const radius = MIN_STAR_DISTANCE + Math.random() * 140; // 60-200 units from center
            const theta = Math.random() * Math.PI * 2; // Azimuth angle
            const phi = Math.acos(2 * Math.random() - 1); // Polar angle for uniform distribution
            
            x = radius * Math.sin(phi) * Math.cos(theta);
            y = radius * Math.sin(phi) * Math.sin(theta);
            z = radius * Math.cos(phi);
            
            distance = Math.sqrt(x * x + y * y + z * z);
            attempts++;
        } while (distance < EARTH_EXCLUSION_RADIUS && attempts < 10);
        
        // Only add stars that are far enough away
        if (distance >= EARTH_EXCLUSION_RADIUS) {
            starsVertices.push(x, y, z);
        }
    }

    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
}

function createEarth() {
    earthGroup = new THREE.Group();
    
    // Earth geometry and materials
    const earthGeometry = new THREE.SphereGeometry(EARTH_RADIUS, 64, 64);
    
    // Create realistic Earth texture with continents and oceans
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const context = canvas.getContext('2d');
    
    // Start with deep ocean blue background
    context.fillStyle = '#0f4c75'; // Deep ocean blue
    context.fillRect(0, 0, 1024, 512);
    
    // Add ocean variations and depth
    for (let i = 0; i < 100; i++) {
        context.fillStyle = `rgba(15, 76, 117, ${Math.random() * 0.3})`;
        context.fillRect(Math.random() * 1024, Math.random() * 512, 
                        Math.random() * 200, Math.random() * 200);
    }
    
    // Draw continents with accurate shapes and colors
    
    // Americas - Connected via Isthmus of Panama
    context.fillStyle = '#2d5016'; // Forest green for North America
    context.beginPath();
    // Canada (northern part)
    context.moveTo(80, 80);
    context.lineTo(320, 60);
    context.lineTo(340, 100);
    context.lineTo(300, 120);
    context.lineTo(280, 140);
    // USA contours
    context.lineTo(260, 160);
    context.lineTo(240, 170);
    context.lineTo(200, 180);
    context.lineTo(180, 190);
    // Mexico
    context.lineTo(160, 210);
    context.lineTo(150, 220);
    // Central America leading to Panama
    context.lineTo(145, 225); // Guatemala
    context.lineTo(142, 228); // Belize/Honduras
    context.lineTo(140, 232); // Nicaragua
    context.lineTo(138, 236); // Costa Rica
    // Isthmus of Panama - narrow connection
    context.lineTo(137, 240); // Panama Canal area
    context.lineTo(136, 244); // Panama isthmus
    context.lineTo(138, 248); // Panama-Colombia border
    
    // Continue to South America
    context.lineTo(145, 252); // Colombia Caribbean coast
    context.lineTo(160, 250); // Venezuela coast
    context.lineTo(180, 248);
    context.lineTo(200, 247); // Guyana area
    context.lineTo(220, 248);
    context.lineTo(240, 252); // Brazil northeast
    context.lineTo(260, 260); // Brazil bulge
    context.lineTo(270, 280);
    context.lineTo(275, 320);
    context.lineTo(270, 360);
    context.lineTo(260, 400); // Argentina
    context.lineTo(250, 420);
    context.lineTo(240, 430); // Chile narrow strip
    context.lineTo(230, 410);
    context.lineTo(225, 380);
    context.lineTo(220, 350);
    context.lineTo(210, 320);
    context.lineTo(200, 290);
    context.lineTo(190, 270);
    context.lineTo(185, 255);
    // Colombia Pacific coast
    context.lineTo(180, 248);
    context.lineTo(175, 245);
    context.lineTo(170, 242);
    context.lineTo(165, 240);
    // Back through Panama isthmus
    context.lineTo(160, 238);
    context.lineTo(155, 235);
    context.lineTo(150, 232);
    context.lineTo(145, 228);
    context.lineTo(140, 220);
    context.lineTo(135, 210);
    context.lineTo(120, 200);
    context.lineTo(100, 180);
    context.lineTo(80, 150);
    context.closePath();
    context.fill();
    
    // Eurasia - Connected Europe and Asia as one massive continent
    context.fillStyle = '#2d5016'; // Forest green
    context.beginPath();
    
    // Western Europe - Atlantic coast
    context.moveTo(450, 100); // British Isles area
    context.lineTo(465, 95); // Scandinavia (Norway)
    context.lineTo(480, 90); // Northern Scandinavia
    context.lineTo(500, 85); // Northern Europe
    
    // Northern Asia - Siberian coast
    context.lineTo(520, 80); // Western Siberia
    context.lineTo(580, 75); // Central Siberia
    context.lineTo(650, 70); // Eastern Siberia
    context.lineTo(720, 65); // Far Eastern Siberia
    context.lineTo(780, 70); // Chukotka
    context.lineTo(820, 75); // Bering Strait area
    context.lineTo(850, 85); // Kamchatka Peninsula
    context.lineTo(880, 100); // Sea of Okhotsk
    context.lineTo(900, 120); // Sakhalin area
    
    // East Asia - Pacific coast
    context.lineTo(920, 140); // Maritime Russia
    context.lineTo(915, 160); // Manchuria/North Korea
    context.lineTo(910, 180); // China northeast
    context.lineTo(900, 200); // China east coast
    context.lineTo(885, 220); // China southeast
    context.lineTo(870, 240); // South China Sea
    context.lineTo(850, 255); // Southeast Asia
    context.lineTo(830, 270); // Indonesia/Malaysia area
    context.lineTo(810, 280); // Maritime Southeast Asia
    
    // South Asia and Indian Ocean
    context.lineTo(780, 275); // Bay of Bengal
    context.lineTo(750, 270); // Eastern India
    context.lineTo(720, 260); // Central India
    context.lineTo(690, 250); // Western India
    context.lineTo(665, 235); // Arabian Sea coast
    context.lineTo(640, 220); // Pakistan/Afghanistan
    context.lineTo(620, 200); // Iran/Central Asia
    context.lineTo(600, 180); // Caspian Sea area
    context.lineTo(585, 165); // Caucasus region
    
    // Middle East and Turkey
    context.lineTo(570, 155); // Turkey
    context.lineTo(555, 150); // Eastern Mediterranean
    context.lineTo(540, 148); // Levant region
    context.lineTo(530, 150); // Eastern Europe/Russia border
    
    // Eastern Europe
    context.lineTo(520, 145); // Ukraine/Western Russia
    context.lineTo(510, 140); // Poland/Baltic region
    context.lineTo(500, 135); // Central Europe
    context.lineTo(490, 130); // Germany area
    context.lineTo(480, 125); // Western Europe
    context.lineTo(470, 120); // France area
    context.lineTo(460, 115); // Western Europe
    context.lineTo(450, 110); // Atlantic coast
    
    context.closePath();
    context.fill();
    
    // Africa - More accurate continental shape
    context.fillStyle = '#8b7355'; // Sahara brown
    context.beginPath();
    // Start near the Straits of Gibraltar area and go clockwise
context.moveTo(475, 172); 

// North Africa (Mediterranean coast)
context.lineTo(480, 170); // Morocco/Algeria
context.lineTo(490, 168); // Tunisia
context.lineTo(510, 167); // Libya
context.lineTo(530, 168); // Egypt
context.lineTo(545, 172); // Red Sea coast (Sudan)

// Horn of Africa
context.lineTo(555, 178); // Eritrea
context.lineTo(560, 185); // Djibouti/Somalia Start
context.lineTo(565, 190); // Somalia (the tip)
context.lineTo(567, 200); // Somalia (east coast curve)

// East Africa Coast
context.lineTo(567, 210); // Kenya coast
context.lineTo(565, 230); // Tanzania
context.lineTo(560, 250); // Mozambique

// Southern Africa East Coast
context.lineTo(555, 270); // South Africa east coast
context.lineTo(550, 290); // KwaZulu-Natal
context.lineTo(540, 310); // Eastern Cape
context.lineTo(525, 330); // Western Cape
context.lineTo(510, 340); // Cape of Good Hope

// Southern Africa West Coast
context.lineTo(495, 345); // South Atlantic coast
context.lineTo(480, 340); // Namibia

// West Africa Coast (The "Armpit" - Gulf of Guinea)
context.lineTo(470, 330); // Angola
context.lineTo(465, 315); // DRC/Gabon
context.lineTo(460, 295); // Cameroon
context.lineTo(450, 280); // Nigeria (bend inward)
context.lineTo(440, 260); // Ghana/Ivory Coast (bend outward for the gulf)
context.lineTo(440, 240); // Liberia/Sierra Leone

// The "West African Bulge"
context.lineTo(445, 225); // Guinea
context.lineTo(448, 215); // Senegal
context.lineTo(452, 195); // Mauritania

// North West Africa Coast
context.lineTo(458, 180); // Morocco west coast
context.lineTo(465, 175); // Morocco Atlantic
context.lineTo(475, 172); // Close the path (Gibraltar area)

    context.closePath();
    context.fill();
    
    // Australia - Island continent with realistic shape
    context.fillStyle = '#b5651d'; // Outback red
    context.beginPath();
    context.moveTo(780, 300); // Northern coast
    context.lineTo(850, 295);
    context.lineTo(870, 305);
    context.lineTo(880, 320);
    context.lineTo(875, 340); // Eastern coast
    context.lineTo(865, 355);
    context.lineTo(850, 365);
    context.lineTo(820, 370); // Southern coast
    context.lineTo(790, 368);
    context.lineTo(770, 360);
    context.lineTo(755, 350);
    context.lineTo(750, 335); // Western coast
    context.lineTo(755, 320);
    context.lineTo(765, 310);
    context.closePath();
    context.fill();
    
    // Antarctica - Full bottom continent with realistic coastline
    context.fillStyle = '#f0f0f0'; // Bright ice white
    context.beginPath();
    context.moveTo(0, 440);
    context.lineTo(150, 430);
    context.lineTo(300, 435);
    context.lineTo(450, 440);
    context.lineTo(600, 435);
    context.lineTo(750, 438);
    context.lineTo(900, 440);
    context.lineTo(1024, 442);
    context.lineTo(1024, 512);
    context.lineTo(0, 512);
    context.closePath();
    context.fill();
    
    // Greenland
    context.fillStyle = '#f0f0f0'; // Ice white
    context.beginPath();
    context.moveTo(350, 50);
    context.lineTo(380, 45);
    context.lineTo(370, 90);
    context.lineTo(340, 85);
    context.closePath();
    context.fill();
    
    // Add mountain ranges (darker spots)
    context.fillStyle = '#1a3a0a';
    const mountains = [
        [200, 120], [250, 130], [480, 140], [600, 100], [280, 240]
    ];
    mountains.forEach(([x, y]) => {
        context.beginPath();
        context.arc(x, y, 15, 0, Math.PI * 2);
        context.fill();
    });
    
    // Add polar ice caps
    context.fillStyle = '#ffffff';
    // North pole
    context.beginPath();
    context.arc(512, 0, 100, 0, Math.PI);
    context.fill();
    // South pole (Antarctica enhancement)
    context.fillRect(0, 480, 1024, 32);
    
    // Add cloud patterns
    context.fillStyle = 'rgba(255, 255, 255, 0.3)';
    for (let i = 0; i < 15; i++) {
        const x = Math.random() * 1024;
        const y = Math.random() * 512;
        const size = Math.random() * 80 + 40;
        context.beginPath();
        context.arc(x, y, size, 0, Math.PI * 2);
        context.fill();
    }
    
    const earthTexture = new THREE.CanvasTexture(canvas);
    earthTexture.wrapS = THREE.RepeatWrapping;
    earthTexture.wrapT = THREE.RepeatWrapping;
    
    const earthMaterial = new THREE.MeshPhongMaterial({
        map: earthTexture,
        shininess: 100,
        specular: 0x111111,
    });

    earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earth.castShadow = true;
    earth.receiveShadow = true;
    
    // Add realistic atmosphere glow
    const atmosphereGeometry = new THREE.SphereGeometry(EARTH_RADIUS * 1.03, 32, 32);
    const atmosphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x87ceeb, // Sky blue
        transparent: true,
        opacity: 0.15,
        side: THREE.BackSide
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    
    // Add outer atmosphere glow
    const outerAtmosphereGeometry = new THREE.SphereGeometry(EARTH_RADIUS * 1.08, 32, 32);
    const outerAtmosphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x4fc3f7,
        transparent: true,
        opacity: 0.05,
        side: THREE.BackSide
    });
    const outerAtmosphere = new THREE.Mesh(outerAtmosphereGeometry, outerAtmosphereMaterial);
    
    earthGroup.add(earth);
    earthGroup.add(atmosphere);
    earthGroup.add(outerAtmosphere);
    scene.add(earthGroup);
}

function createSkylab() {
    skylabGroup = new THREE.Group();
    
    // Main Orbital Workshop (OWS) - large golden cylinder
    const owsGeometry = new THREE.CylinderGeometry(0.65, 0.65, 3.5, 16);
    const owsMaterial = new THREE.MeshPhongMaterial({
        color: 0xDAA520, // Golden color like in the image
        shininess: 30,
        specular: 0x444444
    });
    const ows = new THREE.Mesh(owsGeometry, owsMaterial);
    ows.rotation.z = Math.PI / 2;
    ows.position.set(-0.5, 0, 0);
    
    // Airlock Module (darker section)
    const airlockGeometry = new THREE.CylinderGeometry(0.4, 0.4, 1.2, 12);
    const airlockMaterial = new THREE.MeshPhongMaterial({
        color: 0x2c2c2c,
        shininess: 50
    });
    const airlock = new THREE.Mesh(airlockGeometry, airlockMaterial);
    airlock.rotation.z = Math.PI / 2;
    airlock.position.set(1.3, 0, 0);
    
    // Multiple Docking Adapter (MDA)
    const mdaGeometry = new THREE.CylinderGeometry(0.35, 0.35, 0.8, 8);
    const mdaMaterial = new THREE.MeshPhongMaterial({
        color: 0x666666,
        shininess: 60
    });
    const mda = new THREE.Mesh(mdaGeometry, mdaMaterial);
    mda.rotation.z = Math.PI / 2;
    mda.position.set(2.2, 0, 0);
    
    // Apollo Command/Service Module (docked)
    const csmGeometry = new THREE.ConeGeometry(0.25, 1, 8);
    const csmMaterial = new THREE.MeshPhongMaterial({
        color: 0x8B4513,
        shininess: 40
    });
    const csm = new THREE.Mesh(csmGeometry, csmMaterial);
    csm.rotation.z = -Math.PI / 2;
    csm.position.set(3.2, 0, 0);
    
    // Apollo Telescope Mount (ATM) - central hub
    const atmHubGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.6, 8);
    const atmHubMaterial = new THREE.MeshPhongMaterial({
        color: 0x4a4a4a,
        shininess: 70
    });
    const atmHub = new THREE.Mesh(atmHubGeometry, atmHubMaterial);
    atmHub.position.set(1.3, 0, 1.2);
    
    // ATM Cross-shaped solar panels (4 panels in pinwheel configuration)
    const atmPanelGeometry = new THREE.BoxGeometry(2.8, 1.2, .08);
    const atmPanelMaterial = new THREE.MeshPhongMaterial({
        color: 0x1a1a2e,
        shininess: 20,
        transparent: true,
        opacity: 0.9
    });
    
    // Create 4 ATM solar panels in cross formation
    for (let i = 0.5; i < 4; i++) {
        const panel = new THREE.Mesh(atmPanelGeometry, atmPanelMaterial);
        const angle = (i * Math.PI) / 2;
        panel.position.set(
            1.3 + Math.cos(angle) * 1.8,
            Math.sin(angle) * 1.8, 1.2
        );
        panel.rotation.z = angle;
        skylabGroup.add(panel);
        
        // Add panel support struts
        const strutGeometry = new THREE.CylinderGeometry(0.02, 0.02, 1.8, 6);
        const strutMaterial = new THREE.MeshPhongMaterial({
            color: 0x666666
        });
        const strut = new THREE.Mesh(strutGeometry, strutMaterial);
        strut.position.set(
            1.3 + Math.cos(angle) * 0.9,
            Math.sin(angle) * 0.9,
            1.2
        );
        strut.rotation.z = angle + Math.PI / 2;
        skylabGroup.add(strut);
    }
    
    // OWS Solar panels (extending from main workshop)
    const owsPanelGeometry = new THREE.BoxGeometry(3.5, 0.08, 1.5);
    const owsPanelMaterial = new THREE.MeshPhongMaterial({
        color: 0x0d1b2a,
        shininess: 15,
        transparent: true,
        opacity: 0.95
    });
    
    // Two main OWS solar panels
    const owsPanel1 = new THREE.Mesh(owsPanelGeometry, owsPanelMaterial);
    owsPanel1.position.set(-0.5, 2.2, 0);
    owsPanel1.rotation.x = Math.PI / 2; // Rotate 90 degrees on X axis
    
    const owsPanel2 = new THREE.Mesh(owsPanelGeometry, owsPanelMaterial);
    owsPanel2.position.set(-0.5, -2.2, 0);
    
    // Panel support structures
    const supportGeometry = new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6);
    const supportMaterial = new THREE.MeshPhongMaterial({
        color: 0x555555
    });
    
    const support1 = new THREE.Mesh(supportGeometry, supportMaterial);
    support1.position.set(-0.5, 1.4, 0);
    support1.rotation.z = Math.PI / 2;
    
    const support2 = new THREE.Mesh(supportGeometry, supportMaterial);
    support2.position.set(-0.5, -1.4, 0);
    support2.rotation.z = Math.PI / 2;
    
    // Add thermal protection details on OWS
    const thermalGeometry = new THREE.RingGeometry(0.65, 0.67, 16);
    const thermalMaterial = new THREE.MeshBasicMaterial({
        color: 0x8B4513,
        transparent: true,
        opacity: 0.7
    });
    
    for (let i = 0; i < 3; i++) {
        const thermal = new THREE.Mesh(thermalGeometry, thermalMaterial);
        thermal.position.set(-0.5 + i * 0.8, 0, 0);
        thermal.rotation.y = Math.PI / 2;
        skylabGroup.add(thermal);
    }
    
    // Add all main components to the group
    skylabGroup.add(ows);
    skylabGroup.add(airlock);
    skylabGroup.add(mda);
    skylabGroup.add(csm);
    skylabGroup.add(atmHub);
    skylabGroup.add(owsPanel1);
    // skylabGroup.add(owsPanel2);
    skylabGroup.add(support1);
    // skylabGroup.add(support2);
    
    // Position Skylab in orbit
    skylabGroup.position.set(SKYLAB_ORBIT_RADIUS, 0, 0);
    skylabGroup.castShadow = true;
    
    // Scale the entire model appropriately
    skylabGroup.scale.set(0.8, 0.8, 0.8);
    
    scene.add(skylabGroup);
}

function addLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
    scene.add(ambientLight);
    
    // Sun (directional light)
    const sunLight = new THREE.DirectionalLight(0xffffff, 1);
    sunLight.position.set(20, 10, 5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 50;
    sunLight.shadow.camera.left = -20;
    sunLight.shadow.camera.right = 20;
    sunLight.shadow.camera.top = 20;
    sunLight.shadow.camera.bottom = -20;
    scene.add(sunLight);
    
    // Point light for dramatic effect
    const pointLight = new THREE.PointLight(0x4fc3f7, 0.5, 30);
    pointLight.position.set(0, 0, 10);
    scene.add(pointLight);
}

function animate() {
    requestAnimationFrame(animate);
    
    if (isAnimating) {
        // Rotate Earth
        if (document.getElementById('earth-rotation').checked) {
            earthRotation += 0.005 * animationSpeed;
            earthGroup.rotation.y = earthRotation;
        }
        
        // Move Skylab in orbit
        skylabAngle += 0.02 * animationSpeed;
        
        const x = Math.cos(skylabAngle) * SKYLAB_ORBIT_RADIUS;
        const z = Math.sin(skylabAngle) * SKYLAB_ORBIT_RADIUS * Math.cos(SKYLAB_ORBIT_INCLINATION);
        const y = Math.sin(skylabAngle) * SKYLAB_ORBIT_RADIUS * Math.sin(SKYLAB_ORBIT_INCLINATION);
        
        skylabGroup.position.set(x, y, z);
        
        // Rotate Skylab to always face Earth
        skylabGroup.lookAt(0, 0, 0);
        skylabGroup.rotateY(Math.PI);
        
        // Rotate stars slowly
        stars.rotation.x += 0.0001;
        stars.rotation.y += 0.0002;
    }
    
    renderer.render(scene, camera);
}

function setupEventListeners() {
    // Window resize
    window.addEventListener('resize', onWindowResize, false);
    
    // Speed slider
    const speedSlider = document.getElementById('speed-slider');
    const speedValue = document.getElementById('speed-value');
    speedSlider.addEventListener('input', (e) => {
        animationSpeed = parseFloat(e.target.value);
        speedValue.textContent = animationSpeed.toFixed(1) + 'x';
    });
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Control functions
function focusOnSkylab() {
    const skylabPos = skylabGroup.position;
    camera.position.set(
        skylabPos.x + 3,
        skylabPos.y + 2,
        skylabPos.z + 3
    );
    camera.lookAt(skylabPos);
}

function toggleAnimation() {
    isAnimating = !isAnimating;
    const button = document.querySelector('.btn-secondary');
    button.textContent = isAnimating ? 'Pause Animation' : 'Resume Animation';
}

// Initialize when page loads
window.addEventListener('load', init);

// Add some interactive elements
document.addEventListener('keydown', (event) => {
    switch(event.code) {
        case 'Space':
            event.preventDefault();
            toggleAnimation();
            break;
        case 'KeyF':
            focusOnSkylab();
            break;
        case 'KeyR':
            // Reset camera position
            camera.position.set(15, 10, 15);
            camera.lookAt(0, 0, 0);
            break;
    }
});

// Add mouse interaction hints
setTimeout(() => {
    const hints = document.createElement('div');
    hints.innerHTML = `
        <div style="position: fixed; top: 50%; right: 2rem; z-index: 1000; background: rgba(0,0,0,0.8); padding: 1rem; border-radius: 8px; font-size: 0.8rem; border: 1px solid rgba(255,255,255,0.1);">
            <h4 style="color: #4fc3f7; margin-bottom: 0.5rem;">Controls:</h4>
            <p>• Mouse: Rotate view</p>
            <p>• Scroll: Zoom in/out</p>
            <p>• SPACE: Pause/Resume</p>
            <p>• F: Focus on Skylab</p>
            <p>• R: Reset camera</p>
        </div>
    `;
    document.body.appendChild(hints);
    
    // Auto-hide after 10 seconds
    setTimeout(() => {
        hints.style.opacity = '0';
        setTimeout(() => hints.remove(), 1000);
    }, 10000);
}, 5000);

// Section Page Management
function openPage(pageId) {
    console.log('Opening page:', pageId); // Debug log
    
    // Close any currently open page
    const openPages = document.querySelectorAll('.section-page.active');
    console.log('Currently open pages:', openPages.length); // Debug log
    openPages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Open the requested page
    const page = document.getElementById(pageId);
    console.log('Found page element:', page); // Debug log
    console.log('Page classes before:', page ? page.className : 'Page not found'); // Debug log
    
    if (page) {
        page.classList.add('active');
        console.log('Page classes after:', page.className); // Debug log
        document.body.style.overflow = 'hidden'; // Prevent scrolling on main page
        
        // Scroll to top of the opened page
        setTimeout(() => {
            page.scrollTop = 0;
        }, 100);
        
        console.log('Page opened successfully'); // Debug log
    } else {
        console.error('Page not found:', pageId); // Debug log
    }
}

function closePage(pageId) {
    const page = document.getElementById(pageId);
    if (page) {
        page.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

function closeAllPages() {
    const openPages = document.querySelectorAll('.section-page.active');
    openPages.forEach(page => {
        page.classList.remove('active');
    });
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Test function for debugging
window.testTimelinePage = function() {
    console.log('Testing timeline page directly...');
    openPage('timeline');
};

// Navigation link handlers - Initialize immediately
setTimeout(() => {
    console.log('Setting up navigation handlers...'); // Debug log
    
    // Override navigation link behavior
    const navLinks = document.querySelectorAll('a[href^="#"]');
    console.log('Found navigation links:', navLinks.length); // Debug log
    
    navLinks.forEach((anchor, index) => {
        console.log('Setting up link', index, ':', anchor.href); // Debug log
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            console.log('Navigation clicked:', targetId); // Debug log
            
            if (targetId === 'home') {
                closeAllPages();
            } else if (targetId === 'mission' || targetId === 'timeline' || targetId === 'gallery') {
                openPage(targetId);
            }
        });
    });
    
    // Close pages when clicking outside content (on overlay)
    document.querySelectorAll('.section-page').forEach(page => {
        page.addEventListener('click', function(e) {
            if (e.target === this) {
                closePage(this.id);
            }
        });
    });
    
    // Escape key to close pages
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllPages();
        }
    });
}, 100);