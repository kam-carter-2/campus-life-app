import {useEffect,useState} from 'react';
export default function Weather(){const [state,setState]=useState({loading:true,error:'',data:null});
 useEffect(()=>{let active=true;fetch('https://api.open-meteo.com/v1/forecast?latitude=34.3668&longitude=-89.5192&current=temperature_2m,apparent_temperature,weather_code&temperature_unit=fahrenheit')
 .then(r=>{if(!r.ok)throw new Error('Weather service is unavailable');return r.json()})
 .then(data=>active&&setState({loading:false,error:'',data})).catch(()=>active&&setState({loading:false,error:'Weather is temporarily unavailable.',data:null}));
 return()=>{active=false}},[]);
 if(state.loading)return <section className="weather">Loading local weather…</section>;
 if(state.error)return <section className="weather">{state.error}</section>;
 return <section className="weather"><div><span className="eyebrow">OXFORD AREA WEATHER</span><h2>{Math.round(state.data.current.temperature_2m)}°F</h2><p>Feels like {Math.round(state.data.current.apparent_temperature)}°F</p></div><span className="weather-icon">☀</span></section>}