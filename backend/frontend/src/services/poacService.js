import { verifyProofChain } from '../utils/hash';

/**
 * Proof-of-Action Chain (POAC) Service
 * Handles proof chain operations (Display & Verification)
 * 
 * 🔒 SECURITY NOTICE: 
 * Frontend created proofs are strictly FORBIDDEN.
 * This service is a READ-ONLY interface for backend data.
 */

class POACService {
    /**
     * ⚠️ DISPLAY ONLY - Backend is authoritative
     * This verification is for UI display warnings only
     */
    verifyChainForDisplay(proofChain) {
        return verifyProofChain(proofChain);
    }

    /**
     * Get chain summary for UI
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
