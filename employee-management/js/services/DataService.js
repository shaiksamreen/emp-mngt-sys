import { EmployeeAPI } from '../api/EmployeeAPI.js';
import { EmployeeCollection } from '../models/EmployeeCollection.js';

/**
 * DataService Class
 * Service layer that coordinates between API and UI components
 * Manages data state and business logic
 */
export class DataService {
    constructor() {
        this.api = new EmployeeAPI();
        this.collection = new EmployeeCollection();
        this.listeners = {
            dataLoaded: [],
            dataUpdated: [],
            error: []
        };
        this.currentPage = 1;
        this.itemsPerPage = 10;
    }

    /**
     * Subscribe to events
     */
    on(event, callback) {
        if (this.listeners[event]) {
            this.listeners[event].push(callback);
        }
    }

    /**
     * Emit event to all listeners
     */
    emit(event, data) {
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => callback(data));
        }
    }

    /**
     * Load initial employee data
     */
    async loadEmployees() {
        try {
            const employeesData = await this.api.getAllEmployees();
            this.collection.clear();
            this.collection.addEmployees(employeesData);
            this.currentPage = 1;
            
            this.emit('dataLoaded', {
                employees: this.getPaginatedData(),
                total: this.collection.getTotalCount(),
                filtered: this.collection.getFilteredCount(),
                currentPage: this.currentPage,
                totalPages: this.getTotalPages()
            });

            return this.collection.getAll();
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    /**
     * Search employees
     */
    search(query, field = 'all') {
        this.collection.filter(query, field);
        this.currentPage = 1;
        this.emitUpdate();
    }

    /**
     * Clear search
     */
    clearSearch() {
        this.collection.clearFilter();
        this.currentPage = 1;
        this.emitUpdate();
    }

    /**
     * Sort employees
     */
    sort(field, order = 'asc') {
        this.collection.sort(field, order);
        this.emitUpdate();
    }

    /**
     * Go to specific page
     */
    goToPage(page) {
        const totalPages = this.getTotalPages();
        if (page >= 1 && page <= totalPages) {
            this.currentPage = page;
            this.emitUpdate();
        }
    }

    /**
     * Go to next page
     */
    nextPage() {
        this.goToPage(this.currentPage + 1);
    }

    /**
     * Go to previous page
     */
    previousPage() {
        this.goToPage(this.currentPage - 1);
    }

    /**
     * Set items per page
     */
    setItemsPerPage(count) {
        this.itemsPerPage = count;
        this.currentPage = 1;
        this.emitUpdate();
    }

    /**
     * Get paginated data for current page
     */
    getPaginatedData() {
        return this.collection.paginate(this.currentPage, this.itemsPerPage);
    }

    /**
     * Get total pages
     */
    getTotalPages() {
        return this.collection.getTotalPages(this.itemsPerPage);
    }

    /**
     * Get current page info
     */
    getPageInfo() {
        const totalPages = this.getTotalPages();
        const filtered = this.collection.getFilteredCount();
        const start = filtered > 0 ? (this.currentPage - 1) * this.itemsPerPage + 1 : 0;
        const end = Math.min(this.currentPage * this.itemsPerPage, filtered);

        return {
            currentPage: this.currentPage,
            totalPages,
            itemsPerPage: this.itemsPerPage,
            totalItems: this.collection.getTotalCount(),
            filteredItems: filtered,
            start,
            end,
            hasNext: this.currentPage < totalPages,
            hasPrevious: this.currentPage > 1
        };
    }

    /**
     * Get employee by ID
     */
    async getEmployee(id) {
        try {
            // Try to get from collection first
            let employee = this.collection.getById(id);
            
            // If not found, fetch from API
            if (!employee) {
                const data = await this.api.getEmployeeById(id);
                employee = this.collection.addEmployee(data);
            }

            return employee;
        } catch (error) {
            this.emit('error', error);
            throw error;
        }
    }

    /**
     * Emit data update event
     */
    emitUpdate() {
        this.emit('dataUpdated', {
            employees: this.getPaginatedData(),
            pageInfo: this.getPageInfo()
        });
    }

    /**
     * Get all employees (unpaginated)
     */
    getAllEmployees() {
        return this.collection.getAll();
    }

    /**
     * Get filtered employees (unpaginated)
     */
    getFilteredEmployees() {
        return this.collection.getFiltered();
    }

    /**
     * Refresh data
     */
    async refresh() {
        await this.loadEmployees();
    }
}
