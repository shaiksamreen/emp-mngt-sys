/**
 * Employee Model Class
 * Represents a single employee with validation and data transformation
 */
export class Employee {
    constructor(data) {
        this.id = data.id;
        this.name = data.name;
        this.username = data.username;
        this.email = data.email;
        this.phone = data.phone;
        this.website = data.website;
        this.address = data.address;
        this.company = data.company;
    }

    /**
     * Get formatted address string
     */
    getFullAddress() {
        if (!this.address) return 'N/A';
        const { street, suite, city, zipcode } = this.address;
        return `${street}, ${suite}, ${city} - ${zipcode}`;
    }

    /**
     * Get company name
     */
    getCompanyName() {
        return this.company?.name || 'N/A';
    }

    /**
     * Get formatted phone number
     */
    getFormattedPhone() {
        return this.phone?.split(' ')[0] || this.phone || 'N/A';
    }

    /**
     * Check if employee matches search query
     */
    matchesSearch(query, field = 'all') {
        const searchQuery = query.toLowerCase();
        
        switch (field) {
            case 'name':
                return this.name.toLowerCase().includes(searchQuery);
            case 'email':
                return this.email.toLowerCase().includes(searchQuery);
            case 'company':
                return this.getCompanyName().toLowerCase().includes(searchQuery);
            case 'all':
            default:
                return (
                    this.name.toLowerCase().includes(searchQuery) ||
                    this.email.toLowerCase().includes(searchQuery) ||
                    this.username.toLowerCase().includes(searchQuery) ||
                    this.getCompanyName().toLowerCase().includes(searchQuery)
                );
        }
    }

    /**
     * Convert employee to plain object
     */
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            username: this.username,
            email: this.email,
            phone: this.phone,
            website: this.website,
            address: this.address,
            company: this.company
        };
    }

    /**
     * Validate employee data
     */
    isValid() {
        return !!(this.id && this.name && this.email);
    }
}
