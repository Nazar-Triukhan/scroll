const listRef = document.querySelector('.list')
const divRef = document.querySelector('.look-element')

let curentPage = 1
const limit = 15

function getImgAPI(curentPage) {
    return fetch(`https://pixabay.com/api/?key=55914722-15bc7f8b19294807aa7335c95&q=yellow+flowers&image_type=photo&page=${curentPage}&per_page=${limit}`)
        .then(res => res.json())
}



function createImg(arr) {
    const img = arr.map(({ largeImageURL, tags }) => {
        return `<img src="${largeImageURL}" alt="${tags}">`
    }).join('')

    listRef.insertAdjacentHTML('beforeend', img ) 
}

function loadImg() {
    getImgAPI(curentPage).then(res => createImg(res.hits))
}

loadImg()



const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting){
            curentPage++
            loadImg()
            console.log(entry.target)
        }
    })
},{
    rootMargin: '200px'
})

observer.observe(divRef)