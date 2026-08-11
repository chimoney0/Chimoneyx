import React, {useEffect, useState} from 'react'

type JokeResponseSingle = {
  category: string
  type: 'single'
  joke: string
  flags: Record<string, boolean>
  id: number
  safe: boolean
  lang: string
}

type JokeResponseTwopart = {
  category: string
  type: 'twopart'
  setup: string
  delivery: string
  flags: Record<string, boolean>
  id: number
  safe: boolean
  lang: string
}

type JokeResponse = JokeResponseSingle | JokeResponseTwopart

export default function JokeWidget(){
  const [joke, setJoke] = useState<JokeResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchJoke = async ()=>{
    setLoading(true)
    setError(null)
    try{
      const res = await fetch('https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,sexist,explicit')
      if(!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json() as JokeResponse
      setJoke(data)
    }catch(err:any){
      setError(err.message || 'Failed to fetch joke')
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{
    fetchJoke()
  },[])

  return (
    <div className="p-4 bg-[var(--cm-panel)] border border-[var(--cm-panel-border)] rounded shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-semibold">Random Joke</div>
        <div className="flex gap-2">
          <button onClick={fetchJoke} className="text-xs px-2 py-1 bg-transparent border border-[var(--cm-panel-border)] rounded">New</button>
        </div>
      </div>

      {loading && <div className="text-sm text-slate-400">Loading...</div>}
      {error && <div className="text-sm text-red-400">Error: {error}</div>}

      {joke && (
        <div className="text-sm leading-relaxed">
          {joke.type === 'single' ? (
            <div>{(joke as JokeResponseSingle).joke}</div>
          ) : (
            <div>
              <div className="font-medium">{(joke as JokeResponseTwopart).setup}</div>
              <div className="mt-2">{(joke as JokeResponseTwopart).delivery}</div>
            </div>
          )}
        </div>
      )}

      <div className="mt-3 text-xs text-slate-400">Source: JokeAPI (https://v2.jokeapi.dev)</div>
    </div>
  )
}
