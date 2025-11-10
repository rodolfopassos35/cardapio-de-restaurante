
import estilos from './botao.module.css';

export default function BotaoCategoria({ iconeSrc, iconeAlt, texto, onClick, ativo }) {
    return (
        <button
            className={`${estilos.botaoCategoria} ${ativo ? estilos.ativo : ""}`}
            onClick={onClick}
        >
            {iconeSrc && <img src={iconeSrc} alt={iconeAlt} className={estilos.icone} />}
            <span>{texto}</span>
        </button>
    );
}

