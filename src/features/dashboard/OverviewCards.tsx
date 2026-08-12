import React from 'react'

function StatCard({title,value,delta}:{title:string,value:string,delta?:string}){
  return (
    <div className="p-4 cm-panel rounded-lg">
      <div className="text-xs text-slate-400">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
      {delta && <div className="text-xs text-slate-400 mt-1">{delta}</div>}
    </div>
  )
}

export default function OverviewCards(){
  return (
    <div className="grid grid-cols-3 gap-4">
      <StatCard title="Total Equity" value="$12,345.67" delta="+0.8% Today" />
      <StatCard title="Available Balance" value="$8,123.45" />
      <StatCard title="Unrealized P&L" value="$-123.45" delta="-0.9%" />
    </div>
  )
}
