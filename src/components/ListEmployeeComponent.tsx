import React, { useState } from 'react';
import type { Employee } from '../types/Employee';

interface ListEmployeeProps {
  employees: Employee[];
  onDelete: (id: number) => void;
}

const ListEmployeeComponent: React.FC<ListEmployeeProps> = ({
  employees,
  onDelete,
}) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleRowClick = (
    event: React.MouseEvent<HTMLTableRowElement>,
    id: number
  ) => {
    console.log('Employee id:', id, event);
    setSelectedId(id);
  };

  const handleDeleteClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    event.stopPropagation();
    onDelete(id);
  };

  return (
    <div>
      <h3 className="text-primary">
        Employee List <span className="badge bg-secondary">{employees.length}</span>
      </h3>
      {employees.length === 0 ? (
        <p className="text-muted">No employees found in this department.</p>
      ) : (
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.id}
                className={selectedId === employee.id ? 'table-primary' : ''}
                onClick={(e) => handleRowClick(e, employee.id)}
              >
                <td>{employee.id}</td>
                <td>{employee.firstname}</td>
                <td>{employee.lastname}</td>
                <td>{employee.email}</td>
                <td>{employee.department}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={(e) => handleDeleteClick(e, employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListEmployeeComponent;