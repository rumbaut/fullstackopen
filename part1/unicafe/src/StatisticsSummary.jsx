export default function StatisticsSummary({good, neutral, bad}) {
  if(good + neutral + bad === 0) return null
  return <>
        <div>
          <p>all {good + neutral + bad}</p>
          <p>average {(good - bad) / (good + neutral + bad)}</p>
          <p>positive {(good / (good + neutral + bad)) * 100}%</p>
        </div>
      </>
}
