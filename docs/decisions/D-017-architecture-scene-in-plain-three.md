# D-017 · 2026-11-16 · The architecture scene is written in plain three.js
- **Why:** F3 asks for the React error "Attempted to synchronously unmount a root" to go and for
  `THREE.Clock` to be replaced. The error came from drei's `<Html>`, which mounts a separate React
  root for every label. `THREE.Clock` is created inside React Three Fiber itself (9.8.2, the
  newest release on 2026-11-16), so the site could not replace it while using that library.
- **Decision:** the scene is one client component that builds a three.js scene in an effect:
  `THREE.Timer` for time, three's own `OrbitControls`, and the labels as one HTML layer that React
  renders once and the animation loop moves by projecting each node. `@react-three/fiber` and
  `@react-three/drei` are removed. The home page no longer has a 3D scene (F2 replaced it with a
  drawn figure), so three.js loads only on "How it works".
- **Consequences:** two fewer dependencies and no console errors on the page. The scene's code
  is imperative rather than declarative; its state still comes from React through a ref.
- **Supersedes / Superseded by:** none. The stack in D-005 stands, without React Three Fiber.
