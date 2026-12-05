<XAxis

dataKey="label"

tick={{ fill: "#8E8E94", fontSize: 10.5}}

axisLine ={false}

tickLine={false}

interval = "preserveStartEnd"

minTickGap={12}

/>

<YAxis

tick={{ fill: "#8E8E94", fontSize: 10.5}}

axisLine = {false}

tickLine={false}

width={54}

tickFormatter={(v) => formatMoney (v * 100,

currency, { decimals: false })}

/>

<Tooltip

content={<Tooltip Box currency={currency} /

>}

cursor={{ fill: "rgba(255,255,255,0.035)" }}

/>

<Bar dataKey="Income" fill="#4E50DE"

radius={[4, 4, 0, 0]} maxBarSize={16} />

<Bar dataKey="Expenses" fill="#F32E35"

radius={[4, 4, 0, 0]} maxBarSize={16} />

</BarChart>

</ResponsiveContainer>

</div>
);
}
