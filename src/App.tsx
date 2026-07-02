
import Addition from './Addition'
import Child from './Child'
import EmployeeDetails from './EmployeeDetails'

function App() {
  const employee = {
    id : 1,
    name:"Balu",
    salary :20000,
    department:"IT"
  }
  return (
    <>
    <Child name ="vignesh"  age = {20}/>
    <Child />
    <Addition num1 ={10} num2 = {20}/>
      <EmployeeDetails emp={employee}/>
      
    </>
  )
}

export default App
