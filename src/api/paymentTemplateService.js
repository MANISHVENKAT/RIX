const pageltems = (res) => (Array.isArray(res)? res: res?.items?? []);

export async function listPayment Templates() {

return pageltems( await base44.entities. Payment Template.list({ sort: "-last_used_at", limit: 50 }) } );

export const savePayment Template = (values, id) =>

id? base44.entities. Payment Template.update(id, values): base44.entities. Payment Template.create(values);

export const delete Payment Template = (id) => base44.entities. Payment Template.delete(id);

/** Remember that a bill was paid, so the most used ones float to the top. */

export const mark Template Used = (template) => base44.entities.Payment Te mplate.update(template.id, {

use_count: (Number(template.use_count) || 0) + 1,

last_used_at: new Date().tolSOString(), });
