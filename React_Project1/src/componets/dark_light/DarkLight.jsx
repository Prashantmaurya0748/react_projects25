import React from 'react'
import useLocalStorage from './useLocalStorage'

const DarkLight = () => {
    const [theme,setTheme] = useLocalStorage("theme","dark");

    let handleToggleTheme = () =>{
        setTheme(theme==='light' ? "dark" : "light");
    }
  return (
    <div className={theme==='light' ? "flex h-screen w-screen items-center justify-center bg-white" :  "flex h-screen w-screen items-center justify-center bg-black"}>
     <div className="flex flex-col items-center gap-3 text-center">
         <h1  className={theme==='dark' ? " text-white" :  " text-black"}>hello world !</h1>
      <button onClick={handleToggleTheme} className={theme==='dark' ? "bg-white text-black" : "bg-black text-white"}  > change Theme</button>
     </div>
    </div>
  )
}

export default DarkLight
