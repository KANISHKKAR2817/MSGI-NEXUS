import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  type: 'student' | 'alumni' | 'mentor' | 'institution';
  label: string;
  pulse: number;
}

export const NetworkCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 700);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Initial institutional nodes
    const nodeConfigs: { type: Node['type']; label: string }[] = [
      { type: 'student', label: 'Aryan (Tokyo Aspirant)' },
      { type: 'alumni', label: 'Priya (Sony AI Tokyo)' },
      { type: 'mentor', label: 'Dr. Tanaka (Robotics Lab)' },
      { type: 'institution', label: 'MSGI Global HQ' },
      { type: 'alumni', label: 'Rahul (Rakuten)' },
      { type: 'student', label: 'Sara (CSE Batch 2026)' },
      { type: 'institution', label: 'Tokyo Chapter Hub' },
      { type: 'alumni', label: 'Kenji (SoftBank)' },
      { type: 'mentor', label: 'Prof. Sharma (AI Dean)' },
      { type: 'student', label: 'Ananya (Robotics Lead)' },
      { type: 'institution', label: 'San Francisco Chapter' },
      { type: 'alumni', label: 'Marcus (DeepMind)' },
      { type: 'mentor', label: 'Elena (Venture Partner)' },
      { type: 'student', label: 'David (Exchange Scholar)' },
      { type: 'institution', label: 'London Chapter Hub' },
    ];

    const nodes: Node[] = nodeConfigs.map((cfg, i) => ({
      x: Math.random() * (width - 80) + 40,
      y: Math.random() * (height - 80) + 40,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: cfg.type === 'institution' ? 6 : cfg.type === 'mentor' ? 5 : 4,
      type: cfg.type,
      label: cfg.label,
      pulse: Math.random() * Math.PI * 2,
    }));

    const getNodeColor = (type: Node['type'], alpha = 1) => {
      switch (type) {
        case 'student':
          return `rgba(56, 189, 248, ${alpha})`; // Ice blue
        case 'alumni':
          return `rgba(212, 175, 55, ${alpha})`; // Champagne Gold
        case 'mentor':
          return `rgba(52, 211, 153, ${alpha})`; // Emerald
        case 'institution':
          return `rgba(245, 158, 11, ${alpha})`; // Amber
      }
    };

    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle connective network lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 180;

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.35;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Moving intelligence data pulse
            const now = Date.now() * 0.001;
            const pulsePos = (Math.sin(now + i + j) + 1) / 2;
            const px = nodes[i].x + (nodes[j].x - nodes[i].x) * pulsePos;
            const py = nodes[i].y + (nodes[j].y - nodes[i].y) * pulsePos;

            ctx.beginPath();
            ctx.arc(px, py, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(245, 208, 100, ${alpha * 1.5})`;
            ctx.fill();
          }
        }
      }

      // Draw and update nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.03;

        // Bounce on boundaries
        if (n.x < 30 || n.x > width - 30) n.vx *= -1;
        if (n.y < 30 || n.y > height - 30) n.vy *= -1;

        // Subtle mouse repulsion
        const mdx = n.x - mouse.x;
        const mdy = n.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 100) {
          n.x += (mdx / mDist) * 1.5;
          n.y += (mdy / mDist) * 1.5;
        }

        // Outer glow
        const glowRadius = n.radius + Math.sin(n.pulse) * 2 + 3;
        ctx.beginPath();
        ctx.arc(n.x, n.y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = getNodeColor(n.type, 0.18);
        ctx.fill();

        // Inner core
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = getNodeColor(n.type, 0.95);
        ctx.fill();

        // Micro-badge label
        ctx.font = '10px Inter, sans-serif';
        ctx.fillStyle = 'rgba(226, 232, 240, 0.75)';
        ctx.fillText(n.label, n.x + n.radius + 6, n.y + 3);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className={`w-full h-full block ${className}`} />;
};
