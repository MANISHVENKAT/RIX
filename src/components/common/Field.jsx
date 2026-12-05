export default function Field({ label, html For, error,

hint, children, className = "" }) {

return (

<div className={className}>

<label htmlFor={htmlFor} className="label-xs

mb-1.5 block">

{label}

</label>

{children}

{error? (

<p className="mt-1.5 text-[11px] text-rix-red"

role="alert">

{error}

</p>

):(

hint && <p className="mt-1.5 text-[11px]

text-rix-muted">{hint}</p>
)}

</div>
);
}
