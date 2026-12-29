(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PHONE = '+14044920655';

  /* header gets more solid after scrolling */
  const top = $('[data-top]');
  const onTop = () => top.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onTop, { passive: true }); onTop();

  /* language: EN / PT / ES */
  const TR = {
    'Services':['Serviços','Servicios'],'The team':['A equipe','El equipo'],'Reviews':['Avaliações','Reseñas'],'Area':['Região','Zona'],'Call':['Ligar','Llamar'],
    'House cleaning in Marietta and Atlanta':['Limpeza de casas em Marietta e Atlanta','Limpieza de casas en Marietta y Atlanta'],
    'Coming home should feel like checking in.':['Chegar em casa deveria ser como fazer check-in.','Llegar a casa debería sentirse como hacer check-in.'],
    'Evelyn Arantes and her team clean, organize and do the laundry, then leave the little hotel touches that clients notice the moment they walk in.':['Evelyn Arantes e sua equipe limpam, organizam e lavam a roupa, e ainda deixam aqueles toques de hotel que os clientes percebem assim que entram.','Evelyn Arantes y su equipo limpian, organizan y lavan la ropa, y dejan esos detalles de hotel que los clientes notan apenas entran.'],
    'years cleaning homes':['anos limpando casas','años limpiando casas'],'homes cared for every month':['casas atendidas todo mês','casas atendidas cada mes'],'home cleanings a year':['limpezas por ano','limpiezas al año'],
    'Room 1 · Your home':['Quarto 1 · Sua casa','Habitación 1 · Su casa'],'Please make up my home':['Por favor, arrume minha casa','Por favor, arregle mi casa'],
    'Service':['Serviço','Servicio'],'How often':['Frequência','Frecuencia'],'Bedrooms':['Quartos','Habitaciones'],'Bathrooms':['Banheiros','Baños'],'Add-ons':['Extras','Extras'],'Your first name':['Seu primeiro nome','Su nombre'],
    'Regular':['Regular','Regular'],'Deep':['Profunda','Profunda'],'Move in/out':['Mudança','Mudanza'],'Post construction':['Pós-obra','Post-obra'],
    'Weekly':['Semanal','Semanal'],'Every 2 weeks':['A cada 2 semanas','Cada 2 semanas'],'Monthly':['Mensal','Mensual'],'One time':['Uma vez','Una vez'],
    'Laundry':['Lavanderia','Lavandería'],'Organizing':['Organização','Organización'],'Party help':['Ajuda em festas','Ayuda en fiestas'],
    'Text this to Evelyn':['Enviar mensagem para a Evelyn','Enviar mensaje a Evelyn'],'or call 404-492-0655':['ou ligue 404-492-0655','o llame al 404-492-0655'],
    'The housekeeping menu':['O cardápio de limpeza','El menú de limpieza'],
    "Every visit is quoted by text. Tell Evelyn the home and what it needs, and she'll send a price.":['Todo orçamento é feito por mensagem. Conte à Evelyn sobre a casa e o que ela precisa, e ela envia o preço.','Cada visita se cotiza por mensaje. Cuéntele a Evelyn sobre la casa y lo que necesita, y ella le enviará un precio.'],
    'Cleanings':['Limpezas','Limpiezas'],'On request':['Sob pedido','A pedido'],
    'Regular cleaning':['Limpeza regular','Limpieza regular'],'Weekly, every two weeks or monthly. Kitchens, baths, floors, dusting and beds, kept that way.':['Semanal, quinzenal ou mensal. Cozinhas, banheiros, pisos, pó e camas, sempre em dia.','Semanal, cada dos semanas o mensual. Cocinas, baños, pisos, polvo y camas, siempre al día.'],
    'Deep cleaning':['Limpeza profunda','Limpieza profunda'],'Baseboards, inside appliances, the build-up behind and under. A good first visit.':['Rodapés, dentro dos eletrodomésticos, a sujeira acumulada atrás e embaixo. Uma ótima primeira visita.','Zócalos, dentro de los electrodomésticos, la suciedad acumulada detrás y debajo. Una buena primera visita.'],
    'Move in / move out':['Mudança (entrada e saída)','Mudanza (entrada y salida)'],'Empty-house cleaning so the keys change hands with the place spotless.':['Limpeza da casa vazia para entregar as chaves com tudo impecável.','Limpieza de la casa vacía para entregar las llaves con todo impecable.'],
    'Drywall dust, paint specks and debris cleared after a remodel or a new build.':['Pó de drywall, respingos de tinta e entulho removidos depois de uma reforma ou obra nova.','Polvo de drywall, gotas de pintura y escombros retirados después de una remodelación u obra nueva.'],
    'Washed, dried, folded and put away.':['Lavada, seca, dobrada e guardada.','Lavada, secada, doblada y guardada.'],
    'Closets, pantries and the rooms that got away from you.':['Closets, despensas e aqueles cômodos que saíram do controle.','Clósets, despensas y esos cuartos que se salieron de control.'],
    'The team helps before and during your event, then puts the house back.':['A equipe ajuda antes e durante o seu evento, e depois deixa a casa em ordem.','El equipo ayuda antes y durante su evento, y luego deja la casa en orden.'],
    'Build my request':['Montar meu pedido','Armar mi pedido'],
    'Evelyn and the EA team':['Evelyn e a equipe EA','Evelyn y el equipo EA'],
    'Evelyn has cleaned homes for more than 16 years. Today she leads a team of women in matching EA uniforms who take care of 127 houses every month, from weekly cleanings to party days.':['Evelyn limpa casas há mais de 16 anos. Hoje ela lidera uma equipe de mulheres com uniforme EA que cuida de 127 casas por mês, de limpezas semanais a dias de festa.','Evelyn limpia casas desde hace más de 16 años. Hoy dirige un equipo de mujeres con uniforme EA que cuida 127 casas cada mes, desde limpiezas semanales hasta días de fiesta.'],
    "She still answers the phone herself. Text her and you're talking to the owner.":['Ela mesma atende o telefone. Mande mensagem e você fala direto com a dona.','Ella misma contesta el teléfono. Escríbale y habla directamente con la dueña.'],
    'Owner':['Proprietária','Propietaria'],
    'Kenneth Ledbetter, Facebook review':['Kenneth Ledbetter, avaliação no Facebook (em inglês)','Kenneth Ledbetter, reseña en Facebook (en inglés)'],
    'What clients wrote':['O que os clientes escreveram','Lo que escribieron los clientes'],
    "Word for word, from EA's Facebook page.":['Palavra por palavra, da página da EA no Facebook (em inglês).','Palabra por palabra, de la página de EA en Facebook (en inglés).'],
    'Read the reviews on Facebook':['Ler as avaliações no Facebook','Leer las reseñas en Facebook'],
    'January':['Janeiro','Enero'],'The new-year reset':['Recomeço de ano novo','Renovación de año nuevo'],
    'The tree is down and the guests are gone. Start the year with a deep clean, then keep it with visits every two weeks.':['A árvore já foi guardada e as visitas foram embora. Comece o ano com uma limpeza profunda e mantenha tudo em ordem com visitas a cada duas semanas.','El árbol ya se guardó y las visitas se fueron. Empiece el año con una limpieza profunda y manténgalo con visitas cada dos semanas.'],
    '[January offer, e.g. $25 off a first deep clean]':['[Oferta de janeiro, ex.: US$25 de desconto na primeira limpeza profunda]','[Oferta de enero, p. ej. US$25 de descuento en la primera limpieza profunda]'],
    'Book a January deep clean':['Agendar limpeza profunda em janeiro','Reservar limpieza profunda en enero'],
    'Where we clean':['Onde limpamos','Dónde limpiamos'],'Based in':['Sede','Ubicación'],'Serving':['Atendemos','Atendemos'],
    'Marietta, East Cobb and Atlanta homes':['Casas em Marietta, East Cobb e Atlanta','Casas en Marietta, East Cobb y Atlanta'],
    'Call or text':['Ligue ou mande mensagem','Llame o escriba'],'Hours':['Horário','Horario'],'[Your hours]':['[Seu horário]','[Su horario]'],'Follow':['Siga','Síganos'],
    'Your house, on its best day.':['Sua casa no seu melhor dia.','Su casa en su mejor día.'],
    'More than 1,500 home cleanings a year. Yours could be next.':['Mais de 1.500 limpezas por ano. A próxima pode ser a sua.','Más de 1.500 limpiezas al año. La próxima puede ser la suya.'],
    'Text Evelyn':['Mandar mensagem para a Evelyn','Escribir a Evelyn'],'1,500+':['1.500+','1.500+'],
    'Reviews are quoted from the EA Facebook page. Text in dashed boxes is for Evelyn to fill in. Demo site by Auto-Mate Labs.':['As avaliações foram copiadas da página da EA no Facebook. O texto nas caixas tracejadas é para a Evelyn preencher. Site demonstrativo por Auto-Mate Labs.','Las reseñas se citan de la página de EA en Facebook. El texto en recuadros punteados es para que Evelyn lo complete. Sitio de demostración por Auto-Mate Labs.']
  };
  const MSG = {
    en: { hi: n => `Hi Evelyn${n ? `, this is ${n}` : ''}.`, want: (s, w, b, t) => ` I'd like ${s}${w} for a ${b} bed, ${t} bath home.`, also: l => ` I'd also like ${l}.`, ask: ' Could you send me a price?', and: ' and ',
      svc: { regular: 'a regular cleaning', deep: 'a deep cleaning', move: 'a move in/out cleaning', post: 'a post-construction cleaning' },
      freq: { weekly: ', every week', biweekly: ', every two weeks', monthly: ', once a month', once: '' },
      ext: { laundry: 'laundry', organizing: 'organizing', party: 'help with a party' },
      jan: "Hi Evelyn, I'd like a new-year deep clean. Do you have openings in January?", ph: 'e.g. Jill' },
    pt: { hi: n => `Oi Evelyn${n ? `, aqui é ${n}` : ''}.`, want: (s, w, b, t) => ` Gostaria de ${s}${w} para uma casa de ${b} quartos e ${t} banheiros.`, also: l => ` Também gostaria de ${l}.`, ask: ' Pode me passar um orçamento?', and: ' e ',
      svc: { regular: 'uma limpeza regular', deep: 'uma limpeza profunda', move: 'uma limpeza de mudança', post: 'uma limpeza pós-obra' },
      freq: { weekly: ', toda semana', biweekly: ', a cada duas semanas', monthly: ', uma vez por mês', once: '' },
      ext: { laundry: 'lavanderia', organizing: 'organização', party: 'ajuda com uma festa' },
      jan: 'Oi Evelyn, gostaria de uma limpeza profunda de ano novo. Você tem horários em janeiro?', ph: 'ex.: Jill' },
    es: { hi: n => `Hola Evelyn${n ? `, soy ${n}` : ''}.`, want: (s, w, b, t) => ` Quisiera ${s}${w} para una casa de ${b} habitaciones y ${t} baños.`, also: l => ` También quisiera ${l}.`, ask: ' ¿Me puede enviar un precio?', and: ' y ',
      svc: { regular: 'una limpieza regular', deep: 'una limpieza profunda', move: 'una limpieza de mudanza', post: 'una limpieza post-obra' },
      freq: { weekly: ', cada semana', biweekly: ', cada dos semanas', monthly: ', una vez al mes', once: '' },
      ext: { laundry: 'lavandería', organizing: 'organización', party: 'ayuda con una fiesta' },
      jan: 'Hola Evelyn, quisiera una limpieza profunda de año nuevo. ¿Tiene espacios en enero?', ph: 'p. ej. Jill' }
  };
  let lang = 'en';
  const orig = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) { const k = n.nodeValue.trim(); if (TR[k]) orig.set(n, k); }
  const setLang = L => {
    lang = L;
    document.documentElement.lang = L;
    orig.forEach((k, n) => {
      const v = L === 'en' ? k : TR[k][L === 'pt' ? 0 : 1];
      n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), v);
    });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === L));
    const jan = $('[data-jan]'); if (jan) jan.href = `sms:${PHONE}?&body=${encodeURIComponent(MSG[L].jan)}`;
    if (f) { f.name.placeholder = MSG[L].ph; build(); }
    try { localStorage.setItem('ea-lang', L); } catch (e) {}
  };

  /* door hanger builds the text to Evelyn, in the chosen language */
  const f = $('[data-hanger]');
  const preview = $('[data-preview]'), sms = $('[data-sms]');
  const build = () => {
    const M = MSG[lang];
    const extras = $$('input[name=extra]:checked', f).map(i => M.ext[i.value]);
    const list = extras.length < 2 ? extras.join('') : extras.slice(0, -1).join(', ') + M.and + extras[extras.length - 1];
    let t = M.hi(f.name.value.trim()) + M.want(M.svc[f.svc.value], M.freq[f.freq.value], f.beds.value, f.baths.value);
    if (extras.length) t += M.also(list);
    t += M.ask;
    preview.textContent = t;
    sms.href = `sms:${PHONE}?&body=${encodeURIComponent(t)}`;
  };
  if (f) {
    f.addEventListener('input', build);
    f.addEventListener('change', build);
    f.addEventListener('submit', e => e.preventDefault());
  }
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let saved = 'en'; try { saved = localStorage.getItem('ea-lang') || 'en'; } catch (e) {}
  setLang(MSG[saved] ? saved : 'en');

  /* glossy door hanger: tilts toward the pointer and the shine follows it */
  if (f && !reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    f.addEventListener('pointermove', e => {
      const r = f.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      f.style.setProperty('--rx', ((.5 - y) * 4).toFixed(2) + 'deg');
      f.style.setProperty('--ry', ((x - .5) * 5).toFixed(2) + 'deg');
      f.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      f.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    });
    f.addEventListener('pointerleave', () => { f.style.setProperty('--rx', '0deg'); f.style.setProperty('--ry', '0deg'); });
  }

  /* "Build my request" jumps back to the hanger */
  $$('[data-to-hanger]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => f.querySelector('input:checked').focus({ preventScroll: true }), reduce ? 0 : 600);
  }));

  /* fogged window wipes clean as it scrolls through the screen */
  const glass = $('[data-glass]');
  if (glass) {
    if (reduce) glass.classList.add('clean');
    else {
      const upd = () => {
        const r = glass.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .55 + r.height * .45)));
        glass.style.setProperty('--p', p.toFixed(3));
      };
      addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    }
  }

  /* sample assistant: answers from EA's real info, hands anything else to Evelyn */
  const chat = $('[data-chat]');
  if (chat) {
    const C = {
      en: { launch: 'Ask EA', title: 'EA Assistant', sub: "Sample · answers from EA's real info", label: 'Your question', ph: 'Ask about prices, services, areas…',
        hello: "Hi! I'm EA's assistant. Ask me about services, prices or where we clean, or tell me your home size and I'll write your request to Evelyn.",
        quick: ['Prices', 'Services', 'Where do you clean?', 'Book a cleaning', 'Talk to Evelyn'],
        price: "Evelyn quotes every home by text, based on its size and the service. Tell me your bedrooms and bathrooms (e.g. “3 bed 2 bath”) and I'll write the request for you.",
        services: 'Regular cleaning (weekly, every 2 weeks or monthly), deep cleaning, move in/out and post-construction. On request: laundry, organizing and help with parties.',
        area: 'EA is based in Marietta (30066) and cleans homes in Marietta, East Cobb and Atlanta.',
        about: 'Evelyn has cleaned homes for 16+ years. Her team takes care of 127 houses every month.',
        book: 'The quickest way is the door-hanger card at the top: pick the service and home size and it writes the text for you. Or tap below to text Evelyn now.',
        extras: 'Yes. Laundry, organizing and party help can be added to any visit.',
        quote: (b, t) => `Here's your request: a ${b} bed, ${t} bath home. Tap below and it opens a text to Evelyn, ready to send.`,
        fallback: "That's a good one for Evelyn herself. Tap below and your question goes to her by text.",
        evelyn: 'Evelyn answers the phone herself: 404-492-0655. Tap below to text her.',
        textBtn: 'Text Evelyn', callBtn: 'Call', qmsg: (b, t) => `Hi Evelyn, I'd like a price for cleaning a ${b} bed, ${t} bath home.`, ask: q => `Hi Evelyn, I have a question: ${q}` },
      pt: { launch: 'Pergunte à EA', title: 'Assistente EA', sub: 'Exemplo · respostas com informações reais da EA', label: 'Sua pergunta', ph: 'Pergunte sobre preços, serviços, regiões…',
        hello: 'Oi! Sou a assistente da EA. Pergunte sobre serviços, preços ou onde atendemos, ou me diga o tamanho da sua casa e eu escrevo o pedido para a Evelyn.',
        quick: ['Preços', 'Serviços', 'Onde vocês atendem?', 'Agendar limpeza', 'Falar com a Evelyn'],
        price: 'A Evelyn faz o orçamento de cada casa por mensagem, de acordo com o tamanho e o serviço. Me diga quantos quartos e banheiros (ex.: “3 quartos 2 banheiros”) e eu escrevo o pedido.',
        services: 'Limpeza regular (semanal, quinzenal ou mensal), limpeza profunda, mudança e pós-obra. Sob pedido: lavanderia, organização e ajuda em festas.',
        area: 'A EA fica em Marietta (30066) e atende casas em Marietta, East Cobb e Atlanta.',
        about: 'A Evelyn limpa casas há mais de 16 anos. A equipe cuida de 127 casas por mês.',
        book: 'O jeito mais rápido é o cartão de porta lá em cima: escolha o serviço e o tamanho da casa e ele escreve a mensagem. Ou toque abaixo para mandar mensagem agora.',
        extras: 'Sim. Lavanderia, organização e ajuda em festas podem ser adicionadas a qualquer visita.',
        quote: (b, t) => `Seu pedido: casa de ${b} quartos e ${t} banheiros. Toque abaixo para abrir a mensagem para a Evelyn, pronta para enviar.`,
        fallback: 'Essa é uma boa pergunta para a própria Evelyn. Toque abaixo e ela recebe por mensagem.',
        evelyn: 'A Evelyn mesma atende: 404-492-0655. Toque abaixo para mandar mensagem.',
        textBtn: 'Mandar mensagem', callBtn: 'Ligar', qmsg: (b, t) => `Oi Evelyn, gostaria de um orçamento para limpar uma casa de ${b} quartos e ${t} banheiros.`, ask: q => `Oi Evelyn, tenho uma pergunta: ${q}` },
      es: { launch: 'Pregunte a EA', title: 'Asistente EA', sub: 'Ejemplo · respuestas con información real de EA', label: 'Su pregunta', ph: 'Pregunte por precios, servicios, zonas…',
        hello: '¡Hola! Soy la asistente de EA. Pregunte por servicios, precios o dónde limpiamos, o dígame el tamaño de su casa y le escribo el pedido a Evelyn.',
        quick: ['Precios', 'Servicios', '¿Dónde limpian?', 'Reservar limpieza', 'Hablar con Evelyn'],
        price: 'Evelyn cotiza cada casa por mensaje, según el tamaño y el servicio. Dígame cuántas habitaciones y baños (p. ej. “3 habitaciones 2 baños”) y le escribo el pedido.',
        services: 'Limpieza regular (semanal, cada 2 semanas o mensual), limpieza profunda, mudanza y post-obra. A pedido: lavandería, organización y ayuda en fiestas.',
        area: 'EA está en Marietta (30066) y limpia casas en Marietta, East Cobb y Atlanta.',
        about: 'Evelyn limpia casas desde hace más de 16 años. Su equipo cuida 127 casas cada mes.',
        book: 'Lo más rápido es la tarjeta de puerta de arriba: elija el servicio y el tamaño de la casa y escribe el mensaje. O toque abajo para escribirle ahora.',
        extras: 'Sí. Lavandería, organización y ayuda en fiestas se pueden agregar a cualquier visita.',
        quote: (b, t) => `Su pedido: casa de ${b} habitaciones y ${t} baños. Toque abajo para abrir el mensaje a Evelyn, listo para enviar.`,
        fallback: 'Esa es buena pregunta para Evelyn. Toque abajo y le llega por mensaje.',
        evelyn: 'Evelyn misma contesta: 404-492-0655. Toque abajo para escribirle.',
        textBtn: 'Escribir a Evelyn', callBtn: 'Llamar', qmsg: (b, t) => `Hola Evelyn, quisiera un precio para limpiar una casa de ${b} habitaciones y ${t} baños.`, ask: q => `Hola Evelyn, tengo una pregunta: ${q}` }
    };
    const log = $('[data-log]', chat), quick = $('[data-quick]', chat), panel = $('#chat-panel'), launch = $('[data-chat-open]'), input = $('[data-chat-in]');
    const L = () => C[document.documentElement.lang] || C.en;
    const bubble = (who, text, actions) => {
      const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = text;
      if (actions) { const a = document.createElement('div'); a.className = 'msg-acts';
        actions.forEach(([label, href]) => { const x = document.createElement('a'); x.href = href; x.textContent = label; a.append(x); }); d.append(a); }
      log.append(d); log.scrollTop = log.scrollHeight;
    };
    const smsA = body => [L().textBtn, `sms:${PHONE}?&body=${encodeURIComponent(body)}`];
    const reply = q => {
      const s = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), M = L();
      const b = s.match(/(\d)\s*(bed|br|quarto|habitac|dorm)/), t = s.match(/(\d)\s*(bath|ba\b|banheiro|bano)/);
      if (b && t) return [M.quote(b[1], t[1]), [smsA(M.qmsg(b[1], t[1]))]];
      if (/price|cost|how much|quote|rate|preco|orcamento|quanto|precio|cuanto|cotiz/.test(s)) return [M.price];
      if (/laundr|organiz|party|parties|lavand|organiza|festa|fiesta/.test(s)) return [M.extras];
      if (/service|offer|deep|move|construct|servico|servicio|profunda|mudan|obra/.test(s)) return [M.services];
      if (/where|area|cobb|marietta|atlanta|kennesaw|roswell|zip|onde|regiao|donde|zona/.test(s)) return [M.area];
      if (/book|schedule|appoint|availab|agend|marcar|reserv|cita/.test(s)) return [M.book, [smsA('')]];
      if (/year|experience|how long|team|who|anos|experien|equipe|equipo/.test(s)) return [M.about];
      if (/evelyn|owner|call|phone|talk|human|person|ligar|falar|llamar|hablar/.test(s)) return [M.evelyn, [smsA(''), [M.callBtn, `tel:${PHONE}`]]];
      return [M.fallback, [smsA(M.ask(q))]];
    };
    const send = q => {
      if (!q.trim()) return;
      bubble('me', q);
      const typing = document.createElement('div'); typing.className = 'msg bot typing'; typing.innerHTML = '<i></i><i></i><i></i>'; log.append(typing); log.scrollTop = log.scrollHeight;
      setTimeout(() => { typing.remove(); const [a, acts] = reply(q); bubble('bot', a, acts); }, reduce ? 0 : 650);
    };
    const paint = () => {
      const M = L();
      $$('[data-t]', chat).forEach(n => { n.textContent = M[n.dataset.t]; });
      input.placeholder = M.ph; panel.setAttribute('aria-label', M.title);
      quick.innerHTML = ''; M.quick.forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => send(q); quick.append(b); });
    };
    const open = o => {
      panel.hidden = !o; launch.setAttribute('aria-expanded', o); chat.classList.toggle('open', o);
      if (o) { if (!log.children.length) bubble('bot', L().hello); setTimeout(() => input.focus({ preventScroll: true }), 50); }
      else launch.focus();
    };
    launch.addEventListener('click', () => open(panel.hidden));
    $('[data-chat-close]', chat).addEventListener('click', () => open(false));
    addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) open(false); });
    $('[data-chat-form]', chat).addEventListener('submit', e => { e.preventDefault(); send(input.value); input.value = ''; });
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    paint();
  }
})();
