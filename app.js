const container = document.querySelector('.container')
const loader = document.querySelector('.loader-container')
const template = document.getElementById('elemts')
const emtyFactur = document.querySelector('.empty')
const desserContainer = document.querySelector('.desserContainer')
const btnConfirm = document.querySelector('button.confirm')
const overlay = document.querySelector('.overlay')
const popupSection = document.querySelector('.sec')
let numberDesert = 0;
let totalPrice = 0;
document.querySelector('.numberDesert').innerHTML = numberDesert
/** @type {Objet[]}  */
let pannier = [];
/**
 * @param {Array<{image: {desktop: string, mobile: string, tablet: string, thumbnail: string}, name: string, category: string , price: number}>} datas
 */
function displayData(datas){
    for(let data of datas){
        let number = 0
        const div2 = document.createElement('div')
        div2.setAttribute('class', 'dessert')
        div2.innerHTML = `<div class = "">
                            <div class = "card rounded-xl">
                                <img src="${data.image.desktop}" alt="${data.name}" class= "rounded-xl"/>
                                <button class ='flex gap-2 rounded-2xl px-4 py-1 add-to-card'><img src="./assets/images/icon-add-to-cart.svg" alt=""/>Add to card</button>
                                <button class =' more_dessert px-4 py-1 rounded-2xl'><span class='calcul data-name="${data.name}" p-1 border rounded-full  flex items-center justify-center decrement'><img src="./assets/images/icon-decrement-quantity.svg"/></span><span class ='number'>${number}</span><span class='calcul p-1 border rounded-full flex items-center justify-center increment'><img src='./assets/images/icon-increment-quantity.svg'/></span></button>
                            </div>
                            <div class = 'py-5'>
                                <span class="font-normal text-xs category">${data.category}</span>
                                <h4>${data.name}</h4>
                                <span class='font-semibold text-md price'>$<span>${data.price.toFixed(2)}</span></span>
                            </div>
                        </div>`
        container.appendChild(div2)
    }
    document.querySelectorAll('.add-to-card').forEach(btn =>{
        btn.addEventListener('click', (e)=>{
            btn.parentElement.classList.add('active')
            const suivant = e.currentTarget.nextElementSibling
            numberDesert += 1
            mettreAjourLeNumbreDeDessert(numberDesert)
            emtyFactur.style.display = 'none'
            desserContainer.style.display ='flex'
            e.currentTarget.style.display = 'none'
            suivant.style.display = 'flex'
            suivant.firstElementChild.nextElementSibling.textContent =  suivant.firstElementChild.nextElementSibling.textContent*1 +1
            const dessert ={
                name: btn.parentElement.nextElementSibling.firstElementChild.nextElementSibling.textContent,
                prix: btn.parentElement.nextElementSibling.lastElementChild.lastChild.textContent*1 ,
                number: btn.nextElementSibling.firstElementChild.nextElementSibling.textContent*1,
                image: btn.previousElementSibling.getAttribute('src')
            }
            pannier.push(dessert)
            ajouterNewDessert(dessert);
            TotalPrice()
            
        })
    })

    document.querySelectorAll('.increment').forEach(spanPlus =>{
        spanPlus.addEventListener('click', e=>{
            const parentVoisin = spanPlus.parentElement.parentElement.nextElementSibling
            const name = parentVoisin.firstElementChild.nextElementSibling.textContent
            let itselNumber = spanPlus.previousElementSibling.textContent*1
            spanPlus.previousElementSibling.textContent = itselNumber + 1,
            numberDesert +=1;
            mettreAjourLeNumbreDeDessert(numberDesert)
            const panierCopie = [... pannier]
            pannier = pannier.map(dessert =>{
                if(dessert.name === name){
                    return {...dessert, number: dessert.number + 1}
                }
                return dessert
            })
            document.querySelector('.dessertInfo').innerHTML = '';
            for(let dessert of pannier){
                ajouterNewDessert(dessert)
            }
            TotalPrice();

        })
    })

    document.querySelectorAll('.decrement').forEach(spanMoin =>{
        spanMoin.addEventListener('click', e=>{
            const PanierCopie = [... pannier]
            let itselNumber = spanMoin.nextElementSibling.textContent*1;
            let name = spanMoin.parentElement.parentElement.nextElementSibling.firstElementChild.nextElementSibling.textContent
            console.log(name)
            if(numberDesert>=1 && itselNumber>=1){
                numberDesert -= 1;
                mettreAjourLeNumbreDeDessert(numberDesert);
                spanMoin.nextElementSibling.textContent = itselNumber - 1
            }

            if(numberDesert == 0){
                emtyFactur.style.display = 'flex'
                desserContainer.style.display = 'none'
            }
            
            if(itselNumber <= 1){
                spanMoin.parentElement.parentElement.classList.remove('active')
                spanMoin.parentElement.style.display ='none'
                spanMoin.parentElement.previousElementSibling.style.display ='flex'
                console.log(PanierCopie)
                const newPanier = PanierCopie.filter(dessert => dessert.name !== name);
                pannier = newPanier;
                document.querySelector('.dessertInfo').innerHTML = '';
                for(let dessert of pannier){
                    ajouterNewDessert(dessert)
                }
            }
            pannier = pannier.map(dessert =>{
                if(dessert.name === name){
                    return {...dessert, number: dessert.number - 1}
                }
                return dessert
            })
            document.querySelector('.dessertInfo').innerHTML = '';
            for(let dessert of pannier){
                ajouterNewDessert(dessert)
            }
            TotalPrice()
        })
    })

}
async function fetchs(){
    try{
        const reponse = await fetch('data.json', {
            method: "GET",
            headers:{
                "accept" : "application/json",
                "content-type" : "application/json"
            }
        });

        if(!reponse.ok){
            throw new Error("Impossible de contacter le serveur");
        }
        /** @type {Objet[]} */
        const datas = await reponse.json();
        loader.style.display = 'none'
        displayData(datas)
    } catch(e){
        document.querySelector('body').innerHTML = e.message
    }
}

