/* 轻量彩带特效自实现，替代 canvas-confetti 依赖 */
(() => {
  if (typeof window.confetti === 'function') return;
  const LAYERS = [];
  const rand = (a, b) => a + Math.random() * (b - a);

  function launch(opts) {
    opts = opts || {};
    const count = opts.particleCount || 50;
    const spread = (opts.spread || 45) * (Math.PI / 180);
    const origin = opts.origin || { x: 0.5, y: 0.5 };
    const colors = opts.colors || ['#f8ce46', '#65c47b', '#efe0c2'];
    const angle = rand(-spread, spread);
    const velocity = rand(5, 11);
    const x = origin.x * window.innerWidth;
    const y = origin.y * window.innerHeight;
    const layer = { parts: [], color: colors[Math.floor(Math.random() * colors.length)] };

    for (let i = 0; i < count; i++) {
      layer.parts.push({
        x, y,
        vx: Math.cos(angle) * velocity + rand(-1.6, 1.6),
        vy: Math.sin(angle) * velocity - rand(2, 5),
        w: rand(4, 9),
        h: rand(7, 14),
        rot: rand(0, Math.PI),
        vr: rand(-0.28, 0.28),
        life: 1,
      });
    }
    LAYERS.push(layer);
    requestAnimationFrame(step);
  }

  function step() {
    for (let i = LAYERS.length - 1; i >= 0; i--) {
      const layer = LAYERS[i];
      layer.parts = layer.parts.filter((p) => {
        p.vy += 0.26;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.life -= 0.009;
        return p.life > 0 && p.y < window.innerHeight + 40;
      });
      if (!layer.parts.length) {
        LAYERS.splice(i, 1);
        continue;
      }
      let layer2d = window.__confettiCtx;
      if (!layer2d) {
        const c = document.getElementById('overlayFxCanvas');
        if (!c) continue;
        layer2d = c.getContext('2d');
        window.__confettiCtx = layer2d;
      }
      layer2d.save();
      layer2d.fillStyle = layer.color;
      for (const p of layer.parts) {
        layer2d.globalAlpha = Math.max(0, p.life);
        layer2d.translate(p.x, p.y);
        layer2d.rotate(p.rot);
        layer2d.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        layer2d.setTransform(1, 0, 0, 1, 0, 0);
      }
      layer2d.restore();
    }
    if (LAYERS.length) requestAnimationFrame(step);
  }

  window.confetti = launch;
})();
