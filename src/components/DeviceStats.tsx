import { ClickData } from "@/lib/apiClicks";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface DeviceStatsProps {
  clicks: ClickData[];
}

const COLORS = ["hsl(199, 89%, 48%)", "hsl(172, 66%, 50%)", "hsl(280, 70%, 50%)"];

const DeviceStats = ({ clicks }: DeviceStatsProps) => {
  const deviceData = clicks.reduce((acc: Record<string, number>, click) => {
    const device = click.device || "Unknown";
    const deviceLabel = device.charAt(0).toUpperCase() + device.slice(1);
    acc[deviceLabel] = (acc[deviceLabel] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(deviceData).map(([name, value]) => ({
    name,
    value,
  }));

  if (clicks.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        No device data available yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={40}
          outerRadius={70}
          paddingAngle={5}
          dataKey="value"
        >
          {chartData.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            backgroundColor: "hsl(222, 47%, 8%)", 
            border: "1px solid hsl(217, 33%, 17%)",
            borderRadius: "8px"
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default DeviceStats;
