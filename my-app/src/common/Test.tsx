import React, { useEffect } from 'react';
import employeeService from '../employeeService';

const TestComponent = () => {
  useEffect(() => {
    const fetchTestData = async () => {
      try {
        const data = await employeeService.testEmployeeEndpoint();
        console.log('Test data:', data);
      } catch (error) {
        console.error('Error fetching test data:', error);
      }
    };

    fetchTestData();
  }, []);

  return <div>Check the console for test data</div>;
};

export default TestComponent;
