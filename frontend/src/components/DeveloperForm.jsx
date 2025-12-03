import { useState } from 'react';
import { toast } from 'react-toastify';

const initialValues = {
  name: '',
  role: '',
  techStack: '',
  experience: ''
};

const roles = [
  { label: 'Select role', value: '' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Full-Stack', value: 'full-stack' }
];

export default function DeveloperForm({ onCreate }) {
  const [formValues, setFormValues] = useState(initialValues);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  function validate(values) {
    const errors = [];

    if (!values.name.trim()) {
      errors.push('Name is required.');
    }

    if (!values.role) {
      errors.push('Role is required.');
    }

    if (!values.techStack.trim()) {
      errors.push('Tech stack is required.');
    }

    if (values.experience === '') {
      errors.push('Experience is required.');
    } else if (Number.isNaN(Number(values.experience)) || Number(values.experience) < 0) {
      errors.push('Experience must be a non-negative number.');
    }

    return errors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const errors = validate(formValues);

    if (errors.length) {
      errors.forEach((message) => toast.error(message));
      return;
    }

    try {
      setIsSubmitting(true);
      await onCreate({
        name: formValues.name.trim(),
        role: formValues.role,
        techStack: formValues.techStack,
        experience: formValues.experience
      });
      setFormValues(initialValues);
    } catch (error) {
      // Notifications handled upstream.
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      <div className="mb-2">
        <h3 className="text-xl font-semibold text-white">Developer Details</h3>
        <p className="mt-1 text-sm text-slate-400">Fill in your information below</p>
      </div>

      <div className="group">
        <label htmlFor="name" className="input-label">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formValues.name}
          onChange={handleChange}
          placeholder="Jane Doe"
          className="input-field"
        />
      </div>

      <div className="group">
        <label htmlFor="role" className="input-label">
          Role
        </label>
        <select
          id="role"
          name="role"
          value={formValues.role}
          onChange={handleChange}
          className="input-field"
        >
          {roles.map((roleOption) => (
            <option key={roleOption.value} value={roleOption.value} className="bg-brand-dark">
              {roleOption.label}
            </option>
          ))}
        </select>
      </div>

      <div className="group">
        <label htmlFor="techStack" className="input-label">
          Tech Stack
          <span className="ml-1 text-xs text-slate-500">(comma separated)</span>
        </label>
        <input
          id="techStack"
          name="techStack"
          type="text"
          value={formValues.techStack}
          onChange={handleChange}
          placeholder="React, Node.js, PostgreSQL"
          className="input-field"
        />
      </div>

      <div className="group">
        <label htmlFor="experience" className="input-label">
          Experience
          <span className="ml-1 text-xs text-slate-500">(years)</span>
        </label>
        <input
          id="experience"
          name="experience"
          type="number"
          min="0"
          step="0.5"
          value={formValues.experience}
          onChange={handleChange}
          placeholder="3"
          className="input-field"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full"
      >
        {isSubmitting ? (
          <>
            <svg className="mr-2 h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Saving...
          </>
        ) : (
          <>
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Developer
          </>
        )}
      </button>
    </form>
  );
}
