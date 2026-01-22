/**
 * Helper utility functions
 */

export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

export const getStatusLabel = (status) => {
    return status.replace(/_/g, ' ');
};

export const getRoleLabel = (role) => {
    return role.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

export const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

export const calculateSLAStatus = (createdAt, slaHours = 72) => {
    const created = new Date(createdAt);
    const now = new Date();
    const hoursPassed = (now - created) / (1000 * 60 * 60);
    const hoursRemaining = slaHours - hoursPassed;

    return {
        isBreached: hoursRemaining < 0,
        hoursRemaining: Math.max(0, Math.round(hoursRemaining)),
        percentage: Math.min(100, (hoursPassed / slaHours) * 100)
    };
};

export const downloadProofChain = (complaint) => {
    const data = {
        complaintId: complaint.id,
        citizen: complaint.citizenName,
        department: complaint.department,
        status: complaint.status,
        proofChain: complaint.proofChain,
        generatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `proof-chain-${complaint.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
};
