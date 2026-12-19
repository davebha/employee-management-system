import { useState,useEffect } from 'react';
import { employees_list } from './EmployeesList'
function EmployeeDrop() {

    const [employee, setEmployee] = useState(null)
    const [empList,setEmpList] = useState(null)
    const [form, setForm] = useState({name: "",email: "",role:"",dept:""});
    const [selectedStatus,setSelectedStatus] = useState("inactive")
    const [errors, setErrors] = useState({}); 
    const handleEmployeeChange = (e) => {
        const employeeId = Number(e.target.value);

        const selectedEmployee = employees_list.find(
            employee => employee.id === employeeId
        );

        setEmployee(selectedEmployee);
        console.log(selectedEmployee);
    };


    function  handleStatusChange(e){
        
        console.log(e,"EMPLOYEE ID")
        const employeeId = Number(e)
        const selectedEmployee = employees_list.find(
            employee => employee.id == employeeId
        );
        // console.log(selectedEmployee,"SELECTED EMPLOYEE")
        // console.log(selectedEmployee.status)
        if (selectedEmployee.status == 'Active'){
            selectedEmployee.status = 'Inactive'
        }else{
            selectedEmployee.status = 'Active'
        }

        setEmpList(selectedEmployee)
        // for(let i = 0;i<employees_list.length;i++){
        //     // console.log(employees_list[i].id == employeeId)
        //     // console.log(employees_list[i].id ,"=====",employeeId)
        //     if(employees_list[i].id == employeeId){
        //         console.log(employees_list[i])
        //         employees_list[i] = selectedEmployee
        //     }
        // }
        console.log(selectedEmployee.status)
    }

    function handleSubmit(e){
        e.preventDefault()
        console.log(e)
        const validateErrors = validateEmployee(form)
        setErrors(validateErrors);
        console.log(JSON.stringify(errors))
    }

    function handleChange(e) {
        
        const { name, value } = e.target;
        setForm(prev => ({...prev,[name]: value}));

    }
    let errorElement = null;
    function validateEmployee(employee){
        const errors = {}
        

        /*verifying if a string is empty or contains only whitespace after trimming*/
        if(!employee.name.trim()){
            errors.name = "Name is required!"
        }
        
    
        if(!employee.role.trim()){
            errors.role = "Role is required!"
        }
        
        if(!employee.dept.trim()){
            errors.dept = "Department is required!"
        }
       
        return errors;
    }



    return (
        <div>
            {/* {employees_list} */}
            <select onChange={handleEmployeeChange}>
                <option value="Select an employee">--Select an employee--</option>
                {
                    employees_list.map(employee => (
                        <option key={employee.id} value={employee.id}> {employee.name} </option>
                    ))
                }

            </select>
            <table>
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {
                    employees_list.map(employee =>(
                        <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>{employee.role}</td>
                            <td>{employee.department}</td>
                            <td>{employee.status}</td>
                            <td><button type="submit"  onClick={() => handleStatusChange(employee.id)}>UPDATE STATUS</button></td>
                        </tr>
                        
                    ))
                }
                </tbody>
            </table>    
            <form id="employeeform" onSubmit={handleSubmit}>
                <div>
                    {/* <label for="name">Name:</label> */}
                    <input type="text" id="name" name="name" value={form.name} onChange={handleChange} placeholder="Name"/>
                    {/* <p>{errors && errors.name}</p>  */}
                    <pre>{errors && errors.name}</pre>
                </div>
                <div>
                    {/* <label for="role">Role:</label> */}
                    <input type="text" id="role" name="role" value={form.role} onChange={handleChange} placeholder="Role"/>
                    <p>{errors && errors.role}</p>
                </div>
                <div>
                    {/* <label for="dept">Department:</label> */}
                    <input type="text" id="dept" name="dept" value={form.dept} onChange={handleChange} placeholder="Dept"/>
                    <p>{errors && errors.dept}</p>
                </div>
                <div>
                    {/* <label>Status:</label> */}
                    <input type="radio" id="active" name="statusradio" value="active" onChange={handleChange}/>
                    {/* <label for="active">Active</label> */}
                    <input type="radio" id="inactive" name="statusradio" value="inactive" onChange={handleChange}/>
                    {/* <label for="inactive">Inactive</label> */}
                </div>
                <button type="submit"  value="Submit">Submit</button>
            </form>
            <pre>{JSON.stringify(form)}</pre>
        </div>
    )
}

export default EmployeeDrop