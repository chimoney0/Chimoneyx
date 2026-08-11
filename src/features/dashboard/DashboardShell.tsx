import React from 'react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import JokeWidget from '../jokes/JokeWidget'

export default function DashboardShell(){
  return (
    <div className="flex bg-[var(--cm-bg)] text-white min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopNav />
        <main className="p-6">
          <section className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded">Equity / P&L cards (placeholder)</div>
            <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded">Positions / Orders (placeholder)</div>
            <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded">Recent trades (placeholder)</div>
          </section>

          <section className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded">Analytics / Charts (placeholder)</div>
            <JokeWidget />
          </section>
        </main>
      </div>
    </div>
  )
}
