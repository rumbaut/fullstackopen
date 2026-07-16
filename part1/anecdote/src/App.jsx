import {useEffect, useState } from 'react'
import Anecdote from "./Anecdote.jsx";
import AnecdoteHeader from "./AnecdoteHeader.jsx";
import AnecdoteFooter from "./AnecdoteFooter.jsx";
import AnecdoteControls from "./AnecdoteControls.jsx";

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

const anecdotesInitialState = [
  {
    text: 'If it hurts, do it more often.',
    votes: 0
  },
  {
    text: 'Adding manpower to a late software project makes it later!',
    votes: 0
  },
  {
    text: 'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    votes: 0
  },
  {
    text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    votes: 0
  },
  {
    text: 'Premature optimization is the root of all evil.',
    votes: 0
  },
  {
    text: 'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    votes: 0
  },
  {
    text: 'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    votes: 0
  },
  {
    text: 'The only way to go fast, is to go well.',
    votes: 0
  }

]

const App = () => {
  const [selected, setSelected] = useState(0)
  const [anecdotes, setAnecdotes] = useState(anecdotesInitialState)



  useEffect(() => {
    setSelected(getRandomInt(anecdotes.length))
  }, [])

  const handleAnecdoteVote = () => {
    const copy = [...anecdotes]
    copy[selected].votes += 1
    setAnecdotes(copy)
  }

  const handleNextAnecdote = () => {
    setSelected(getRandomInt(anecdotes.length))
  }

  const selectedAnecdote = anecdotes[selected]
  const mostVotedAnecdote = anecdotes.reduce((mostVoted, anecdote) => anecdote.votes > mostVoted.votes ? anecdote : mostVoted)
  console.log("selected anecdote", selectedAnecdote)
  return (
    <div>
      <AnecdoteHeader/>
      <Anecdote anecdote={selectedAnecdote} />
      <AnecdoteControls handleAnecdoteVote={handleAnecdoteVote} handleNextAnecdote={handleNextAnecdote}/>
      <AnecdoteFooter mostVotedAnecdote={mostVotedAnecdote}/>
    </div>
  )
}

export default App
