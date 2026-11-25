/**
 * Generates high-contrast monochrome placeholder textures (crushed blacks,
 * hard shadows, close-up hardware/booth geometry) for Fase 1 art-direction
 * testing until real press photos are supplied.
 */
export type PhotoPreset = 'mixer' | 'booth' | 'shadows';

export function createMonochromePlaceholder(
  width: number,
  height: number,
  preset: PhotoPreset = 'mixer',
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Crushed black base (#050505)
  ctx.fillStyle = '#050505';
  ctx.fillRect(0, 0, width, height);

  if (preset === 'mixer') {
    // Hard directional overhead club spot + rotary/fader silhouettes
    const spot = ctx.createRadialGradient(
      width * 0.56,
      height * 0.42,
      width * 0.04,
      width * 0.52,
      height * 0.48,
      width * 0.55,
    );
    spot.addColorStop(0, 'rgba(232, 230, 225, 0.72)');
    spot.addColorStop(0.35, 'rgba(120, 118, 114, 0.28)');
    spot.addColorStop(0.75, 'rgba(20, 20, 20, 0.08)');
    spot.addColorStop(1, 'rgba(5, 5, 5, 0)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, width, height);

    // Mixer deck perspective block
    ctx.save();
    ctx.translate(width * 0.5, height * 0.56);
    ctx.rotate(-0.14);

    ctx.fillStyle = '#0B0B0B';
    ctx.fillRect(-width * 0.34, -height * 0.22, width * 0.68, height * 0.46);
    ctx.strokeStyle = 'rgba(232, 230, 225, 0.22)';
    ctx.lineWidth = 2;
    ctx.strokeRect(-width * 0.34, -height * 0.22, width * 0.68, height * 0.46);

    // 4 channel fader tracks
    for (let i = -1.5; i <= 1.5; i += 1) {
      const x = i * (width * 0.11);
      ctx.fillStyle = '#181818';
      ctx.fillRect(x - 3, -height * 0.1, 6, height * 0.24);
      // Fader cap highlight
      const capY = (i === -0.5 || i === 0.5) ? -height * 0.06 : height * 0.04;
      ctx.fillStyle = '#D4D2CD';
      ctx.fillRect(x - 14, capY, 28, 12);
      ctx.fillStyle = '#050505';
      ctx.fillRect(x - 14, capY + 5, 28, 2);

      // Rotary pots above
      for (let r = 0; r < 3; r++) {
        const ry = -height * 0.17 + r * (height * 0.032);
        ctx.beginPath();
        ctx.arc(x, ry, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#141414';
        ctx.fill();
        ctx.strokeStyle = 'rgba(232, 230, 225, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
    ctx.restore();
  } else if (preset === 'booth') {
    // Hard concrete booth silhouette with razor-sharp light slit
    const slit = ctx.createLinearGradient(width * 0.2, 0, width * 0.85, height);
    slit.addColorStop(0, 'rgba(5, 5, 5, 1)');
    slit.addColorStop(0.45, 'rgba(232, 230, 225, 0.58)');
    slit.addColorStop(0.52, 'rgba(232, 230, 225, 0.85)');
    slit.addColorStop(0.62, 'rgba(30, 30, 30, 0.2)');
    slit.addColorStop(1, 'rgba(5, 5, 5, 1)');
    ctx.fillStyle = slit;
    ctx.fillRect(0, 0, width, height);

    // Silhouette figure in shadow
    ctx.fillStyle = '#060606';
    ctx.beginPath();
    ctx.arc(width * 0.48, height * 0.34, width * 0.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(width * 0.3, height);
    ctx.lineTo(width * 0.38, height * 0.46);
    ctx.lineTo(width * 0.58, height * 0.46);
    ctx.lineTo(width * 0.68, height);
    ctx.closePath();
    ctx.fill();
  } else {
    // Hard architectural shadows (Barcelona concrete)
    for (let i = 0; i < 6; i++) {
      const x = (i / 6) * width;
      const g = ctx.createLinearGradient(x, 0, x + width * 0.14, height);
      g.addColorStop(0, 'rgba(232, 230, 225, 0.65)');
      g.addColorStop(0.5, 'rgba(40, 40, 40, 0.25)');
      g.addColorStop(1, 'rgba(5, 5, 5, 0.95)');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, width * 0.12, height);
    }
  }

  // Subtle dark vignette so text at edges always has AAA contrast
  const vig = ctx.createRadialGradient(
    width * 0.5,
    height * 0.45,
    width * 0.18,
    width * 0.5,
    height * 0.5,
    width * 0.72,
  );
  vig.addColorStop(0, 'rgba(10, 10, 10, 0)');
  vig.addColorStop(1, 'rgba(10, 10, 10, 0.88)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, width, height);

  return canvas;
}
