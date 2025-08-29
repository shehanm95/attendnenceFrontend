import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import employeeService from '../../employeeService';
import type { Employee } from '../../types/Employee';



const employeeSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  personalPhone: z
    .string()
    .regex(/^\d{10}$/, 'Phone must be 10 digits')
    .optional()
    .or(z.literal('')),
  personalEmail: z
    .string()
    .email('Invalid email address')
    .optional()
    .or(z.literal('')),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z
    .string()
    .regex(/^\d{10}$/, 'Emergency phone must be 10 digits')
    .optional()
    .or(z.literal('')),
  designation: z.string().min(1, 'Designation is required'),
  department: z.string().min(1, 'Department is required'),

  // Address (optional but structure enforced if provided)
  permanentAddress: z
    .object({
      street: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      postalCode: z.string().optional(),
    })
    .optional(),
  currentAddress: z
    .object({
      street: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      postalCode: z.string().optional(),
    })
    .optional(),

  profilePicture: z.any().optional(),
});

type EmployeeFormValues = z.infer<typeof employeeSchema>;

const CreateProfile: React.FC = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
  });

  const onSubmit = async (data: EmployeeFormValues) => {
    try {
      const employeeData: Employee = {
        ...data,
        profilePicture: data.profilePicture?.[0] || null,
      };

      const created = await employeeService.createEmployee(employeeData);
      console.log('Employee created:', created);
      alert('Employee created successfully!');
    } catch (error) {
      console.error('Create employee failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: '600px', margin: 'auto' }}>
      <h2>Create Employee</h2>

      <label>First Name*</label>
      <input {...register('firstName')} />
      {errors.firstName && <p>{errors.firstName.message}</p>}

      <label>Last Name*</label>
      <input {...register('lastName')} />
      {errors.lastName && <p>{errors.lastName.message}</p>}

      <label>Personal Phone</label>
      <input {...register('personalPhone')} />
      {errors.personalPhone && <p>{errors.personalPhone.message}</p>}

      <label>Personal Email</label>
      <input {...register('personalEmail')} />
      {errors.personalEmail && <p>{errors.personalEmail.message}</p>}

      <label>Emergency Contact Name</label>
      <input {...register('emergencyContactName')} />

      <label>Emergency Contact Phone</label>
      <input {...register('emergencyContactPhone')} />
      {errors.emergencyContactPhone && <p>{errors.emergencyContactPhone.message}</p>}

      <label>Designation*</label>
      <input {...register('designation')} />
      {errors.designation && <p>{errors.designation.message}</p>}

      <label>Department*</label>
      <input {...register('department')} />
      {errors.department && <p>{errors.department.message}</p>}

      <label>Permanent Address - Street</label>
      <input {...register('permanentAddress.street')} />

      <label>Current Address - Street</label>
      <input {...register('currentAddress.street')} />

      <label>Profile Picture</label>
      <input
        type="file"
        accept="image/*"
        {...register('profilePicture')}
      />

      <button type="submit">Create Employee</button>
    </form>
  );
};

export default CreateProfile;
