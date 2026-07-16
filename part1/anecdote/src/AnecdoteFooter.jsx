import Anecdote from "./Anecdote.jsx";

export default function AnecdoteFooter({mostVotedAnecdote}) {

  return (
    <>
    <h1>Anecdote with most votes</h1>
      <Anecdote anecdote={mostVotedAnecdote} />
    </>
  )

}
