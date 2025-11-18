import React, { useEffect, useState, useRef } from 'react';
import { Employee } from '../types/Employee';
import employeeService from '../lib/employeeService';
import '../css/EmployeeTable.css';

const EmployeeTable: React.FC = () => {
  const [allEmployees, setAllEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [displayedEmployees, setDisplayedEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const itemsPerPage = 50;
  const tableRef = useRef<HTMLDivElement>(null);

  const columns: (keyof Employee)[] = [
    'Trx Type','First Name','Middle Name','Last Name','Employee ID','Login ID','Password','Email Address','Locale Code','Ctry Code','Ctry Sub Code','Ledger Code','Reimbursement CRN Code','Cash Advance Account Code','Active (Y/N)','Org Unit 1','Org Unit 2','Org Unit 3','Org Unit 4','Org Unit 5','Custom 6','Custom 7','Custom 8','Custom 9','Custom 10','Custom 11','Custom 12','Custom 13','Custom 14','Custom 15','Custom 16','Custom 17 (AP Vendor ID)','Custom 18','Custom 19','Custom 20','Custom 21','Concur Expense Group Hierarchy','Send email when the cash advance status changes','Send email when a cash advance is awaiting approval','Send email when the report status changes','Send email when a report is awaiting approval','Prompt for approver when submitting a report','Send email when the travel request status changes','Send email when a travel request is awaiting approval','Prompt for approver when submitting a travel request','Send email when the payment status changes','Send email when a payment is awaiting approval','Prompt for approver when submitting a payment','Prompt to add company card transactions to report','Send email when new company card transactions arrive','Send email when faxed receipts received','Display instructional help on the application pages','Display imaging introduction page','Employee ID of the Expense Report Approver','Employee ID of the Cash Advance Approver','Employee ID of the Request Approver','Employee ID of the Invoice Approver','Expense User (Y/N)','Expense and/or Cash Advance Approver (Y/N)','Company Card IT','Future Use','Receipt Processor','Future Use1','Import/Extract Monitor','Company Info IT','Offline User','Reporting Config IT','Invoice User','Invoice Approver','Invoice Vendor Manager','Expense Audit Required','BI Manager','Request User(Y/N)','Request Approver (Y/N)','Expense Report Approver Employee ID 2','A Payment Request has been Assigned','Future Use 1','Future Use 2','Tax ITistrator','FBT ITistrator','Travel Wizard User (Y/N where Y grants access to Travel component of Concur Travel & Expense)','Custom 22','Concur Invoice Group Hierarchy','Request Approver Employee ID 2','Is Non Employee (Y/N)','Reimbursement Type','ADP Employee ID','ADP Company Code','ADP Deduction Code','Budget Manager Employee ID','Budget Owner','Budget Viewer','Budget Approver','Budget IT','Future Use 12','Future Use 13','Future Use 14','Future Use 15','Future Use 16','Future Use 17','Future Use 18','Future Use 19','Future Use 20','Future Use 21','Future Use 22','Future Use 23','Future Use 24','Future Use 25','Future Use 26','Future Use 27','Future Use 28','Future Use 29','Future Use 30','Future Use 31','Future Use 32','Future Use 33','Future Use 34','Future Use 35','Future Use 36','Future Use 37','Future Use 38','Future Use 39','Future Use 40','Future Use 41','Future Use 42','Future Use 43','Future Use 44','Future Use 45','Future Use 46','Future Use 47','Future Use 48','Future Use 49','Future Use 50'
  ];

  const loadEmployees = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await employeeService.fetchAllEmployees();
      setAllEmployees(data);
      setFilteredEmployees(data);
      updateDisplayedEmployees(data, 1);
    } catch (err) {
      setError('Failed to load employee data');
    } finally {
      setLoading(false);
    }
  };

  const updateDisplayedEmployees = (data: Employee[], page: number) => {
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setDisplayedEmployees(data.slice(startIndex, endIndex));
    setCurrentPage(page);
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    const term = value.toLowerCase().trim();
    
    if (!term) {
      setFilteredEmployees(allEmployees);
      updateDisplayedEmployees(allEmployees, 1);
      return;
    }
    
    const filtered = allEmployees.filter(emp => {
      const empId = emp['Employee ID']?.toLowerCase() || '';
      const firstName = emp['First Name']?.toLowerCase() || '';
      const middleName = emp['Middle Name']?.toLowerCase() || '';
      const lastName = emp['Last Name']?.toLowerCase() || '';
      const fullName = [firstName, middleName, lastName].filter(n => n).join(' ');
      
      return empId.includes(term) || fullName.includes(term);
    });
    
    setFilteredEmployees(filtered);
    updateDisplayedEmployees(filtered, 1);
  };

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      updateDisplayedEmployees(filteredEmployees, page);
      tableRef.current?.scrollTo(0, 0);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="employee-table-container">
      <div className="employee-table-header">
        <h2 className="employee-table-title">Employee Database System</h2>
      </div>
      <div className="search-row">
        <input
          type="text"
          className="search-input"
          placeholder="Search by Employee ID or Name..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>
      <div className="title-separator"></div>

      {error && (
        <div className="error-message">{error}</div>
      )}

      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
          Loading employee data...
        </div>
      ) : filteredEmployees.length === 0 && searchTerm ? (
        <div className="no-data">
          No employees found matching "{searchTerm}"
        </div>
      ) : allEmployees.length === 0 ? (
        <div className="no-data">
          No employee data available
        </div>
      ) : (
        <div className="table-container" ref={tableRef}>
          <table className="employee-table">
            <thead>
              <tr>
                {columns.map((column, index) => (
                  <th key={index}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayedEmployees.map((employee, index) => (
                <tr key={index}>
                  {columns.map((column, colIndex) => (
                    <td key={colIndex}>
                      {employee[column] || ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}
      {allEmployees.length > 0 && (
        <div className="pagination-fixed">
          <div className="pagination-controls">
            <button 
              onClick={() => goToPage(currentPage - 1)} 
              disabled={currentPage === 1}
              className="pagination-btn"
            >
              Previous
            </button>
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              return (
                <button
                  key={i}
                  onClick={() => goToPage(pageNum)}
                  className={currentPage === pageNum ? 'pagination-num active' : 'pagination-num'}
                >
                  {pageNum}
                </button>
              );
            })}
            {totalPages > 5 && <span className="pagination-dots">...</span>}
            {totalPages > 5 && (
              <button
                onClick={() => goToPage(totalPages)}
                className={currentPage === totalPages ? 'pagination-num active' : 'pagination-num'}
              >
                {totalPages}
              </button>
            )}
            <button 
              onClick={() => goToPage(currentPage + 1)} 
              disabled={currentPage === totalPages}
              className="pagination-btn"
            >
              Next
            </button>
          </div>
          <span className="total-count">Total Employee: {allEmployees.length}</span>
        </div>
      )}
    </div>
  );
};

export default EmployeeTable;
