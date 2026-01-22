/**
 * Local Storage Service
 * Handles browser storage operations
 */

class StorageService {
    // Auth tokens
    setToken(token) {
        localStorage.setItem('authToken', token);
    }

    getToken() {
        return localStorage.getItem('authToken');
    }

    removeToken() {
        localStorage.removeItem('authToken');
    }

    // User data
    setUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    getUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    removeUser() {
        localStorage.removeItem('currentUser');
    }

    // Complaint drafts (optional feature)
    saveDraft(draft) {
        localStorage.setItem('complaintDraft', JSON.stringify(draft));
    }

    getDraft() {
        const draftStr = localStorage.getItem('complaintDraft');
        return draftStr ? JSON.parse(draftStr) : null;
    }

    clearDraft() {
        localStorage.removeItem('complaintDraft');
    }

    // Clear all data
    clearAll() {
        localStorage.clear();
    }
}

export default new StorageService();
