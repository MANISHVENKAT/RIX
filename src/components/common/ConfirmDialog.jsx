<AlertDialog Content

className="border-rix-line bg-rix-panel">

<AlertDialogHeader>

<AlertDialog Title className="font-heading

text-rix-ink">{title} </AlertDialog Title>

<AlertDialog Description

className="text-[13px] leading-relaxed

text-rix-muted">

{description}

</AlertDialog Description>

</AlertDialogHeader>

<AlertDialog Footer>

<AlertDialogCancel

className="border-rix-line bg-transparent

text-rix-silver hover:bg-white/[0.06]

hover:text-rix-ink">

Cancel

</AlertDialogCancel>

<AlertDialogAction

onClick={onConfirm}

className="bg-rix-red text-white

hover:bg-rix-red/90"

{confirmLabel}

</AlertDialogAction>

</AlertDialog Footer>

</AlertDialogContent>

</AlertDialog>
);
}
