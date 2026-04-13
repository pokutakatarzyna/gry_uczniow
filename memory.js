
(function(){
  const ZDJECIA = [
    'kiwi.png',
    'pomarancza.png',
    'winogron.png',
    'wisnia.png',
    'truskawka.png',
    'sliwka.png',
    'jablko.png',
    'gruszka.png'
  ];

  const planszaEl = document.getElementById('plansza');
  const ruchyEl = document.getElementById('ruchy');
  const licznikCzasuEl = document.getElementById('licznikCzasu');
  const przyciskRestart = document.getElementById('przyciskRestart');
  const nakladka = document.getElementById('nakladka');
  const koncoweRuchy = document.getElementById('koncoweRuchy');
  const koncowyCzas = document.getElementById('koncowyCzas');
  const zagrajPonownie = document.getElementById('zagrajPonownie');

  const obrazy = [...ZDJECIA];
  let pierwszaKarta = null, drugaKarta = null, blokadaPlanszy = false, dopasowania = 0, ruchy = 0;
  let startCzas = null, interwalCzasu = null;

  function tasuj(tablica){
    for(let i = tablica.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [tablica[i], tablica[j]] = [tablica[j], tablica[i]];
    }
    return tablica;
  }

  function sformatujCzas(ms){
    const s = Math.floor(ms / 1000);
    const mm = Math.floor(s / 60).toString().padStart(2,'0');
    const ss = (s % 60).toString().padStart(2,'0');
    return `${mm}:${ss}`;
  }

  function rozpocznijZegar(){
    if(interwalCzasu) return;
    startCzas = Date.now();
    interwalCzasu = setInterval(()=>{
      licznikCzasuEl.textContent = sformatujCzas(Date.now() - startCzas);
    },1000);
  }

  function zatrzymajZegar(){
    clearInterval(interwalCzasu);
    interwalCzasu = null;
  }

  function zbudujPlansze(){
    planszaEl.innerHTML = '';
    const pary = obrazy.concat(obrazy);
    tasuj(pary);

    const kolumny = Math.min(6, Math.ceil(Math.sqrt(pary.length)));
    planszaEl.style.gridTemplateColumns = `repeat(${kolumny}, 1fr)`;

    pary.forEach((plik) => {
      const karta = document.createElement('div');
      karta.className = 'card';
      karta.dataset.obraz = plik;

      const inner = document.createElement('div');
      inner.className = 'inner';

      const front = document.createElement('div');
      front.className = 'face front';

      const back = document.createElement('div');
      back.className = 'face back';

      const img = document.createElement('img');
      img.src = plik;
      img.alt = plik.replace('.png', '');
      img.loading = 'lazy';
      back.appendChild(img);

      inner.appendChild(front);
      inner.appendChild(back);
      karta.appendChild(inner);

      karta.addEventListener('click', klikKarty);
      planszaEl.appendChild(karta);
    });

    pierwszaKarta = drugaKarta = null;
    blokadaPlanszy = false;
    dopasowania = 0;
    ruchy = 0;
    ruchyEl.textContent = '0';
    licznikCzasuEl.textContent = '00:00';
    zatrzymajZegar();
  }

  function klikKarty(e){
    if(blokadaPlanszy) return;
    const karta = e.currentTarget;
    if(karta === pierwszaKarta) return;

    if(ruchy === 0 && !startCzas) rozpocznijZegar();

    karta.classList.add('flipped');
    if(!pierwszaKarta){
      pierwszaKarta = karta;
      return;
    }
    drugaKarta = karta;
    blokadaPlanszy = true;
    ruchy++;
    ruchyEl.textContent = ruchy;

    if(pierwszaKarta.dataset.obraz === drugaKarta.dataset.obraz){
      setTimeout(()=>{
        pierwszaKarta.classList.add('locked');
        drugaKarta.classList.add('locked');
        pierwszaKarta.removeEventListener('click', klikKarty);
        drugaKarta.removeEventListener('click', klikKarty);
        resetujTure();
        dopasowania++;
        if(dopasowania === obrazy.length) zakonczGre();
      },250);
    } else {
      setTimeout(()=>{
        pierwszaKarta.classList.remove('flipped');
        drugaKarta.classList.remove('flipped');
        resetujTure();
      },700);
    }
  }

  function resetujTure(){
    [pierwszaKarta, drugaKarta, blokadaPlanszy] = [null, null, false];
  }

  function zakonczGre(){
    zatrzymajZegar();
    nakladka.classList.add('show');
    koncoweRuchy.textContent = ruchy;
    koncowyCzas.textContent = licznikCzasuEl.textContent;
  }

  przyciskRestart.addEventListener('click', ()=>{ nakladka.classList.remove('show'); ustaw(); });
  zagrajPonownie.addEventListener('click', ()=>{ nakladka.classList.remove('show'); ustaw(); });

  function ustaw(){
    zbudujPlansze();
  }

  ustaw();
})();
