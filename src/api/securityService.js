call({ action: "events", limit });

export const fetch SecurityAlerts = () => call({ action: "alerts" });

export const resolveSecurityAlert = (values) => call({ action: "alertAction", ...values });

export const fetchDevices = () => call({ action: "devices" });

export const revokeDevice = (values) => call({ action: "revoke Device", ...values });

export const fetchSessions = () => call({ action: "sessions" });

export const revokeSession = (values) => call({ action: "revoke Session", ...values });

export const revoke Other Sessions = (values) => call({ action: "revoke Others", ...values });

export const submit Fraud Report = (values) => call({ action: "submitReport", ...values });

export const fetch Fraud Reports = () => call({ action: "reports" });

export const saveSecurity Settings = (values) => call({ action: "saveSettings", ...values });

export const exportMyData = () => call({ action: "export" });

export const deleteMyData = (confirm) => call({ action: "deleteData", confirm });
