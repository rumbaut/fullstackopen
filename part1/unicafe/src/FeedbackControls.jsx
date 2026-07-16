export default function FeedbackControls({handlePositve, handleNeutral, handleNegative}) {
  return <div style={{display: 'flex', gap: '10px'}}>
        <button onClick={handlePositve}>good</button>
        <button onClick={handleNeutral}>neutral</button>
        <button onClick={handleNegative}>bad</button>
      </div>
}
