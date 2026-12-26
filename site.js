const menu = document.querySelector('.menu')
const nav = document.querySelector('nav')
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('shown',open)
}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('shown')))
document.addEventListener('click',e=>{if(!menu.contains(e.target)) setMenu(false)})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('shown')){ setMenu(false); menu.focus() }
})
document.addEventListener('focusin',e=>{if(!e.target.closest('header')) setMenu(false)})

const groups = [
  ['Витамины и БАДы',[
    ['Омега-3 XXL','Капсулы с концентратом рыбьего жира из глубоководных морских рыб и витамином Е.',501605],
    ['Витамин D3','Жидкая форма витамина D₃ на основе МСТ-масла из серии Essential Vitamins.',501597]
  ]],
  ['Уход за кожей',[
    ['Сыворотка с гиалуроновой кислотой','Для увлажнения кожи лица. В составе гиалуроновые кислоты разной молекулярной массы, пребиотики и витамин С.',420841],
    ['Матирующий флюид','Лёгкая текстура для кожи, склонной к жирному блеску. В формуле цинк, пре- и пробиотики.',422449]
  ]],
  ['Спортивное питание',[
    ['Whey Plus 80 «Клубника»','Молочная смесь для протеинового коктейля с ягодным вкусом. Упаковка 480 г.',501390],
    ['Whey Plus 80 «Капучино»','Коктейль из той же линейки Keforma с кофейным вкусом. В одной порции 24 г белка.',501455]
  ]],
  ['Парфюмерия',[
    ['Pink Rose & Sea Salt','Свежий цветочный аромат. Майская роза и морская соль сочетаются с красными фруктами, мускусом и кедром.',424146],
    ['Red Rose & Oud','Более насыщенный вариант из коллекции «Роза». К тёмной розе добавляются пачули, кожа и уд.',424150]
  ]]
]
const dialog = document.querySelector('dialog')
const content = document.querySelector('#content')
function show(title,html){
  content.innerHTML='<h2 id="dialogTitle">'+title+'</h2>'+html
  dialog.showModal()
  dialog.scrollTop=0
}
document.querySelectorAll('[data-topic]').forEach(tile=>{
  tile.setAttribute('aria-haspopup','dialog')
  tile.addEventListener('click',()=>{
    const [title,products] = groups[tile.dataset.topic]
    const items=products.map(([name,info,id])=>
      '<article><h3>'+name+'</h3><p>'+info+'</p><a target="_blank" rel="noopener" href="https://ru.siberianhealth.com/ru/shop/catalog/product/'+id+'/?referral=2662541124" aria-label="'+name+' — открыть в магазине">Посмотреть в магазине</a></article>').join('')
    const note=tile.dataset.topic==='0'?'БАДы не являются лекарственными средствами. Перед применением проконсультируйтесь со специалистом.':'Цены и наличие смотрите в официальном магазине Siberian Wellness.'
    show(title,items+'<p class="caption">'+note+'</p>')
  })
})
document.querySelectorAll('[data-contact]').forEach(button=>{
  button.setAttribute('aria-haspopup','dialog')
  button.addEventListener('click',()=>{
    const socials=document.querySelector('#contacts .socials').cloneNode(true)
    socials.querySelectorAll('span').forEach((label,i)=>{
      const small=document.createElement('small')
      small.textContent=['Открыть профиль Ларисы','Канал «ЗОЖ Lounge»','Присоединиться по приглашению'][i]
      label.append(small)
    })
    show('Связаться со мной',socials.outerHTML)
  })
})
document.querySelector('.close').addEventListener('click',()=>dialog.close())
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()})
