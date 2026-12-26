(() => {
 const chapters = [
 {title:'Первая глава',description:'Ефим',file:'chapter-01.pdf'},
 {title:'Вторая глава',description:'Роман',file:'chapter-02.pdf'},
 {title:'Третья глава',description:'Возвращение Шедоу',file:'chapter-03.pdf'},
 {title:'Четвёртая глава',description:'Продолжение истории',file:'chapter-04.pdf'},
 {title:'Пятая глава',description:'Продолжение истории',file:'chapter-05.pdf'},
 {title:'Шестая глава',description:'Продолжение истории',file:'chapter-06.pdf'},
 {title:'Седьмая глава',description:'Продолжение истории',file:'chapter-07.pdf'},
 {title:'Восьмая глава',description:'Продолжение истории',file:'chapter-08.pdf'},
 {title:'Девятая глава',description:'Продолжение истории',file:'chapter-09.pdf'},
 {title:'Десятая глава',description:'Продолжение истории',file:'chapter-10.pdf'},
 {title:'Одиннадцатая глава',description:'Продолжение истории',file:'chapter-11.pdf'},
 {title:'Двенадцатая глава',description:'Продолжение истории',file:'chapter-12.pdf'},
 {title:'Тринадцатая глава',description:'Конец первого тома',file:'chapter-13.pdf'}

 ];
 const second = new URLSearchParams(location.search).get('volume') === '2';
 const list=document.getElementById('chapter-list'), viewer=document.getElementById('pdf-viewer'), empty=document.getElementById('pdf-empty'), current=document.getElementById('current-chapter'), download=document.getElementById('download-chapter');
 document.title=second?'Том второй — чтение онлайн':'Том первый — чтение онлайн';
 document.getElementById('reader-title').innerHTML=second?'Том второй <em>·</em> Продолжение':'Том первый <em>·</em> Начало';
 document.getElementById('reader-subtitle').textContent=second?'Материалы второго тома появятся здесь после публикации.':'Выберите главу в списке, чтобы начать чтение.';
 document.getElementById('back-to-volume').href=`book.html?volume=${second?2:1}`;document.getElementById('sidebar-volume').textContent=second?'ТОМ 02':'ТОМ 01';
 if(second){document.getElementById('chapter-count').textContent='СКОРО';list.innerHTML='<div class="chapter-empty">Главы второго тома пока не опубликованы. Возвращайтесь позже — новые материалы появятся здесь.</div>';empty.querySelector('h2').textContent='Продолжение следует';empty.querySelector('p').textContent='Для второго тома пока нет доступных PDF-файлов.';return;}
 document.getElementById('chapter-count').textContent='13 ГЛАВ';
 list.innerHTML=chapters.map((chapter,i)=>`<button class="chapter-link" type="button" data-index="${i}"><span class="chapter-number">${String(i+1).padStart(2,'0')}</span><span><span class="chapter-name">${chapter.title}</span><span class="chapter-desc">${chapter.description}</span></span></button>`).join('');
 function openChapter(index){const chapter=chapters[index];if(!chapter)return;list.querySelectorAll('.chapter-link').forEach((el,i)=>el.classList.toggle('active',i===index));const url=`files/${chapter.file}`;viewer.src=url;viewer.hidden=false;empty.hidden=true;current.textContent=chapter.title;download.href=url;download.hidden=false;download.setAttribute('download',chapter.file);}
 list.addEventListener('click',e=>{const button=e.target.closest('[data-index]');if(button)openChapter(Number(button.dataset.index));});
 openChapter(0);
})();
