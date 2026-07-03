
import Addition from './Addition'
import Child from './Child'
import EmployeeCardArray from './EmployeeCardArray'
import EmployeeDetails from './EmployeeDetails'

function App() {
  const employee = {
    id : 1,
    name:"Balu",
    salary :20000,
    department:"IT"
  }
   const employeeArray = [
    {id:1,name:"vikas",salary:20000,department:"Dev"},
    {id:2,name:"vijay",salary:20000,department:"Dev"},
    {id:3,name:"Surya Bhai",salary:20000,department:"Dev"},
    {id:4,name:"Yogesh",salary:20000,department:"Dev"},
    {id:5,name:"Veeru",salary:20000,department:"Dev"},
  ];
  return (
    <>
    <Child name ="vignesh"  age = {20}/>
    <Child />
    <Addition num1 ={10} num2 = {20}/>
    <EmployeeDetails emp={employee}/>
    <EmployeeCardArray employeeArray={employeeArray}/> 
    </>
  )
}

export default App
