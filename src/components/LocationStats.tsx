import { ClickData } from "@/lib/apiClicks";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface LocationStatsProps {
  clicks: ClickData[];
}

const COLORS = ["hsl(199, 89%, 48%)", "hsl(172, 66%, 50%)", "hsl(280, 70%, 50%)", "hsl(340, 70%, 50%)", "hsl(45, 90%, 50%)"];

const LocationStats = ({ clicks }: LocationStatsProps) => {
  // Process city data
  const cityData = clicks.reduce((acc: Record<string, number>, click) => {
    const city = click.city || "Unknown";
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {});

  const cityChartData = Object.entries(cityData)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  // Process country data
  const countryData = clicks.reduce((acc: Record<string, number>, click) => {
    const country = click.country || "Unknown";
    acc[country] = (acc[country] || 0) + 1;
    return acc;
  }, {});

  const countryChartData = Object.entries(countryData)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  if (clicks.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        No location data available yet
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-4">Top Cities</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={cityChartData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={70}
              paddingAngle={5}
              dataKey="value"
            >
              {cityChartData.map((_, index) => (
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
      </div>

      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-4">Top Countries</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={countryChartData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={70}
              paddingAngle={5}
              dataKey="value"
            >
              {countryChartData.map((_, index) => (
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
      </div>
    </div>
  );
};

export default LocationStats;
