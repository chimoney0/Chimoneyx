import React from 'react'
import Logo from '../../components/Logo'

export default function HeaderUserMenu(){
  return (
    <div className="flex items-center gap-3 px-4 h-14 border-b border-[var(--cm-panel-border)] bg-transparent">
      <div className="flex items-center gap-3">
        <Logo />
        <div className="text-sm font-semibold">CHIMONEY×</div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="text-xs text-slate-400 cm-mono">CONNECTED</div>
        <div className="w-8 h-8 rounded-full bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] flex items-center justify-center text-sm">C</div>
      </div>
    </div>
  )
}
