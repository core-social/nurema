const $=id=>document.getElementById(id),modal=$('modal')
const words=['Cozinhas','Closets','Salas','Home office','Banheiros','Hotéis e pousadas','Marcenaria sob medida'].map(t=>'<span>'+t+'</span>').join('')
const track=$('track'),motion=$('motion'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
track.innerHTML='<div>'+words+'</div><div aria-hidden="true">'+words+'</div>'
function pause(state){
track.classList.toggle('still',state)
motion.setAttribute('aria-label',state?'Reproduzir faixa':'Pausar faixa')
$('icon').setAttribute('d',state?'M3 1L14 8L3 15Z':'M3 2h3v12H3zm7 0h3v12h-3z')
}
pause(reduce.matches)
motion.onclick=()=>{track.classList.add('manual');pause(!track.classList.contains('still'))}
reduce.addEventListener?.('change',()=>{if(!track.classList.contains('manual'))pause(reduce.matches)})
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{if($('nav').classList.contains('open'))$('menu').click()}
const rooms=[
['Cozinha','Cozinha Canela','Ilha curva, despensa e torre de eletros','A ilha tem uma lateral ripada que acompanha a curva do tampo. Os armários altos guardam mantimentos e deixam a área de preparo livre.',9],
['Sala','Sala Cedro','Estante integrada e armários baixos','As prateleiras de alturas variadas acomodam livros e objetos. As portas inferiores escondem cabos, aparelhos e caixas.',0],
['Quarto e closet','Closet Areia','Cabideiros, gavetas e iluminação','O projeto separa peças longas, roupas dobradas e acessórios. As gavetas centrais deixam os itens de uso diário ao alcance das mãos.',1],
['Home office','Escritório Musgo','Bancada suspensa e nichos','A bancada contínua libera espaço para a cadeira. Os armários superiores em verde-oliva guardam documentos e material de trabalho.',2],
['Banheiro','Banheiro Duna','Gabinete suspenso e frente ripada','Gavetas desenhadas ao redor da hidráulica aproveitam o vão sob a cuba. A instalação suspensa deixa o piso livre para a limpeza.',3],
['Pousada ou hotel','Suíte Horizonte','Cabeceira contínua e mesas de apoio','O painel reúne cabeceira e criados-mudos. O desenho modular permite adaptar as medidas e repetir a composição em diferentes suítes.',4]]
const finishes=[['Carvalho natural','Veios claros e tom de mel para armários, estantes e painéis.'],['Nogueira','Um castanho profundo com veios marcados, em contraste com pedras claras.'],['Verde-oliva','Superfície fosca de cor uniforme para combinar com detalhes de madeira.']]
function cover(i){
$('cover').className='photo q'+rooms[i][4];$('cover').setAttribute('aria-label',rooms[i][2])
$('dots').innerHTML=[0,1,2,3].map(j=>`<button onclick="cover(${j})" aria-label="${rooms[j][1]}" aria-pressed="${i===j}"></button>`).join('')
}
cover(0)
function filterRooms(n){
$('filters').innerHTML=['Todos','Cozinhas','Salas','Closets','Escritórios','Banheiros','Hospedagem'].map((c,i)=>`<button onclick="filterRooms(${i})" aria-pressed="${i===n}">${c}</button>`).join('')
$('gallery').innerHTML=rooms.map(([,title,info,,img],i)=>n&&n!==i+1?'':`<button onclick="detail(${i})"><span class="photo q${img}"></span><strong>${title}</strong>${info}</button>`).join('')
}
filterRooms(0)
function show(html){$('content').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function detail(i){
const [,title,info,desc,img]=rooms[i]
show(`<h3 id="title">${title}</h3><div class="photo q${img}" role="img" aria-label="${info}"></div><p>${desc}</p><div class="row"><button class="btn" onclick="brief(${i})">Orçar este ambiente</button><button class="line" onclick="detail(${(i+1)%rooms.length})">Próximo projeto</button></div>`)
}
let selected=-1
function sample(i,chosen=true){
if(chosen)selected=i
$('sample').className='photo q'+(6+i);$('sample').setAttribute('aria-label',finishes[i][0])
$('finish').textContent=finishes[i][0];$('caption').textContent=finishes[i][1]
$('colors').innerHTML=finishes.map(([name],j)=>`<button class="photo q${6+j}" title="${name}" aria-label="${name}" aria-pressed="${i===j}" onclick="sample(${j})"></button>`).join('')
}
sample(0,false)
$('faq').innerHTML=[
['Posso pedir orçamento sem medidas?','Sim. Escolha os ambientes e descreva o que precisa. A equipe pode combinar uma visita para conferir as dimensões antes do orçamento definitivo.'],
['Como o preço é calculado?','O valor considera dimensões, divisões internas, padrões de acabamento, ferragens e montagem. Peça a discriminação dos itens e das condições de pagamento.'],
['Vocês trabalham com projetos de arquitetos?','Sim. Indique no pedido que já tem um projeto. Após o primeiro contato, envie as plantas e os detalhes diretamente à equipe.'],
['Qual é o prazo de entrega?','O cronograma depende do número de ambientes, dos materiais e da agenda de montagem. As datas são definidas na proposta após a conferência das medidas.'],
['É possível mobiliar uma pousada por etapas?','Sim. Informe a quantidade de suítes e as áreas comuns. Podemos organizar os módulos e a montagem por lote de quartos.'],
['Como funciona a assistência após a montagem?','O termo entregue com a proposta detalha prazos e coberturas. Para solicitar assistência, informe à equipe o ambiente e o ajuste desejado.']
].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')
let draft={}
function brief(room=-1,edit=false){
show(`<h3 id="title">Seu orçamento</h3><form id="form"><div class="pair"><label>Primeiro nome<input name="nome" autocomplete="given-name" required pattern=".*\\S.*" maxlength="60"></label><label>Cidade e estado<input name="cidade" required maxlength="80" pattern=".*\\S.*" placeholder="Teresina, PI"></label></div>
<fieldset><legend>Quais ambientes deseja planejar?</legend><div class="choices">${[...rooms.map(r=>r[0]),'Outro ambiente'].map((n,i)=>`<label><input name="lugar" type="checkbox" value="${n}" ${i===room?'checked':''}>${n}</label>`).join('')}</div><div role="alert" id="warning"></div></fieldset>
<div class="pair"><label>Acabamento<select name="tom"><option>A definir</option>${finishes.map(([n],i)=>`<option ${i===selected?'selected':''}>${n}</option>`).join('')}</select></label><label>Quando começar?<select name="prazo"><option>A combinar</option><option>Próximo mês</option><option>Em 2 a 3 meses</option><option>Após 3 meses</option></select></label></div>
<label>Medidas e preferências (opcional)<textarea name="obs" rows="3" maxlength="700" placeholder="Ex.: armário de 2,40 m com portas de correr"></textarea></label><button class="btn">Revisar pedido</button></form>`)
const form=$('form')
if(edit){for(let k of ['nome','cidade','tom','prazo','obs'])form.elements.namedItem(k).value=draft[k];form.querySelectorAll('[name=lugar]').forEach(el=>el.checked=draft.places.includes(el.value))}
form.onchange=()=>$('warning').textContent=''
form.onsubmit=e=>{e.preventDefault();const data=new FormData(form),places=data.getAll('lugar')
if(!places.length){$('warning').textContent='Selecione pelo menos um ambiente.';form.querySelector('[name=lugar]').focus();return}
draft={...Object.fromEntries(data),places}
talk(`Olá, Nurema! Sou ${draft.nome.trim()} e gostaria de solicitar um orçamento.
Cidade: ${draft.cidade}
Ambientes: ${places.join(', ')}
Acabamento: ${draft.tom}
Início: ${draft.prazo}
${draft.obs}`.trim(),true)}
}

function talk(text='Olá, Nurema! Gostaria de marcar uma conversa sobre meu projeto.',edit=false){
show(`<h3 id="title">Mensagem ao atendimento</h3><textarea aria-label="Mensagem" id="msg" rows="${edit?9:4}"></textarea><p class="note">Esta demonstração não tem número cadastrado. Escolha o destinatário no WhatsApp ou copie o texto. Nada foi enviado.</p><div class="row"><button class="btn" id="wa">Abrir WhatsApp</button><button class="line" id="copy">Copiar</button>${edit?'<button class="line" onclick="brief(-1,-1,true)">Editar dados</button>':''}</div>`)
$('msg').value=text
$('wa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent($('msg').value),'_blank','noopener')
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').value);$('copy').textContent='Copiado'}catch{$('msg').select();$('copy').textContent='Use o menu Copiar'}}
}
function privacy(){show('<h3 id="title">Privacidade</h3><p>Os dados do pedido ficam na memória desta página até você recarregar ou fechar a aba. Ao abrir o WhatsApp, o texto é transferido para esse serviço. Você escolhe o destinatário e confirma o envio.</p>')}
