import { useEffect, useRef } from 'react';
import styles from './CodeCanvas.module.css';

const SYMBOLS = ['</>', '{ }', '=>', '[ ]', '( )', '&&', '||', '===', '++', 'fn', 'KP', 'React', 'JS', 'tsx', 'npm'];

export default function CodeCanvas({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const size = canvas.offsetWidth;
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    const accent  = theme === 'dark' ? '#7c6cfc' : '#5a46f0';
    const accent2 = theme === 'dark' ? '#fc6c8f' : '#f04680';
    const accent3 = theme === 'dark' ? '#6cf0fc' : '#00b8cc';
    const colors  = [accent, accent2, accent3];

    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2, R = W * 0.27;

    const particles = Array.from({ length: 26 }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.55 * dpr,
      vy: (Math.random() - 0.5) * 0.55 * dpr,
      sym: SYMBOLS[i % SYMBOLS.length],
      col: colors[i % 3],
      alpha: 0.18 + Math.random() * 0.42,
      size: (11 + Math.random() * 9) * dpr,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Glow circle
      const grd = ctx.createRadialGradient(cx, cy, R * 0.05, cx, cy, R);
      grd.addColorStop(0, accent + '28');
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

      // Ring
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = accent + '44';
      ctx.lineWidth = 1.5 * dpr;
      ctx.stroke();

      // Avatar
      ctx.font = `${R * 0.82}px serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('👨‍💻', cx, cy + R * 0.05);

      // Particles
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        const dx = p.x - cx, dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < R + 18) {
          const angle = Math.atan2(dy, dx);
          p.x = cx + Math.cos(angle) * (R + 22);
          p.y = cy + Math.sin(angle) * (R + 22);
          p.vx *= -1; p.vy *= -1;
        }
        ctx.font = `${p.size}px 'DM Mono', monospace`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.col;
        ctx.fillText(p.sym, p.x, p.y);
        ctx.globalAlpha = 1;
      });

      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [theme]);

  return (
    <div className={styles.wrap}>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.badge}>Available ✓</div>
    </div>
  );
}
