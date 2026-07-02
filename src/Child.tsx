type ChildProps = {
    name?: string,
    age?: number
}

function Child({name="Guest",age=25 }:ChildProps) {

  return (
    <>
      <h3>Name : {name}</h3>
      <h2>Age : {age}</h2>
    </>
  )
}

export default Child
