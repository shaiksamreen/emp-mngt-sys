/**
 * EmployeeAPI Class
 * Handles all HTTP requests to fetch employee data from external API
 * Uses JSONPlaceholder API for demo purposes
 */
export class EmployeeAPI {
    constructor(baseURL = 'https://jsonplaceholder.typicode.com') {
        this.baseURL = baseURL;
        this.endpoints = {
            users: '/users'
        };
    }

    /**
     * Generic fetch method with error handling
     */
    async fetch(endpoint, options = {}) {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API Fetch Error:', error);
            throw new Error(`Failed to fetch data: ${error.message}`);
        }
    }

    /**
     * Get all employees
     */
    async getAllEmployees() {
        try {
            const data = await this.fetch(this.endpoints.users);
            return data;
        } catch (error) {
            throw new Error(`Failed to fetch employees: ${error.message}`);
        }
    }

    /**
     * Get employee by ID
     */
    async getEmployeeById(id) {
        try {
            const data = await this.fetch(`${this.endpoints.users}/${id}`);
            return data;
        } catch (error) {
            throw new Error(`Failed to fetch employee ${id}: ${error.message}`);
        }
    }

    /**
     * Create new employee (mock - JSONPlaceholder doesn't persist)
     */
    async createEmployee(employeeData) {
        try {
            const data = await this.fetch(this.endpoints.users, {
                method: 'POST',
                body: JSON.stringify(employeeData)
            });
            return data;
        } catch (error) {
            throw new Error(`Failed to create employee: ${error.message}`);
        }
    }

    /**
     * Update employee (mock - JSONPlaceholder doesn't persist)
     */
    async updateEmployee(id, employeeData) {
        try {
            const data = await this.fetch(`${this.endpoints.users}/${id}`, {
                method: 'PUT',
                body: JSON.stringify(employeeData)
            });
            return data;
        } catch (error) {
            throw new Error(`Failed to update employee ${id}: ${error.message}`);
        }
    }

    /**
     * Delete employee (mock - JSONPlaceholder doesn't persist)
     */
    async deleteEmployee(id) {
        try {
            await this.fetch(`${this.endpoints.users}/${id}`, {
                method: 'DELETE'
            });
            return true;
        } catch (error) {
            throw new Error(`Failed to delete employee ${id}: ${error.message}`);
        }
    }

    /**
     * Check API health
     */
    async healthCheck() {
        try {
            await this.fetch(this.endpoints.users);
            return true;
        } catch (error) {
            return false;
        }
    }
}
