import React from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const BarChartOne = () => {
    const data = [
  {
    name: 'Mon',
    uv: 500,
    pv: 2200,
    amt: 1800,
  },
  {
    name: 'Tue',
    uv: 1500,
    pv: 3000,
    amt: 2000,
  },
  {
    name: 'Wed',
    uv: 2800,
    pv: 1200,
    amt: 2500,
  },
  {
    name: 'Thu',
    uv: 3500,
    pv: 4000,
    amt: 3100,
  },
  {
    name: 'Fri',
    uv: 4200,
    pv: 2800,
    amt: 2900,
  },
  {
    name: 'Sat',
    uv: 2000,
    pv: 5000,
    amt: 3300,
  },
  {
    name: 'Sun',
    uv: 3100,
    pv: 3700,
    amt: 2600,
  },
];

  return (
    <div>
        <ResponsiveContainer width="70%" aspect={3}>
        <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3 "/>
            
            <XAxis dataKey="name" interval={"preserveStartEnd"} stroke='black'/>
            <YAxis stroke='green'/>
            <Bar stroke='red' dataKey="uv" type="monotone"/>
            <Bar stroke='green' dataKey="pv" type="monotone"/>
            <Bar stroke='blue' dataKey="amt" type="step"/>
            <Legend/>
            <Tooltip contentStyle={{background:"yellow"}}/>
        </BarChart>
        </ResponsiveContainer>
    </div>
    
  )
}

export default BarChartOne
