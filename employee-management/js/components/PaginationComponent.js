import { createElement, clearElement } from '../utils/helpers.js';

/**
 * PaginationComponent Class
 * Handles pagination controls and page navigation
 */
export class PaginationComponent {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.pageInfo = null;
        this.onPageChangeCallback = null;
        this.maxVisiblePages = 5;
    }

    /**
     * Set page change callback
     */
    onPageChange(callback) {
        this.onPageChangeCallback = callback;
    }

    /**
     * Render pagination controls
     */
    render(pageInfo) {
        this.pageInfo = pageInfo;
        clearElement(this.container);

        if (!pageInfo || pageInfo.totalPages <= 1) {
            return;
        }

        const pagination = createElement('div', { className: 'pagination' });

        // Previous button
        const prevBtn = this.createButton('Previous', () => this.goToPage(pageInfo.currentPage - 1));
        prevBtn.disabled = !pageInfo.hasPrevious;
        pagination.appendChild(prevBtn);

        // Page numbers
        const pageNumbers = this.getPageNumbers(pageInfo);
        pageNumbers.forEach(pageNum => {
            if (pageNum === '...') {
                const ellipsis = createElement('span', { className: 'pagination-ellipsis' }, '...');
                pagination.appendChild(ellipsis);
            } else {
                const pageBtn = this.createButton(
                    pageNum.toString(), 
                    () => this.goToPage(pageNum)
                );
                
                if (pageNum === pageInfo.currentPage) {
                    pageBtn.classList.add('active');
                }
                
                pagination.appendChild(pageBtn);
            }
        });

        // Next button
        const nextBtn = this.createButton('Next', () => this.goToPage(pageInfo.currentPage + 1));
        nextBtn.disabled = !pageInfo.hasNext;
        pagination.appendChild(nextBtn);

        // Page info
        const info = createElement('div', { className: 'pagination-info' });
        info.textContent = this.getPageInfoText(pageInfo);
        
        this.container.appendChild(pagination);
        this.container.appendChild(info);
    }

    /**
     * Create pagination button
     */
    createButton(text, onClick) {
        const button = createElement('button', {}, text);
        button.addEventListener('click', onClick);
        return button;
    }

    /**
     * Get page numbers to display
     */
    getPageNumbers(pageInfo) {
        const { currentPage, totalPages } = pageInfo;
        const pages = [];

        if (totalPages <= this.maxVisiblePages) {
            // Show all pages
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Show first page
            pages.push(1);

            // Calculate range around current page
            let start = Math.max(2, currentPage - 1);
            let end = Math.min(totalPages - 1, currentPage + 1);

            // Add ellipsis before if needed
            if (start > 2) {
                pages.push('...');
            }

            // Add pages around current
            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            // Add ellipsis after if needed
            if (end < totalPages - 1) {
                pages.push('...');
            }

            // Show last page
            pages.push(totalPages);
        }

        return pages;
    }

    /**
     * Get page info text
     */
    getPageInfoText(pageInfo) {
        const { start, end, filteredItems } = pageInfo;
        return `Showing ${start}-${end} of ${filteredItems} employees`;
    }

    /**
     * Go to specific page
     */
    goToPage(page) {
        if (this.onPageChangeCallback && this.pageInfo) {
            if (page >= 1 && page <= this.pageInfo.totalPages) {
                this.onPageChangeCallback(page);
            }
        }
    }

    /**
     * Update pagination
     */
    update(pageInfo) {
        this.render(pageInfo);
    }

    /**
     * Clear pagination
     */
    clear() {
        clearElement(this.container);
    }

    /**
     * Show loading state
     */
    showLoading() {
        clearElement(this.container);
        const loading = createElement('div', { className: 'pagination-info' });
        loading.textContent = 'Loading...';
        this.container.appendChild(loading);
    }
}
