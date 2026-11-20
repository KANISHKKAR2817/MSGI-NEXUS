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

export interface NetworkCanvasProps {
  className?: string;
  palette?: 'default' | 'msec' | 'gold';
}

export const NetworkCanvas: React.FC<NetworkCanvasProps> = ({
  className = '',
  palette = 'gold',
}) => {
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

    // Institutional relationship intelligence nodes
    const nodeConfigs: { type: Node['type']; label: string }[] = [
      { type: 'institution', label: 'MSGI Global Intelligence HQ' },
      { type: 'alumni', label: 'Priya Sharma (Sony AI Tokyo)' },
      { type: 'mentor', label: 'Dr. K. Balaji (Robotics Research Lab)' },
      { type: 'institution', label: 'Tokyo Chapter Hub' },
      { type: 'student', label: 'Aryan Sen (CSE Batch 2026)' },
      { type: 'alumni', label: 'Karthik R. (Google Cloud SF)' },
      { type: 'institution', label: 'Autonomous Research Lab' },
      { type: 'alumni', label: 'Aravind (Amazon Robotics)' },
      { type: 'mentor', label: 'Prof. Lakshmi (Dean AI & DS)' },
      { type: 'student', label: 'Deepa V. (AI Club Lead)' },
      { type: 'institution', label: 'London Chapter Hub' },
      { type: 'alumni', label: 'Vignesh M. (Microsoft Bay Area)' },
      { type: 'mentor', label: 'Dr. Ramesh (Venture Partner)' },
      { type: 'student', label: 'Surya K. (Hardware Hackathon)' },
      { type: 'institution', label: 'Global Incubation Network' },
    ];

    const nodes: Node[] = nodeConfigs.map((cfg) => ({
      x: Math.random() * (width - 80) + 40,
      y: Math.random() * (height - 80) + 40,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: cfg.type === 'institution' ? 6 : cfg.type === 'mentor' ? 5 : 4,
      type: cfg.type,
      label: cfg.label,
      pulse: Math.random() * Math.PI * 2,
    }));

    const getNodeColor = (type: Node['type'], alpha = 1) => {
      // Cinematic Gold Palette
      switch (type) {
        case 'institution':
          return `rgba(245, 197, 66, ${alpha})`; // Primary Gold #F5C542
        case 'alumni':
          return `rgba(217, 170, 53, ${alpha})`; // Secondary Gold #D9AA35
        case 'mentor':
          return `rgba(244, 233, 207, ${alpha})`; // Warm Ivory #F4E9CF
        case 'student':
          return `rgba(229, 193, 88, ${alpha})`; // Champagne Gold #E5C158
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

      // Draw connective network lines in warm gold
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 170;

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.28;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(245, 197, 66, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Moving intelligence data pulse
            const now = Date.now() * 0.001;
            const pulsePos = (Math.sin(now + i + j) + 1) / 2;
            const px = nodes[i].x + (nodes[j].x - nodes[i].x) * pulsePos;
            const py = nodes[i].y + (nodes[j].y - nodes[i].y) * pulsePos;

            ctx.beginPath();
            ctx.arc(px, py, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(245, 197, 66, ${alpha * 1.8})`;
            ctx.fill();
          }
        }
      }

      // Draw and update nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.025;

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
        const glowRadius = n.radius + Math.sin(n.pulse) * 2 + 2.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, glowRadius, 0, Math.PI * 2);
        ctx.fillStyle = getNodeColor(n.type, 0.16);
        ctx.fill();

        // Inner core
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = getNodeColor(n.type, 0.95);
        ctx.fill();

        // Small ivory label
        ctx.font = '10px Inter, sans-serif';
        ctx.fillStyle = 'rgba(244, 233, 207, 0.85)';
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
  }, [palette]);

  return <canvas ref={canvasRef} className={`w-full h-full block ${className}`} />;
};
