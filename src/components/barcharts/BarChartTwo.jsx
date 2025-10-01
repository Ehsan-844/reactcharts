import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const BarChartTwo = () => {
    const data = [
  {
    name: 'Product A',
    uv: 2200,
    pv: 1500,
    amt: 800,
  },
  {
    name: 'Product B',
    uv: 3400,
    pv: 2900,
    amt: 1700,
  },
  {
    name: 'Product C',
    uv: 1200,
    pv: 4000,
    amt: 2500,
  },
  {
    name: 'Product D',
    uv: 2800,
    pv: 3100,
    amt: 2000,
  },
  {
    name: 'Product E',
    uv: 4300,
    pv: 2600,
    amt: 3000,
  },
  {
    name: 'Product F',
    uv: 3100,
    pv: 3500,
    amt: 2700,
  },
  {
    name: 'Product G',
    uv: 1500,
    pv: 2200,
    amt: 1900,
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

export default BarChartTwo