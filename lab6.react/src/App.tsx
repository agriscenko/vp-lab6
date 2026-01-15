import { useEffect, useState } from 'react';
import './App.css';

interface Department {
    id: number;
    code: string;
    name: string;
    floorNumber: number;
    phoneNumber: string;
}

interface Employee {
    id: number;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
}

function App() {
    const [departments, setDepartments] = useState<Department[]>();
    const [employees, setEmployees] = useState<Employee[]>();

    useEffect(() => {
        populateDepartmentsData();
        populateEmployeesData();
    }, []);

    const dep_contents = departments === undefined
        ? <p><em>Loading... Please refresh once the ASP.NET backend has started. See <a href="https://aka.ms/jspsintegrationreact">https://aka.ms/jspsintegrationreact</a> for more details.</em></p>
        : <table className="table table-striped" aria-labelledby="tableLabel">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Code</th>
                    <th>Name</th>
                    <th>Floor Number</th>
                    <th>Phone Number</th>
                </tr>
            </thead>
            <tbody>
                {departments.map(department =>
                    <tr key={department.id}>
                        <td>{department.id}</td>
                        <td>{department.code}</td>
                        <td>{department.name}</td>
                        <td>{department.floorNumber}</td>
                        <td>{department.phoneNumber}</td>
                    </tr>
                )}
            </tbody>
        </table>;

    const emp_contents = employees === undefined
        ? <p><em>Loading... </em></p>
        : <table className="table table-striped" aria-labelledby="tableLabel">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Phone Number</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
                {employees.map(employee =>
                    <tr key={employee.id}>
                        <td>{employee.id}</td>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.phoneNumber}</td>
                        <td>{employee.email}</td>
                    </tr>
                )}
            </tbody>
        </table>;

    return (
        <div>
            <h1 id="tableLabel">Departments and employees</h1>
            <p>This component demonstrates fetching data from the server.</p>
            <h2>Departments</h2>
            {dep_contents}
            <h2>Employees</h2>
            {emp_contents}
        </div>
    );

    async function populateDepartmentsData() {
        const response = await fetch('https://localhost:7081/api/Department');

        if (response.ok) {
            const data = await response.json();
            setDepartments(data);
        }
    }

    async function populateEmployeesData() {
        const response = await fetch('https://localhost:7081/api/Employee');

        if (response.ok) {
            const data = await response.json();
            setEmployees(data);
        }
    }
}

export default App;
