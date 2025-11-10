import estilos from "./cards.module.css"

export default function Card({ produto }) {
    return (
        <div className={estilos.card}>
            <div className={estilos.imgCard}>
                <img
                    src={produto.imagem}
                    alt={produto.nome}
                    className={estilos.imagem}
                />
            </div>
            <div className={estilos.textoCard}>
                <h3>{produto.nome}</h3>
                <small className={estilos.categoriasCard}>{produto.categoria}</small>
                <p>{produto.descricao}</p>
                <span className={estilos.preco}>R$ {produto.preco.toFixed(2)}</span>
            </div>
        </div>
    )
}


