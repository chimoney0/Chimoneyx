import React from 'react'
import Sidebar from '../../components/Sidebar'
import TopNav from '../../components/TopNav'
import JokeWidget from '../jokes/JokeWidget'
import WeatherDashboard from '../weather/WeatherDashboard'
import OverviewCards from './OverviewCards'
import HeaderUserMenu from '../../components/HeaderUserMenu'

export default function DashboardShell(){
  return (
    <div className="flex bg-[var(--cm-bg)] text-white min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <HeaderUserMenu />
        <main className="p-6">
          <section className="mb-6">
            <OverviewCards />
          </section>

          <section className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded">Positions / Orders (placeholder)</div>
            <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded">Recent trades (placeholder)</div>
            <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded">Analytics placeholder</div>
          </section>

          <section className="grid grid-cols-3 gap-4 mt-6">
            <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded">Analytics / Charts (placeholder)</div>
            <JokeWidget />
            <WeatherDashboard />
          </section>
        </main>
      </div>
    </div>
  )
}
