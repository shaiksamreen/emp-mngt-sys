import { DataService } from './services/DataService.js';
import { TableComponent } from './components/TableComponent.js';
import { SearchComponent } from './components/SearchComponent.js';
import { PaginationComponent } from './components/PaginationComponent.js';
import { show, hide } from './utils/helpers.js';

/**
 * Main Application Class
 * Bootstraps and coordinates all components and services
 */
class EmployeeManagementApp {
    constructor() {
        this.dataService = null;
        this.tableComponent = null;
        this.searchComponent = null;
        this.paginationComponent = null;
        this.elements = {};
        this.initialized = false;
    }

    /**
     * Initialize the application
     */
    async init() {
        try {
            // Cache DOM elements
            this.cacheElements();

            // Initialize services
            this.dataService = new DataService();

            // Initialize components
            this.initializeComponents();

            // Setup event listeners
            this.setupEventListeners();

            // Load initial data
            await this.loadData();

            this.initialized = true;
            console.log('Employee Management System initialized successfully');
        } catch (error) {
            this.handleError(error);
        }
    }

    /**
     * Cache DOM elements
     */
    cacheElements() {
        this.elements = {
            loading: document.getElementById('loading'),
            error: document.getElementById('error'),
            totalEmployees: document.getElementById('total-employees')
        };
    }

    /**
     * Initialize all components
     */
    initializeComponents() {
        // Initialize table component
        this.tableComponent = new TableComponent('table-container');
        this.tableComponent.onSort((field, order) => {
            this.dataService.sort(field, order);
        });

        // Initialize search component
        this.searchComponent = new SearchComponent('search-container');
        this.searchComponent.render();
        this.searchComponent.onSearch((query, field) => {
            if (query) {
                this.dataService.search(query, field);
            } else {
                this.dataService.clearSearch();
            }
        });

        // Initialize pagination component
        this.paginationComponent = new PaginationComponent('pagination-container');
        this.paginationComponent.onPageChange((page) => {
            this.dataService.goToPage(page);
        });
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Data loaded event
        this.dataService.on('dataLoaded', (data) => {
            this.handleDataLoaded(data);
        });

        // Data updated event
        this.dataService.on('dataUpdated', (data) => {
            this.handleDataUpdated(data);
        });

        // Error event
        this.dataService.on('error', (error) => {
            this.handleError(error);
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K: Focus search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.searchComponent.focus();
            }

            // Escape: Clear search
            if (e.key === 'Escape') {
                this.searchComponent.clear();
            }
        });
    }

    /**
     * Load initial data
     */
    async loadData() {
        try {
            this.showLoading();
            await this.dataService.loadEmployees();
            this.hideLoading();
        } catch (error) {
            this.hideLoading();
            throw error;
        }
    }

    /**
     * Handle data loaded
     */
    handleDataLoaded(data) {
        const { employees, total, filtered, currentPage, totalPages } = data;

        // Update table
        this.tableComponent.render(employees);

        // Update pagination
        this.paginationComponent.render({
            currentPage,
            totalPages,
            filteredItems: filtered,
            hasNext: currentPage < totalPages,
            hasPrevious: currentPage > 1,
            start: employees.length > 0 ? (currentPage - 1) * this.dataService.itemsPerPage + 1 : 0,
            end: Math.min(currentPage * this.dataService.itemsPerPage, filtered)
        });

        // Update stats
        this.updateStats(total, filtered);

        console.log(`Loaded ${employees.length} employees (${filtered} total after filtering)`);
    }

    /**
     * Handle data updated
     */
    handleDataUpdated(data) {
        const { employees, pageInfo } = data;

        // Update table
        this.tableComponent.update(employees);

        // Update pagination
        this.paginationComponent.update(pageInfo);

        // Update stats
        this.updateStats(pageInfo.totalItems, pageInfo.filteredItems);
    }

    /**
     * Update statistics
     */
    updateStats(total, filtered) {
        if (this.elements.totalEmployees) {
            if (total === filtered) {
                this.elements.totalEmployees.textContent = `Total Employees: ${total}`;
            } else {
                this.elements.totalEmployees.textContent = `Total Employees: ${filtered} of ${total}`;
            }
        }
    }

    /**
     * Show loading indicator
     */
    showLoading() {
        show(this.elements.loading);
        this.tableComponent.clear();
        this.paginationComponent.clear();
    }

    /**
     * Hide loading indicator
     */
    hideLoading() {
        hide(this.elements.loading);
    }

    /**
     * Handle errors
     */
    handleError(error) {
        console.error('Application Error:', error);
        
        hide(this.elements.loading);
        
        if (this.elements.error) {
            this.elements.error.textContent = `Error: ${error.message || 'An unexpected error occurred'}`;
            show(this.elements.error);

            // Auto-hide error after 5 seconds
            setTimeout(() => {
                hide(this.elements.error);
            }, 5000);
        }
    }

    /**
     * Refresh application data
     */
    async refresh() {
        await this.loadData();
    }

    /**
     * Destroy application
     */
    destroy() {
        this.tableComponent.clear();
        this.searchComponent.clear();
        this.paginationComponent.clear();
        this.initialized = false;
    }
}

/**
 * Initialize application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', async () => {
    const app = new EmployeeManagementApp();
    await app.init();

    // Expose app to window for debugging
    window.employeeApp = app;
});

export default EmployeeManagementApp;
