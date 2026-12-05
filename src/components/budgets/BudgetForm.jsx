<Field label="Monthly limit"

htmlFor="budget-amount" error={error}>

<input

id="budget-amount"

inputMode = "decimal"

value={amount}

onChange={(e) =>

setAmount(e.target.value)}

placeholder="10000"

className="rix-input num"

/>

</Field>

<div className = "flex justify-end gap-2">

<button type="button"

className={ghostBtn} onClick={() =>

on OpenChange(false)}>

Cancel

</button>

<button type="submit"

className={primaryBtn} disabled = {saving}>

{saving? "Saving...": "Save budget"}

</button>

</div>

</form>

</DialogContent>

</Dialog>

);
}
