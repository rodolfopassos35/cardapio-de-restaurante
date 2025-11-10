import { useState } from "react"
import { produtos } from "../../data_produtos"
import CampoDeBuscas from "../CampoDeBusca"
import Card from "../Cards"
import BotaoCategoria from "../BotaoCategorias/BotaoCategorias"

import entradasIcone from "../../assets/entrada.png"
import massasIcone from "../../assets/massa.png"
import carnesIcone from "../../assets/carne.png"
import sobremesasIcone from "../../assets/sobremesa.png"
import bebidasIcone from "../../assets/bebidas.png"
import saladasIcone from "../../assets/salada.png"

import estilos from "./cardapio.module.css"

export default function Cardapio() {
    const [textoDigitado, setTextoDigitado] = useState("")
    const [categoriaSelecionada, setCategoriaSelecionada] = useState("")

    // Filtro combinado: texto + categoria
    const produtosFiltrados = produtos.filter((produto) => {
        const texto = textoDigitado.trim().toLowerCase()

        // Só aplica busca se tiver 3 ou mais caracteres
        const matchTexto =
            texto.length < 3 ||
            produto.nome.toLowerCase().includes(texto) ||
            produto.categoria.toLowerCase().includes(texto)

        const matchCategoria =
            categoriaSelecionada === "" || produto.categoria === categoriaSelecionada

        return matchTexto && matchCategoria
    })



    // Define classe extra se houver exatamente 5 itens
    const containerClass =
        produtosFiltrados.length === 5
            ? `${estilos.containerCards} ${estilos.cincoItens}`
            : estilos.containerCards

    return (
        <div className={estilos.cardapioContainer}>
            <h2 className={estilos.titulo}>Cardápio</h2>

            {/* Campo de busca */}
            <CampoDeBuscas
                textoDigitado={textoDigitado}
                setTextoDigitado={setTextoDigitado}
            />

            {/* Botões de categoria */}
            <div className={estilos.botoesCategorias}>
                <BotaoCategoria
                    iconeSrc={entradasIcone}
                    iconeAlt="Entradas"
                    texto="Entradas"
                    ativo={categoriaSelecionada === "Entradas"}
                    onClick={() => setCategoriaSelecionada("Entradas")}
                />
                <BotaoCategoria
                    iconeSrc={massasIcone}
                    iconeAlt="Massas"
                    texto="Massas"
                    ativo={categoriaSelecionada === "Massas"}
                    onClick={() => setCategoriaSelecionada("Massas")}
                />
                <BotaoCategoria
                    iconeSrc={carnesIcone}
                    iconeAlt="Carnes"
                    texto="Carnes"
                    ativo={categoriaSelecionada === "Carnes"}
                    onClick={() => setCategoriaSelecionada("Carnes")}
                />
                <BotaoCategoria
                    iconeSrc={sobremesasIcone}
                    iconeAlt="Sobremesas"
                    texto="Sobremesas"
                    ativo={categoriaSelecionada === "Sobremesas"}
                    onClick={() => setCategoriaSelecionada("Sobremesas")}
                />
                <BotaoCategoria
                    iconeSrc={bebidasIcone}
                    iconeAlt="Bebidas"
                    texto="Bebidas"
                    ativo={categoriaSelecionada === "Bebidas"}
                    onClick={() => setCategoriaSelecionada("Bebidas")}
                />
                <BotaoCategoria
                    iconeSrc={saladasIcone}
                    iconeAlt="Saladas"
                    texto="Saladas"
                    ativo={categoriaSelecionada === "Saladas"}
                    onClick={() => setCategoriaSelecionada("Saladas")}
                />
                <BotaoCategoria
                    iconeSrc={""}
                    iconeAlt="Todos"
                    texto="Todos"
                    ativo={categoriaSelecionada === ""}
                    onClick={() => setCategoriaSelecionada("")}
                />
            </div>

            {/* Lista de cards */}
            <div className={containerClass}>
                {produtosFiltrados.map((produto) => (
                    <Card key={produto.id} produto={produto} />
                ))}
            </div>
        </div>
    )
}

