import { useEffect, useRef, useState } from 'react';
import './contadorentregas.css';

const statsData = [
  { id: 1, target: 350, suffix: '+', label: 'Peças entregues até hoje' },
  { id: 2, target: 120, suffix: '+', label: 'Peças feitas sob medida' },
  { id: 3, target: 200, suffix: '+', label: 'Camisetas entregues até hoje' },
];

function CounterItem({ target, suffix, label }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    const duration = 1800; // tempo total em ms (1.8s)
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // efeito suave (desacelera no final)
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, target]);

  return (
    <div className="stat-card" ref={ref}>
      <span className="stat-number">
        {count}
        {suffix}
      </span>
      <p className="stat-label">{label}</p>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section className="stats-section" aria-label="Nossos números">
      <div className="stats-grid">
        {statsData.map((item) => (
          <CounterItem
            key={item.id}
            target={item.target}
            suffix={item.suffix}
            label={item.label}
          />
        ))}
      </div>
    </section>
  );
}