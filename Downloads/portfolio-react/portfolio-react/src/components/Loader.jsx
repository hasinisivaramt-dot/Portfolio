import { useEffect, useState } from 'react'

export default function Loader() {
  const [fill, setFill] = useState(0)
  const [hide, setHide] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setFill(100), 60)
    const t2 = setTimeout(() => setHide(true), 700)
    const t3 = setTimeout(() => setGone(true), 1300)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  if (gone) return null

  return (
    <div className={`loader ${hide ? 'hide' : ''}`}>
      <div className="loader-mark"><span>H</span><span>S</span></div>
      <div className="loader-bar"><div className="loader-fill" style={{ width: `${fill}%` }} /></div>
    </div>
  )
}
