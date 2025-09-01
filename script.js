let input=document.querySelector('#input')
let card=document.createElement('div')
let btn=document.querySelector('#btn')
let rezultat_container=document.querySelector('#rezultat_container')
async function getPokemon(name){
    try{
        card.id='card'
        let raspuns=await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
        let data=await raspuns.json()
        console.log(data)
        card.innerHTML=`<div class="id_container">
                        <p id ='id'>#${data.id}</p>
                    </div>
                    <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${data.id}.svg" alt=${data.name} class="img">
                    <h1 class="name">${data.name}</h1>`
    }
    catch(eroare){
        card.id='card1'
        card.innerHTML='Pokemonul nu a fost gasit'
    }
    rezultat_container.appendChild(card)
}
btn.addEventListener('click',()=>{
    let name=input.value
    if(!name)return
    getPokemon(name)
})
