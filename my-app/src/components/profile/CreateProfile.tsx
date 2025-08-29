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
  personalEmail: z.string().email('Invalid email address').optional().or(z.literal('')),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z
    .string()
    .regex(/^\d{10}$/, 'Emergency phone must be 10 digits')
    .optional()
    .or(z.literal('')),
  designation: z.string().min(1, 'Designation is required'),
  department: z.string().min(1, 'Department is required'),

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

  // read-only fields (optional for form, no validation needed)
  officialEmail: z.string().optional(),
  officialPhone: z.string().optional(),
  profilePicturePath: z.string().optional(),
});

type EmployeeFormValues = z.infer<typeof employeeSchema>;

const CreateProfile: React.FC = () => {
  const {
    register,
    handleSubmit,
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
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded shadow-sm bg-white">
      <h2 className="mb-4 text-center">Create Employee</h2>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">First Name*</label>
          <input className="form-control" {...register('firstName')} />
          {errors.firstName && <div className="text-danger">{errors.firstName.message}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Last Name*</label>
          <input className="form-control" {...register('lastName')} />
          {errors.lastName && <div className="text-danger">{errors.lastName.message}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Personal Phone</label>
          <input className="form-control" {...register('personalPhone')} />
          {errors.personalPhone && <div className="text-danger">{errors.personalPhone.message}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Personal Email</label>
          <input className="form-control" {...register('personalEmail')} />
          {errors.personalEmail && <div className="text-danger">{errors.personalEmail.message}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Emergency Contact Name</label>
          <input className="form-control" {...register('emergencyContactName')} />
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Emergency Contact Phone</label>
          <input className="form-control" {...register('emergencyContactPhone')} />
          {errors.emergencyContactPhone && (
            <div className="text-danger">{errors.emergencyContactPhone.message}</div>
          )}
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Designation*</label>
          <input className="form-control" {...register('designation')} />
          {errors.designation && <div className="text-danger">{errors.designation.message}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Department*</label>
          <input className="form-control" {...register('department')} />
          {errors.department && <div className="text-danger">{errors.department.message}</div>}
        </div>
      </div>

      {/* Permanent Address */}
      <h5 className="mt-4">Permanent Address</h5>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Street</label>
          <input className="form-control" {...register('permanentAddress.street')} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">City</label>
          <input className="form-control" {...register('permanentAddress.city')} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">State</label>
          <input className="form-control" {...register('permanentAddress.state')} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Postal Code</label>
          <input className="form-control" {...register('permanentAddress.postalCode')} />
        </div>
      </div>

      {/* Current Address */}
      <h5 className="mt-4">Current Address</h5>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Street</label>
          <input className="form-control" {...register('currentAddress.street')} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">City</label>
          <input className="form-control" {...register('currentAddress.city')} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">State</label>
          <input className="form-control" {...register('currentAddress.state')} />
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Postal Code</label>
          <input className="form-control" {...register('currentAddress.postalCode')} />
        </div>
      </div>

      {/* Profile Picture */}
      <div className="mb-4">
        <label className="form-label">Profile Picture</label>
        <input type="file" accept="image/*" className="form-control" {...register('profilePicture')} />
      </div>

      {/* Read-only fields from backend (official info & profile picture path) */}
      <div className="row mb-4">
        <div className="col-md-6">
          <label className="form-label">Official Email</label>
          <input
            type="text"
            className="form-control"
            {...register('officialEmail')}
            disabled
            placeholder="(will be set by system)"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Official Phone</label>
          <input
            type="text"
            className="form-control"
            {...register('officialPhone')}
            disabled
            placeholder="(will be set by system)"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="form-label">Profile Picture Path</label>
        <input
          type="text"
          className="form-control"
          {...register('profilePicturePath')}
          disabled
          placeholder="(will be set by system)"
        />
      </div>

      <div className="text-center">
        <button type="submit" className="btn btn-success w-100">
          Create Employee
        </button>
      </div>
    </form>
  );
};

export default CreateProfile;
