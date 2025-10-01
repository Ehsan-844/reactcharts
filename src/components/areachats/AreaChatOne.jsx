import React from 'react'
import { Area, AreaChart,CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const AreaChatOne = () => {
    const data = [
  {
    name: 'Page A',
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Page B',
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: 'Page C',
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: 'Page D',
    uv: 2780,
    pv: 3908,
    amt: 2000,
  },
  {
    name: 'Page E',
    uv: 1890,
    pv: 4800,
    amt: 2181,
  },
  {
    name: 'Page F',
    uv: 2390,
    pv: 3800,
    amt: 2500,
  },
  {
    name: 'Page G',
    uv: 3490,
    pv: 4300,
    amt: 2100,
  },
    ];
  return (
    <div>
      <ResponsiveContainer width="80%" aspect={3}>
              <AreaChart data={data}>
                  <CartesianGrid strokeDasharray="3 3"/>
                  <XAxis dataKey="name" interval={"preserveStartEnd"}
                  stroke='black'/>
                  <YAxis/>
                  <Area stroke='red' dataKey="student" type="monotone"/>
                  <Area stroke='blue' dataKey="fee" type="stepBefore"/>
                  <Area stroke='green' dataKey="amt" type="monotone"/>
                  <Legend/>
                  <Tooltip contentStyle={{background:"yellow"}}/>
              </AreaChart>
            </ResponsiveContainer>
    </div>
  )
}

export default AreaChatOne
