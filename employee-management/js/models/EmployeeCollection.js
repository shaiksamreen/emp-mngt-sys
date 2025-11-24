import { Employee } from './Employee.js';

/**
 * EmployeeCollection Class
 * Manages a collection of employees with filtering, sorting, and pagination
 */
export class EmployeeCollection {
    constructor() {
        this.employees = [];
        this.filteredEmployees = [];
        this.currentFilter = null;
        this.currentFilterField = 'all';
    }

    /**
     * Add a single employee
     */
    addEmployee(employeeData) {
        const employee = new Employee(employeeData);
        if (employee.isValid()) {
            this.employees.push(employee);
            this.applyCurrentFilter();
            return employee;
        }
        return null;
    }

    /**
     * Add multiple employees
     */
    addEmployees(employeesData) {
        const added = employeesData.map(data => this.addEmployee(data)).filter(emp => emp !== null);
        return added;
    }

    /**
     * Get all employees
     */
    getAll() {
        return [...this.employees];
    }

    /**
     * Get filtered employees
     */
    getFiltered() {
        return [...this.filteredEmployees];
    }

    /**
     * Get employee by ID
     */
    getById(id) {
        return this.employees.find(emp => emp.id === id);
    }

    /**
     * Filter employees by search query
     */
    filter(query, field = 'all') {
        this.currentFilter = query;
        this.currentFilterField = field;
        this.applyCurrentFilter();
        return this.filteredEmployees;
    }

    /**
     * Apply current filter
     */
    applyCurrentFilter() {
        if (!this.currentFilter || this.currentFilter.trim() === '') {
            this.filteredEmployees = [...this.employees];
        } else {
            this.filteredEmployees = this.employees.filter(emp => 
                emp.matchesSearch(this.currentFilter, this.currentFilterField)
            );
        }
    }

    /**
     * Clear filter
     */
    clearFilter() {
        this.currentFilter = null;
        this.currentFilterField = 'all';
        this.filteredEmployees = [...this.employees];
        return this.filteredEmployees;
    }

    /**
     * Sort employees
     */
    sort(field, order = 'asc') {
        const sortFn = (a, b) => {
            let aVal = a[field];
            let bVal = b[field];

            // Handle company name
            if (field === 'company') {
                aVal = a.getCompanyName();
                bVal = b.getCompanyName();
            }

            if (typeof aVal === 'string') {
                aVal = aVal.toLowerCase();
                bVal = bVal.toLowerCase();
            }

            if (aVal < bVal) return order === 'asc' ? -1 : 1;
            if (aVal > bVal) return order === 'asc' ? 1 : -1;
            return 0;
        };

        this.filteredEmployees.sort(sortFn);
        return this.filteredEmployees;
    }

    /**
     * Get paginated employees
     */
    paginate(page = 1, perPage = 10) {
        const start = (page - 1) * perPage;
        const end = start + perPage;
        return this.filteredEmployees.slice(start, end);
    }

    /**
     * Get total count
     */
    getTotalCount() {
        return this.employees.length;
    }

    /**
     * Get filtered count
     */
    getFilteredCount() {
        return this.filteredEmployees.length;
    }

    /**
     * Get total pages
     */
    getTotalPages(perPage = 10) {
        return Math.ceil(this.filteredEmployees.length / perPage);
    }

    /**
     * Clear all employees
     */
    clear() {
        this.employees = [];
        this.filteredEmployees = [];
        this.currentFilter = null;
        this.currentFilterField = 'all';
    }

    /**
     * Check if collection is empty
     */
    isEmpty() {
        return this.employees.length === 0;
    }
}
