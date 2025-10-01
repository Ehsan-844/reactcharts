import React from 'react'
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const LearnCharts = () => {
    const data = [
{ name: "HTML",student:3000,  fee: 2000 },
{ name: "JS",student:400 ,fee: 1000},
{ name: "CSS", student:1500 , fee: 1500 },
{ name: "REACT", student:60 , fee: 7000},
{ name: "JAVASCRIPT", student:4400 , fee: 9000},
{ name: "PYTHON",student:50 ,fee:5500},
];
  return (
    <div>
      <h1>Learn Charts</h1>
      <ResponsiveContainer width="80%" aspect={3}>
        <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="name" interval={"preserveStartEnd"}
            stroke='black'/>
            <YAxis/>
            <Line stroke='red' dataKey="student" type="monotone"/>
            <Line stroke='blue' dataKey="fee" type="stepBefore"/>
            <Legend/>
            <Tooltip contentStyle={{background:"yellow"}}/>
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LearnCharts
