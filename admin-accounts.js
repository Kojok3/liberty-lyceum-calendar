// Admin Account Management System
// This file handles admin account creation, modification, and management

class AdminAccountManager {
    constructor() {
        this.ACCOUNTS_KEY = 'liberty_admin_accounts';
        this.initializeDefaultAccounts();
    }

    // Initialize default admin accounts if none exist
    initializeDefaultAccounts() {
        const existingAccounts = this.getAccounts();
        if (Object.keys(existingAccounts).length === 0) {
            const defaultAccounts = {
                'admin': {
                    password: this.hashPassword('LibertyCal2025!'),
                    role: 'super-admin',
                    created: new Date().toISOString(),
                    lastLogin: null,
                    active: true
                },
                'administrator': {
                    password: this.hashPassword('LibertyAdmin123'),
                    role: 'admin',
                    created: new Date().toISOString(),
                    lastLogin: null,
                    active: true
                },
                'faculty': {
                    password: this.hashPassword('TeacherAccess2025'),
                    role: 'faculty',
                    created: new Date().toISOString(),
                    lastLogin: null,
                    active: true
                }
            };
            this.saveAccounts(defaultAccounts);
        }
    }

    // Simple hash function (in production, use proper bcrypt or similar)
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return hash.toString();
    }

    // Verify password against hash
    verifyPassword(password, hash) {
        return this.hashPassword(password) === hash;
    }

    // Get all accounts
    getAccounts() {
        const accounts = localStorage.getItem(this.ACCOUNTS_KEY);
        return accounts ? JSON.parse(accounts) : {};
    }

    // Save accounts to localStorage
    saveAccounts(accounts) {
        localStorage.setItem(this.ACCOUNTS_KEY, JSON.stringify(accounts));
    }

    // Authenticate user
    authenticate(username, password) {
        const accounts = this.getAccounts();
        const account = accounts[username];
        
        if (!account || !account.active) {
            return false;
        }

        if (this.verifyPassword(password, account.password)) {
            // Update last login
            account.lastLogin = new Date().toISOString();
            accounts[username] = account;
            this.saveAccounts(accounts);
            return {
                username: username,
                role: account.role,
                lastLogin: account.lastLogin
            };
        }
        
        return false;
    }

    // Create new admin account
    createAccount(username, password, role = 'admin') {
        const accounts = this.getAccounts();
        
        if (accounts[username]) {
            throw new Error('Username already exists');
        }

        accounts[username] = {
            password: this.hashPassword(password),
            role: role,
            created: new Date().toISOString(),
            lastLogin: null,
            active: true
        };

        this.saveAccounts(accounts);
        return true;
    }

    // Update account password
    updatePassword(username, oldPassword, newPassword) {
        const accounts = this.getAccounts();
        const account = accounts[username];
        
        if (!account) {
            throw new Error('Account not found');
        }

        if (!this.verifyPassword(oldPassword, account.password)) {
            throw new Error('Current password is incorrect');
        }

        account.password = this.hashPassword(newPassword);
        accounts[username] = account;
        this.saveAccounts(accounts);
        return true;
    }

    // Deactivate account (soft delete)
    deactivateAccount(username) {
        const accounts = this.getAccounts();
        if (accounts[username]) {
            accounts[username].active = false;
            this.saveAccounts(accounts);
            return true;
        }
        return false;
    }

    // Reactivate account
    reactivateAccount(username) {
        const accounts = this.getAccounts();
        if (accounts[username]) {
            accounts[username].active = true;
            this.saveAccounts(accounts);
            return true;
        }
        return false;
    }

    // Get account info (without password)
    getAccountInfo(username) {
        const accounts = this.getAccounts();
        const account = accounts[username];
        
        if (!account) {
            return null;
        }

        return {
            username: username,
            role: account.role,
            created: account.created,
            lastLogin: account.lastLogin,
            active: account.active
        };
    }

    // List all accounts (without passwords)
    listAccounts() {
        const accounts = this.getAccounts();
        const accountList = [];
        
        for (const username in accounts) {
            accountList.push(this.getAccountInfo(username));
        }
        
        return accountList;
    }

    // Export accounts for backup (passwords remain hashed)
    exportAccounts() {
        return this.getAccounts();
    }

    // Import accounts from backup
    importAccounts(accountData) {
        if (typeof accountData === 'string') {
            accountData = JSON.parse(accountData);
        }
        this.saveAccounts(accountData);
    }

    // Validate password strength
    validatePassword(password) {
        const errors = [];
        
        if (password.length < 8) {
            errors.push('Password must be at least 8 characters long');
        }
        
        if (!/[A-Z]/.test(password)) {
            errors.push('Password must contain at least one uppercase letter');
        }
        
        if (!/[a-z]/.test(password)) {
            errors.push('Password must contain at least one lowercase letter');
        }
        
        if (!/[0-9]/.test(password)) {
            errors.push('Password must contain at least one number');
        }
        
        if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
            errors.push('Password must contain at least one special character');
        }
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    // Generate a secure random password
    generatePassword(length = 12) {
        const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const lowercase = 'abcdefghijklmnopqrstuvwxyz';
        const numbers = '0123456789';
        const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        
        const allChars = uppercase + lowercase + numbers + symbols;
        let password = '';
        
        // Ensure at least one character from each category
        password += uppercase[Math.floor(Math.random() * uppercase.length)];
        password += lowercase[Math.floor(Math.random() * lowercase.length)];
        password += numbers[Math.floor(Math.random() * numbers.length)];
        password += symbols[Math.floor(Math.random() * symbols.length)];
        
        // Fill the rest randomly
        for (let i = 4; i < length; i++) {
            password += allChars[Math.floor(Math.random() * allChars.length)];
        }
        
        // Shuffle the password
        return password.split('').sort(() => Math.random() - 0.5).join('');
    }
}

// Initialize the admin account manager
console.log('Initializing Admin Account Manager...');
window.adminAccountManager = new AdminAccountManager();
console.log('Admin Account Manager initialized:', window.adminAccountManager);