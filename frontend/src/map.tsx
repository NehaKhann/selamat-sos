import { Circle, CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import type { Case } from './api'
export default function CaseMap({record}:{record:Case}){
 const {latitude,longitude,accuracy_m}=record.report
 if(latitude==null||longitude==null)return <p className="muted">No coordinates were reported for this case.</p>
 const center:[number,number]=[latitude,longitude]
 const color=record.intelligence?.final_urgency==='red'?'#ef4444':'#14b8a6'
 return <div><MapContainer key={record.id} center={center} zoom={15} scrollWheelZoom={false} className="map">
  <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"/>
  {accuracy_m!=null&&<Circle center={center} radius={accuracy_m} pathOptions={{color,fillOpacity:.16}}/>}
  <CircleMarker center={center} radius={9} pathOptions={{color}}><Popup>{record.reference} · {record.report.category} · {record.intelligence?.final_urgency||'unknown'} · {accuracy_m==null?'Accuracy unknown':`±${accuracy_m} m`}</Popup></CircleMarker>
 </MapContainer><p className="muted">Reported point and estimated accuracy. Tile imagery requires a network connection.</p></div>
}
