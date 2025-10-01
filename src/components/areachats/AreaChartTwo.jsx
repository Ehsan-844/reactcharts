import React from 'react'
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const AreaChartTwo = () => {
    const data = [
  {
    name: 'Jan',
    uv: 1200,
    pv: 3400,
    amt: 2100,
  },
  {
    name: 'Feb',
    uv: 2500,
    pv: 2800,
    amt: 1900,
  },
  {
    name: 'Mar',
    uv: 1800,
    pv: 4600,
    amt: 3000,
  },
  {
    name: 'Apr',
    uv: 3200,
    pv: 4100,
    amt: 2700,
  },
  {
    name: 'May',
    uv: 4000,
    pv: 3500,
    amt: 3300,
  },
  {
    name: 'Jun',
    uv: 2900,
    pv: 5000,
    amt: 3600,
  },
  {
    name: 'Jul',
    uv: 3700,
    pv: 4200,
    amt: 2500,
  },
];

  return (
    <div>
      <ResponsiveContainer width="70%" aspect={3}>
        <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3"/>
        <XAxis dataKey="name" interval={"preserveStartEnd"} stroke='blue'/>
        <YAxis/>
        <Area dataKey="uv" stroke='red' type="monotone"/>
         <Area dataKey="pv" stroke='green' type="monotone"/>
          <Area dataKey="amt" stroke='yellow' type="step"/>
          <Legend/>
          <Tooltip contentStyle={{background:"orange"}}/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AreaChartTwo
