type employee = {
  id:number,
  name:string,
  salary:number,
  department:string,
}

type EmployeeDetailsProps = {
  emp : employee
}

function EmployeeDetails({emp} : EmployeeDetailsProps) {
  return (
    <>  
      <h1>Id : {emp.id}</h1>
      <h1>Employee Name : {emp.name}</h1>
      <h1>Salary : {emp.salary}</h1>
      <h1>Department : {emp.department}</h1>
    </>
  )
}

export default EmployeeDetails