/**
 *@param {{name: String, prix: number, number: number}} dessert  
*/
function ajouterNewDessert(dessert){
    const div = document.createElement('div')
    div.setAttribute('class', 'flex justify-between w-full items-center dessertFacture')
    div.innerHTML = 
            `<div class = " flex flex-col">
                <span class= "text-sm">${dessert.name}</span>
                <div class ="flex gap-1">
                    <span class ="numberDessert text-sm font-semibold" data-name = '${dessert.name}'>${dessert.number}x</span>
                    <span class ='text-sm font-normal'>@ $${dessert.prix.toFixed(2)}</span>
                    <span class='text-sm font-medium'>$${(dessert.number * dessert.prix).toFixed(2)}</span>
                </div>
            </div>
            <button class='crossBtn flex items-center justify-center rounded-full'><img src="./assets/images/icon-remove-item.svg"/></button>
        `
    document.querySelector('.dessertInfo').append(div)
}
btnConfirm.addEventListener('click', e=>{
    overlay.style.display='flex';
    console.log(pannier)
    if (!pannier || pannier.length === 0) {
        popupSection.innerHTML = '<p>Votre panier est vide.</p>';
        return;
    }else{
        const div2 = document.createElement('div')
        div2.innerHTML = `Order Total <span class="font-bold text-lg">$${totalPrice.toFixed(2)}</span>`
        div2.setAttribute('class', 'w-full flex justify-between items-center p-4')
        for(let dessert of pannier){
            const div = document.createElement('div')
            div.setAttribute('class', 'w-full flex justify-between  p-2 items-center border-b-1 border-rose-100')
            div.innerHTML = `
                <div class='flex gap-2'>
                    <span class='w-15 h-15 flex items-center justify-center'><img class=' rounded-sm' src='${dessert.image}'/></span>
                    <div class ='flex flex-col p-2'>
                        <span class="font-medium text-sm">${dessert.name}</span>
                        <div class='flex gap-3'>
                            <span>${dessert.number}x</span><span>@ $${dessert.prix}</span>
                        </div>
                    </div>
                </div>
                <span class="font-medium text-sm">$${(dessert.prix*dessert.number).toFixed(2)}</span>
    
            `
            popupSection.appendChild(div)
        }
        popupSection.appendChild(div2)
        

    }
})

function TotalPrice(){
    totalPrice = pannier.reduce((acc, item)=>{
        return acc + (item.prix * item.number)
    }, 0)
    document.querySelector('.prixTotal').textContent = `$${totalPrice.toFixed(2)}`
}
/**
 * @param {number} newNumber 
*/
function mettreAjourLeNumbreDeDessert(newNumber){
    document.querySelector('.numberDesert').innerHTML = numberDesert
}
setTimeout(()=>{
    fetchs()
}, 4000)
