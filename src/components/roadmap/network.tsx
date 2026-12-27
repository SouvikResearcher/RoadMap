"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { steps } from "@/data/roadmap";
import { useProgress } from "@/hooks/use-progress";

const W = 600;
const H = 560;
const x = (layer: number) => 40 + layer * 104;
const layers = steps.map((step, layer) => {
  const count = step.topics.length;
  const gap = Math.min(27, 450 / (count - 1));
  return step.topics.map((topic, i) => ({ topic, x: x(layer), y: 250 + (i - (count - 1) / 2) * gap }));
});
const edges = layers.slice(0, -1).flatMap((layer, l) =>
  layer.flatMap((from, i) => {
    const next = layers[l + 1];
    const at = Math.round((i / (layer.length - 1)) * (next.length - 1));
    return [at, (at + 3) % next.length].map((j, k) => ({ d: `M${from.x} ${from.y}C${from.x + 52} ${from.y} ${next[j].x - 52} ${next[j].y} ${next[j].x} ${next[j].y}`, key: `${l}-${i}-${k}`, layer: l, signal: k === 0 && i % 4 === l % 4 }));
  }),
);

export function Network() {
  const progress = useProgress();
  const [hover, setHover] = useState<number | null>(null);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--px", `${((event.clientX - box.left) / box.width - 0.5) * 10}px`);
    event.currentTarget.style.setProperty("--py", `${((event.clientY - box.top) / box.height - 0.5) * 10}px`);
  };

  return (
    <figure onPointerMove={tilt} className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label="The six steps drawn as layers of a network, one node per topic">
        <g style={{ transform: "translate(calc(var(--px, 0px) * -0.6), calc(var(--py, 0px) * -0.6))", transition: "transform .3s" }} fill="none">
          {edges.map((edge) => (
            <path key={edge.key} d={edge.d} stroke="var(--paper)" strokeOpacity={hover === edge.layer || hover === edge.layer + 1 ? 0.4 : 0.14} />
          ))}
          {edges.filter((e) => e.signal).map((edge) => (
            <path key={edge.key} d={edge.d} pathLength={100} className="signal" style={{ animationDelay: `${edge.layer * 0.6}s` }} stroke={edge.layer < 3 ? "var(--blue)" : "var(--violet)"} strokeWidth={1.4} />
          ))}
        </g>
        <g style={{ transform: "translate(var(--px, 0px), var(--py, 0px))", transition: "transform .3s" }}>
          {layers.map((layer, l) => (
            <Link key={l} href={`/roadmap/step-${l + 1}/`} aria-label={`Step ${l + 1}: ${steps[l].title}`} onMouseEnter={() => setHover(l)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(l)} onBlur={() => setHover(null)}>
              <rect x={x(l) - 26} y={0} width={52} height={H} fill="transparent" />
              {layer.map((node) => {
                const status = progress.topics[node.topic.id];
                return (
                  <circle key={node.topic.id} cx={node.x} cy={node.y} r={hover === l ? 6 : 4.5} strokeWidth={1.3} style={{ transition: "r .2s, fill .4s" }}
                    fill={status === "completed" ? "var(--done)" : status === "in-progress" ? "var(--violet)" : "var(--ink)"}
                    stroke={status === "completed" ? "var(--done)" : hover === l ? "var(--blue)" : "var(--muted)"} />
                );
              })}
              <text x={x(l)} y={H - 30} textAnchor="middle" fontSize={20} fill={hover === l ? "var(--blue)" : "var(--paper)"} style={{ fontFamily: "var(--font-display)" }}>{l + 1}</text>
            </Link>
          ))}
        </g>
      </svg>
      <figcaption className="min-h-12 text-center text-sm text-muted" aria-live="polite">
        {hover === null ? "Each layer is a step and each node a topic. Nodes fill in as you complete them." : `Step ${hover + 1}: ${steps[hover].title} (${steps[hover].duration})`}
      </figcaption>
    </figure>
  );
}
