=>

call("payments", { action: "verify", id, ...extra });

export const fetch Online Payment = (id) => call("payments", { action: "status", id });

export const listOnline Payments = (payload = {}) => call("payments", { action: "history", ...payload });

export const fetch PaymentOps = () => call("paymentsAdmin", { action: "overview" });

export const savePayment Provider = (payload) => call("paymentsAdmin", { action: "saveProvider", ...payload });

export const savePaymentPolicy = (payload) => call("paymentsAdmin", { action: "savePolicy", ...payload });

export const reconcile Payments = () => call("paymentsAdmin", { action: "reconcile" });

export const refund Payment = (payload) => call("paymentsAdmin", { action: "refund", ...payload });

export const paymentError = (err) => err?.response?.data?.error || err?.message || "The payment service did not respond.";
