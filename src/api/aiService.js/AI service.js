export const aiError = (err) =>

err?.response?.data?.error || err?.message || "RIX Al did not respond. Check your connection and try again.";

export const fetchAssistantSnapshot = () => call({ action: "snapshot" });

export const fetchAssistantHistory = () =>

call({ action: "history" }); export const askAssistant = ({ question, language, voice }) => call({ action: "ask", question, language, voice });

export const grantConsent = (language) => call({ action: "consent", language });

export const setAssistantLanguage = (language) => call({ action: "language", language });

export const clearConversation = () => call({ action: "clear" });

export const checkPaymentRisk = (values) => call({ action: "fraudCheck", ...values });

export const fetchMyAlerts = () => call({ action: "alerts" });

export const appealAlert = (values) => call({ action: "appeal", ...values });

export const fetchSecurity Overview = () => call({ action: "security" });

export const reviewAlert = (values) => call({ action: "security Review", ...values });
