export const ROLES = Object.freeze({
  STATE_HEAD: "state_head",
  DISTRICT_HEAD: "district_head",
  BLOCK_HEAD: "block_head",
  OFFICER: "officer",
  WORKER: "worker",
  CITIZEN: "citizen"
});

export const STATUSES = Object.freeze({
  SUBMITTED: "SUBMITTED",
  ASSIGNED: "ASSIGNED",
  IN_PROGRESS: "IN_PROGRESS",
  WORK_DONE_BY_WORKER: "WORK_DONE_BY_WORKER",
  AWAITING_CITIZEN_VERIFICATION: "AWAITING_CITIZEN_VERIFICATION",
  CITIZEN_REJECTED: "CITIZEN_REJECTED",
  ESCALATED: "ESCALATED",
  CLOSED_BY_CITIZEN: "CLOSED_BY_CITIZEN"
});

export const DEPARTMENTS = Object.freeze([
  "Water",
  "Electricity",
  "Gas",
  "Roads",
  "Drainage",
  "Animal Control"
]);
