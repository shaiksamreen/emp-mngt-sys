import { createElement, clearElement } from '../utils/helpers.js';

/**
 * TableComponent Class
 * Renders employee data in a dynamic table with automatic DOM updates
 */
export class TableComponent {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.employees = [];
        this.sortField = null;
        this.sortOrder = 'asc';
        this.onSortCallback = null;
    }

    /**
     * Set sort callback
     */
    onSort(callback) {
        this.onSortCallback = callback;
    }

    /**
     * Render the table
     */
    render(employees) {
        this.employees = employees;
        clearElement(this.container);

        if (!employees || employees.length === 0) {
            this.renderEmpty();
            return;
        }

        const table = this.createTable();
        this.container.appendChild(table);
    }

    /**
     * Create table element
     */
    createTable() {
        const table = createElement('table', { className: 'employee-table' });
        
        const thead = this.createTableHead();
        const tbody = this.createTableBody();

        table.appendChild(thead);
        table.appendChild(tbody);

        return table;
    }

    /**
     * Create table header
     */
    createTableHead() {
        const thead = createElement('thead');
        const tr = createElement('tr');

        const headers = [
            { key: 'id', label: 'ID', sortable: true },
            { key: 'name', label: 'Name', sortable: true },
            { key: 'username', label: 'Username', sortable: true },
            { key: 'email', label: 'Email', sortable: true },
            { key: 'phone', label: 'Phone', sortable: false },
            { key: 'company', label: 'Company', sortable: true }
        ];

        headers.forEach(header => {
            const th = createElement('th', {}, header.label);
            
            if (header.sortable) {
                th.style.cursor = 'pointer';
                th.style.userSelect = 'none';
                th.addEventListener('click', () => this.handleSort(header.key));
                
                // Add sort indicator
                if (this.sortField === header.key) {
                    const indicator = this.sortOrder === 'asc' ? ' ↑' : ' ↓';
                    th.textContent += indicator;
                }
            }

            tr.appendChild(th);
        });

        thead.appendChild(tr);
        return thead;
    }

    /**
     * Create table body
     */
    createTableBody() {
        const tbody = createElement('tbody');

        this.employees.forEach(employee => {
            const row = this.createEmployeeRow(employee);
            tbody.appendChild(row);
        });

        return tbody;
    }

    /**
     * Create employee row
     */
    createEmployeeRow(employee) {
        const tr = createElement('tr', { 'data-id': employee.id });

        // ID column
        const tdId = createElement('td', {}, employee.id);
        tr.appendChild(tdId);

        // Name column
        const tdName = createElement('td');
        const nameSpan = createElement('span', { className: 'employee-name' }, employee.name);
        tdName.appendChild(nameSpan);
        tr.appendChild(tdName);

        // Username column
        const tdUsername = createElement('td', {}, employee.username);
        tr.appendChild(tdUsername);

        // Email column
        const tdEmail = createElement('td');
        const emailLink = createElement('a', {
            className: 'employee-email',
            href: `mailto:${employee.email}`
        }, employee.email);
        tdEmail.appendChild(emailLink);
        tr.appendChild(tdEmail);

        // Phone column
        const tdPhone = createElement('td');
        const phoneSpan = createElement('span', { 
            className: 'employee-phone' 
        }, employee.getFormattedPhone());
        tdPhone.appendChild(phoneSpan);
        tr.appendChild(tdPhone);

        // Company column
        const tdCompany = createElement('td');
        const companySpan = createElement('span', { 
            className: 'employee-company' 
        }, employee.getCompanyName());
        tdCompany.appendChild(companySpan);
        tr.appendChild(tdCompany);

        return tr;
    }

    /**
     * Render empty state
     */
    renderEmpty() {
        const emptyDiv = createElement('div', { className: 'no-results' });
        const heading = createElement('h3', {}, 'No Employees Found');
        const message = createElement('p', {}, 'Try adjusting your search criteria.');

        emptyDiv.appendChild(heading);
        emptyDiv.appendChild(message);
        this.container.appendChild(emptyDiv);
    }

    /**
     * Handle sort
     */
    handleSort(field) {
        if (this.sortField === field) {
            this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
        } else {
            this.sortField = field;
            this.sortOrder = 'asc';
        }

        if (this.onSortCallback) {
            this.onSortCallback(field, this.sortOrder);
        }
    }

    /**
     * Update table data without full re-render
     */
    update(employees) {
        this.render(employees);
    }

    /**
     * Highlight row
     */
    highlightRow(employeeId) {
        const row = this.container.querySelector(`tr[data-id="${employeeId}"]`);
        if (row) {
            row.style.backgroundColor = '#fff3cd';
            setTimeout(() => {
                row.style.backgroundColor = '';
            }, 2000);
        }
    }

    /**
     * Show loading state
     */
    showLoading() {
        clearElement(this.container);
        const loading = createElement('div', { className: 'loading' });
        const spinner = createElement('div', { className: 'spinner' });
        const text = createElement('p', {}, 'Loading employees...');
        
        loading.appendChild(spinner);
        loading.appendChild(text);
        this.container.appendChild(loading);
    }

    /**
     * Clear table
     */
    clear() {
        clearElement(this.container);
    }
}
