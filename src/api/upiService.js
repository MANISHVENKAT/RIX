"unverified" }),

base44.entities. Upi Payment.count({ status: "failed" }), ]);

return { all, successful, pending, unverified, failed }; }

const call = async (payload) => {

const res = await base44.functions.invoke("upi Payments", payload); }; return res.data;

export const functionError = (err) =>

err?.response?.data?.error || err?.message || "The payment service did not respond.";

export const initiate Payment = (values) => call({ action: "initiate", ...values });

export const getPayment = (id) => call({ action: "get", id });

export const reportPaid = (id, upi_reference) => call({ action: "report", id, upi_reference });

export const confirm Payment = (id) => call({ action: "confirm", id });

export const failPayment = (id, reason) => call({ action: "fail", id, reason });

export const simulate Payment = (id, result) = > call({ action: "simulate", id, result });
