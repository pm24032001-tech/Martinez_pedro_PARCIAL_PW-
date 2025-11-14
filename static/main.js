// IntersectionObserver para animar posts al hacer scroll
document.addEventListener('DOMContentLoaded', function(){
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible')
      }
    })
  }, {threshold:0.15})

  document.querySelectorAll('.card').forEach(el=>observer.observe(el))

  // Botón que cambia color y tamaño al hacer click
  document.querySelectorAll('.btn-click-change').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      btn.classList.toggle('clicked')
    })
  })

  // Rotating text - allow speed change demo
  const rot = document.querySelector('.rotating-text')
  if(rot){
    rot.addEventListener('dblclick', ()=>{
      rot.classList.toggle('fast')
      rot.classList.toggle('slow')
    })
  }
})
