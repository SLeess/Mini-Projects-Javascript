interface Item {
    id: number;
    name: string;
    calouries: number;
}

interface ListProps{
    items?: Item[],
    category?: string,
}

function List({items = [], category="none"}: ListProps) {    
    // 4. (BOA PRÁTICA) Crie uma cópia do array antes de ordenar para não modificar a prop original

    let listItems;
    if(items.length == 0){
        listItems = <p>Nenhum item foi passado na lista</p>
    }

    else{
        //ordenação de itens
        listItems = [...items].sort(
            // (a, b) => a.name.localeCompare(b.name)
            (a, b) => a.calouries - b.calouries
        )
        //* filtros para validação
        .filter((item) => item.calouries < 100)
        
        //mapeamento para outro tipo de conteúdo
        .map((item) => <li key={item.id}>
            {item.name}:&nbsp;
            <b>{item.calouries}</b>
        </li>);

    }

    return (
        <>
            <h3 className="list-category">{category}</h3>
            <ol className="list-items">
                {listItems}
            </ol>
        </>
    );
}
export default List;