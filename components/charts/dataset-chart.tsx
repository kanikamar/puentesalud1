"use client";

import { Bar, BarChart, CartesianGrid, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Dataset } from "@/types/content";
import { t, type Locale } from "@/lib/translations";

const TEAL = "#245B55";
const GRID = "#DDE6DC";
const INK = "#5B6762";

interface Row {
  label: string;
  value: number;
}

function ChartTooltip({ active, payload, unit }: { active?: boolean; payload?: { payload: Row }[]; unit: string }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  return (
    <div className="rounded-lg border border-sage-light bg-white px-3 py-2 text-sm shadow-md">
      <p className="font-semibold text-charcoal">{row.label}</p>
      <p className="text-charcoal">
        {row.value.toFixed(1)}
        {unit}
      </p>
    </div>
  );
}

/**
 * Single-series bar (magnitude by group) or line (change over time) chart.
 * One hue only — no legend needed; values are direct-labeled on bars and a
 * full data table is always provided alongside (see ResearchDashboard).
 */
export function DatasetChart({ dataset, group, locale, height = 340 }: { dataset: Dataset; group?: string; locale: Locale; height?: number }) {
  const rows: Row[] = dataset.points.filter((p) => !group || p.group === group).map((p) => ({ label: t(p.label, locale), value: p.value }));
  const max = Math.max(...rows.map((r) => r.value));
  const yMax = Math.min(100, Math.ceil((max * 1.15) / 10) * 10);

  if (dataset.chart === "line") {
    const min = Math.min(...rows.map((r) => r.value));
    const yMin = Math.max(0, Math.floor((min * 0.8) / 5) * 5);
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={rows} margin={{ top: 24, right: 24, bottom: 8, left: 0 }}>
          <CartesianGrid vertical={false} stroke={GRID} />
          <XAxis dataKey="label" tick={{ fill: INK, fontSize: 12 }} tickLine={false} axisLine={{ stroke: GRID }} interval="preserveStartEnd" minTickGap={16} />
          <YAxis
            domain={[yMin, yMax]}
            tick={{ fill: INK, fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) => `${v}${dataset.unit}`}
            width={48}
          />
          <Tooltip content={<ChartTooltip unit={dataset.unit} />} cursor={{ stroke: INK, strokeDasharray: "3 3" }} />
          <Line type="linear" dataKey="value" stroke={TEAL} strokeWidth={2} dot={{ r: 4, fill: TEAL, stroke: "#fff", strokeWidth: 2 }} activeDot={{ r: 6 }} isAnimationActive={false}>
            <LabelList
              dataKey="value"
              position="top"
              offset={10}
              // label only the first and last points (selective direct labels)
              content={(props) => {
                const { x, y, value, index } = props as { x: number; y: number; value: number; index: number };
                if (index !== 0 && index !== rows.length - 1) return null;
                return (
                  <text x={x} y={Number(y) - 10} textAnchor="middle" fill="#26332F" fontSize={12} fontWeight={700}>
                    {`${Number(value).toFixed(1)}${dataset.unit}`}
                  </text>
                );
              }}
            />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={rows} margin={{ top: 28, right: 16, bottom: 8, left: 0 }} barCategoryGap="30%">
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="label" tick={{ fill: INK, fontSize: 12 }} tickLine={false} axisLine={{ stroke: GRID }} interval={0} />
        <YAxis domain={[0, yMax]} tick={{ fill: INK, fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${v}${dataset.unit}`} width={48} />
        <Tooltip content={<ChartTooltip unit={dataset.unit} />} cursor={{ fill: "#EEF2EC" }} />
        <Bar dataKey="value" fill={TEAL} radius={[4, 4, 0, 0]} maxBarSize={56} isAnimationActive={false}>
          <LabelList dataKey="value" position="top" fill="#26332F" fontSize={12} fontWeight={700} formatter={(v: unknown) => `${Number(v).toFixed(1)}${dataset.unit}`} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
