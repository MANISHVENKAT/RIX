axisLine ={false}

tickLine={false}

interval="preserve Start End"

minTickGap={16}

/>

<YAxis

tick={{ fill: "#8E8E94", fontSize: 10.5}}

axisLine = {false}

tickLine={false}

width={54}

tickFormatter={(v) => formatMoney (v * 100,

currency, { decimals: false })}

/>

<Tooltip content={<Tooltip Box

currency={currency} />} cursor={{ stroke:

"rgba(192,192,192,0.2)" }} />

<Area

type="monotone"

dataKey={name}

stroke={color}

strokeWidth = {1.8}

fill={`url(#${id}) `}

dot={false}

activeDot = {{ r: 3, stroke Width: 0 }}

/>

</AreaChart>

</ResponsiveContainer>

</div>

);

}
