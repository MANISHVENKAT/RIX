shadow-[0_8px_28px_-14px_rgba(243,46,53,0.9)]

disabled:opacity-40"

>

aria-label="Send question"

{busy? <Loader2 className="h-4 w-4

animate-spin" aria-hidden="true" />: <ArrowUp className="h-4 w-4" aria-hidden="true" />}

</button>

)}

</form>

{(listening || interim || voiceError) && (

<p className={cn("mt-2 text-[10.5px]

leading-snug", voiceError? "text-rix-red":

"text-rix-muted")} role={voiceError? "alert":

undefined}>

{voiceError || (interim? '"${interim}"`:

"Listening - speak your question, then pause.")}

</p>

)}

{!voiceSupported && (

<p className="mt-2 text-[10.5px]

leading-snug text-rix-muted">

This browser can't take voice input. Chrome, Edge and Android do typing works everywhere.

</p>

</div>

)}); }
