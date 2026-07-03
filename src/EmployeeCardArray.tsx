type Employee = {
    id: number,
    name: string,
    salary: number,
    department: string
}

type EmployeeProps = {
    employeeArray: Employee[]
}

function EmployeeCardArray({employeeArray}: EmployeeProps) {
  return (
    <>
      {employeeArray.map((employee) => (
        <div>
        <h2>ID : {employee.id}</h2>
        <h2>Name : {employee.name}</h2>
        <h2>Salary : {employee.salary}</h2>
        <h2>Department : {employee.department}</h2>
        <hr />
        </div>
      ))}
    </>
  )
}

export default EmployeeCardArray
