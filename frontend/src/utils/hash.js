/**
 * Proof-of-Action Chain (POAC) - Helper Utilities
 * 
 * 🔒 SECURITY NOTICE: 
 * All hash generation and proof creation logic has been REMOVED from the frontend.
 * The Backend is the SOULE AUTHORITY for POAC generation.
 * 
 * These utilities only support read-only display verification.
 */

/**
 * Verify proof chain linkage ONLY (for UI display)
 * Checks if the pointers (prevHash) match the previous block's hash.
 * 
 * ❌ DOES NOT Verify content integrity (SHA-256) - Backend does that.
 */
export const verifyProofChain = (proofChain) => {
    if (!proofChain || proofChain.length === 0) return true;

    for (let i = 1; i < proofChain.length; i++) {
        const current = proofChain[i];
        const previous = proofChain[i - 1];

        // Only verifying the chain linkage (pointers)
        if (current.prevHash !== previous.hash) {
            return false;
        }
    }

    return true;
};
