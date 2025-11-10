import estilos from './CampoDeBusca.module.css'
import Lupa from '../../assets/lupa.png'

export default function CampoDeBuscas({ textoDigitado, setTextoDigitado }) {
    return (
        <div className={estilos.conteinerCampoDeBuscas}>
            <img src={Lupa} alt="Ícone de Lupa" className={estilos.icone} />
            <input
                type="text"
                placeholder="Pesquise aqui um dos pratos do nosso cardápio"
                value={textoDigitado}
                onChange={(e) => setTextoDigitado(e.target.value)}
            />
        </div>
    )
}
