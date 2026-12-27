import { useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { PRESENCE } from '../data/content';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';

const RAD = Math.PI / 180;

/**
 * Dotted globe on a canvas (orthographic projection, no map library).
 * Turns to Dubai when it scrolls into view, pauses off-screen to save battery,
 * and dynamically tethers the floating "Dubai, UAE" label to the marker so it never clips.
 */
function Globe({ entered, visible }) {
  const canvasRef = useRef(null);
  const labelRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const label = labelRef.current;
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
    let lastLon = target - 110 * RAD;
    let lastPulse = 0;

    const draw = (lon0, pulse) => {
      const size = canvas.clientWidth;
      if (!size) return;
      lastLon = lon0;
      lastPulse = pulse;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const px = Math.round(size * dpr);
      if (canvas.width !== px || canvas.height !== px) {
        canvas.width = px;
        canvas.height = px;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const r = size * 0.43;
      const cx = size / 2;
      const cy = size / 2;

      const project = (lat, lon) => {
        const d = lon - lon0;
        const x = Math.cos(lat) * Math.sin(d);
        const y = Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * Math.cos(lat) * Math.cos(d);
        const z = Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * Math.cos(lat) * Math.cos(d);
        return [cx + x * r, cy - y * r, z];
      };

      // Subtle outer orbital ring echoing the Hero constellation.
      ctx.save();
      ctx.setLineDash([2, 6]);
      ctx.strokeStyle = 'rgba(200,164,106,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.11, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Atmospheric sphere body.
      const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.08, cx, cy, r);
      g.addColorStop(0, 'rgba(200,164,106,0.13)');
      g.addColorStop(0.7, 'rgba(200,164,106,0.03)');
      g.addColorStop(1, 'rgba(11,18,32,0.02)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(245,241,234,0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Equator hairline.
      ctx.strokeStyle = 'rgba(200,164,106,0.11)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      let started = false;
      for (let lon = -180; lon <= 180; lon += 4) {
        const [x, y, z] = project(0, lon * RAD);
        if (z > 0) {
          if (!started) { ctx.moveTo(x, y); started = true; }
          else ctx.lineTo(x, y);
        } else {
          started = false;
        }
      }
      ctx.stroke();

      // Dotted globe surface.
      for (const [lat, lon] of dots) {
        const [x, y, z] = project(lat, lon);
        if (z <= 0) continue;
        ctx.fillStyle = `rgba(245,241,234,${(0.08 + z * 0.44).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 0.65 + z * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dubai headquarters marker + dynamic label positioning.
      const [mx, my, mz] = project(PRESENCE.lat * RAD, PRESENCE.lon * RAD);
      if (mz > 0) {
        for (let i = 0; i < 2; i++) {
          const p = (pulse + i * 0.5) % 1;
          ctx.strokeStyle = `rgba(200,164,106,${((1 - p) * 0.85).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(mx, my, 6 + p * (size * 0.055), 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = '#C8A46A';
        ctx.beginPath();
        ctx.arc(mx, my, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0B1220';
        ctx.beginPath();
        ctx.arc(mx, my, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (label) {
        label.style.setProperty('--gx', `${mx.toFixed(1)}px`);
        label.style.setProperty('--gy', `${my.toFixed(1)}px`);
        label.style.setProperty('--gv', mz > 0.15 ? '1' : '0');
        label.classList.toggle('is-left', mx > size * 0.62);
      }
    };

    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => draw(lastLon, lastPulse)) : null;
    ro?.observe(canvas);

    if (reduced) {
      draw(target, 0.3);
      return () => ro?.disconnect();
    }
    if (!entered) {
      draw(target - 110 * RAD, 0);
      return () => ro?.disconnect();
    }
    if (!visible) {
      draw(target, 0.3);
      return () => ro?.disconnect();
    }

    const loop = (t) => {
      if (!t0) t0 = t;
      const s = (t - t0) / 1000;
      const p = Math.min(1, s / 2.2);
      const ease = 1 - (1 - p) ** 4;
      const lon0 = target - 110 * RAD * (1 - ease) + Math.sin(s * 0.25) * 4 * RAD * ease;
      draw(lon0, (s / 2.2) % 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [entered, visible, reduced]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="globe"
        role="img"
        aria-label={`Globe with a marker on ${PRESENCE.city}, ${PRESENCE.country}, the group headquarters`}
      />
      <span ref={labelRef} className="globe__label" aria-hidden="true">
        <i />
        {PRESENCE.city}, UAE
      </span>
    </>
  );
}

function useClock(timeZone) {
  const format = (tz) =>
    new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(new Date());
  const [now, setNow] = useState(() => format(timeZone));
  useEffect(() => {
    setNow(format(timeZone));
    const id = setInterval(() => setNow(format(timeZone)), 15000);
    return () => clearInterval(id);
  }, [timeZone]);
  return now;
}

const dms = (v, pos, neg) => {
  const a = Math.abs(v);
  const d = Math.floor(a);
  const m = Math.round((a - d) * 60);
  return `${d}°${String(m).padStart(2, '0')}′ ${v >= 0 ? pos : neg}`;
};

export default function Presence() {
  const [enteredRef, entered] = useInView({ threshold: 0.2, once: true });
  const [visRef, visible] = useInView({ threshold: 0.01, once: false });
  const time = useClock(PRESENCE.timeZone);

  const setRefs = (el) => {
    enteredRef.current = el;
    visRef.current = el;
  };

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
        <div className="presence__visual" ref={setRefs}>
          <Globe entered={entered} visible={visible} />
        </div>
      </div>
    </section>
  );
}
