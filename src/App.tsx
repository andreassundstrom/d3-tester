import { useEffect, useRef } from "react";
import "./App.css";
import * as d3 from "d3";
const width = 600;
const height = 400;
const marginX = 30;
const marginY = 30;
const dataPoints = [
  {
    label: new Date("2026-02-01"),
    value: 50,
  },
  {
    label: new Date("2026-03-01"),
    value: 120,
  },
  {
    label: new Date("2026-04-01"),
    value: 130,
  },
];

function App() {
  const svgRef = useRef<SVGSVGElement>(null);
  const yScale = d3
    .scaleLinear()
    .range([height - marginY, 0 + marginY])
    .domain([0, d3.max(dataPoints, (p) => p.value)]);

  const xScale = d3
    .scaleUtc()
    .domain([new Date("2026-01-01"), new Date("2027-01-01")])
    .range([marginX, width - marginX]);

  return (
    <svg ref={svgRef} width={width} height={height}>
      {dataPoints.map((p, i) => (
        <rect
          key={i}
          x={xScale(p.label) - 5}
          y={yScale(p.value)}
          width={10}
          height={yScale(0) - yScale(p.value)}
        />
      ))}
      <DateAxis scale={xScale} transform={`translate(0,${height - marginY})`} />
      <NumberAxis scale={yScale} transform={`translate(${marginX},${0})`} />
    </svg>
  );
}

const DateAxis = ({
  scale,
  transform = "",
}: {
  scale: d3.ScaleTime<number, number, never>;
  transform: string;
}) => {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    d3.select(ref.current).call(d3.axisBottom(scale));
  }, [scale]);

  return <g ref={ref} transform={transform} />;
};

const NumberAxis = ({
  scale,
  transform = "",
}: {
  scale: d3.ScaleLinear<number, number, never>;
  transform: string;
}) => {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    d3.select(ref.current).call(d3.axisLeft(scale));
  }, [scale]);

  return <g ref={ref} transform={transform} />;
};

export default App;
