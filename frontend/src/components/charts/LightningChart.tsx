import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { time } from "../../utils/format";
export default function LightningChart({ data }: { data: { time: string; strikes: number }[] }) {
  return <div style={{ height: 240 }}><ResponsiveContainer><AreaChart data={data}>
    <CartesianGrid stroke="#1e3550" vertical={false} /><XAxis dataKey="time" tickFormatter={time} stroke="#8DA2B8" minTickGap={40} /><YAxis stroke="#8DA2B8" />
    <Tooltip contentStyle={{ background: "#132438", border: "1px solid #1e3550" }} labelFormatter={l => time(String(l))} />
    <Area dataKey="strikes" name="Strikes / 10 min" stroke="#FFD54A" fill="#FFD54A" fillOpacity={0.2} /></AreaChart></ResponsiveContainer></div>;
}
