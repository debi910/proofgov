// 🔒 LOCKED CONSTANTS - DO NOT MODIFY
// These values are immutable and enforce system integrity

export const ROLES = {
    CITIZEN: 'citizen',
    STATE_HEAD: 'state_head',
    DISTRICT_HEAD: 'district_head',
    BLOCK_HEAD: 'block_head',
    OFFICER: 'officer',
    WORKER: 'worker'
};

export const STATUSES = {
    SUBMITTED: 'SUBMITTED',
    ASSIGNED: 'ASSIGNED',
    IN_PROGRESS: 'IN_PROGRESS',
    WORK_DONE_BY_WORKER: 'WORK_DONE_BY_WORKER',
    AWAITING_CITIZEN_VERIFICATION: 'AWAITING_CITIZEN_VERIFICATION',
    CITIZEN_REJECTED: 'CITIZEN_REJECTED',
    ESCALATED: 'ESCALATED',
    CLOSED_BY_CITIZEN: 'CLOSED_BY_CITIZEN'
};

export const DEPARTMENTS = [
    'Water',
    'Electricity',
    'Gas',
    'Roads',
    'Drainage',
    'Animal Control'
];

export const SLA_HOURS = 72;

export const STATUS_COLORS = {
    [STATUSES.SUBMITTED]: 'bg-blue-100 text-blue-800',
    [STATUSES.ASSIGNED]: 'bg-purple-100 text-purple-800',
    [STATUSES.IN_PROGRESS]: 'bg-yellow-100 text-yellow-800',
    [STATUSES.WORK_DONE_BY_WORKER]: 'bg-cyan-100 text-cyan-800',
    [STATUSES.AWAITING_CITIZEN_VERIFICATION]: 'bg-indigo-100 text-indigo-800',
    [STATUSES.CITIZEN_REJECTED]: 'bg-red-100 text-red-800',
    [STATUSES.ESCALATED]: 'bg-red-200 text-red-900 font-bold',
    [STATUSES.CLOSED_BY_CITIZEN]: 'bg-green-100 text-green-800'
};

export const ROLE_LABELS = {
    [ROLES.CITIZEN]: 'Citizen',
    [ROLES.STATE_HEAD]: 'State Head',
    [ROLES.DISTRICT_HEAD]: 'District Head',
    [ROLES.BLOCK_HEAD]: 'Block Head',
    [ROLES.OFFICER]: 'Officer',
    [ROLES.WORKER]: 'Worker'
};

// Security Rules
export const CLOSURE_RULES = {
    ONLY_CITIZEN_CAN_CLOSE: true,
    OTP_REQUIRED: true,
    NO_ADMIN_OVERRIDE: true
};

export const EVIDENCE_RULES = {
    BEFORE_IMAGES_REQUIRED: true,
    AFTER_IMAGES_REQUIRED: true,
    APPEND_ONLY: true,
    NO_DELETE: true
};

// 🧪 DUMMY LOGIN CREDENTIALS FOR TESTING
export const DUMMY_CREDENTIALS = {
    CITIZEN: {
        phone: '9876543210',
        otp: '123456'
    },
    BLOCK_HEAD: {
        phone: '9000000003',
        otp: '123456'
    },
    OFFICER: {
        phone: '9000000004',
        otp: '123456'
    },
    WORKER: {
        phone: '9000000006',
        otp: '123456'
    }
};
