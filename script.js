const BASE_URL="https://strapi.kitek-pg.ru"
const API_URL=`${BASE_URL}/api/book-bvs?populate=*`
const API_TOKEN="70dea393791010246e7f190c5bb75834e469531988a886aa26a0a17b7fc4f6bc0163803fc5ca1745eaf316ec436643b2b21902e8d86054a375b6914cd2a4636979bd3108fda70291d56e27dc143570d7e99ba2d5dcf5cb9eee9bacb5844182f33a8aaced357e008b711d3752c1ac03ba1f09e5528cab49bd6dfcc5f6e49e17e0"
const statusEl=document.querySelector("#status")
const cardsEl=document.querySelector("#cards")
function createCard(item){
    const { title, author, description, isbn, pages, cover, yearPublication } = item;
    let imageUrl="https://via.placeholder.com/300x200?text=No+image";
    if (cover && cover.url){
        imageUrl='${BASE_URL}${cover.url}';
    }
    else if(typeof cover==='string' && cover){
        imageUrl=cover.startsWith('http') ? cover : '${BASE_URL}${cover}';
    }
    const formattedDate=yearPublication ? new Date(yearPublication).toDateString('ru-RU') : 'Дата не указана';
    return `
    <article class="card">
                    <img
                        class="card__image"
                        src="${imageUrl}"
                        alt="${title}" />
                    <div class="card__body">
                        <h2 class="card__title">${title}</h2>
                        <p class="card__author">${author}</p>
                        <p class="card__date">${formattedDate}</p>
                        <p class="card__text">${description}</p>
                        <div class="card__footer">
                            <span class="card__isbn">${isbn}</span>
                            <span class="card__isbn">${pages} страниц</span>
                        </div>
                    </div>
                </article>`
}
async function loadBook() {
    try {
        statusEl.textContent='Загрузка...'
         const res=await fetch(API_URL, {
        headers:{
            Authorization:`Bearer ${API_TOKEN}`
        }
    })
    if (!res.ok){
        throw new Error(`Ошибка запроса: ${res.status}`)
    }
    const data =await res.json()
    console.log(data)
    cardsEl.innerHTML=data.data.map(createCard).join('')
    statusEl.textContent=""
    } catch (error) {
        
        console.error(error)
        statusEl.textContent=`Не удалось загрузить  данные: ${error.message}`
        statusEl.classList.add('status--error')
    }
   
}
loadBook() 