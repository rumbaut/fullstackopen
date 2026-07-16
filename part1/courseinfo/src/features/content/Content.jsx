import Part from './Part'

export default function Content({ parts }) {
  console.log(parts.length)
  return (
    <div>
      {parts.map((p, index) => {
        console.log(p.name, p.exercises)
        return (
          <Part key={index + p.name} name={p.name} exercises={p.exercises} />
        )
      })}
    </div>
  )
}
