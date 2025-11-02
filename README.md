# 🛰️ Skylab - America's First Space Station

An interactive 3D visualization and educational website showcasing NASA's Skylab space station, featuring realistic Earth modeling, comprehensive historical information, and immersive Three.js graphics.

![Skylab Mission](https://img.shields.io/badge/Mission-1973--1979-blue)
![Three.js](https://img.shields.io/badge/Three.js-r128-green)
![Status](https://img.shields.io/badge/Status-Complete-brightgreen)

## 🌟 Features

### 🌍 Interactive 3D Scene
- **Realistic Earth Model**: Procedurally generated continents with accurate geography
- **Detailed Skylab Satellite**: Historically accurate 3D model based on reference images
- **Orbital Mechanics**: Skylab orbits Earth with realistic inclination and speed
- **Dynamic Lighting**: Directional lighting simulating sunlight in space
- **Starfield Background**: Immersive space environment with twinkling stars
- **Orbit Controls**: Mouse/touch interaction for exploring the 3D scene

### 📚 Educational Content
- **Mission Information**: Comprehensive details about Skylab's purpose and achievements
- **Historical Timeline**: Detailed chronology from conception to reentry
- **Photo Gallery**: 33+ categorized photographs covering the entire mission
- **Scientific Objectives**: In-depth exploration of experiments and research conducted

### 🎨 User Experience
- **NASA Worm Font**: Authentic NASA typography for branding
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile
- **Modal Navigation**: Smooth transitions between different content sections
- **Loading Screen**: Immersive startup experience with progress animation
- **Interactive Controls**: Real-time scene manipulation and animation controls

## 🚀 Quick Start

### Prerequisites
- Modern web browser with WebGL support
- Python 3.x (for local development server)

### Installation
1. **Clone or download** the project files to your local machine
2. **Navigate to the project directory**:
   ```bash
   cd skylab
   ```
3. **Start a local web server**:
   ```bash
   python -m http.server 8000
   ```
4. **Open your browser** and visit: `http://localhost:8000`

### Alternative Setup
You can also serve the files using any web server:
- Node.js: `npx serve .`
- PHP: `php -S localhost:8000`
- Live Server (VS Code extension)

## 📁 Project Structure

```
skylab/
├── index.html          # Main HTML structure
├── style.css           # Complete styling and responsive design
├── script.js           # Three.js scene and interaction logic
└── README.md           # Project documentation
```

### File Overview

#### `index.html`
- **Navigation**: NASA-styled header with modal navigation system
- **Hero Section**: 3D canvas container with interactive controls
- **Mission Page**: Comprehensive satellite information and scientific objectives
- **Timeline Page**: Historical chronology with crew details and milestones
- **Gallery Page**: 33+ categorized photographs with detailed captions

#### `style.css`
- **Space Theme**: Dark gradients and cosmic color schemes
- **NASA Branding**: Authentic worm font styling and color palette
- **Modal System**: Overlay pages with smooth transitions
- **Responsive Design**: Mobile-first approach with breakpoints
- **Animations**: Hover effects, loading sequences, and transitions

#### `script.js`
- **Three.js Scene**: WebGL renderer with orbit controls and lighting
- **Earth Generation**: Procedural continent creation with accurate geography
- **Skylab Model**: Detailed 3D satellite construction
- **Animation Loop**: Real-time orbital mechanics and rotation
- **User Interface**: Navigation handlers and interactive controls

## 🛰️ Technical Implementation

### 3D Graphics Engine
- **Three.js r128**: Modern WebGL-based 3D graphics library
- **WebGL Renderer**: Hardware-accelerated rendering with anti-aliasing
- **Orbit Controls**: Interactive camera manipulation
- **Shadow Mapping**: Realistic lighting and shadows
- **Fog Effects**: Atmospheric depth perception

### Earth Model
- **Canvas Texture Generation**: Procedural continent creation
- **Geographic Accuracy**: 
  - Realistic Africa with Horn and Gulf of Guinea
  - Connected Americas via Isthmus of Panama
  - Unified Eurasia showing proper continental scale
  - Accurate Australia and island positioning
- **Atmospheric Layers**: Multiple sphere layers for realistic appearance
- **Dynamic Rotation**: Configurable Earth rotation speed

### Skylab Satellite
- **Historical Accuracy**: Based on NASA reference photographs
- **Modular Construction**: 
  - Orbital Workshop (main cylinder)
  - Apollo Telescope Mount (solar observatory)
  - Solar Panel Arrays (power generation)
  - Docking Adapter (crew access)
- **Realistic Materials**: Metallic surfaces with appropriate reflectivity
- **Scale Proportions**: Accurate size relative to Earth

### Performance Optimization
- **Efficient Geometry**: Optimized polygon counts for smooth performance
- **Texture Management**: Canvas-based procedural textures
- **Animation Loop**: RequestAnimationFrame for smooth 60fps rendering
- **Responsive Scaling**: Automatic canvas resizing for all screen sizes

## 🎯 Educational Value

### Historical Accuracy
- **Mission Timeline**: Factual chronology of Skylab operations (1973-1979)
- **Crew Information**: Details about all three manned missions
- **Scientific Achievements**: Real experimental results and discoveries
- **Technical Specifications**: Accurate satellite dimensions and capabilities

### Learning Objectives
- **Space History**: Understanding America's first space station program
- **Orbital Mechanics**: Visualizing satellite motion and Earth observation
- **Scientific Method**: Exploring space-based research and experimentation
- **International Cooperation**: Foundation for modern ISS partnerships

### Content Categories
1. **Design & Development** (5 photos): Engineering and construction phases
2. **Launch Operations** (5 photos): Saturn V launch and initial deployment
3. **Crew Operations** (7 photos): Daily life and human factors in space
4. **Scientific Experiments** (7 photos): Research and discovery activities
5. **Mission Progression** (5 photos): Three separate crew rotations
6. **Final Operations** (5 photos): Deactivation and crew departure
7. **Reentry & Recovery** (6 photos): 1979 atmospheric reentry and debris
8. **Legacy & Impact** (3 photos): Influence on future space programs

## 🔧 Customization

### Animation Controls
```javascript
// Modify animation speed (0.1x to 3.0x)
animationSpeed = 1.5;

// Toggle Earth rotation
earthRotation = true/false;

// Adjust orbital parameters
const SKYLAB_ORBIT_RADIUS = 15;
const SKYLAB_ORBIT_INCLINATION = 0.5;
```

### Visual Settings
```javascript
// Earth size (radius in scene units)
const EARTH_RADIUS = 10;

// Camera positioning
camera.position.set(15, 10, 15);

// Lighting intensity
directionalLight.intensity = 1;
```

### Content Updates
- **Mission Information**: Edit HTML content in `index.html`
- **Timeline Events**: Add/modify timeline items with dates and descriptions
- **Gallery Images**: Update photo placeholders with actual images
- **Styling**: Modify color schemes and layouts in `style.css`

## 🌐 Browser Compatibility

### Supported Browsers
- ✅ **Chrome 90+**: Full feature support
- ✅ **Firefox 88+**: Full feature support
- ✅ **Safari 14+**: Full feature support
- ✅ **Edge 90+**: Full feature support

### WebGL Requirements
- **Hardware Acceleration**: Required for 3D graphics
- **Modern GPU**: Recommended for optimal performance
- **WebGL 1.0+**: Minimum requirement for Three.js

### Mobile Support
- **iOS Safari**: Optimized touch controls
- **Android Chrome**: Full functionality
- **Responsive Design**: Adapts to all screen sizes
- **Touch Gestures**: Pan, zoom, and rotate support

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Make your changes
3. Test across different browsers and devices
4. Ensure responsive design works properly
5. Submit a pull request with detailed description

### Contribution Areas
- **Historical Accuracy**: Fact-checking and content verification
- **Visual Enhancements**: Improved 3D models and textures
- **Educational Content**: Additional learning materials
- **Performance**: Optimization and accessibility improvements

## 📝 License

This project is created for educational purposes. NASA imagery and historical information are in the public domain. Three.js is licensed under MIT License.

## 🔗 Resources

### NASA References
- [NASA Skylab Mission Overview](https://www.nasa.gov/mission_pages/skylab/)
- [Skylab Historical Documentation](https://history.nasa.gov/skylab/)
- [Apollo Applications Program Archive](https://www.nasa.gov/centers/marshall/history/)

### Technical Documentation
- [Three.js Documentation](https://threejs.org/docs/)
- [WebGL Specification](https://www.khronos.org/webgl/)
- [MDN Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)

### Development Tools
- [VS Code](https://code.visualstudio.com/) - Recommended IDE
- [Live Server Extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools)

---

**Created with passion for space exploration and education** 🚀

*"Skylab proved that humans could live and work in space for extended periods, paving the way for the International Space Station and future deep space missions."*