"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/button";
import { Download, Filter, Calendar, TrendingUp, MapPin, Info } from "lucide-react";
import { ImageMaskedText } from "@/components/ui/image-masked-text";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
  Legend
} from "recharts";

export default function AnalyticsPage() {
  const scopeData = [
    { name: "Scope 1", value: 35, color: "#f43f5e", description: "Direct emissions" },
    { name: "Scope 2", value: 45, color: "#f97316", description: "Indirect energy emissions" },
    { name: "Scope 3", value: 20, color: "#eab308", description: "Value chain emissions" },
  ];

  const monthlyData = [
    { month: "Jan", value: 65 },
    { month: "Feb", value: 59 },
    { month: "Mar", value: 80 },
    { month: "Apr", value: 81 },
    { month: "May", value: 56 },
    { month: "Jun", value: 55 },
    { month: "Jul", value: 40 },
  ];

  const regionalData = [
    { region: "North America", value: 45, color: "#3b82f6" },
    { region: "Europe", value: 30, color: "#6366f1" },
    { region: "Asia Pacific", value: 15, color: "#8b5cf6" },
    { region: "Latin America", value: 10, color: "#a855f7" },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/80 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-xl">
          <p className="text-white font-medium text-sm">{label}</p>
          <p className="text-emerald-400 text-sm font-bold">
            {payload[0].value} {payload[0].unit || "%"}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <ImageMaskedText
            text="Analytics"
            imageSrc="/hero-bg.png"
            className="text-3xl font-bold mb-2 tracking-tighter"
          />
          <p className="text-metallic-200/60">Detailed breakdown of your carbon footprint and trends.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-metallic-200">
            <Calendar className="w-4 h-4 mr-2" />
            Last 30 Days
          </Button>
          <Button variant="outline" className="border-white/10 hover:bg-white/5 text-metallic-200">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button className="bg-metallic-600 hover:bg-metallic-500 text-white border-none">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emissions by Scope */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <TiltCard className="p-6 h-full glass-card flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-white">Emissions by Scope</h3>
              <div className="p-2 bg-white/5 rounded-lg">
                <TrendingUp className="w-4 h-4 text-metallic-300" />
              </div>
            </div>

            <div className="flex-1 min-h-[300px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={scopeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {scopeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0.2)" />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                    formatter={(value, entry: any) => (
                      <span className="text-metallic-200 text-sm ml-1">{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Center Text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-8">
                <div className="text-center">
                  <span className="text-3xl font-bold text-white">100%</span>
                  <p className="text-xs text-metallic-200/60">Total</p>
                </div>
              </div>
            </div>

            <div className="mt-4 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-sm text-metallic-200/80 leading-relaxed flex gap-2">
                <Info className="w-4 h-4 text-metallic-400 shrink-0 mt-0.5" />
                <span>
                  Scope 2 emissions have decreased by <strong>12%</strong> compared to last month, largely due to the switch to renewable energy sources.
                </span>
              </p>
            </div>
          </TiltCard>
        </motion.div>

        {/* Regional Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <TiltCard className="p-6 h-full glass-card flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Regional Breakdown</h3>
              <div className="p-2 bg-white/5 rounded-lg">
                <MapPin className="w-4 h-4 text-metallic-300" />
              </div>
            </div>

            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={regionalData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="region"
                    type="category"
                    tick={{ fill: '#a5d6a7', fontSize: 12 }}
                    width={100}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    content={<CustomTooltip />}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                    {regionalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Monthly Trends Mini-Chart */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="text-sm font-medium text-metallic-200 mb-4">Monthly Emission Trends</h4>
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#388e3c" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#388e3c" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#4caf50"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorValue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </div>
  );
}