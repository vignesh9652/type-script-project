
import Child from './Child'
import EmployeeDetails from './EmployeeDetails'

function App() {
  const employee = {
    id : 1,
    name:"Balu",
    Salary : 20000,
    department:"IT"
  }

  return (
    <>
    <Child name ="vignesh"  age = {20}/>
      <EmployeeDetails emp={employee}/>
      
    </>
  )
}

export default App
