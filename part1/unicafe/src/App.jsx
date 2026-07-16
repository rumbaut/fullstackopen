import { useState } from 'react'
import FeedbackHeader from "./Header.jsx";
import FeedbackControls from "./FeedbackControls.jsx";
import StatisticsHeader from "./StatisticsHeader.jsx";
import Statistics from "./Statistics.jsx";
import StatisticsSummary from "./StatisticsSummary.jsx";

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const validStatistics = good + neutral + bad > 0;

  return (
    <>
      <FeedbackHeader/>
      <FeedbackControls handlePositve={() => setGood(good + 1)} handleNeutral={() => setNeutral(neutral + 1)}
                        handleNegative={() => setBad(bad + 1)}/>

      <StatisticsHeader/>
      <Statistics good={good} neutral={neutral} bad={bad}/>

      <StatisticsSummary good={good} neutral={neutral} bad={bad}/>
    </>
  )
}

export default App
