import BotaoCategoria from '../BotaoCategorias/BotaoCategorias';
import estilos from './Categorias.module.css';

export default function Categorias({ dados }) {

    if (!dados || dados.length === 0) {
        return null;
    }

    return (
        <div className={estilos.containerCategorias}>
            {dados.map((item) => (
                <BotaoCategoria
                    key={item.id}
                    iconeSrc={item.iconeSrc}
                    iconeAlt={item.iconeAlt}
                    texto={item.texto}
                />
            ))}
        </div>
    );
}