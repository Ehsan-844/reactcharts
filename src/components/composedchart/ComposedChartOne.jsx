import { Area, Bar, CartesianGrid, ComposedChart, Legend, Line, Pie, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const ComposedChartOne = () => {
  
const data = [
  {
    name: 'Page A',
    uv: 590,
    pv: 800,
    amt: 1400,
    cnt: 490,
  },
  {
    name: 'Page B',
    uv: 868,
    pv: 967,
    amt: 1506,
    cnt: 590,
  },
  {
    name: 'Page C',
    uv: 1397,
    pv: 1098,
    amt: 989,
    cnt: 350,
  },
  {
    name: 'Page D',
    uv: 1480,
    pv: 1200,
    amt: 1228,
    cnt: 480,
  },
  {
    name: 'Page E',
    uv: 1520,
    pv: 1108,
    amt: 1100,
    cnt: 460,
  },
  {
    name: 'Page F',
    uv: 1400,
    pv: 680,
    amt: 1700,
    cnt: 380,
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
          <Line stroke='red' dataKey="uv" type="monotone"/>
          <Bar stroke='green' dataKey="pv" type="monotone"/>
         <Area stroke='blue' dataKey="amt" type="step"/>
         <Pie stroke='yellow' dataKey="amt" type="step"/>
          <Tooltip/>
          <Legend/>

        </ComposedChart>
      </ResponsiveContainer>


       </div>
  )
}

export default ComposedChartOne