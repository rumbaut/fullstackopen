const AnecdoteControls = ({handleAnecdoteVote, handleNextAnecdote}) =>{
  return (
    <div style={{display: 'flex', gap: '10px'}}>
      <button onClick={handleAnecdoteVote}>vote</button>
      <button onClick={handleNextAnecdote}>next anecdote</button>
    </div>
  )
}

export default AnecdoteControls
