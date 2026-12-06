(() => {
  "use strict";

  const VALUES = [100, 200, 300, 400, 500];
  const STORAGE_KEY = "preply_gabriela_jeopardy_state_v1";

  const PRESET_DECKS = {
    gabriela_main: {
      name: "Gabriela's UK Tour Leader, Medical & Fluency Jeopardy 🇬🇧🩺",
      categories: [
        {
          title: "1. UK Trip & Rail Logistics 🚆",
          clues: [
            {
              clue: "Fix this worry about arriving at Heathrow on Jan 30: 'I worry about the airplane gets late, so it's very difficult to choose on the same day.'",
              answer: "'I'm worried THE FLIGHT WILL BE DELAYED, so it's RISKY TO BOOK THE TRAIN FOR the same day.' (Note: 'flight' for planes, 'delayed' for late, and 'book for the same day'.)",
              pt: "Preocupação com atraso no voo: 'I'm worried the flight will be delayed, so it's risky to book the train for the same day.'"
            },
            {
              clue: "Fix this LNER / Trainline sentence from Nov 11: 'They said we have to associate in one club for buying this.'",
              answer: "'They said we have to JOIN THE CLUB (or BECOME A MEMBER) IN ORDER TO BUY tickets.' (Use 'in order to + verb', not 'for + -ing' for purpose!)",
              pt: "Use 'join the club / become a member' (não 'associate') e 'in order to buy' (não 'for buying')."
            },
            {
              clue: "Explain the difference between a DIRECT TRAIN and CHANGING AT A STATION—and what 'ENGINEERING WORKS' means on UK railways!",
              answer: "DIRECT TRAIN = no transfers; CHANGE AT [station] = get off and board another train. ENGINEERING WORKS = planned track/signal maintenance (often on weekends) causing slower routes or replacement buses.",
              pt: "Direct train (trem direto) vs. change at [estação] (baldeação). Engineering works = obras de manutenção na linha."
            },
            {
              clue: "Why might an OFF-PEAK or FLEXIBLE TICKET be smarter than an Advance Single for a group of 6+ with kids and luggage?",
              answer: "An ADVANCE SINGLE ties you to one exact train—if your flight is delayed, you lose the ticket. A FLEXIBLE / OFF-PEAK ticket lets you take a later train outside rush hour without panic!",
              pt: "Flexible / Off-Peak ticket permite pegar outro trem fora do horário de pico se houver atraso no voo."
            },
            {
              clue: "Tour Leader Role-Play (45s): Leave a voicemail for your York hotel! Explain that your group is arriving from London on Jan 30/31 and ask if they can store luggage early or adjust check-in if your train is delayed.",
              answer: "Model: 'Hello, I'm calling about our group booking for January 30th. Could you let me know if we could store our luggage early, or adjust check-in in case our flight or train is delayed? Thank you!'",
              pt: "Deixe um recado para o hotel em York perguntando sobre guardar malas mais cedo e flexibilidade no check-in em caso de atraso."
            }
          ]
        },
        {
          title: "2. Speaking Upgrades (Nov 11–23) 🎙️",
          clues: [
            {
              clue: "Fix the prepositions from Nov 11: 'I find at the internet the site... Everyone who travels by trains that they bought in this site.'",
              answer: "'I FOUND the website ONLINE—everyone who travels by train BUYS tickets ON this site.' (Remember: 'online' / 'on the website', never 'at the internet' or 'in the site'.)",
              pt: "Preposições corretas: 'found it online' e 'buys tickets ON this site' (não 'at the internet' nem 'in this site')."
            },
            {
              clue: "Fix this slip from Nov 11: 'when you walk on the site London North Eastern Railway...'",
              answer: "'When you GO ON (or VISIT) the London North Eastern Railway WEBSITE...' ('Walk' is only for feet—for websites, say 'go on' or 'check'!)",
              pt: "Para sites, use 'go on the website' ou 'visit the website' (nunca 'walk on the site')."
            },
            {
              clue: "Upgrade two phrases from Nov 23: 1) 'He speaks a lot of non-stuffs.'  2) 'The water takes the car.'",
              answer: "1) 'He talks a lot of NONSENSE.'  2) 'The floodwater SWEEPS THE CARS AWAY.'",
              pt: "1) 'nonsense' (bobagem/absurdo, não 'non-stuffs'). 2) 'sweep the cars away' (arrastar os carros)."
            },
            {
              clue: "Upgrade two phrases from Nov 23: 1) 'What's the opposite of grow up / degree?' (40% fewer prisoners)  2) 'You are not associate and you want to stay to sit together.'",
              answer: "1) 'REDUCE' or 'DECREASE' (e.g., 'reduce the prison population by 40%').  2) 'You're not a MEMBER, yet you want to SIT TOGETHER.'",
              pt: "1) Oposto de crescer/aumentar = 'reduce' ou 'decrease'. 2) 'You're not a member, yet you want to sit together.'"
            },
            {
              clue: "45-Second Group Briefing: Tell your husband, daughters, and friends whether you're taking the coach, a train with a change, or travelling on Jan 30 evening—use 'in order to' and 'if the flight is delayed'!",
              answer: "Keep everyone calm, give clear timings, and weave in: 'in order to avoid...', 'if the flight is delayed', and 'direct train / change at...'.",
              pt: "Explique para a família e amigos o Plano A ou Plano B para York usando 'in order to' e 'if the flight is delayed'."
            }
          ]
        },
        {
          title: "3. Doctor's Desk & Everyday Life 🩺",
          clues: [
            {
              clue: "Medical English: On Nov 23 you diagnosed Lewis's elbow/arm pain as 'lateral epicondylitis' (tendon inflammation). What is its everyday English name?",
              answer: "TENNIS ELBOW! (Caused by repetitive wrist/forearm motion—like surgery or typing on a phone all day!)",
              pt: "Epicondilite lateral = 'Tennis elbow' (inflamação do tendão por movimento repetitivo)."
            },
            {
              clue: "Explain the difference between an ANTIBIOTIC (like amoxicillin) and an ANTI-INFLAMMATORY to a patient—in simple, clear English!",
              answer: "An ANTIBIOTIC fights bacterial infections (like an ear infection), whereas an ANTI-INFLAMMATORY reduces swelling and pain (like tendon inflammation).",
              pt: "Antibiotic (combate infecção bacteriana) vs. Anti-inflammatory (reduz inflamação e dor)."
            },
            {
              clue: "Weather & Floods (Nov 23): Describe a severe storm in your mother's valley city using at least 3 of these words: VALLEY, HILLS, LANDSLIDE, LEAK, SWEEP AWAY.",
              answer: "Example: 'The city sits in a valley surrounded by hills. During the storm, water started to leak into the restaurant and floodwater can sweep cars away.'",
              pt: "Descreva a tempestade na cidade-vale usando: valley, hills, landslide, leak ou sweep away."
            },
            {
              clue: "Polite UK Doctor Advice: Soften this blunt order: 'You have to take anti-inflammatories and stop using your phone in cafés!'",
              answer: "'I'd recommend taking an anti-inflammatory for a few days, and it might be worth resting your arm instead of working on your phone.'",
              pt: "Suavize a orientação médica no estilo britânico: 'I'd recommend...' / 'It might be worth...'."
            },
            {
              clue: "45-Second Doctor Consult: Lewis comes to you with arm pain from controlling his computer on his phone in coffee shops. Ask 2 diagnostic questions and give 2 clear recommendations!",
              answer: "Great flow: 1) 'How long has it been hurting?' / 'Does it hurt when you grip or type?' 2) 'Try resting your arm and taking an anti-inflammatory.'",
              pt: "Consulta rápida de 45s: faça 2 perguntas sobre a dor no braço e dê 2 recomendações claras."
            }
          ]
        },
        {
          title: "4. British Culture, Pubs & Trivia 🇬🇧",
          clues: [
            {
              clue: "British Pub Food (Week 4): Describe FISH & CHIPS and a SUNDAY ROAST using at least 2 sensory words: CRISP, SUCCULENT, VELVETY, SAVOURY, PIPING HOT, MOREISH.",
              answer: "Example: 'Crisp, golden fish and chips served piping hot—and a succulent Sunday roast with velvety gravy!'",
              pt: "Descreva Fish & Chips e Sunday Roast usando adjetivos sensoriais (crisp, succulent, velvety, piping hot)."
            },
            {
              clue: "Allergens & Dietary Sheet: Name 4 common allergens or dietary labels you'll see on UK restaurant menus!",
              answer: "Examples: Gluten-free, Dairy-free, Vegan, Vegetarian, Nut-free, Halal, Kosher, Crustaceans/Shellfish, Eggs, Soya, Sesame.",
              pt: "Cite 4 alergênicos ou rótulos alimentares comuns em cardápios do Reino Unido."
            },
            {
              clue: "London Tube Etiquette: What does 'MIND THE GAP' mean on the Underground, and why should a group of 6+ avoid travelling during PEAK hours?",
              answer: "'Mind the gap' = watch the space between the train and the platform. PEAK hours (roughly 6:30–9:30 AM & 4:00–7:00 PM) are crowded and much more expensive!",
              pt: "'Mind the gap' = cuidado com o vão entre o trem e a plataforma. Horário de pico (Peak) é mais caro e lotado."
            },
            {
              clue: "Football & York Trivia: Your trip includes ARSENAL vs. LIVERPOOL! Which region of England is YORK in, and name 2 famous things to see there!",
              answer: "YORK is in YORKSHIRE (North Yorkshire)! Famous for York Minster (cathedral), The Shambles (medieval street), the City Walls, and the National Railway Museum.",
              pt: "York fica em Yorkshire (norte da Inglaterra) — famosa pela York Minster, The Shambles e o Museu Ferroviário."
            },
            {
              clue: "Polite British Requests (Week 6): Upgrade both blunt lines into polite indirect questions: 1) 'Give us a table for 8!'  2) 'Split the bill!'",
              answer: "1) 'I was wondering if you had a table for eight?'  2) 'Would you mind splitting the bill for us, please?'",
              pt: "Transforme em pedidos educados britânicos: 'I was wondering if...' e 'Would you mind...?'."
            }
          ]
        },
        {
          title: "5. Describe & Improvise (Heads-Up!) 🎭",
          clues: [
            {
              clue: "Heads-Up (20s): Describe STOCK EXCHANGE in English WITHOUT saying: money, buy, sell, or shares!",
              answer: "Example: 'It's the financial marketplace where companies are listed and investors trade parts of businesses.'",
              pt: "Descreva 'bolsa de valores' (stock exchange) em inglês sem usar as palavras proibidas!"
            },
            {
              clue: "Heads-Up (20s): Describe ENGINEERING WORKS in English WITHOUT saying: train, repair, track, or closed!",
              answer: "Example: 'Planned maintenance on a railway line where workers fix things, so passengers have to take a different route or a bus.'",
              pt: "Descreva 'engineering works' (obras na linha férrea) sem usar as palavras proibidas!"
            },
            {
              clue: "Storytelling Hook (Week 2): Tell a 30-second mini-story about the RAINY RESTAURANT NEAR THE BIG ROCK (or the BIRDS IN YOUR LIVING ROOM) using Past Simple + Past Continuous!",
              answer: "Example: 'We were sitting in the restaurant when it started to pour with rain...' (Great practice for narrative tenses!)",
              pt: "Conte uma mini-história de 30s sobre o restaurante na chuva ou os pássaros na sala usando Past Simple + Past Continuous."
            },
            {
              clue: "2 Truths & 1 Lie (30s): Tell Lewis two true things and one believable lie about your UK trip, medical work, or your daughters' week—Lewis has to guess the lie!",
              answer: "Deliver all three with the exact same calm, confident tone!",
              pt: "Duas verdades e uma mentira sobre sua viagem ao Reino Unido, trabalho médico ou a semana das meninas!"
            },
            {
              clue: "45-Second Tour Leader Improv: Your flight lands at 2:00 PM, it's pouring rain in London, and the direct train to York is cancelled. Calmly lead your group to Plan B!",
              answer: "Bonus points for reassuring tone, clear next step, and promising a warm British pub dinner in York!",
              pt: "Improviso de 45s como Tour Leader: o voo pousou às 14h, está chovendo e o trem direto foi cancelado. Lidere o grupo para o Plano B!"
            }
          ]
        }
      ],
      final: {
        category: "THE YORK TOUR LEADER FINALE 🏆",
        clue: "60-Second Tour Leader Challenge: You've just landed at London Heathrow at 2:00 PM with your family & group. There are ENGINEERING WORKS on the LNER line to York. In 60 seconds: 1) Reassure everyone calmly, 2) Explain the ALTERNATIVE ROUTE using 'IN ORDER TO' and 'FLEXIBLE / OFF-PEAK TICKET', and 3) Promise a great BRITISH PUB DINNER in York!",
        answer: "Hit at least 3 target phrases (engineering works, in order to, flexible/off-peak ticket, direct train / change at, if the flight is delayed) with calm, confident leadership!",
        pt: "Desafio Final (60s): Você acabou de pousar em Heathrow às 14h com a família e há obras na linha para York. Acalme o grupo, explique a rota alternativa usando 'in order to' e 'flexible ticket', e prometa um ótimo jantar em um pub britânico!"
      }
    }
  };

  // State
  let state = {
    deckKey: "gabriela_main",
    deck: structuredClone(PRESET_DECKS.gabriela_main),
    usedTiles: {}, // "col-row": true
    dailyDoubleKey: "3-3",
    players: [
      { name: "Gabriela 🇧🇷", score: 0 },
      { name: "Lewis 🇬🇧", score: 0 }
    ],
    activePlayerIdx: 0,
    timerSeconds: 45,
    soundEnabled: true,
    musicEnabled: true
  };

  let activeTile = null; // { col, row, value, isDailyDouble, wager }
  let timerInterval = null;
  let audioCtx = null;
  let musicInterval = null;

  // DOM Elements
  const $ = (id) => document.getElementById(id);
  const presetSelect = $("presetSelect");
  const timerSelect = $("timerSelect");
  const soundToggleBtn = $("soundToggleBtn");
  const musicToggleBtn = $("musicToggleBtn");
  const scoreboardEl = $("scoreboard");
  const boardEl = $("jeopardyBoard");

  // Clue Modal
  const clueModal = $("clueModal");
  const modalCategory = $("modalCategory");
  const modalValue = $("modalValue");
  const dailyDoubleBadge = $("dailyDoubleBadge");
  const modalTimer = $("modalTimer");
  const wagerView = $("wagerView");
  const wagerPlayerSelect = $("wagerPlayerSelect");
  const wagerInput = $("wagerInput");
  const clueView = $("clueView");
  const clueText = $("clueText");
  const answerBox = $("answerBox");
  const answerText = $("answerText");
  const modalFooter = $("modalFooter");
  const revealAnswerBtn = $("revealAnswerBtn");
  const awardRow = $("awardRow");

  // Final Modal
  const finalModal = $("finalModal");
  const finalCategoryBadge = $("finalCategoryBadge");
  const finalWagerStage = $("finalWagerStage");
  const finalWagersList = $("finalWagersList");
  const finalClueStage = $("finalClueStage");
  const finalClueText = $("finalClueText");
  const finalAnswerBox = $("finalAnswerBox");
  const finalAnswerText = $("finalAnswerText");
  const finalResolveList = $("finalResolveList");

  // Editor Modal
  const editorModal = $("editorModal");
  const playerCountInput = $("playerCountInput");
  const playerNamesInputs = $("playerNamesInputs");
  const editorGrid = $("editorGrid");
  const editFinalCat = $("editFinalCat");
  const editFinalClue = $("editFinalClue");
  const editFinalAnswer = $("editFinalAnswer");

  // Sound Effects & Thinking Music via HTML5 <audio> + PCM WAV Generator
  function buildWavUrl(notes, waveType = "triangle", volume = 0.5) {
    const sampleRate = 22050;
    const totalSamples = notes.reduce((sum, n) => sum + Math.floor(n.dur * sampleRate), 0);
    const buffer = new ArrayBuffer(44 + totalSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + totalSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, totalSamples * 2, true);

    let offset = 44;
    for (const note of notes) {
      const len = Math.floor(note.dur * sampleRate);
      for (let i = 0; i < len; i++) {
        let sample = 0;
        if (note.freq > 0) {
          const t = i / sampleRate;
          const phase = (t * note.freq) % 1;
          if (waveType === "square") {
            sample = phase < 0.5 ? 1 : -1;
          } else if (waveType === "sawtooth") {
            sample = 2 * phase - 1;
          } else if (waveType === "triangle") {
            sample = 1 - 4 * Math.abs(phase - 0.5);
          } else {
            sample = Math.sin(2 * Math.PI * note.freq * t);
          }
          // Smooth attack & decay envelope
          const env = Math.min(1, i / 120) * Math.max(0, 1 - i / len);
          sample *= env * volume;
        }
        view.setInt16(offset, Math.max(-1, Math.min(1, sample)) * 32767, true);
        offset += 2;
      }
    }

    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }

  const AUDIO_URLS = {
    open: buildWavUrl([{ freq: 523.25, dur: 0.14 }], "triangle", 0.55),
    dailyDouble: buildWavUrl(
      [
        { freq: 440, dur: 0.12 },
        { freq: 554.37, dur: 0.12 },
        { freq: 659.25, dur: 0.28 }
      ],
      "square",
      0.45
    ),
    correct: buildWavUrl(
      [
        { freq: 523.25, dur: 0.12 },
        { freq: 783.99, dur: 0.25 }
      ],
      "triangle",
      0.6
    ),
    wrong: buildWavUrl([{ freq: 185, dur: 0.32 }], "sawtooth", 0.45),
    timeUp: buildWavUrl(
      [
        { freq: 330, dur: 0.16 },
        { freq: 0, dur: 0.04 },
        { freq: 247, dur: 0.34 }
      ],
      "sawtooth",
      0.5
    ),
    dot: buildWavUrl([{ freq: 660, dur: 0.08 }], "triangle", 0.45),
    think: buildWavUrl(
      [
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 329.63, dur: 0.3 },
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 0, dur: 0.3 },
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 },
        { freq: 587.33, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 493.88, dur: 0.3 }, { freq: 440.0, dur: 0.3 }
      ],
      "triangle",
      0.38
    )
  };

  const thinkAudio = new Audio(AUDIO_URLS.think);
  thinkAudio.loop = true;

  function playSound(key) {
    if (!state.soundEnabled) return;
    const url = AUDIO_URLS[key];
    if (!url) return;
    try {
      const a = new Audio(url);
      a.play().catch(() => {});
    } catch (_) {}
  }

  function playTone() {
    playSound("dot");
  }

  function stopThinkMusic() {
    try {
      thinkAudio.pause();
      thinkAudio.currentTime = 0;
    } catch (_) {}
  }

  function startThinkMusic() {
    stopThinkMusic();
    if (!state.musicEnabled) return;
    try {
      thinkAudio.currentTime = 0;
      thinkAudio.play().catch(() => {});
    } catch (_) {}
  }

  const sfx = {
    open: () => playSound("open"),
    dailyDouble: () => playSound("dailyDouble"),
    correct: () => playSound("correct"),
    wrong: () => playSound("wrong"),
    timeUp: () => playSound("timeUp")
  };

  function pickDailyDouble() {
    const numCols = state.deck?.categories?.length || 5;
    const col = Math.floor(Math.random() * numCols);
    const row = Math.floor(Math.random() * 3) + 1; // rows 1..3 ($200-$400)
    state.dailyDoubleKey = `${col}-${row}`;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        pickDailyDouble();
        return;
      }
      const parsed = JSON.parse(raw);
      if (parsed && parsed.deck && Array.isArray(parsed.deck.categories)) {
        state = { ...state, ...parsed };
      }
    } catch (_) {
      pickDailyDouble();
    }
  }

  function populatePresetSelect() {
    presetSelect.innerHTML = "";
    Object.entries(PRESET_DECKS).forEach(([key, deck]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = deck.name;
      presetSelect.appendChild(opt);
    });
    const customOpt = document.createElement("option");
    customOpt.value = "custom";
    customOpt.textContent = "Custom Board";
    presetSelect.appendChild(customOpt);
    presetSelect.value = state.deckKey;
  }

  function renderScoreboard() {
    scoreboardEl.innerHTML = "";
    state.players.forEach((player, idx) => {
      const card = document.createElement("div");
      card.className = `player-card${idx === state.activePlayerIdx ? " active-turn" : ""}`;
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      });

      const info = document.createElement("div");
      info.className = "player-info";
      const nameEl = document.createElement("div");
      nameEl.className = "player-name";
      nameEl.textContent = player.name;

      const scoreEl = document.createElement("div");
      scoreEl.className = `player-score${player.score < 0 ? " negative" : ""}`;
      scoreEl.textContent = `${player.score < 0 ? "-" : ""}$${Math.abs(player.score)}`;

      info.append(nameEl, scoreEl);

      const nudge = document.createElement("div");
      nudge.className = "player-nudge";
      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "nudge-btn";
      plusBtn.textContent = "+100";
      plusBtn.onclick = () => {
        player.score += 100;
        saveState();
        renderScoreboard();
      };

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "nudge-btn";
      minusBtn.textContent = "-100";
      minusBtn.onclick = () => {
        player.score -= 100;
        saveState();
        renderScoreboard();
      };

      nudge.append(plusBtn, minusBtn);
      card.append(info, nudge);
      scoreboardEl.appendChild(card);
    });
  }

  function renderBoard() {
    boardEl.innerHTML = "";
    const numCols = state.deck.categories.length;
    boardEl.style.gridTemplateColumns = `repeat(${numCols}, 1fr)`;

    // Category Headers
    state.deck.categories.forEach((cat) => {
      const header = document.createElement("div");
      header.className = "cat-header";
      header.textContent = cat.title;
      boardEl.appendChild(header);
    });

    // Clue Tiles (5 rows x N cols)
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < numCols; col++) {
        const key = `${col}-${row}`;
        const used = Boolean(state.usedTiles[key]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `clue-tile${used ? " used" : ""}`;
        btn.disabled = used;
        btn.textContent = `$${VALUES[row]}`;
        btn.addEventListener("click", () => openTile(col, row));
        boardEl.appendChild(btn);
      }
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    stopThinkMusic();
  }

  function startTimer() {
    stopTimer();
    const secs = Number(state.timerSeconds);
    if (!secs) {
      modalTimer.classList.add("hidden");
      return;
    }
    let remaining = secs;
    modalTimer.classList.remove("hidden", "danger");
    modalTimer.textContent = remaining;
    startThinkMusic();

    timerInterval = setInterval(() => {
      remaining -= 1;
      modalTimer.textContent = remaining;
      if (remaining <= 5 && remaining > 0) {
        modalTimer.classList.add("danger");
      }
      if (remaining <= 0) {
        stopTimer();
        modalTimer.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  function renderAwardButtons() {
    awardRow.innerHTML = "";
    const pts = activeTile.wager ?? activeTile.value;

    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const winBtn = document.createElement("button");
      winBtn.type = "button";
      winBtn.className = "btn btn-green";
      winBtn.textContent = `+$${pts}`;
      winBtn.onclick = () => {
        sfx.correct();
        player.score += pts;
        state.activePlayerIdx = idx;
        finishTile();
      };

      const loseBtn = document.createElement("button");
      loseBtn.type = "button";
      loseBtn.className = "btn btn-red";
      loseBtn.textContent = `-$${pts}`;
      loseBtn.onclick = () => {
        sfx.wrong();
        player.score -= pts;
        saveState();
        renderScoreboard();
      };

      group.append(label, winBtn, loseBtn);
      awardRow.appendChild(group);
    });

    const passBtn = document.createElement("button");
    passBtn.type = "button";
    passBtn.className = "btn btn-ghost";
    passBtn.textContent = "Pass / No Points";
    passBtn.onclick = finishTile;
    awardRow.appendChild(passBtn);
  }

  function openTile(col, row) {
    const key = `${col}-${row}`;
    const cat = state.deck.categories[col];
    const item = cat.clues[row];
    const value = VALUES[row];
    const isDD = key === state.dailyDoubleKey;

    activeTile = { col, row, key, value, isDailyDouble: isDD, wager: null, item };

    modalCategory.textContent = cat.title;
    modalValue.textContent = `$${value}`;
    clueText.textContent = item.clue;
    answerText.textContent = item.answer;
    answerBox.classList.add("hidden");
    $("clueTranslateBox").classList.add("hidden");
    revealAnswerBtn.classList.remove("hidden");

    if (isDD) {
      sfx.dailyDouble();
      dailyDoubleBadge.classList.remove("hidden");
      wagerView.classList.remove("hidden");
      clueView.classList.add("hidden");
      modalFooter.classList.add("hidden");
      modalTimer.classList.add("hidden");

      wagerPlayerSelect.innerHTML = "";
      state.players.forEach((p, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${p.name} ($${p.score})`;
        wagerPlayerSelect.appendChild(opt);
      });
      wagerPlayerSelect.value = String(state.activePlayerIdx);
      wagerInput.value = String(Math.max(value, 400));
    } else {
      sfx.open();
      dailyDoubleBadge.classList.add("hidden");
      wagerView.classList.add("hidden");
      clueView.classList.remove("hidden");
      modalFooter.classList.remove("hidden");
      renderAwardButtons();
      startTimer();
    }

    clueModal.classList.remove("hidden");
  }

  function lockDailyDoubleWager() {
    const idx = Number(wagerPlayerSelect.value);
    const wager = Math.max(50, Number(wagerInput.value) || activeTile.value);
    state.activePlayerIdx = idx;
    activeTile.wager = wager;
    modalValue.textContent = `$${wager} WAGER`;

    wagerView.classList.add("hidden");
    clueView.classList.remove("hidden");
    modalFooter.classList.remove("hidden");
    renderAwardButtons();
    renderScoreboard();
    startTimer();
  }

  function finishTile() {
    if (activeTile) {
      state.usedTiles[activeTile.key] = true;
    }
    closeClueModal();
    saveState();
    renderScoreboard();
    renderBoard();
  }

  function closeClueModal() {
    stopTimer();
    clueModal.classList.add("hidden");
    activeTile = null;
  }

  // Final Jeopardy
  function openFinalJeopardy() {
    const finalData = state.deck.final || PRESET_DECKS.gabriela_main.final;
    finalCategoryBadge.textContent = finalData.category;
    finalClueText.textContent = finalData.clue;
    finalAnswerText.textContent = finalData.answer;

    finalWagerStage.classList.remove("hidden");
    finalClueStage.classList.add("hidden");
    finalAnswerBox.classList.add("hidden");
    $("finalTranslateBox").classList.add("hidden");
    finalResolveList.classList.add("hidden");

    finalWagersList.innerHTML = "";
    state.players.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = "final-player-row";
      row.innerHTML = `
        <strong>${p.name} (Score: $${p.score})</strong>
        <label>Wager: <input type="number" class="final-wager-input" data-idx="${idx}" min="0" step="50" value="${Math.max(0, Math.min(500, p.score))}" /></label>
      `;
      finalWagersList.appendChild(row);
    });

    finalModal.classList.remove("hidden");
  }

  function revealFinalClue() {
    sfx.open();
    const wagers = [...document.querySelectorAll(".final-wager-input")].map((el) =>
      Math.max(0, Number(el.value) || 0)
    );

    finalWagerStage.classList.add("hidden");
    finalClueStage.classList.remove("hidden");

    finalResolveList.innerHTML = "";
    state.players.forEach((p, idx) => {
      const wager = wagers[idx] || 0;
      const box = document.createElement("div");
      box.className = "final-player-row";
      box.innerHTML = `<strong>${p.name} (Wager: $${wager})</strong>`;

      const btns = document.createElement("div");
      btns.style.display = "flex";
      btns.style.gap = "6px";

      const okBtn = document.createElement("button");
      okBtn.type = "button";
      okBtn.className = "btn btn-green";
      okBtn.textContent = `+$${wager}`;
      okBtn.onclick = () => {
        sfx.correct();
        p.score += wager;
        okBtn.disabled = true;
        badBtn.disabled = true;
        saveState();
        renderScoreboard();
      };

      const badBtn = document.createElement("button");
      badBtn.type = "button";
      badBtn.className = "btn btn-red";
      badBtn.textContent = `-$${wager}`;
      badBtn.onclick = () => {
        sfx.wrong();
        p.score -= wager;
        okBtn.disabled = true;
        badBtn.disabled = true;
        saveState();
        renderScoreboard();
      };

      btns.append(okBtn, badBtn);
      box.appendChild(btns);
      finalResolveList.appendChild(box);
    });
  }

  // Board Editor
  function renderPlayerNameInputs() {
    const count = Math.min(4, Math.max(1, Number(playerCountInput.value) || 2));
    playerCountInput.value = String(count);
    playerNamesInputs.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.value = state.players[i]?.name || `Player ${i + 1}`;
      inp.placeholder = `Player ${i + 1}`;
      inp.dataset.pidx = String(i);
      playerNamesInputs.appendChild(inp);
    }
  }

  function openEditor() {
    playerCountInput.value = String(state.players.length);
    renderPlayerNameInputs();

    editorGrid.innerHTML = "";
    state.deck.categories.forEach((cat, col) => {
      const colEl = document.createElement("div");
      colEl.className = "editor-col";

      const catInp = document.createElement("input");
      catInp.type = "text";
      catInp.className = "editor-cat-input";
      catInp.value = cat.title;
      catInp.dataset.col = String(col);
      colEl.appendChild(catInp);

      cat.clues.forEach((item, row) => {
        const cell = document.createElement("div");
        cell.className = "editor-cell";
        cell.innerHTML = `<span class="editor-cell-val">$${VALUES[row]}</span>`;

        const clueArea = document.createElement("textarea");
        clueArea.value = item.clue;
        clueArea.placeholder = "Clue / Prompt";
        clueArea.dataset.col = String(col);
        clueArea.dataset.row = String(row);
        clueArea.dataset.field = "clue";

        const ansArea = document.createElement("textarea");
        ansArea.value = item.answer;
        ansArea.placeholder = "Answer";
        ansArea.dataset.col = String(col);
        ansArea.dataset.row = String(row);
        ansArea.dataset.field = "answer";

        cell.append(clueArea, ansArea);
        colEl.appendChild(cell);
      });

      editorGrid.appendChild(colEl);
    });

    const finalData = state.deck.final || PRESET_DECKS.gabriela_main.final;
    editFinalCat.value = finalData.category;
    editFinalClue.value = finalData.clue;
    editFinalAnswer.value = finalData.answer;

    editorModal.classList.remove("hidden");
  }

  function saveEditorChanges() {
    const newPlayers = [...playerNamesInputs.querySelectorAll("input")].map((inp, i) => ({
      name: inp.value.trim() || `Player ${i + 1}`,
      score: state.players[i]?.score ?? 0
    }));
    state.players = newPlayers;
    if (state.activePlayerIdx >= state.players.length) state.activePlayerIdx = 0;

    editorGrid.querySelectorAll(".editor-cat-input").forEach((inp) => {
      const col = Number(inp.dataset.col);
      state.deck.categories[col].title = inp.value.trim() || `Category ${col + 1}`;
    });

    editorGrid.querySelectorAll("textarea").forEach((ta) => {
      const col = Number(ta.dataset.col);
      const row = Number(ta.dataset.row);
      const field = ta.dataset.field;
      state.deck.categories[col].clues[row][field] = ta.value.trim();
    });

    state.deck.final = {
      category: editFinalCat.value.trim() || "FINAL JEOPARDY",
      clue: editFinalClue.value.trim() || "Bonus speaking challenge!",
      answer: editFinalAnswer.value.trim() || "Open-ended"
    };

    state.deckKey = "custom";
    presetSelect.value = "custom";
    saveState();
    renderScoreboard();
    renderBoard();
    editorModal.classList.add("hidden");
  }

  // Event Listeners
  presetSelect.addEventListener("change", () => {
    const key = presetSelect.value;
    if (key === "custom") return;
    state.deckKey = key;
    state.deck = structuredClone(PRESET_DECKS[key]);
    state.usedTiles = {};
    if (DEFAULT_PLAYER_BY_DECK[key] && state.players.length >= 1) {
      state.players[0].name = DEFAULT_PLAYER_BY_DECK[key];
      state.players.forEach((p) => { p.score = 0; });
      state.activePlayerIdx = 0;
    }
    blitzIdx = 0;
    tabooIdx = 0;
    structureTopicIdx = 0;
    pickDailyDouble();
    updateTranslateLabels();
    saveState();
    renderScoreboard();
    renderBoard();
  });

  timerSelect.addEventListener("change", () => {
    state.timerSeconds = Number(timerSelect.value);
    saveState();
  });

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
    if (state.soundEnabled) sfx.open();
    saveState();
  });

  musicToggleBtn.addEventListener("click", () => {
    state.musicEnabled = !state.musicEnabled;
    musicToggleBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🔇 Music Off";
    if (!state.musicEnabled) {
      stopThinkMusic();
    } else if (!clueModal.classList.contains("hidden") && timerInterval) {
      startThinkMusic();
    }
    saveState();
  });

  $("resetBoardBtn").addEventListener("click", () => {
    state.usedTiles = {};
    state.players.forEach((p) => (p.score = 0));
    pickDailyDouble();
    saveState();
    renderScoreboard();
    renderBoard();
  });

  $("closeModalBtn").addEventListener("click", closeClueModal);
  $("lockWagerBtn").addEventListener("click", lockDailyDoubleWager);
  revealAnswerBtn.addEventListener("click", () => {
    stopTimer();
    answerBox.classList.remove("hidden");
    revealAnswerBtn.classList.add("hidden");
  });

  $("finalJeopardyBtn").addEventListener("click", openFinalJeopardy);
  $("closeFinalBtn").addEventListener("click", () => {
    stopThinkMusic();
    finalModal.classList.add("hidden");
  });
  $("revealFinalClueBtn").addEventListener("click", () => {
    revealFinalClue();
    startThinkMusic();
  });
  $("showFinalAnswerBtn").addEventListener("click", () => {
    stopThinkMusic();
    finalAnswerBox.classList.remove("hidden");
    finalResolveList.classList.remove("hidden");
  });

  $("editBoardBtn").addEventListener("click", openEditor);
  $("closeEditorBtn").addEventListener("click", () => editorModal.classList.add("hidden"));
  playerCountInput.addEventListener("change", renderPlayerNameInputs);
  $("saveEditorBtn").addEventListener("click", saveEditorChanges);

  $("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.deck, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "preply-jeopardy-deck.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (Array.isArray(imported.categories) && imported.categories.length >= 5) {
          state.deck = imported;
          state.deckKey = "custom";
          state.usedTiles = {};
          saveState();
          openEditor();
          renderBoard();
        } else {
          alert("Invalid Jeopardy JSON format (expected at least 5 categories).");
        }
      } catch {
        alert("Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
  });

  document.addEventListener("keydown", (e) => {
    if (clueModal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeClueModal();
    if (e.code === "Space" && wagerView.classList.contains("hidden")) {
      e.preventDefault();
      stopTimer();
      answerBox.classList.remove("hidden");
      revealAnswerBtn.classList.add("hidden");
    }
  });

  // =========================


  // =========================
  // Gabriela Bonus Round Data
  // =========================
  const GABRIELA_BLITZ_PROMPTS = [
    "Name 5 UK CITIES or TRAIN STATIONS (e.g. London, York, Oxford, Heathrow) in 15 seconds!",
    "Name 5 BRITISH PUB FOODS or DRINKS (e.g. Fish & Chips, Sunday Roast, Gravy) in 15 seconds!",
    "Name 5 COMMON ALLERGENS or DIETARY LABELS (e.g. Gluten-free, Dairy-free, Nuts) in 15 seconds!",
    "Name 5 MEDICAL TERMS or SYMPTOMS (e.g. inflammation, tendon, antibiotic, pain) in 15 seconds!",
    "Name 5 WEATHER or NATURAL DISASTER WORDS (e.g. storm, valley, flood, landslide) in 15 seconds!",
    "Name 5 POLITE TRAVEL PHRASES (e.g. 'I was wondering...', 'Would you mind...') in 15 seconds!"
  ];

  const GABRIELA_BLITZ_PORTUGUESE = [
    "Cite 5 cidades do Reino Unido ou estações de trem em 15 segundos!",
    "Cite 5 comidas ou bebidas típicas de pub britânico em 15 segundos!",
    "Cite 5 alergênicos ou rótulos alimentares comuns em 15 segundos!",
    "Cite 5 termos médicos ou sintomas em inglês em 15 segundos!",
    "Cite 5 palavras sobre clima ou desastres naturais em 15 segundos!",
    "Cite 5 frases educadas de viagem em inglês em 15 segundos!"
  ];

  function isGabrielaDeck() {
    return state.deckKey === "gabriela_main";
  }

  function getBlitzPrompts() {
    return GABRIELA_BLITZ_PROMPTS;
  }

  function getBlitzDurationMs() {
    return 15000;
  }

  const blitzModal = $("blitzModal");
  const blitzTimerEl = $("blitzTimer");
  const blitzCounterLabel = $("blitzCounterLabel");
  const blitzPromptEl = $("blitzPrompt");
  const blitzDots = [...document.querySelectorAll("#blitzDots .blitz-dot")];
  const blitzAwardRow = $("blitzAwardRow");

  let blitzIdx = 0;
  let blitzInterval = null;
  let blitzRemainingMs = 10000;

  function stopBlitzTimer() {
    if (blitzInterval) {
      clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function renderBlitzPrompt() {
    stopBlitzTimer();
    const prompts = getBlitzPrompts();
    if (blitzIdx >= prompts.length) blitzIdx = 0;
    blitzRemainingMs = getBlitzDurationMs();
    blitzTimerEl.textContent = (blitzRemainingMs / 1000).toFixed(1);
    blitzTimerEl.classList.remove("danger");
    blitzCounterLabel.textContent = `Prompt ${blitzIdx + 1} of ${prompts.length}`;
    blitzPromptEl.textContent = prompts[blitzIdx];
    const blitzBadge = blitzModal?.querySelector(".dd-badge");
    if (blitzBadge) blitzBadge.textContent = `5 IN ${Math.round(blitzRemainingMs / 1000)} SECONDS`;
    const startBtn = $("blitzStartBtn");
    if (startBtn) {
      startBtn.textContent = "▶ Start 15s Timer";
    }
    $("blitzTranslateBox").classList.add("hidden");
    blitzDots.forEach((d) => d.classList.remove("checked"));
  }

  function renderBlitzAwardButtons() {
    blitzAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const winBtn = document.createElement("button");
      winBtn.type = "button";
      winBtn.className = "btn btn-green";
      winBtn.textContent = "+$300 (5/5)";
      winBtn.onclick = () => {
        sfx.correct();
        player.score += 300;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      };

      const partialBtn = document.createElement("button");
      partialBtn.type = "button";
      partialBtn.className = "btn btn-secondary";
      partialBtn.textContent = "+$100";
      partialBtn.onclick = () => {
        sfx.open();
        player.score += 100;
        saveState();
        renderScoreboard();
      };

      group.append(label, winBtn, partialBtn);
      blitzAwardRow.appendChild(group);
    });
  }

  function startBlitzTimer() {
    stopBlitzTimer();
    blitzRemainingMs = getBlitzDurationMs();
    blitzTimerEl.classList.remove("danger");
    sfx.open();

    blitzInterval = setInterval(() => {
      blitzRemainingMs -= 100;
      if (blitzRemainingMs <= 3000 && blitzRemainingMs > 0) {
        blitzTimerEl.classList.add("danger");
      }
      if (blitzRemainingMs <= 0) {
        stopBlitzTimer();
        blitzTimerEl.textContent = "0.0";
        sfx.timeUp();
        return;
      }
      blitzTimerEl.textContent = (blitzRemainingMs / 1000).toFixed(1);
    }, 100);
  }

  blitzDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      dot.classList.toggle("checked");
      playTone(660, 0.06, "triangle");
    });
  });

  $("blitzBtn").addEventListener("click", () => {
    renderBlitzPrompt();
    renderBlitzAwardButtons();
    blitzModal.classList.remove("hidden");
  });

  $("closeBlitzBtn").addEventListener("click", () => {
    stopBlitzTimer();
    blitzModal.classList.add("hidden");
  });

  $("blitzStartBtn").addEventListener("click", startBlitzTimer);
  $("blitzNextBtn").addEventListener("click", () => {
    const prompts = getBlitzPrompts();
    blitzIdx = (blitzIdx + 1) % prompts.length;
    renderBlitzPrompt();
  });

  // =========================
  // Bonus Round 2: Taboo
  // =========================


  // =========================
  // Bonus Round 2: Taboo (Heads Up Style)
  // =========================
  const GABRIELA_TABOO_CARDS = [
    { target: "ENGINEERING WORKS 🚆", forbidden: ["train", "repair", "track", "closed"], pt: "Obras de manutenção na linha férrea britânica." },
    { target: "FLIGHT DELAY ✈️", forbidden: ["plane", "late", "airport", "wait"], pt: "Atraso no voo (use 'if the flight is delayed')." },
    { target: "OFF-PEAK TICKET 🎫", forbidden: ["cheap", "rush", "train", "time"], pt: "Passagem fora do horário de pico (mais barata e flexível)." },
    { target: "INFLAMMATION 🩺", forbidden: ["swelling", "pain", "tendon", "doctor"], pt: "Inflamação (como na epicondilite lateral / cotovelo de tenista)." },
    { target: "STOCK EXCHANGE 📈", forbidden: ["money", "buy", "sell", "shares"], pt: "Bolsa de valores (onde ações são negociadas)." },
    { target: "SUNDAY ROAST 🍽️", forbidden: ["meat", "potato", "gravy", "British"], pt: "Prato tradicional britânico de domingo com carne assada e molho." },
    { target: "YORK MINSTER ⛪", forbidden: ["cathedral", "church", "York", "old"], pt: "Famosa catedral gótica na cidade de York." },
    { target: "MEMBERSHIP 🪪", forbidden: ["club", "join", "associate", "card"], pt: "Associação / ser membro de um clube (para comprar ingressos)." },
    { target: "LANDSLIDE ⛰️", forbidden: ["rock", "hill", "rain", "fall"], pt: "Deslizamento de terra / queda de pedras na encosta." },
    { target: "ALLERGENS 🥜", forbidden: ["food", "nuts", "gluten", "sick"], pt: "Alergênicos em alimentos (nozes, glúten, laticínios, etc.)." }
  ];

  function getTabooCards() {
    return GABRIELA_TABOO_CARDS;
  }

  const tabooModal = $("tabooModal");
  const tabooTimerEl = $("tabooTimer");
  const tabooRoundScoreEl = $("tabooRoundScore");
  const tabooTargetEl = $("tabooTarget");
  const tabooListEl = $("tabooList");
  const tabooAwardRow = $("tabooAwardRow");

  let tabooIdx = 0;
  let tabooRoundPoints = 0;
  let tabooInterval = null;
  let tabooRemaining = 45;

  function stopTabooTimer() {
    if (tabooInterval) {
      clearInterval(tabooInterval);
      tabooInterval = null;
    }
  }

  function renderTabooCard() {
    const cards = getTabooCards();
    if (tabooIdx >= cards.length) tabooIdx = 0;
    const card = cards[tabooIdx];
    tabooTargetEl.textContent = card.target;
    $("tabooTranslateBox").classList.add("hidden");
    const forbiddenLabel = document.querySelector(".taboo-forbidden-label");
    if (forbiddenLabel) {
      forbiddenLabel.textContent = state.deckKey === "abdi" ? "SPEAKING HELPER CLUES" : "FORBIDDEN WORDS";
    }
    tabooListEl.innerHTML = "";
    card.forbidden.forEach((word) => {
      const li = document.createElement("li");
      li.textContent = word;
      tabooListEl.appendChild(li);
    });
    tabooRoundScoreEl.textContent = `Round: ${tabooRoundPoints < 0 ? "-" : ""}$${Math.abs(tabooRoundPoints)}`;
  }

  function renderTabooAwardButtons() {
    tabooAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-gold";
      btn.textContent = `Bank Round to ${player.name}`;
      btn.onclick = () => {
        sfx.correct();
        player.score += tabooRoundPoints;
        state.activePlayerIdx = idx;
        tabooRoundPoints = 0;
        renderTabooCard();
        saveState();
        renderScoreboard();
      };
      tabooAwardRow.appendChild(btn);
    });
  }

  function startTabooTimer() {
    stopTabooTimer();
    tabooRemaining = 45;
    tabooTimerEl.textContent = "45";
    tabooTimerEl.classList.remove("danger");
    sfx.open();

    tabooInterval = setInterval(() => {
      tabooRemaining -= 1;
      tabooTimerEl.textContent = String(tabooRemaining);
      if (tabooRemaining <= 10 && tabooRemaining > 0) {
        tabooTimerEl.classList.add("danger");
      }
      if (tabooRemaining <= 0) {
        stopTabooTimer();
        tabooTimerEl.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  $("tabooBtn").addEventListener("click", () => {
    stopTabooTimer();
    tabooRemaining = 45;
    tabooTimerEl.textContent = "45";
    tabooTimerEl.classList.remove("danger");
    tabooRoundPoints = 0;
    renderTabooCard();
    renderTabooAwardButtons();
    tabooModal.classList.remove("hidden");
  });

  $("closeTabooBtn").addEventListener("click", () => {
    stopTabooTimer();
    tabooModal.classList.add("hidden");
  });

  $("tabooStartBtn").addEventListener("click", startTabooTimer);
  $("tabooGotItBtn").addEventListener("click", () => {
    sfx.correct();
    tabooRoundPoints += 200;
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  $("tabooBuzzBtn").addEventListener("click", () => {
    sfx.wrong();
    tabooRoundPoints -= 100;
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  $("tabooNextBtn").addEventListener("click", () => {
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  // =========================
  // Slow Speech (TTS) & Afaan Oromoo / Italian Translation Helper
  // =========================
  function speakSlowEnglish(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = String(text || "").replace(/[🟢🔴⏰🍕🇪🇹🏙️🌍📅❌✅]/g, "").trim();
      if (!clean) return;
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-US";
      u.rate = state.deckKey === "abdi" ? 0.78 : 0.92;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  if ($("speakClueBtn")) {
    $("speakClueBtn").addEventListener("click", () => {
      const ansVisible = !answerBox.classList.contains("hidden");
      const textToRead = ansVisible ? `${clueText.textContent}. ${answerText.textContent}` : clueText.textContent;
      speakSlowEnglish(textToRead);
    });
  }

  if ($("speakFinalBtn")) {
    $("speakFinalBtn").addEventListener("click", () => {
      const ansVisible = !finalAnswerBox.classList.contains("hidden");
      const textToRead = ansVisible ? `${finalClueText.textContent}. ${finalAnswerText.textContent}` : finalClueText.textContent;
      speakSlowEnglish(textToRead);
    });
  }

  // =========================
  // Language Hint & Translation Helpers (Portuguese for Gabriela)
  // =========================
  function updateTranslateLabels() {
    const badgeText = "🇧🇷 Português";
    const btnFullText = "🇧🇷 Dica em Português";
    const btnShortText = "🇧🇷 Português";

    ["clueTranslateLabel", "finalTranslateLabel", "blitzTranslateLabel", "tabooTranslateLabel"].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = badgeText;
    });
    if ($("translateClueBtn")) $("translateClueBtn").textContent = btnFullText;
    if ($("translateFinalBtn")) $("translateFinalBtn").textContent = btnFullText;
    if ($("translateBlitzBtn")) $("translateBlitzBtn").textContent = btnShortText;
    if ($("translateTabooBtn")) $("translateTabooBtn").textContent = btnShortText;
  }

  const translationCache = new Map();

  async function translateText(text, targetLang = "es") {
    const clean = (text || "").trim();
    if (!clean) return "";
    const cacheKey = `${targetLang}:${clean}`;
    if (translationCache.has(cacheKey)) return translationCache.get(cacheKey);

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const translated = (data?.[0] || []).map((part) => part?.[0] || "").join("").trim();
        if (translated) {
          translationCache.set(cacheKey, translated);
          return translated;
        }
      }
    } catch (_) {}

    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|${targetLang}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const translated = data?.responseData?.translatedText?.trim();
        if (translated) {
          translationCache.set(cacheKey, translated);
          return translated;
        }
      }
    } catch (_) {}

    return null;
  }

  async function handleTranslateClick(btn, boxEl, textEl, getSourceText, getDirectHint) {
    if (!boxEl.classList.contains("hidden")) {
      boxEl.classList.add("hidden");
      return;
    }
    updateTranslateLabels();

    if (typeof getDirectHint === "function") {
      const direct = getDirectHint();
      if (direct) {
        textEl.textContent = direct;
        boxEl.classList.remove("hidden");
        return;
      }
    }

    const targetLang = "pt";
    const source = getSourceText();
    const originalLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ Translating...";
    const translated = await translateText(source, targetLang);
    btn.disabled = false;
    btn.textContent = originalLabel;

    if (translated) {
      textEl.textContent = translated;
      boxEl.classList.remove("hidden");
    } else {
      window.open(`https://translate.google.com/?sl=en&tl=${targetLang}&text=${encodeURIComponent(source)}&op=translate`, "_blank");
    }
  }

  $("translateClueBtn").addEventListener("click", () => {
    const clue = clueText.textContent;
    const ansVisible = !answerBox.classList.contains("hidden");
    const source = ansVisible ? `${clue}\n\nAnswer: ${answerText.textContent}` : clue;
    handleTranslateClick(
      $("translateClueBtn"),
      $("clueTranslateBox"),
      $("clueTranslateText"),
      () => source,
      () => activeTile?.item?.pt
    );
  });

  $("translateFinalBtn").addEventListener("click", () => {
    handleTranslateClick(
      $("translateFinalBtn"),
      $("finalTranslateBox"),
      $("finalTranslateText"),
      () => finalClueText.textContent,
      () => state.deck?.final?.pt
    );
  });

  $("translateBlitzBtn").addEventListener("click", () => {
    handleTranslateClick(
      $("translateBlitzBtn"),
      $("blitzTranslateBox"),
      $("blitzTranslateText"),
      () => blitzPromptEl.textContent,
      () => GABRIELA_BLITZ_PORTUGUESE[blitzIdx]
    );
  });

  $("translateTabooBtn").addEventListener("click", () => {
    const cards = getTabooCards();
    const card = cards[tabooIdx];
    const source = `${card.target} (${card.forbidden.join(", ")})`;
    handleTranslateClick(
      $("translateTabooBtn"),
      $("tabooTranslateBox"),
      $("tabooTranslateText"),
      () => source,
      () => card?.pt
    );
  });


  // =========================
  // Bonus Round 3: Structure Sprint (Gabriela's UK Tour Leader & Fluency Drills)
  // =========================
  const GABRIELA_STRUCTURE_TOPICS = [
    {
      topic: "UK Tour Leader: Train Disruption Plan B 🚆",
      framework: "CALM • COMPARE • DECIDE",
      phases: ["1. CALM UPDATE", "2. COMPARE OPTIONS", "3. FINAL DECISION"],
      tips: [
        "Calm Update: 'There are engineering works on the direct line to York, so let's stay calm and look at Plan B.'",
        "Compare Options: 'We can take a 5-hour coach, a train with a change, or travel in the evening—though if the flight is delayed, a flexible ticket helps.'",
        "Final Decision: 'In order to keep everyone comfortable with luggage and kids, here is our plan...'"
      ]
    },
    {
      topic: "Calling the York Hotel (Early Luggage & Delay) 🏨",
      framework: "POLITE GREETING • REQUEST • THANK YOU",
      phases: ["1. POLITE OPENING", "2. LUGGAGE & DELAY", "3. CONFIRM DETAILS"],
      tips: [
        "Polite Opening: 'Good afternoon, I was wondering if you could help me with our group reservation for January 30th.'",
        "Luggage & Delay: 'If our flight or train is delayed, would it be possible to adjust check-in or store our luggage early?'",
        "Confirm: 'Thank you so much—could you confirm what time reception closes?'"
      ]
    },
    {
      topic: "British Pub Table & Dietary Check 🍽️",
      framework: "INDIRECT ASK • ALLERGENS • BILL",
      phases: ["1. TABLE REQUEST", "2. DIETARY CHECK", "3. SPLITTING BILL"],
      tips: [
        "Table Request: 'I was wondering if you had a table for eight near the window?'",
        "Dietary Check: 'Could you tell me which dishes are gluten-free or dairy-free? One of our group has a nut allergy.'",
        "Splitting Bill: 'Would you mind splitting the bill for us when we're finished?'"
      ]
    },
    {
      topic: "Doctor's Consultation: Arm & Tendon Pain 🩺",
      framework: "QUESTIONS • DIAGNOSIS • ADVICE",
      phases: ["1. ASK QUESTIONS", "2. SIMPLE DIAGNOSIS", "3. POLITE ADVICE"],
      tips: [
        "Ask Questions: 'How long has your elbow been hurting? Do you use your phone or computer all day?'",
        "Diagnosis: 'It sounds like lateral epicondylitis—a tendon inflammation from repetitive movement.'",
        "Polite Advice: 'I'd recommend resting your arm and taking an anti-inflammatory rather than an antibiotic.'"
      ]
    },
    {
      topic: "Storytelling: The Rainy Night in Brazil 🌧️",
      framework: "SETTING • TENSION • RESOLUTION",
      phases: ["1. SET THE SCENE", "2. BUILD TENSION", "3. WRAP-UP"],
      tips: [
        "Set the Scene: 'We were sitting in a restaurant near a huge rock when it started to pour with rain.' (Past Continuous + Past Simple!)",
        "Build Tension: 'Water began to leak inside, and on the main street floodwater can sweep cars away.'",
        "Wrap-Up: 'We had to wait 40 minutes before we could safely get home!'"
      ]
    }
  ];

  function getStructureTopics() {
    return GABRIELA_STRUCTURE_TOPICS;
  }

  const structureModal = $("structureModal");
  const structureTimerEl = $("structureTimer");
  const structureFrameworkBadge = $("structureFrameworkBadge");
  const structureCounterLabel = $("structureCounterLabel");
  const structurePromptEl = $("structurePrompt");
  const structureTipEl = $("structureTip");
  const structurePhasesWrap = $("structurePhases");
  const structurePhaseBtns = [...document.querySelectorAll("#structurePhases .phase-pill")];
  const structureAwardRow = $("structureAwardRow");
  const fillerCountEl = $("fillerCount");

  let structureTopicIdx = 0;
  let structurePhaseIdx = 0;
  let structureInterval = null;
  let structureRemaining = 60;
  let fillerSlips = 0;

  function stopStructureTimer() {
    if (structureInterval) {
      clearInterval(structureInterval);
      structureInterval = null;
    }
  }

  function renderStructureView() {
    stopStructureTimer();
    const topics = getStructureTopics();
    if (structureTopicIdx >= topics.length) structureTopicIdx = 0;
    structureRemaining = 60;
    structureTimerEl.textContent = "60";
    structureTimerEl.classList.remove("danger");

    const item = topics[structureTopicIdx];
    structureFrameworkBadge.textContent = item.framework;
    structureCounterLabel.textContent = `Topic ${structureTopicIdx + 1} of ${topics.length}`;
    structurePromptEl.textContent = item.topic;
    structureTipEl.textContent = item.tips[structurePhaseIdx];

    structurePhaseBtns.forEach((btn, i) => {
      btn.textContent = item.phases[i];
      btn.classList.toggle("active", i === structurePhaseIdx);
      btn.classList.toggle("done", i < structurePhaseIdx);
    });
  }

  function renderStructureAwardButtons() {
    structureAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const phaseBtn = document.createElement("button");
      phaseBtn.type = "button";
      phaseBtn.className = "btn btn-secondary";
      phaseBtn.textContent = "+$150 (Phase)";
      phaseBtn.onclick = () => {
        sfx.open();
        player.score += 150;
        saveState();
        renderScoreboard();
      };

      const cleanBtn = document.createElement("button");
      cleanBtn.type = "button";
      cleanBtn.className = "btn btn-green";
      cleanBtn.textContent = "+$500 (Clean Sprint!)";
      cleanBtn.onclick = () => {
        sfx.correct();
        player.score += 500;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      };

      group.append(label, phaseBtn, cleanBtn);
      structureAwardRow.appendChild(group);
    });
  }

  function startStructureTimer() {
    stopStructureTimer();
    structureRemaining = 60;
    structureTimerEl.textContent = "60";
    structureTimerEl.classList.remove("danger");
    sfx.open();

    structureInterval = setInterval(() => {
      structureRemaining -= 1;
      structureTimerEl.textContent = String(structureRemaining);
      if (structureRemaining <= 5 && structureRemaining > 0) {
        structureTimerEl.classList.add("danger");
      }
      if (structureRemaining <= 0) {
        stopStructureTimer();
        structureTimerEl.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  structurePhaseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      structurePhaseIdx = Number(btn.dataset.phase);
      renderStructureView();
    });
  });

  $("structureBtn").addEventListener("click", () => {
    structurePhaseIdx = 0;
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
    renderStructureView();
    renderStructureAwardButtons();
    structureModal.classList.remove("hidden");
  });

  $("closeStructureBtn").addEventListener("click", () => {
    stopStructureTimer();
    structureModal.classList.add("hidden");
  });

  $("structureStartBtn").addEventListener("click", startStructureTimer);

  $("structureNextPhaseBtn").addEventListener("click", () => {
    structurePhaseIdx = (structurePhaseIdx + 1) % 3;
    renderStructureView();
  });

  $("structureNextTopicBtn").addEventListener("click", () => {
    const topics = getStructureTopics();
    structureTopicIdx = (structureTopicIdx + 1) % topics.length;
    structurePhaseIdx = 0;
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
    renderStructureView();
  });

  $("fillerPlusBtn").addEventListener("click", () => {
    sfx.wrong();
    fillerSlips += 1;
    fillerCountEl.textContent = String(fillerSlips);
  });

  $("fillerResetBtn").addEventListener("click", () => {
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
  });

  // =========================
  // How to Play Modal (Afaan Oromoo - Qubee)
  // =========================
  const howToPlayModal = $("howToPlayModal");
  if ($("howToPlayBtn") && howToPlayModal) {
    $("howToPlayBtn").addEventListener("click", () => {
      sfx.open();
      howToPlayModal.classList.remove("hidden");
    });
  }
  if ($("closeHowToPlayBtn") && howToPlayModal) {
    $("closeHowToPlayBtn").addEventListener("click", () => {
      howToPlayModal.classList.add("hidden");
    });
  }
  if ($("startFromHowToBtn") && howToPlayModal) {
    $("startFromHowToBtn").addEventListener("click", () => {
      sfx.correct();
      howToPlayModal.classList.add("hidden");
    });
  }
  if ($("speakHowToPhraseBtn")) {
    $("speakHowToPhraseBtn").addEventListener("click", () => {
      speakSlowEnglish("Could I have UK Trip and Rail Logistics for three hundred, please?");
    });
  }

  // Init
  loadState();
  populatePresetSelect();
  updateTranslateLabels();
  timerSelect.value = String(state.timerSeconds);
  soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
  musicToggleBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🔇 Music Off";
  renderScoreboard();
  renderBoard();
})();
