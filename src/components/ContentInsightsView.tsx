import { useState } from 'react';
import { ENGAGEMENT_SERIES, INSIGHTS_KPI } from '../data/wardahData';

export function ContentInsightsView() {
  const [selectedIdx, setSelectedIdx] = useState<number>(
    ENGAGEMENT_SERIES.length - 1
  );

  // Chart geometry inside SVG viewBox
  const width = 310;
  const height = 166;
  const padLeft = 26;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 26;

  const rates = ENGAGEMENT_SERIES.map((d) => d.rate);
  const minRate = 4;
  const maxRate = Math.ceil(Math.max(...rates) + 1.5);

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = ENGAGEMENT_SERIES.map((item, idx) => {
    const x = padLeft + (idx / (ENGAGEMENT_SERIES.length - 1)) * plotW;
    const y = padTop + (1 - (item.rate - minRate) / (maxRate - minRate)) * plotH;
    return { x, y, ...item };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const baselineY = padTop + plotH;
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${baselineY.toFixed(1)} L ${points[0].x.toFixed(1)} ${baselineY.toFixed(1)} Z`;

  const yTicks = [5, 8, 11, 13];
  const activePoint = points[selectedIdx];

  return (
    <div className="px-4 pt-3.5 pb-4 space-y-4">
      {/* Page Title */}
      <div>
        <h1 className="font-serif text-[21px] font-bold tracking-[0.02em] text-[#251E28] leading-tight">
          CONTENT INSIGHTS
        </h1>
        <p className="mt-0.5 text-[12.5px] text-[#665963]">
          Your performance this week
        </p>
      </div>

      {/* Main 2x2 Gradient Stat Card */}
      <section
        aria-label="Statistik performa konten minggu ini"
        className="wardah-gradient rounded-2xl p-4 text-white shadow-[0_10px_26px_rgba(184,107,194,0.24)]"
      >
        <div className="grid grid-cols-2 gap-x-4 gap-y-4">
          {INSIGHTS_KPI.map((kpi, idx) => (
            <div
              key={kpi.id}
              className={`${
                idx % 2 === 1 ? 'pl-2 border-l border-white/18' : ''
              }`}
            >
              <p className="text-[11.5px] font-medium text-white/85">
                {kpi.label}
              </p>
              <p className="mt-1 font-serif text-[29px] font-bold leading-none tracking-tight tabular-nums">
                {kpi.value}
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-white/90 tabular-nums">
                {kpi.growth}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Engagement Overview Line Chart */}
      <section aria-label="Engagement overview">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-serif text-[13.5px] font-bold tracking-[0.04em] text-[#2B232D]">
            ENGAGEMENT OVERVIEW
          </h2>
          <span className="text-[11px] font-semibold text-[#DE4855] tabular-nums">
            {activePoint.day}, {activePoint.dateLabel} · {activePoint.rate}%
          </span>
        </div>

        <div className="bg-white rounded-2xl p-3.5 shadow-[0_4px_18px_rgba(17,148,144,0.07)] border border-white">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-[176px] overflow-visible select-none"
            role="img"
            aria-label="Grafik tren engagement mingguan"
          >
            <defs>
              <linearGradient id="insightCoralArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EE5A66" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#EE5A66" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal subtle reference lines & Y labels */}
            {yTicks.map((tick) => {
              const y =
                padTop + (1 - (tick - minRate) / (maxRate - minRate)) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    stroke="#EFE8EC"
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 6}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-[#9C8B95] text-[9px] tabular-nums"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            {/* Vertical dashed data guide lines */}
            {points.map((pt, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <line
                  key={`guide-${pt.day}`}
                  x1={pt.x}
                  y1={padTop}
                  x2={pt.x}
                  y2={baselineY}
                  stroke={isSelected ? '#EE5A66' : '#E5D9DF'}
                  strokeWidth={isSelected ? '1.3' : '1'}
                  strokeDasharray="3.5 3.5"
                />
              );
            })}

            {/* Transparent coral area fill */}
            <path d={areaPath} fill="url(#insightCoralArea)" />

            {/* Coral-red line */}
            <path
              d={linePath}
              fill="none"
              stroke="#EE5A66"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Interactive data point circles & X-axis labels */}
            {points.map((pt, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <g
                  key={pt.day}
                  className="cursor-pointer"
                  onClick={() => setSelectedIdx(idx)}
                  onMouseEnter={() => setSelectedIdx(idx)}
                >
                  {/* Invisible expanded hit area */}
                  <rect
                    x={pt.x - 16}
                    y={padTop}
                    width="32"
                    height={plotH + 22}
                    fill="transparent"
                  />
                  {isSelected && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="8"
                      fill="#EE5A66"
                      fillOpacity="0.16"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 4.8 : 3.6}
                    fill={isSelected ? '#EE5A66' : '#FFFFFF'}
                    stroke="#EE5A66"
                    strokeWidth="2.2"
                  />
                  <text
                    x={pt.x}
                    y={height - 6}
                    textAnchor="middle"
                    className={`text-[10px] ${
                      isSelected
                        ? 'fill-[#DE4855] font-bold'
                        : 'fill-[#8A7A84] font-medium'
                    }`}
                  >
                    {pt.day}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Compact Selected Day Summary */}
          <div className="mt-2 pt-2.5 border-t border-[#F4ECF0] flex items-center justify-between text-[11.5px] text-[#5B4F58]">
            <span>
              Jangkauan:{' '}
              <strong className="text-[#251E28] tabular-nums">
                {activePoint.reach}
              </strong>
            </span>
            <span>
              Interaksi:{' '}
              <strong className="text-[#251E28] tabular-nums">
                {activePoint.interactions}
              </strong>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
