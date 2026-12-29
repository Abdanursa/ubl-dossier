// Settings you can change without touching the animation code.
// Colours and fonts live at the top of assets/css/style.css.
const CONFIG = {
  mobileWidth: 720,        // px. Keep in step with the @media rule in style.css.
  maxPixelRatio: 2,        // Lower to 1 if the animation is slow on old phones.
  face: {
    positionX: 0.7,        // Centre of the portrait on desktop: 0 = left, 1 = right.
    burnStart: 0.42,       // How far through the scene the face starts to burn (0 to 1).
    scatter: 0.8           // How widely the lights spread as they leave.
  },
  towers: {
    columns: 14,           // Lights across each tower.
    finishAt: 0.72         // How far through the scene every light is lit (0 to 1).
  },
  sound: { volume: 0.22, notes: [41, 41.6, 61.5, 82.3] } // Frequencies in Hz.
};
