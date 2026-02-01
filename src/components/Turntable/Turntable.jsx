import VinylDisc from './VinylDisc'
import ToneArm from './ToneArm'
import './Turntable.css'

export default function Turntable() {
  return (
    <div className="turntable">
      <div className="turntable-body">
        <div className="platter">
          <VinylDisc />
        </div>
        <ToneArm />
        <div className="turntable-decoration top-left"></div>
        <div className="turntable-decoration top-right"></div>
        <div className="turntable-decoration bottom-left"></div>
        <div className="turntable-decoration bottom-right"></div>
      </div>
    </div>
  )
}
