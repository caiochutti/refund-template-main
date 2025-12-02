//seleciona os elementos do formulario.
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

// seleciona os elementos da lista.
const expenseList = document.querySelector("ul")
const expenseTotal = document.querySelector("aside header h2 ")
const expenseQuantity = document.querySelector("aside header p span")


// Captura o evento de input para formatar o valor.
amount.oninput = () => {
    // obtem o valor atual do input e remove os caracteres nao numericos.
    let value = amount.value.replace(/\D/g, "")

    // Transformar o valor em centavos.
    value = Number(value) / 100

    // atualiza o valor do input.
    amount.value = formatCurrencyBRL(value)

    
}

function formatCurrencyBRL(value){
    // Formata o valor no padrao BRL (real brasileiro)
    value = value.toLocaleString("pt-BR", {
        style:"currency",
        currency:"BRL",
    })
    
     // retorna o valor formatado.
    return value
}

form.onsubmit = (event) => {
    event.preventDefault()

    const newExpense = {
        id: new Date().getTime(),
        expense: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        amount: amount.value,
        created_at: new Date(),
    }

    expenseAdd(newExpense)
}

// A diciona um novo item na lista.
function expenseAdd(newExpense){
    try{
        
        // Cria o elemento para adicionar o item (li) na lista (ul.)
        const expenseItem = document.createElement("li")
        expenseItem.classList.add("expense")
        
        // Cria o icone da categoria.
        const expenseIcon = document.createElement("img")
        expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`)
        expenseIcon.setAttribute("alt", newExpense.category_name)

        // Cria a info da despesa.
        const expenseInfo = document.createElement("div")
        expenseInfo.classList.add("expense-info")

        //Cria o nome da despesa.
        const expenseName = document.createElement("strong")
        expenseName.textContent = newExpense.expense

        // Cria a categoria da despesa.
        const expenseCategory = document.createElement("span")
        expenseCategory.textContent = newExpense.category_name

        // adiciona nome e categoria na div das informaçoes despesa.
        expenseInfo.append(expenseName, expenseCategory)

        // cria o valor da despesa.
        const expenseAmount = document.createElement("span")
        expenseAmount.classList.add("expense-amount")
        expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`

        // cria o icone de remover
        const removeIcon = document.createElement("img")
        removeIcon.classList.add("remove-icon")
        removeIcon.setAttribute("src", "img/remove.svg")
        removeIcon.setAttribute("alt", "remover")

        // Adiciona as informaçoes no item.
        expenseItem.append(expenseAmount, removeIcon, expenseIcon, expenseInfo)

        //Adiciona as informaçoes no item.
        expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon)

        // adiciona o item na lista.
        expenseList.append(expenseItem)

        // limpa o formulario .
        formclear()
        
       
        // Atualiza os totais.
        updateTotals()
      }  catch (error) {
          alert("Nao foi possivel atualizar a lista de despesas.")
          console.log(error)  
        }

    
}

// atualiza os totais.
function updateTotals(){
    try {
        // recupera todos os itens (li) da lista (ul).
        const items = expenseList.children
        
        // Atualiza a quantidade de itens da lista.
     expenseQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`

     // variavel para incrementar o total.
     let total = 0

     // percorre cada item (li) da lista (ul).
        for(let item = 0; item < items.length; item++){
            const itemAmount = items[item].querySelector(".expense-amount")
            
            // remove caracteres nao numericos e substitui a virgula pelo ponto.
            let value = itemAmount.textContent.replace(/[^\d,]/g, "" ).replace("," , ".")

            // converte o vaor para float.
            value = parseFloat(value)

            // Verifica se é um numero valido.
            if(isNaN(value)){
                return alert("Nao foi possivel calcular o total. o valor nao parece ser um numero")

            }

            //Incrementar o valor total.
            total += Number(value)
            

        }


    

     // Cria a span para adicionar o R$ formatado.
     const symbolBRL = document.createElement("small")
     symbolBRL.textContent = "R$"
     
     // Formata o valor e remove o R$ que sera exibido pela small com um estilo customizado.
     total = formatCurrencyBRL(total). toUpperCase().replace("R$", "")

     // limpa o conteudo do elemento.
     expenseTotal.innerHTML = ""

     //Adiciona o simbolo da moeda e o valor total formatado.
     expenseTotal.append(symbolBRL, total)

    }catch (error) {
         console.log(error)
        alert("nao foi possivel atualizar os totais")
    }
}

// evento que captura o clique na lista.
expenseList.addEventListener("click", function (event) {
    // verificar se o elemento clicado é o icone de remover.
    if (event.target.classList.contains("remove-icon")){
        // obtem a li pai do elemento clicado.
        const item = event.target.closest(".expense")

        //remove os item.
        item.remove()
    }

    //Atualiza os totais.
       updateTotals()
})

function formclear(){
    // limpa os inputs.
    expense.value = ""
    category.value = ""
    amount.value = ""

    //coloca o foco no imput de amount.
    expense.focus()
}

