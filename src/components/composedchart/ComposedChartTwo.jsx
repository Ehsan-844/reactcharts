import React from 'react'
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  DefaultLegendContent,
  ResponsiveContainer,
} from 'recharts'

const ComposedChartTwo = () => {
  const data = [
  {
    name: "Page A",
    a: [0, 0],
    b: 0,
  },
  {
    name: "Page B",
    a: [50, 300],
    b: 106,
  },
  {
    name: "Page C",
    a: [150, 423],
  },
  {
    name: "Page D",
    b: 312,
  },
  {
    name: "Page E",
    a: [367, 678],
    b: 451,
  },
  {
    name: "Page F",
    a: [305, 821],
    b: 623,
  },
];
  return (
    <div>
       <ResponsiveContainer width="90%" aspect={3}>
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3"/>
                <XAxis  dataKey="name" interval={"preserveStartEnd"}
                  stroke='black'/>
                <YAxis/>
                <Area stroke='red' dataKey="a" type="monotone"/>
               <Line stroke='blue' dataKey="b" type="monotone"/>
                <Tooltip/>
                <Legend contentStyle={{background:"yellow"}}/>
      
              </ComposedChart>
            </ResponsiveContainer>
    </div>
  )
}

export default ComposedChartTwo