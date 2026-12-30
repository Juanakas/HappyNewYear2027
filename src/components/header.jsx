import matrixImage from '../assets/matrix.png'
import '../App.css'

const Header = () => {
return (
  <>
    <div className="header-container">
      <img src={matrixImage} alt="Matrix" className='matrix-bg'/>
      <div className="header-text">
        <h3 className='header-title'>CICLO FORMATIVO DE GRADO SUPERIOR EN DESARROLLO DE APLICACIONES WEB ONLINE</h3>
        <p className='header-subtitle'>26/27-1DAW-S Lenguajes de Marcas y Sistemas de gestión de Información</p>
      </div>
    </div>
  </>
)
}
export default Header;