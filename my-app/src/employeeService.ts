import api from './api/axios';
import type { Employee } from './types/Employee';

const EMPLOYEE_BASE = 'employees';

const employeeService = {

testEmployeeEndpoint: async (): Promise<Record<string, null>> => {
  try {
    const response = await api.get<Record<string, null>>('/employees/test');
    return response.data;
  } catch (error) {
    console.error('Error fetching test data:', error);
    throw error;
  }
},


  // Create employee with multipart/form-data (JSON + optional file)
  createEmployee: async (employee: Employee): Promise<Employee> => {
    const formData = new FormData();
    formData.append('employee', JSON.stringify({
      ...employee,
      profilePicture: undefined, // remove file from JSON string
    }));
    if (employee.profilePicture) {
      formData.append('profilePicture', employee.profilePicture);
    }
    const response = await api.post<Employee>(EMPLOYEE_BASE, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Get all employees
  getAllEmployees: async (): Promise<Employee[]> => {
    const response = await api.get<Employee[]>(EMPLOYEE_BASE);
    return response.data;
  },

  // Get employee by ID
  getEmployeeById: async (id: number): Promise<Employee> => {
    const response = await api.get<Employee>(`${EMPLOYEE_BASE}/${id}`);
    return response.data;
  },

  // Update employee (multipart/form-data)
  updateEmployee: async (id: number, employee: Employee): Promise<Employee> => {
    const formData = new FormData();
    formData.append('employee', JSON.stringify({
      ...employee,
      profilePicture: undefined,
    }));
    if (employee.profilePicture) {
      formData.append('profilePicture', employee.profilePicture);
    }
    const response = await api.put<Employee>(`${EMPLOYEE_BASE}/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  // Delete employee by ID
  deleteEmployee: async (id: number): Promise<void> => {
    await api.delete(`${EMPLOYEE_BASE}/${id}`);
  },
};

export default employeeService;
