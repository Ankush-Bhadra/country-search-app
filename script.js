let serach=document.querySelector('#search')
let btn=document.querySelector('#btn')
let result=document.querySelector('#result')



function getcountryData(username){
    return fetch(`https://restcountries.com/v3.1/name/${username}?fullText=true`).then((raw)=>{
        if(!raw.ok) throw new Error('not found')
            return raw.json()
    })
}
function decorateCountryData(de){
    let data = `<div class="left">
            <img
            src="${de[0].flags.png}"
            alt="flag"
            >
            <h2>
                ${de[0].name.common}
            </h2>
            <a href="${de[0].maps.googleMaps}">
                Open Map
            </a>
        </div>
        <div class="right">
            <h1>
                ${de[0].name.common}
            </h1>
            <h3>
                Capital:
                ${de[0].capital[0]}
            </h3>
            <h3>
                Population:
                ${de[0].population}
            </h3>
            <h3>
                Region:
                ${de[0].region}
            </h3>
            <h3>

                 Currency:

                        ${Object.values(
                            de[0].currencies
                        )[0].name}

                        ${Object.values(
                            de[0].currencies
                        )[0].symbol}

            </h3>
            <h3>

                Languages:
                ${Object.values(de[0].languages).join(',')}
            </h3>
        </div>`
    console.log(de[0].flags.png)
    console.log(de[0].name.common)
    console.log(de[0].capital[0])
    console.log(de[0].population)
    console.log(de[0].region)
   
    console.log(
        Object.values(de[0].languages).join(',')
    )
    console.log(de[0].maps.googleMaps)
    result.innerHTML=data

}

btn.addEventListener('click',()=>{
    let input = serach.value.trim()
    if(input.length>0){
        getcountryData(input).then((data)=>{
            decorateCountryData(data)
        })
    }else{
        alert('404 not found')
    }
})