const dropdown = document.querySelector('.dropdown1')
const hoverObject = document.querySelectorAll('.hover-navbar')

hoverObject.forEach((object)=>{
    object.addEventListener('mouseenter',()=>{
        dropdown.classList.add('show-object')
    object.addEventListener('mouseleave',()=>{
        dropdown.classList.remove('show-object')
    })
})
})