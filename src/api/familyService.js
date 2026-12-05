export const join Family = (values) => call({ action: "join", ...values });

export const approve Member = (member_id) = > call({ action: "approve", member_id });

export const decline Member = (member_id) => call({ action: "decline", member_id });

export const leaveFamily = () => call({ action: "leave" });

export const saveRules = (values) => call({ action: "saveRules", ...values });

export const setFreeze = (teen_user_id, frozen) => call({ action: "freeze", teen_user_id, frozen });

export const addMoney = (values) => call({ action: "addMoney", ...values });

export const saveAllowance = (values) => call({ action: "saveAllowance", ...values }); export const requestMoney = (values) =>

call({ action: "requestMoney", ...values }); export const decideRequest = (values) => call({ action: "decideRequest", ...values });

export const checkPocketSpend = (values) => call({ action: "checkSpend", ...values });

export const recordSpend = (values) => call({ action: "spend", ...values });

export const createPocketGoal = (values) => call({ action: "createGoal", ...values });

export const moveToGoal = (values) => call({ action: "moveToGoal", ...values });

export const mark NotificationsRead = () => call({ action: "markRead" });
