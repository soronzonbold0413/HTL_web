import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

import { TimelineContainer } from "../styles/About";

type DumbbellData = {
  metric: string;
  low: number;
  high: number;
};

interface DumbbellChartProps {
  data: DumbbellData[];
}

const sanitizeId = (text: string) => {
  return text
    .split("")
    .map((char) => char.charCodeAt(0))
    .join("_");
};

const DumbbellChart: React.FC<DumbbellChartProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null); // Ref to the container div
  const [width, setWidth] = useState<number>(0); // State for the width

  useEffect(() => {
    // Function to update the width dynamically based on container size
    const updateWidth = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.clientWidth); // Set the width to the container's width
      }
    };

    updateWidth();

    // Add a resize event listener to update the chart on window resize
    window.addEventListener("resize", updateWidth);

    // Clean up the event listener on component unmount
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  useEffect(() => {
    if (width === 0) return; // Avoid rendering the chart if the width is not yet set

    const svg = d3.select(svgRef.current);
    const margin = { top: 50, right: 130, bottom: 70, left: 130 };
    const height = 700 + margin.top + margin.bottom;
    const chartWidth = width - margin.left - margin.right;

    svg.attr("width", width).attr("height", height);

    // Define the x & y scale
    const x = d3
      .scaleLinear()
      .domain([2010, d3.max(data, (d) => Math.max(d.low, d.high)) ?? 2020])
      .range([margin.left, chartWidth + margin.left]);

    const y = d3
      .scaleBand()
      .domain(data.map((d) => d.metric))
      .range([height - margin.bottom, margin.top])
      .padding(0.1);

    // Define the x & y axis
    const xAxis = (g: d3.Selection<SVGGElement, unknown, null, undefined>) =>
      g
        .attr("transform", `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(x).ticks(10).tickFormat(d3.format("d")))
        .call((g) => g.select(".domain").style("stroke", "white"))
        // .call((g) => g.selectAll(".tick line").style("stroke", "white"))
        .call(
          (g) => g.selectAll(".tick").select("line").remove() // Remove tick lines
        )
        .call((g) =>
          g
            .selectAll(".tick")
            .append("circle") // Add circles instead of lines
            .attr("r", 7) // Set circle radius (adjust as needed)
            .attr("fill", "#283992") // Fill color (blue)
            .attr("stroke", "white") // Border color (white)
            .attr("stroke-width", 2) // Set circle color
            .filter((d, i) => i === 0)
            .remove()
        )
        .selectAll("text")
        .style("fill", "white")
        .style("font-size", "16px")
        .attr("dy", "20")
        .filter((d, i) => i === 0)
        .remove();

    const yAxis = (g: d3.Selection<SVGGElement, unknown, null, undefined>) =>
      g
        .attr("transform", `translate(${margin.left},0)`)
        .call(d3.axisLeft(y).tickSize(0))
        .call((g) => {
          g.select(".domain").style("stroke", "white");
          g.selectAll("text").style("fill", "white").style("opacity", 0);
        });

    const xAxisTop = (g: d3.Selection<SVGGElement, unknown, null, undefined>) =>
      g
        .attr("transform", `translate(0,${margin.top - 20})`)
        .call(d3.axisTop(x).ticks(10).tickFormat(d3.format("d")))
        .call((g) => g.select(".domain").style("stroke", "white"))
        .call(
          (g) => g.selectAll(".tick").select("line").remove() // Remove tick lines
        )
        .call((g) =>
          g
            .selectAll(".tick")
            .append("circle") // Add circles instead of lines
            .attr("r", 7) // Set circle radius (adjust as needed)
            .attr("fill", "#283992") // Fill color (blue)
            .attr("stroke", "white") // Border color (white)
            .attr("stroke-width", 2) // Set circle color
            .filter((d, i) => i === 0)
            .remove()
        )
        .selectAll("text")
        .style("fill", "white")
        .style("font-size", "16px")
        .attr("dy", "-10")
        .filter((d, i) => i === 0)
        .remove();

    // Clear previous SVG content
    svg.selectAll("*").remove();

    // Append the x & y axis to the SVG
    svg.append("g").call(xAxis);

    svg.append("g").call(yAxis);

    svg.append("g").call(xAxisTop);

    // Dumbbell lines
    const lineGroup = svg.append("g");

    lineGroup
      .selectAll("line")
      .data(data)
      .join("line")
      .attr("x1", (d: DumbbellData) => x(d.low))
      .attr("x2", (d: DumbbellData) => x(d.high))
      .attr("y1", (d: DumbbellData) => y(d.metric)! + y.bandwidth() / 2)
      .attr("y2", (d: DumbbellData) => y(d.metric)! + y.bandwidth() / 2)
      .attr("stroke", "white")
      .attr("stroke-width", 1);

    // Hover area
    const hoverGroup = svg.append("g");

    hoverGroup
      .selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", margin.left)
      .attr("y", (d: DumbbellData) => y(d.metric)!)
      .attr("width", width - margin.left - margin.right)
      .attr("height", y.bandwidth())
      .style("fill", "none")
      .style("stroke", "none")
      .style("pointer-events", "visible")
      .on("mouseover", function (event, d: DumbbellData) {
        svg
          .select(`#label-${sanitizeId(d.metric)}`)
          .style("opacity", 1)
          .raise();
        d3.selectAll("text.y-axis-label")
          .filter((_, i, nodes) => {
            const node = nodes[i] as SVGTextElement | null;
            return node !== null && node.id === `label-${sanitizeId(d.metric)}`;
          })
          .style("opacity", 1);
      })
      .on("mouseout", function (event, d: DumbbellData) {
        svg.select(`#label-${sanitizeId(d.metric)}`).style("opacity", 0);
        d3.selectAll("text.y-axis-label").style("opacity", 0);
      });

    // Low value circles
    svg
      .append("g")
      .selectAll("circle.low")
      .data(data)
      .join("circle")
      .attr("class", "low")
      .attr("cx", (d: DumbbellData) => x(d.low))
      .attr("cy", (d: DumbbellData) => y(d.metric)! + y.bandwidth() / 2)
      .attr("r", 5)
      .attr("fill", "#EF4839");

    // High value circles and arrows
    svg
      .append("g")
      .selectAll("high-point")
      .data(data)
      .join("g")
      .each(function (d: DumbbellData) {
        const group = d3.select(this);

        if (d.high === 2024) {
          const xPos = x(d.high) + 5;
          const yPos = y(d.metric)! + y.bandwidth() / 2;
          const size = 10;

          group
            .append("polygon")
            .attr("points", () => {
              return `${xPos},${yPos} ${xPos - size},${yPos - size / 2} ${
                xPos - size
              },${yPos + size / 2}`;
            })
            .attr("fill", "#57C9DC");
        } else {
          group
            .append("circle")
            .attr("cx", x(d.high))
            .attr("cy", y(d.metric)! + y.bandwidth() / 2)
            .attr("r", 5)
            .attr("fill", "#57C9DC");
        }
      });

    // Labels of each line
    const labelGroup = svg.append("g");

    data.forEach((d: DumbbellData) => {
      const lowX = x(d.low);
      const yPos = y(d.metric)! + y.bandwidth() / 2;
      const labelYPos = yPos - 20;

      const text = svg.append("text").text(d.metric);
      var textWidth = text.node()!.getComputedTextLength();
      text.remove();

      const maxTextX = width; // The maximum allowed x-coordinate for the text
      const xPos = textWidth + lowX > maxTextX ? maxTextX - textWidth : lowX;

      // Text label
      labelGroup
        .append("text")
        .attr("id", `label-${sanitizeId(d.metric)}`)
        .attr("x", xPos)
        .attr("y", labelYPos)
        .text(d.metric)
        .style("fill", "#fff")
        .style("font-size", "14px")
        .style("text-anchor", "start")
        .style("opacity", 0)
        .style("transition", "opacity 0.3s");
    });
  }, [data, width]);

  return (
    <TimelineContainer ref={containerRef}>
      <svg ref={svgRef}></svg>
    </TimelineContainer>
  );
};

export default DumbbellChart;
