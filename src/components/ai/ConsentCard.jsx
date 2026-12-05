signed-in account. Another user's data is never in scope.

</li>

<li className = "flex gap-2">

<Lock className="mt-0.5 h-3.5 w-3.5

shrink-0 text-rix-silver" aria-hidden="true" />

Chat history is stored on your account and you can clear it at any time.

</li>

</ul>

<div className="mt-4 flex flex-wrap

items-center gap-2">

<button type="button"

className = {primaryBtn} onClick={onAllow}

disabled={busy}>

{busy? "Allowing...": "Allow access"}

</button>

<a href="/dashboard" className={ghostBtn}>

Not now

</a>

</div>

{error && (

<p className="mt-3 text-[11px] text-rix-red"

role="alert">

{error}

</p>

)}
</div>
}

);
