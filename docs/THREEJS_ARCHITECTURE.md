# Interactive scenes
The caller and explorer import a small HTML control component. Only selecting the 3D view imports Three 0.183.2, React Three Fiber 9.8.2 and Drei 10.7.9. Types use @types/three 0.183.1. The scene renders on demand. Orbit controls move the camera, while React updates the water mesh elevation in metres. Reset remounts the canvas and restores its initial isometric camera. Context loss or render failure returns to the HTML view.

Set VITE_ENABLE_3D=false at build time to disable scenes. Survival Mode persists in session storage and suppresses both entry points. WeatherGuard opens illustrations only for recognized MET Malay wording for dry, rain or thunderstorm conditions. The selected forecast never sets the simulated depth.
