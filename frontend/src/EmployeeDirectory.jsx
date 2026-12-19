import { useState, useEffect } from "react";

function EmployeeDirectory() {
  // let hasAnyValue = false;
  const initialForm = { name: "", email: "", department: "", salary: "" };
  const API = "http://127.0.0.1:8000/employees";
  const [employees, setEmployee] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId,setEditingId] = useState(null);
  const [message,setMessage] = useState(null);
  const [errors,setErrors] = useState(null);
  useEffect(() => {
    getEmployees();
  }, []);

  async function getEmployees() {
    try {
      const response = await fetch("http://127.0.0.1:8000/employees");
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      setEmployee(data);
      console.log(data);
    } catch (e) {
      console.log(e.message);
    }
  }

  function handleEdit(emp){
    setEditingId(emp.id);
    setForm({
        "name":emp.name,
        "email":emp.email,
        "salary":emp.salary,
        "department":emp.department
    })

  }

  function clearForm(){
      setForm({"name":"","email":"","salary":"","department":""});
      setEditingId(null);
  }

  async function deleteEmp(empId){
    try{
      const response = await fetch(`${API}/${empId}`,{
        method:"DELETE"
      })
      if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
      }else{
        setMessage("Employee removed successfully.")
      }

      await getEmployees();


    }catch(errors){
      console.log(errors.message)
    }
  }
  const hasAnyValue = Object.values(form).some((val) => String(val ?? '').trim() !== '');
  function handleSubmit(e) {
    // Prevent the browser from reloading the page
    e.preventDefault();

    const { name, value } = e.target;
    // const form = e.target;
    // const formData = new FormData(form);
    setForm((prev) => ({ ...prev, [name]: value }));
    // console.log(form)
    // hasAnyValue = true;
  
    console.log(hasAnyValue)
  }

  function validateForm(){
    const newErrors = {};
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // const pattern=r"^[A-Za-z ]+$";


    if (!form.name.trim()){
       newErrors.name = "name is required!";
    }
    
    if(!form.email.trim()){
      newErrors.email = "email is required";
    }else if(!regex.test(form.email)){
      newErrors.email = "Enter a valid email!";
    }

    if(!form.department.trim()){
      newErrors.department = "department is required";
    }else if(!/^[A-Za-z ]+$/.test(form.department)){
      newErrors.department = "Only letters are allowed";
    }

    if(!form.salary.trim()){
      newErrors.salary = "salary is required";
    }else if(!Number.isFinite(Number(form.salary))||Number(form.salary) <= 0){
      newErrors.salary = "Enter a valid salary!";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length == 0;
  }
  
  async function submitForm(e) {
    e.preventDefault();
    setMessage("");
    const url = editingId != null ? `${API}/${editingId}` : API;
    const methodType = editingId != null ? 'PUT' : 'POST';
    
    if (!validateForm()){
        return;
    }
      try {
        const response = await fetch(url, {
          method: methodType,
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...form,
            salary: Number(form.salary),
          }),
        });

        if (!response.ok) {
          if (response.status === 422) {
            throw new Error(data.detail[0].msg);
          }
          throw new Error(`HTTP ${response.status}`);
        }

        // if (response.status == 422){
        //   const msg = response.detail
        //   .map(err=>err.msg)
        //   .join(", ");
        //   throw new Error(response.detail || "Something went wrong!")
        // }
        if (editingId){
          setEditingId(null);

        }
        const newEmployee = await response.json();

        console.log(newEmployee); 
        
        if(methodType == 'POST'){
          setMessage("New employee added successfully.")
        }else{
          setMessage("Employee information updated successfully.")
        }
        await getEmployees(); 

        setForm(initialForm);
      } catch (errors) {
        setErrors(errors.message);
        console.log(errors);
      }
    }

  return (
    <div>
      <h1>EMPLOYEE DIRECTORY</h1>
      <ul>
        {employees.map((employee) => (
          // <li key={employee.id}>{employee.name}</li>
          // <li>{employee.email}</li>
          // <li>{employee.salary}</li>
          // <li>{employee.department}</li>
          // <li><button type="submit">Edit</button></li>
          <li key={employee.id}> <span>{employee.name}</span> |{" "} <span>{employee.email}</span> |{" "} <span>{employee.salary}</span> |{" "} <span>{employee.department}</span> {<button type="button" onClick={() => handleEdit(employee)}>Edit</button>}{<button  onClick={() => deleteEmp(employee.id)}>DELETE</button>} </li>
        ))}
      </ul>
      <form onSubmit={submitForm}>
        <input name="name" value={form.name} onChange={handleSubmit} placeholder="John"/>
        <input name="email" value={form.email} onChange={handleSubmit} placeholder="username@example.com"/>
        <input name="salary" value={form.salary} onChange={handleSubmit} placeholder="100000"/>
        <input
          name="department"
          value={form.department}
          onChange={handleSubmit}
          placeholder="H.R."
        />
        <button type="submit">{editingId ? 'Update' :'Add'}</button>
        {hasAnyValue ? <button type="button" onClick={() => clearForm()}>Clear</button> : null}
      </form>
      {/* {errors && <p style={{color:"red"}}>{errors}</p>} */}
      <pre>{JSON.stringify(errors, null, 2)}</pre>
      <p>{message}</p>
    </div>
  );
}

export default EmployeeDirectory;
