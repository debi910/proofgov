import { generateProofHash, verifyProofChain, createProofEntry } from '../utils/hash';

/**
 * Proof-of-Action Chain (POAC) Service
 * Handles proof chain operations (Display & Verification)
 * Note: Backend is the authority for the chain.
 */

class POACService {
    /**
     * Create new proof entry
     */
    createProof(prevHash, action, role) {
        return createProofEntry(prevHash, action, role);
    }

    /**
     * ⚠️ DISPLAY ONLY - Backend is authoritative
     * This verification is for UI display, not enforcement
     */
    verifyChainForDisplay(proofChain) {
        return verifyProofChain(proofChain);
    }

    /**
     * Generate hash for verification
     */
    generateHash(prevHash, action, role, timestamp) {
        return generateProofHash(prevHash, action, role, timestamp);
    }

    /**
     * Get chain summary
     */
    getChainSummary(proofChain) {
        if (!proofChain || proofChain.length === 0) {
            return {
                totalEntries: 0,
                isValid: true,
                firstAction: null,
                lastAction: null
            };
        }

        return {
            totalEntries: proofChain.length,
            isValid: this.verifyChainForDisplay(proofChain),
            firstAction: proofChain[0],
            lastAction: proofChain[proofChain.length - 1]
        };
    }

    /**
     * Export proof chain downloaded from backend
     */
    exportProofChain(complaint) {
        return {
            complaintId: complaint.id,
            citizenName: complaint.citizenName,
            department: complaint.department,
            status: complaint.status,
            proofChain: complaint.proofChain,  // From backend
            isValid: this.verifyChainForDisplay(complaint.proofChain),
            note: "Proof chain generated and validated by backend",
            exportedAt: new Date().toISOString()
        };
    }
}

export default new POACService();
