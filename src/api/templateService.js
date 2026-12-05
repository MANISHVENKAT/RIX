import { base44 } from "@/api/base44Client";

const pageltems = (res) => (Array.isArray(res)?

res: res?.items?? []);

export async function list Templates() {

const res = await

base44.entities. Transaction Template.list({

sort: "created_date",

limit: 100,

});

} return pageltems(res);

export const createTemplate = (values) => base44. entities.Transaction Template.create(values); export const update Template = (id, values) => base44.entities. Transaction Template.update(id,

values);

export const delete Template = (id) => base44.entities. Transaction Template.delete(id);

/** Message shown when a saved template no longer matches an existing category. */

export const template NeedsCategory = (template,

category Map) =>

!template?.category || !

category Map?.has(template.category);
