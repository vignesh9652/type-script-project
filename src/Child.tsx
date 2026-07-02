type ChildProps = {
    name ?: string,
    age ?: number
}

function Child({name,age}) {

  return (
    <>
      <h1>Name : {name}</h1>
      <h1>Age : {age}</h1>
    </>
  )
}

export default Child
