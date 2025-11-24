import { createElement, clearElement, debounce } from '../utils/helpers.js';

/**
 * SearchComponent Class
 * Provides search functionality with field filtering
 */
export class SearchComponent {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.onSearchCallback = null;
        this.searchInput = null;
        this.fieldSelect = null;
        this.debounceDelay = 300;
    }

    /**
     * Set search callback
     */
    onSearch(callback) {
        this.onSearchCallback = debounce(callback, this.debounceDelay);
    }

    /**
     * Render the search component
     */
    render() {
        clearElement(this.container);

        const searchBox = createElement('div', { className: 'search-box' });

        // Create search input
        this.searchInput = createElement('input', {
            type: 'text',
            placeholder: 'Search employees...',
            className: 'search-input',
            id: 'search-input'
        });

        // Create field selector
        this.fieldSelect = createElement('select', {
            className: 'search-field',
            id: 'search-field'
        });

        const fields = [
            { value: 'all', label: 'All Fields' },
            { value: 'name', label: 'Name' },
            { value: 'email', label: 'Email' },
            { value: 'company', label: 'Company' }
        ];

        fields.forEach(field => {
            const option = createElement('option', { value: field.value }, field.label);
            this.fieldSelect.appendChild(option);
        });

        // Add event listeners
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e));
        this.fieldSelect.addEventListener('change', (e) => this.handleFieldChange(e));

        // Add keyboard support
        this.searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.clear();
            }
        });

        searchBox.appendChild(this.searchInput);
        searchBox.appendChild(this.fieldSelect);
        this.container.appendChild(searchBox);
    }

    /**
     * Handle search input
     */
    handleSearch(event) {
        const query = event.target.value.trim();
        const field = this.fieldSelect.value;

        if (this.onSearchCallback) {
            this.onSearchCallback(query, field);
        }
    }

    /**
     * Handle field change
     */
    handleFieldChange(event) {
        const query = this.searchInput.value.trim();
        const field = event.target.value;

        if (this.onSearchCallback && query) {
            this.onSearchCallback(query, field);
        }
    }

    /**
     * Clear search
     */
    clear() {
        if (this.searchInput) {
            this.searchInput.value = '';
            this.fieldSelect.value = 'all';
            
            if (this.onSearchCallback) {
                this.onSearchCallback('', 'all');
            }
        }
    }

    /**
     * Set search value
     */
    setValue(value) {
        if (this.searchInput) {
            this.searchInput.value = value;
        }
    }

    /**
     * Get current search value
     */
    getValue() {
        return this.searchInput ? this.searchInput.value : '';
    }

    /**
     * Get current field
     */
    getField() {
        return this.fieldSelect ? this.fieldSelect.value : 'all';
    }

    /**
     * Focus search input
     */
    focus() {
        if (this.searchInput) {
            this.searchInput.focus();
        }
    }

    /**
     * Disable search
     */
    disable() {
        if (this.searchInput) {
            this.searchInput.disabled = true;
        }
        if (this.fieldSelect) {
            this.fieldSelect.disabled = true;
        }
    }

    /**
     * Enable search
     */
    enable() {
        if (this.searchInput) {
            this.searchInput.disabled = false;
        }
        if (this.fieldSelect) {
            this.fieldSelect.disabled = false;
        }
    }
}
