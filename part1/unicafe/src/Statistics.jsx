import StatisticLine from "./StatisticLine.jsx";

export default function Statistics({good, neutral, bad}) {
  if(good + neutral + bad === 0) return <div><p>No feedback given</p></div>
  return <div>
    <StatisticLine text="good" value={good}/>
    <StatisticLine text="neutral" value={neutral}/>
    <StatisticLine text="bad" value={bad}/>
  </div>
}
