import { Cell, Pie, PieChart } from 'recharts'

export default function DifficultyChart({ values, solved }: { values: { name: string; value: number; color: string }[]; solved: number }) {
  return <div className="difficulty-ring">
    <div aria-hidden="true" inert><PieChart width={158} height={158} accessibilityLayer={false}>
      <Pie data={values} dataKey="value" outerRadius={72} innerRadius={61} paddingAngle={3} stroke="none" startAngle={90} endAngle={-270} isAnimationActive="auto">
        {values.map(value => <Cell key={value.name} fill={value.color} />)}
      </Pie>
    </PieChart></div>
    <div className="ring-label"><strong>{solved}</strong><span>Solved</span></div>
  </div>
}
