import { useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { PRESENCE } from '../data/content';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';

const RAD = Math.PI / 180;

/**
 * Dotted globe on a canvas (orthographic projection, no map library). When it scrolls into view it turns
 * to Dubai and a single marker pulses there: only the headquarters is marked.
 */
function Globe({ active }) {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const dots = [];
    for (let lat = -80; lat <= 80; lat += 5) {
      const n = Math.max(6, Math.round(72 * Math.cos(lat * RAD)));
      for (let k = 0; k < n; k++) dots.push([lat * RAD, ((k / n) * 360 - 180) * RAD]);
    }
    const lat0 = PRESENCE.lat * 0.6 * RAD;
    const target = PRESENCE.lon * RAD;
    let raf = 0;
    let t0 = 0;

    const draw = (lon0, pulse) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = canvas.clientWidth;
      if (canvas.width !== Math.round(size * dpr)) { canvas.width = Math.round(size * dpr); canvas.height = Math.round(size * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const r = size * 0.46;
      const cx = size / 2;
      const cy = size / 2;
      const project = (lat, lon) => {
        const d = lon - lon0;
        const x = Math.cos(lat) * Math.sin(d);
        const y = Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * Math.cos(lat) * Math.cos(d);
        const z = Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * Math.cos(lat) * Math.cos(d);
        return [cx + x * r, cy - y * r, z];
      };
      const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r);
      g.addColorStop(0, 'rgba(200,164,106,0.10)');
      g.addColorStop(1, 'rgba(200,164,106,0.01)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(245,241,234,0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();
      for (const [lat, lon] of dots) {
        const [x, y, z] = project(lat, lon);
        if (z <= 0) continue;
        ctx.fillStyle = `rgba(245,241,234,${(0.08 + z * 0.42).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(x, y, 0.6 + z * 0.9, 0, Math.PI * 2); ctx.fill();
      }
      const [mx, my, mz] = project(PRESENCE.lat * RAD, PRESENCE.lon * RAD);
      if (mz > 0) {
        for (let i = 0; i < 2; i++) {
          const p = (pulse + i * 0.5) % 1;
          ctx.strokeStyle = `rgba(200,164,106,${(1 - p) * 0.8})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(mx, my, 6 + p * 28, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = '#C8A46A';
        ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0B1220';
        ctx.beginPath(); ctx.arc(mx, my, 2, 0, Math.PI * 2); ctx.fill();
      }
    };

    if (reduced) { draw(target, 0.3); return undefined; }
    if (!active) { draw(target - 110 * RAD, 0); return undefined; }
    const loop = (t) => {
      if (!t0) t0 = t;
      const s = (t - t0) / 1000;
      const p = Math.min(1, s / 2.6);
      const ease = 1 - (1 - p) ** 4;
      const lon0 = target - 110 * RAD * (1 - ease) + Math.sin(s * 0.25) * 4 * RAD * ease;
      draw(lon0, (s / 2.2) % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onResize = () => draw(target, 0);
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, [active, reduced]);
  return (
    <canvas
      ref={canvasRef} className="globe" role="img"
      aria-label={`Globe with a marker on ${PRESENCE.city}, ${PRESENCE.country}, the group headquarters`}
    />
  );
}

function useClock(timeZone) {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date());
  const [now, setNow] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setNow(fmt()), 15000);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return now;
}

const dms = (v, pos, neg) => {
  const a = Math.abs(v);
  const d = Math.floor(a);
  const m = Math.round((a - d) * 60);
  return `${d}°${String(m).padStart(2, '0')}′ ${v >= 0 ? pos : neg}`;
};

export default function Presence() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const time = useClock(PRESENCE.timeZone);
  return (
    <section className="section presence" id="presence" aria-labelledby="presence-title">
      <div className="container presence__grid">
        <div className="presence__copy">
          <SectionHeading id="presence" eyebrow={PRESENCE.eyebrow} title={PRESENCE.title} tone="dark" lead={PRESENCE.text} />
          <Reveal as="address" className="hq-card" delay={200}>
            <span className="hq-card__icon"><Icon name="pin" /></span>
            <span>
              <b>Group Headquarters</b>
              <span>{PRESENCE.city}, {PRESENCE.country}</span>
            </span>
          </Reveal>
          <Reveal as="dl" className="hq-meta" delay={300}>
            <div><dt>Coordinates</dt><dd>{dms(PRESENCE.lat, 'N', 'S')} · {dms(PRESENCE.lon, 'E', 'W')}</dd></div>
            <div><dt>Local time in {PRESENCE.city}</dt><dd><time>{time}</time> GST</dd></div>
          </Reveal>
        </div>
        <div className="presence__visual" ref={ref}>
          <Globe active={inView} />
          <span className="globe__label" aria-hidden="true"><i />{PRESENCE.city}, UAE</span>
        </div>
      </div>
    </section>
  );
}
