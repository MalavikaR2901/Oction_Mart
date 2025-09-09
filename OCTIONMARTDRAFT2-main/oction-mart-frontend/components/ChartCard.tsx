"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

interface ChartCardProps {
  title: string;
  type: "line" | "bar" | "pie";
  data: any[];
  dataKey: string;
  nameKey?: string;
}

export default function ChartCard({ title, type, data, dataKey, nameKey }: ChartCardProps) {
  return (
    <Card className="rounded-2xl shadow-md p-4">
      <CardContent>
        <h2 className="text-lg font-semibold mb-4">{title}</h2>
        {type === "line" && (
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={nameKey} />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey={dataKey}
                stroke="#8884d8"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        )}

         
          {type === "bar" && (
            <ResponsiveContainer width="100%" height={250}> 
            <BarChart data={data}>
               <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={nameKey} />
              <YAxis />
              <Tooltip />
              <Bar dataKey={dataKey} fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        )}

          {/* Pie Chart */}
        {type === "pie" && (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data}
                dataKey={dataKey}
                nameKey={nameKey}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={["#0088FE", "#00C49F", "#FFBB28", "#FF8042"][index % 4]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}