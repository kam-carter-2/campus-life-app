import { createContext,useContext,useMemo,useState } from 'react';
const AppContext=createContext(null);
export function AppProvider({children}){const [saved,setSaved]=useState([]);
 const toggleSaved=(id)=>setSaved(current=>current.includes(id)?current.filter(x=>x!==id):[...current,id]);
 const value=useMemo(()=>({saved,toggleSaved}),[saved]);
 return <AppContext.Provider value={value}>{children}</AppContext.Provider>}
export function useApp(){const value=useContext(AppContext);if(!value)throw new Error('useApp must be used inside AppProvider');return value;}