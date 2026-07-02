type employee = {
  id:number;
  name:string;
  salary:number;
  department:string;
}

type EmployeeDetailsProps = {
  emp : employee;
}

function EmployeeDetails({emp} : EmployeeDetailsProps) {
  return (
    <>  
      <h3>Id : {emp.id}</h3>
      <h3>Name : {emp.name}</h3>
      <h3>Salary : {emp.salary}</h3>
      <h3>Department : {emp.department}</h3>
    </>
  )
}

export default EmployeeDetails
