/**
 * Generate Proof-of-Action Chain (POAC) Hash
 * SHA-256 simulation for tamper-evident proof chain
 */
export const generateProofHash = (prevHash, action, role, timestamp) => {
    const data = `${prevHash}|${action}|${role}|${timestamp}`;
    let hash = 0;

    for (let i = 0; i < data.length; i++) {
        const char = data.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }

    return Math.abs(hash).toString(16).padStart(16, '0');
};

/**
 * Verify proof chain integrity
 */
export const verifyProofChain = (proofChain) => {
    if (!proofChain || proofChain.length === 0) return true;

    for (let i = 1; i < proofChain.length; i++) {
        const current = proofChain[i];
        const previous = proofChain[i - 1];

        if (current.prevHash !== previous.hash) {
            return false;
        }

        const expectedHash = generateProofHash(
            current.prevHash,
            current.action,
            current.role,
            current.timestamp
        );

        if (current.hash !== expectedHash) {
            return false;
        }
    }

    return true;
};

/**
 * Create new proof entry
 */
export const createProofEntry = (prevHash, action, role) => {
    const timestamp = new Date().toISOString();
    const hash = generateProofHash(prevHash, action, role, timestamp);

    return {
        hash,
        prevHash,
        action,
        role,
        timestamp
    };
};
