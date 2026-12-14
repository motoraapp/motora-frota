import { tabletSettings } from './ui/tablet.js';
// Ponto de entrada modular do Claudinho Dois: integra estados, microfone, VAD, transcrição,
// barge-in, IA com streaming, voz neural, memória sincronizada, segurança e olhinhos AMOLED.

import {
  STORAGE_KEYS,
  getHubConfig,
  getProviderKey,
  getSelectedVoice,
  getStorage,
  isBargeInEnabled,
  isIOSDevice,
  isStaticHost,
  safeGet,
  safeSet,
} from './core/config.js';
import { ConversationState, ESTADOS } from './core/state.js';
import { AdaptiveVAD } from './audio/vad.js';
import { MicrophoneManager } from './audio/microphone.js';
import { TranscriptionManager, createLocalWhisperLoader, limparTranscricao, transcreverComGroq } from './audio/transcription.js';
import { sintetizarVozNeural } from './audio/tts.js';
import { SpeechQueue } from './audio/playback.js';
import { BargeInController } from './audio/barge-in.js';
import { AIProviderManager } from './ai/providers.js';
import { MemoryManager } from './ai/memory.js';
import { ConversationController } from './ai/conversation.js';
import { AntigravityClient } from './integrations/antigravity.js';
import { SupabaseMemoryClient } from './integrations/supabase.js';
import { initKaggleUI } from './integrations/kaggle.js';
import { DiagnosticsManager } from './ui/diagnostics.js';
import { EyesRenderer } from './ui/eyes.js';
import { OutputAnalyser } from './audio/output-analyser.js';
import { initVisualSettings, loadVisualPrefs } from './ui/visual-settings.js';
import {
  attachVersionBadge,
  createPasswordSpellingController,
  initFullscreenMode,
  initSettingsPanel,
  registerSafeServiceWorker,
} from './ui/settings.js';

export function bootstrapClaudinho() {
  const storage = getStorage();
  const staticHost = isStaticHost();
  const isIOS = isIOSDevice();
  const sessionId = 'claudinho-' + Math.random().toString(36).slice(2, 8);

  attachVersionBadge();

  // iOS referrer policy para evitar bloqueios em áudio
  if (isIOS && !document.querySelector('meta[name="referrer"]')) {
    try {
      const meta = document.createElement('meta');
      meta.name = 'referrer';
      meta.content = 'no-referrer';
      document.head.appendChild(meta);
    } catch (_) {}
  }

  // Elementos DOM preservados do index.html original
  const el = {
    amoledScreen: document.getElementById('amoledScreen'),
    rgbHalo: document.getElementById('rgbHalo'),
    headerLedDot: document.getElementById('headerLedDot'),
    statePill: document.getElementById('statePill'),
    heardLine: document.getElementById('heardLine'),
    replyLine: document.getElementById('replyLine'),
    timerPill: document.getElementById('timerPill'),
    timerLabel: document.getElementById('timerLabel'),
    timerCountdown: document.getElementById('timerCountdown'),
    orbCanvas: document.getElementById('orbCanvas'),
    faceStatus: document.getElementById('faceStatus'),
    btnFullscreenEyes: document.getElementById('btnFullscreenEyes'),
    btnGearToggle: document.getElementById('btnGearToggle'),
    btnStartAlwaysOn: document.getElementById('btnStartAlwaysOn'),
    btnStartLabel: document.getElementById('btnStartLabel'),
    btnResetMem: document.getElementById('btnResetMem'),
    btnHwPwr: document.getElementById('btnHwPwr'),
    btnHwBoot: document.getElementById('btnHwBoot'),
    orbTapZone: document.getElementById('orbTapZone'),
    touchMic: document.getElementById('touchMic'),
    touchMode: document.getElementById('touchMode'),
    touchTts: document.getElementById('touchTts'),
    listenBadge: document.getElementById('listenBadge'),
    micNote: document.getElementById('micNote'),
    vuFill: document.getElementById('vuFill'),
    textChatForm: document.getElementById('textChatForm'),
    textInput: document.getElementById('textInput'),
    serialOutput: document.getElementById('serialOutput'),
    btnClearSerial: document.getElementById('btnClearSerial'),
    brightnessSlider: document.getElementById('brightnessSlider'),
    brightnessVal: document.getElementById('brightnessVal'),
    ledColorPicker: document.getElementById('ledColorPicker'),
    ledHexVal: document.getElementById('ledHexVal'),
    psramVal: document.getElementById('psramVal'),
    heapVal: document.getElementById('heapVal'),
    uptimeLabel: document.getElementById('uptimeLabel'),
    aiProvider: document.getElementById('aiProvider'),
    aiApiKey: document.getElementById('aiApiKey'),
    voiceSelect: document.getElementById('voiceSelect'),
    aiKeyHelp: document.getElementById('aiKeyHelp'),
    providerStatus: document.getElementById('providerStatus'),
    chkAllowPassword: document.getElementById('chkAllowPassword'),
    btnPasswordMode: document.getElementById('btnPasswordMode'),
    pwMaskDisplay: document.getElementById('pwMaskDisplay'),
    kaggleUser: document.getElementById('kaggleUser'),
    kaggleKey: document.getElementById('kaggleKey'),
    kaggleSlug: document.getElementById('kaggleSlug'),
    kaggleStatus: document.getElementById('kaggleStatus'),
    kaggleJsonFile: document.getElementById('kaggleJsonFile'),
    btnKaggleStatus: document.getElementById('btnKaggleStatus'),
    btnKagglePull: document.getElementById('btnKagglePull'),
    btnKaggleOutput: document.getElementById('btnKaggleOutput'),
    btnKaggleRun: document.getElementById('btnKaggleRun'),
  };

  const diag = new DiagnosticsManager({ serialOutput: el.serialOutput });
  const log = (tag, msg, lvl) => diag.log(tag, msg, lvl);

  const state = new ConversationState(ESTADOS.IDLE);
  const aiManager = new AIProviderManager({ log });
  const supabaseClient = new SupabaseMemoryClient();
  const memory = new MemoryManager({ supabaseClient, storage, log });

  // Tradução e resumo via provedor configurado (para respostas do Antigravity)
  async function perguntarRapido(messages, maxTokens = 300) {
    const groqKey = getProviderKey('groq', storage);
    const prov = groqKey ? 'groq' : 'pollinations';
    const res = await aiManager.chat({
      selectedProvider: prov,
      keys: { groq: groqKey },
      allowFallback: false,
      stream: false,
      temperature: 0.2,
      maxTokens,
      messages,
    });
    return res?.text || '';
  }

  const antigravity = new AntigravityClient({
    storage,
    log,
    translateFn: async (texto) => {
      try {
        const pt = await perguntarRapido([
          { role: 'system', content: 'Traduza para português do Brasil, de forma natural e curta. Responda só com a tradução, sem comentários. Mantenha nomes de arquivos, comandos e códigos como estão.' },
          { role: 'user', content: String(texto) },
        ], 450);
        return pt.trim() || texto;
      } catch (_) {
        return texto;
      }
    },
    summarizeShortcutFn: async (saida) => {
      try {
        return (await perguntarRapido([
          { role: 'system', content: 'Você é o Claudinho. Explique para a Dara, em português do Brasil, em 1 ou 2 frases curtas e naturais, o resultado destes comandos que você rodou no PC. Sem markdown.' },
          { role: 'user', content: String(saida).slice(-2500) },
        ], 200)).trim();
      } catch (_) {
        return '';
      }
    },
  });

  // Estado auxiliar de hardware/escuta
  const localOnly = () => document.getElementById('voiceEngine').value === 'local';
  const hasRecognizer = () => localWhisper.isReady() || (!localOnly() && getProviderKey('groq', storage).startsWith('gsk_'));
  let generation = 0;
  let alwaysListening = false;
  let screenSleeping = false;
  let activeTimerInterval = null;
  let recognition = null;
  let useVadEngine = false;
  let interimDebounceTimer = null;
  let lastInterimText = '';
  let speechStartTimestamp = 0;

  const vad = new AdaptiveVAD();
  const localWhisper = createLocalWhisperLoader(log);

  // Chime reutilizando o AudioContext do MicrophoneManager (evita vazamento de AudioContexts!)
  function playChime(freq = 660, duration = 0.12) {
    try {
      const ctx = mic.ensureAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  }

  const bargeIn = new BargeInController({
    enabled: isBargeInEnabled(storage),
    isIOS,
    onInterrupt: (info) => {
      log('BARGE-IN', `Interrupção válida detectada (${info.reason}).`, 'sys');
      conversation.interruptCurrentTurn(info.reason);
      vad.reset();
      if (alwaysListening && mic.healthy) {
        state.set(ESTADOS.LISTENING);
      }
    },
  });

  const speechQueue = new SpeechQueue(
    async (segmentText, signal) => {
      const voice = el.voiceSelect ? el.voiceSelect.value : getSelectedVoice(storage);
      const hub = getHubConfig(storage);
      return sintetizarVozNeural(segmentText, {
        voice,
        isStaticHost: staticHost,
        hubUrl: hub.url,
        hubToken: hub.token,
        signal,
      });
    },
    {
      isIOS,
      log,
      onStart: () => {
        speechStartTimestamp = Date.now();
        outputAnalyser?.ensure();
        if (isIOS) mic.pauseForIOSSpeech();
        if (recognition && !useVadEngine) {
          try { recognition.abort(); } catch (_) {}
        }
        state.set(ESTADOS.SPEAKING);
        bargeIn.onSpeechStart(vad.noiseFloor);
      },
      onFirstAudio: (engine) => {
        const ms = speechStartTimestamp ? Date.now() - speechStartTimestamp : 0;
        diag.updateMetrics({ firstAudioMs: ms, voiceEngine: engine });
      },
      onFallbackNotice: (motivo) => {
        if (el.micNote && !el.micNote.dataset.neuralWarned) {
          el.micNote.dataset.neuralWarned = '1';
          log('ES8311', `Aviso de voz: ${motivo}`, 'warn');
        }
      },
      onEnd: () => {
        bargeIn.onSpeechEnd();
        mic.setAudioSession('auto');
        if (isIOS && alwaysListening) {
          setTimeout(() => {
            if (!speechQueue.running && alwaysListening) {
              mic.resumeAfterIOSSpeech();
            }
          }, 320);
        }
        if (alwaysListening && mic.healthy) {
          state.set(screenSleeping ? ESTADOS.SLEEPING : ESTADOS.LISTENING);
        } else if (!alwaysListening) {
          state.set(ESTADOS.IDLE);
        }
        if (alwaysListening && !useVadEngine && recognition && !speechQueue.running) {
          setTimeout(() => {
            if (alwaysListening && !useVadEngine && !speechQueue.running) {
              try { recognition.start(); } catch (_) {}
            }
          }, 220);
        }
      },
    }
  );

  // Analisador da voz reproduzida (olhinhos acompanham a intensidade real da fala).
  const outputAnalyser = new OutputAnalyser({ audio: speechQueue.audio, isIOS, log });

  const transcription = new TranscriptionManager(async (chunks, signal, meta) => {
    const groqKey = getProviderKey('groq', storage);
    if (!localOnly() && groqKey.startsWith('gsk_')) {
      return transcreverComGroq(chunks, {
        sampleRate: meta.sampleRate,
        apiKey: groqKey,
        isStaticHost: staticHost,
        signal,
      });
    }
    if (localWhisper.isReady()) {
      return localWhisper.transcribe(chunks, meta.sampleRate);
    }
    return null;
  });

  const mic = new MicrophoneManager({
    workletUrl: './src/audio/vad-worklet.js',
    log,
    onHealthChange: (info) => {
      bargeIn.setAecConfirmed(info.aecEnabled);
      diag.updateMetrics({
        micHealthy: info.healthy,
        captureMode: info.captureMode,
        bargeInCapability: bargeIn.getCapability(),
      });
      updateListeningUI();
      if (!info.healthy && alwaysListening && info.reason !== 'parado') {
        state.set(ESTADOS.RECONNECTING);
      } else if (info.healthy && alwaysListening && state.get() === ESTADOS.RECONNECTING) {
        state.set(screenSleeping ? ESTADOS.SLEEPING : ESTADOS.LISTENING);
      }
    },
    onError: (err, { permanent, maxReached } = {}) => {
      if (permanent) {
        alwaysListening = false;
        state.set(ESTADOS.ERROR, { mensagemUsuario: 'Permissão de microfone bloqueada.' });
        if (el.heardLine) el.heardLine.textContent = 'Permissão de microfone bloqueada.';
        updateListeningUI();
      } else if (maxReached) {
        alwaysListening = false;
        state.set(ESTADOS.ERROR, { mensagemUsuario: 'Microfone desconectado. Toque para reconectar.' });
        updateListeningUI();
      }
    },
    onFrame: (samples, frameMs, sampleRate) => {
      if (!alwaysListening) return;

      // Barge-in durante fala (apenas com AEC confirmado pelo dispositivo!)
      if (speechQueue.running) {
        bargeIn.analyzeDuringPlayback(samples, frameMs);
        return;
      }

      if (!useVadEngine) return;
      const readyForStt = Boolean(hasRecognizer());
      if (!readyForStt || transcription.busy || state.get() === ESTADOS.THINKING) {
        return;
      }

      const ev = vad.analyze(samples, frameMs);
      if (ev.event === 'speech-start') {
        state.set(ESTADOS.RECORDING);
        if (el.heardLine) el.heardLine.textContent = 'Ouvindo você falar...';
      } else if (ev.event === 'speech-end' && ev.audio?.length) {
        state.set(ESTADOS.TRANSCRIBING);
        if (el.heardLine) el.heardLine.textContent = 'Transcrevendo sua fala...';
        transcription
          .process(ev.audio, { sampleRate })
          .then((res) => {
            if (!alwaysListening) return;
            if (res && res.text) {
              diag.updateMetrics({ sttMs: res.latencyMs || 0 });
              log(res.engine || 'STT', `Transcrição concluída (${res.latencyMs || 0}ms)`, 'info');
              conversation.handleSpokenText(res.text, res.engine || 'GROQ-STT');
            } else if (state.get() === ESTADOS.TRANSCRIBING) {
              state.set(alwaysListening && mic.healthy ? ESTADOS.LISTENING : ESTADOS.IDLE);
            }
          })
          .catch((err) => {
            if (err?.name !== 'AbortError') {
              log('STT', `Erro na transcrição: ${err.message}`, 'err');
            }
            if (state.get() === ESTADOS.TRANSCRIBING) {
              state.set(alwaysListening && mic.healthy ? ESTADOS.LISTENING : ESTADOS.IDLE);
            }
          });
      }
    },
  });

  // Controles de hardware simulado
  function setLedColor(hex) {
    if (el.ledColorPicker) el.ledColorPicker.value = hex;
    if (el.ledHexVal) el.ledHexVal.textContent = hex;
    if (el.headerLedDot) {
      el.headerLedDot.style.background = hex;
      el.headerLedDot.style.boxShadow = `0 0 12px ${hex}`;
    }
    if (el.rgbHalo) el.rgbHalo.style.boxShadow = `0 0 46px ${hex}66, 0 0 14px ${hex}99`;
  }

  function setBrightness(val) {
    const clamped = Math.max(15, Math.min(100, Number(val) || 85));
    if (el.brightnessSlider) el.brightnessSlider.value = clamped;
    if (el.brightnessVal) el.brightnessVal.textContent = `${clamped}%`;
    if (el.amoledScreen) el.amoledScreen.style.filter = `brightness(${0.35 + (clamped / 100) * 0.65})`;
  }

  function setScreenSleep(sleep) {
    screenSleeping = sleep;
    log('PMIC', sleep ? 'AMOLED entrou em modo sono (olhinhos fechados)' : 'AMOLED acordou (olhinhos abertos)', 'sys');
    if (sleep) state.set(ESTADOS.SLEEPING);
    else if (alwaysListening && mic.healthy) state.set(ESTADOS.LISTENING);
    else state.set(ESTADOS.IDLE);
  }

  function startBoardTimer(seconds, label = 'Timer') {
    if (activeTimerInterval) clearInterval(activeTimerInterval);
    let remaining = Math.max(1, Math.round(seconds));
    if (el.timerLabel) el.timerLabel.textContent = label;
    if (el.timerPill) el.timerPill.classList.remove('hidden');

    const render = () => {
      const m = String(Math.floor(remaining / 60)).padStart(2, '0');
      const s = String(remaining % 60).padStart(2, '0');
      if (el.timerCountdown) el.timerCountdown.textContent = `${m}:${s}`;
    };
    render();
    log('RTC', `Timer iniciado: "${label}" (${remaining}s)`, 'warn');

    activeTimerInterval = setInterval(() => {
      remaining--;
      render();
      if (remaining <= 0) {
        clearInterval(activeTimerInterval);
        activeTimerInterval = null;
        if (el.timerPill) el.timerPill.classList.add('hidden');
        playChime(880, 0.18);
        setTimeout(() => playChime(1174, 0.25), 210);
        log('RTC', `ALARME DISPARADO: ${label}`, 'warn');
        if (el.replyLine) el.replyLine.textContent = `Alarme: ${label} finalizado!`;
        conversation.speakImmediate(`Atenção! O timer ${label} terminou.`);
      }
    }, 1000);
  }

  let kaggleCtrl = null;

  const passwordCtrl = createPasswordSpellingController({
    chkAllowPassword: el.chkAllowPassword,
    btnPasswordMode: el.btnPasswordMode,
    pwMaskDisplay: el.pwMaskDisplay,
    statePill: el.statePill,
    heardLine: el.heardLine,
    replyLine: el.replyLine,
    storage,
    speak: (t) => conversation.speakImmediate(t),
    playChime,
    onExitToListening: () => state.set(alwaysListening && mic.healthy ? ESTADOS.LISTENING : ESTADOS.IDLE),
    log,
  });

  const conversation = new ConversationController({
    state,
    aiManager,
    memory,
    speechQueue,
    antigravity,
    storage,
    isStaticHost: staticHost,
    sessionId,
    getKaggleConfig: () => (kaggleCtrl ? kaggleCtrl.getConfig() : {}),
    onUiText: ({ heard, reply, provider } = {}) => {
      if (heard !== undefined && el.heardLine) el.heardLine.textContent = heard;
      if (reply !== undefined && el.replyLine) el.replyLine.textContent = reply;
      if (provider !== undefined && el.providerStatus) el.providerStatus.textContent = provider;
    },
    onHardwareCommand: (cmd) => {
      if (cmd.action === 'mood') eyes.setMood(cmd.mood, 8000);
      else if (cmd.action === 'led') {
        setLedColor(cmd.color);
        log('GPIO', `LED RGB alterado para ${cmd.color}`, 'warn');
      } else if (cmd.action === 'brightness') {
        setBrightness(cmd.value);
        log('AMOLED', `Brilho ajustado para ${cmd.value}%`, 'warn');
      } else if (cmd.action === 'timer') {
        startBoardTimer(cmd.seconds, cmd.label);
      }
    },
    onPasswordVoice: (text) => {
      // handleVoice é async mas decide sincronamente se pertence ao modo senha
      const lower = text.toLowerCase();
      if (passwordCtrl.isActive() || /\b(autorizo\s+digitar\s+senha|modo\s+digitar\s+senha|modo\s+senha|vou\s+soletrar\s+(?:uma\s+)?senha|digitar\s+(?:minha\s+)?senha)\b/i.test(lower)) {
        passwordCtrl.handleVoice(text);
        return true;
      }
      return false;
    },
    onSleepChange: (sleep) => setScreenSleep(sleep),
    onLatencyMetric: (m) => diag.updateMetrics(m),
    playChime,
    log,
  });

  // Objeto reutilizado a cada quadro (evita alocação no loop de renderização).
  const eyesState = {};
  const eyes = new EyesRenderer({
    canvas: el.orbCanvas,
    amoledScreen: el.amoledScreen,
    vuFill: el.vuFill,
    statusEl: el.faceStatus,
    prefs: loadVisualPrefs(storage),
    getState: () => {
      eyesState.uiState = state.get();
      eyesState.isSpeaking = speechQueue.running;
      eyesState.alwaysListening = alwaysListening && mic.healthy;
      eyesState.screenSleeping = screenSleeping;
      eyesState.listenMode = conversation.listenMode;
      eyesState.inConversation = conversation.inConversation;
      eyesState.isWorkingOnTask = antigravity.isWorking;
      eyesState.lastTaskOutcome = antigravity.lastOutcome;
      eyesState.online = typeof navigator === 'undefined' ? true : navigator.onLine !== false;
      eyesState.errorMessage = state.lastError?.mensagemUsuario || '';
      return eyesState;
    },
    getAnalyser: () => mic.analyser,
    getOutputAnalyser: () => outputAnalyser.get(),
    log,
  });
  eyes.start();
  const visualSettings = initVisualSettings({ eyes, storage, log });

  // Sincroniza pill de estado da máquina de estados centralizada
  state.subscribe((next) => {
    if (!el.statePill || passwordCtrl.isActive()) return;
    const labels = {
      [ESTADOS.IDLE]: 'EM ESPERA',
      [ESTADOS.SLEEPING]: 'DORMINDO',
      [ESTADOS.LISTENING]:
        conversation.listenMode === 'wake'
          ? (conversation.inConversation ? 'CONVERSANDO' : 'AGUARDANDO "CLAUDINHO"')
          : 'OUVINDO',
      [ESTADOS.RECORDING]: 'CAPTURANDO FALA...',
      [ESTADOS.TRANSCRIBING]: 'TRANSCREVENDO...',
      [ESTADOS.THINKING]: 'PENSANDO...',
      [ESTADOS.SPEAKING]: 'FALANDO',
      [ESTADOS.INTERRUPTED]: 'INTERROMPIDO',
      [ESTADOS.RECONNECTING]: 'RECONECTANDO MIC...',
      [ESTADOS.ERROR]: 'ERRO / VERIFICAR',
    };
    el.statePill.textContent = labels[next] || next.toUpperCase();
  });

  function updateListeningUI() {
    const recognitionReady = Boolean(
      mic.healthy &&
      (hasRecognizer() || (!useVadEngine && recognition))
    );
    const activeAndHealthy = alwaysListening && mic.healthy;

    if (el.btnStartAlwaysOn) el.btnStartAlwaysOn.classList.toggle('listening', activeAndHealthy);
    if (el.btnStartLabel) {
      el.btnStartLabel.textContent = activeAndHealthy
        ? 'Ouvindo o Tempo Todo (Pausar)'
        : alwaysListening
          ? 'Reconectando Microfone...'
          : 'Ativar Escuta Contínua';
    }
    if (el.touchMic) el.touchMic.classList.toggle('active', activeAndHealthy);

    // Nunca exibe "OUVINDO 24H" quando microfone ou reconhecimento estiver indisponível!
    if (el.listenBadge) {
      if (activeAndHealthy && recognitionReady) {
        el.listenBadge.textContent = 'OUVINDO 24H';
        el.listenBadge.classList.add('on');
      } else if (alwaysListening && !mic.healthy) {
        el.listenBadge.textContent = 'RECONECTANDO';
        el.listenBadge.classList.remove('on');
      } else if (alwaysListening && localWhisper.isLoading()) {
        el.listenBadge.textContent = 'CARREGANDO VOZ';
        el.listenBadge.classList.remove('on');
      } else {
        el.listenBadge.textContent = 'PARADO';
        el.listenBadge.classList.remove('on');
      }
    }
  }

  async function enableLocalWhisperFallback(reason) {
    useVadEngine = true;
    if (recognition) {
      try { recognition.abort(); } catch (_) {}
    }
    log('WHISPER', `SpeechRecognition indisponível (${reason}). Carregando Whisper PT-BR local...`, 'warn');
    if (el.heardLine) el.heardLine.textContent = 'Carregando reconhecimento de voz local (Whisper PT-BR)...';
    updateListeningUI();
    try {
      await localWhisper.load();
      if (el.heardLine) el.heardLine.textContent = 'Whisper PT-BR pronto! Pode falar comigo agora.';
      updateListeningUI();
      if (alwaysListening && mic.healthy) state.set(ESTADOS.LISTENING);
    } catch (err) {
      log('WHISPER', `Erro ao carregar Whisper local: ${err.message}`, 'err');
      if (el.heardLine) el.heardLine.textContent = 'Reconhecimento de voz indisponível. Digite abaixo ou configure uma chave Groq.';
      updateListeningUI();
    }
  }

  function setupNativeSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return false;
    if (recognition) return true;

    recognition = new SpeechRec();
    recognition.lang = 'pt-BR';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      if (!speechQueue.running && state.get() !== ESTADOS.THINKING) {
        state.set(screenSleeping ? ESTADOS.SLEEPING : ESTADOS.LISTENING);
      }
      updateListeningUI();
    };

    recognition.onresult = (event) => {
      if (!alwaysListening || useVadEngine || localOnly()) return;
      let interim = '';
      let finalText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += chunk;
        else interim += chunk;
      }

      // Durante fala do Claudinho, aceita apenas palavra explícita de interrupção (barge-in seguro sem AEC)
      if (speechQueue.running) {
        const candidate = (finalText || interim).trim();
        if (candidate) bargeIn.checkKeywordInterrupt(candidate);
        return;
      }

      if (state.get() === ESTADOS.THINKING) return;

      const commitOnce = (raw, tag) => {
        const clean = limparTranscricao(raw);
        if (!clean || transcription.isDuplicate(clean)) return;
        transcription.markDelivered(clean);
        conversation.handleSpokenText(clean, tag);
      };

      if (finalText.trim()) {
        if (interimDebounceTimer) {
          clearTimeout(interimDebounceTimer);
          interimDebounceTimer = null;
        }
        lastInterimText = '';
        commitOnce(finalText, 'MIC-24H');
      } else if (interim.trim()) {
        lastInterimText = interim.trim();
        if (el.heardLine) el.heardLine.textContent = `... ${lastInterimText}`;
        if (interimDebounceTimer) clearTimeout(interimDebounceTimer);
        interimDebounceTimer = setTimeout(() => {
          interimDebounceTimer = null;
          if (lastInterimText && !speechQueue.running && state.get() !== ESTADOS.THINKING) {
            const committed = lastInterimText;
            lastInterimText = '';
            commitOnce(committed, 'MIC-VAD');
          }
        }, 1500);
      }
    };

    recognition.onerror = (ev) => {
      if (ev.error === 'network' || ev.error === 'service-not-allowed') {
        enableLocalWhisperFallback(ev.error);
      } else if (ev.error === 'not-allowed') {
        alwaysListening = false;
        mic.stop();
        updateListeningUI();
        log('ESP-SR', 'Permissão de microfone bloqueada pelo usuário.', 'err');
      } else if (ev.error !== 'no-speech' && ev.error !== 'aborted') {
        log('ESP-SR', `Reconhecimento: ${ev.error} (reiniciando...)`, 'warn');
      }
    };

    recognition.onend = () => {
      if (alwaysListening && !useVadEngine && !speechQueue.running && !document.hidden) {
        setTimeout(() => {
          if (alwaysListening && !useVadEngine && !speechQueue.running && !document.hidden) {
            try { recognition.start(); } catch (_) {}
          }
        }, 280);
      }
    };

    return true;
  }

  async function startAlwaysListening() {
    speechQueue.unlockMobileAudio();
    const ticket = ++generation;
    const ok = await mic.start();
    if (ticket !== generation) {
      if (!alwaysListening) mic.stop();
      return false;
    }
    if (!ok) {
      updateListeningUI();
      return false;
    }

    safeSet('c2.paused','no',storage);
    alwaysListening = true;
    vad.clearAll();
    if (localOnly()) {
      useVadEngine = true;
      const hint = document.getElementById('voiceHint');
      hint.textContent = 'Preparando o modelo local…';
      await enableLocalWhisperFallback('escolha local');
      if (ticket !== generation) return false;
      if (!localWhisper.isReady()) {
        stopAlwaysListening();
        hint.textContent = 'Modelo indisponível. Escuta pausada, sem troca para a nuvem.';
        return false;
      }
      hint.textContent = 'Transcrição local ativa.';
      el.micNote.textContent = 'Whisper no aparelho. A conversa pode usar serviços externos.';
      return true;
    }
    playChime(587, 0.1);
    mic.requestWakeLock();

    const hasGroq = getProviderKey('groq', storage).startsWith('gsk_');
    if (hasGroq) {
      useVadEngine = true;
      if (recognition) {
        try { recognition.abort(); } catch (_) {}
      }
      state.set(screenSleeping ? ESTADOS.SLEEPING : ESTADOS.LISTENING);
      if (el.heardLine) el.heardLine.textContent = 'Groq Whisper v3 Turbo ativo! Pode falar comigo.';
      if (el.micNote) {
        el.micNote.innerHTML = '<strong>Groq Whisper v3 Turbo Conectado:</strong> VAD adaptativo + pré-buffer ativo. ' +
          (bargeIn.getCapability() === 'aec-voice' ? 'Interrupção por voz (AEC) ativa.' : 'Toque nos olhinhos para interromper durante a fala.');
      }
      log('GROQ-STT', 'Escuta contínua ATIVADA via Groq Whisper Large v3 Turbo (PT-BR)', 'info');
      updateListeningUI();
      return true;
    }

    useVadEngine = false;
    if (setupNativeSpeechRecognition()) {
      try { recognition.start(); } catch (_) {}
      state.set(screenSleeping ? ESTADOS.SLEEPING : ESTADOS.LISTENING);
      updateListeningUI();
      log('ESP-SR', `Escuta contínua ATIVADA (modo: ${conversation.listenMode === 'wake' ? 'Palavra-Chave "Claudinho"' : 'Conversa 24h'})`, 'info');
      return true;
    }

    await enableLocalWhisperFallback('API nativa ausente');
    return true;
  }

  function stopAlwaysListening() {
    generation++;
    safeSet('c2.paused','yes',storage);
    document.getElementById('voiceHint').textContent = '';
    conversation.pendingAuthAction = null;
    if (conversation.listenMode === 'wake') conversation.inConversation = false;
    alwaysListening = false;
    transcription.cancel();
    vad.clearAll();
    mic.stop();
    if (interimDebounceTimer) {
      clearTimeout(interimDebounceTimer);
      interimDebounceTimer = null;
    }
    if (recognition) {
      try { recognition.stop(); } catch (_) {}
    }
    state.set(ESTADOS.IDLE);
    updateListeningUI();
    log('ESP-SR', 'Escuta contínua pausada pelo usuário.', 'warn');
  }

  // Inicializa UI de configurações, tela cheia e Kaggle
  initFullscreenMode({
    btnFullscreenEyes: el.btnFullscreenEyes,
    btnGearToggle: el.btnGearToggle,
    onWakeLock: () => mic.requestWakeLock(),
    // Ao voltar para a tela dos olhinhos, o laboratório sai e o estado real volta.
    onModeChange: (eyesOnly) => {
      if (eyesOnly) visualSettings?.exitLab();
    },
  });

  const settingsUI = initSettingsPanel({
    aiProvider: el.aiProvider,
    aiApiKey: el.aiApiKey,
    voiceSelect: el.voiceSelect,
    aiKeyHelp: el.aiKeyHelp,
    providerStatus: el.providerStatus,
    aiManager,
    antigravity,
    memory,
    storage,
    onBargeInToggle: (enabled) => {
      bargeIn.setEnabled(enabled);
      diag.updateMetrics({ bargeInCapability: bargeIn.getCapability() });
      log('BARGE-IN', enabled ? `Interrupção por voz ativada (${bargeIn.getCapability()}).` : 'Interrupção por voz desativada.', 'sys');
    },
    onProviderChanged: () => {
      if (alwaysListening) startAlwaysListening();
    },
    log,
  });
  diag.statusSummaryEl = settingsUI.getDiagSummaryEl();

  kaggleCtrl = initKaggleUI({
    kaggleUser: el.kaggleUser,
    kaggleKey: el.kaggleKey,
    kaggleSlug: el.kaggleSlug,
    kaggleStatus: el.kaggleStatus,
    kaggleJsonFile: el.kaggleJsonFile,
    btnKaggleStatus: el.btnKaggleStatus,
    btnKagglePull: el.btnKagglePull,
    btnKaggleOutput: el.btnKaggleOutput,
    btnKaggleRun: el.btnKaggleRun,
    storage,
    onSendPrompt: (prompt, tag) => conversation.sendMessage(prompt, tag),
    log,
  });

  // Listeners de UI
  const toggleListening = () => {
    if (alwaysListening) stopAlwaysListening();
    else startAlwaysListening();
  };
  if (el.btnStartAlwaysOn) el.btnStartAlwaysOn.addEventListener('click', toggleListening);
  if (el.touchMic) el.touchMic.addEventListener('click', toggleListening);

  const setListenMode = (mode) => {
    conversation.listenMode = mode === 'wake' ? 'wake' : 'continuous';
    conversation.inConversation = conversation.listenMode === 'continuous';
    safeSet(STORAGE_KEYS.LISTEN_MODE, conversation.listenMode, storage);
    if (el.touchMode) el.touchMode.textContent = conversation.listenMode === 'wake' ? 'WAKE' : '24H';
    const radio = document.querySelector(`input[name="listenMode"][value="${conversation.listenMode}"]`);
    if (radio) radio.checked = true;
    if (alwaysListening && mic.healthy) state.set(ESTADOS.LISTENING);
    log('ESP-SR', `Modo alterado para: ${conversation.listenMode === 'wake' ? 'Palavra-Chave "Claudinho"' : 'Conversa Contínua 24h'}`, 'sys');
  };
  // Restaura modo salvo
  setListenMode(safeGet(STORAGE_KEYS.LISTEN_MODE, 'continuous', storage));

  if (el.touchMode) {
    el.touchMode.addEventListener('click', () => {
      setListenMode(conversation.listenMode === 'wake' ? 'continuous' : 'wake');
    });
  }
  document.querySelectorAll('input[name="listenMode"]').forEach((r) => {
    r.addEventListener('change', (e) => setListenMode(e.target.value));
  });

  if (el.touchTts) {
    el.touchTts.addEventListener('click', () => {
      conversation.ttsEnabled = !conversation.ttsEnabled;
      el.touchTts.classList.toggle('active', conversation.ttsEnabled);
      if (!conversation.ttsEnabled) speechQueue.interrupt();
      log('ES8311', conversation.ttsEnabled ? 'Alto-falante neural ativado' : 'Alto-falante silenciado (MUTE)', 'sys');
    });
  }

  if (el.btnHwPwr) el.btnHwPwr.addEventListener('click', () => setScreenSleep(!screenSleeping));
  if (el.btnHwBoot) {
    el.btnHwBoot.addEventListener('click', () => {
      if (screenSleeping) setScreenSleep(false);
      if (speechQueue.running) conversation.interruptCurrentTurn('ptt-button');
      if (!alwaysListening) startAlwaysListening();
      else {
        playChime(740, 0.09);
        if (el.heardLine) el.heardLine.textContent = 'Push-to-Talk ativado! Pode falar...';
        log('GPIO0', 'Botão BOOT/PTT pressionado', 'sys');
      }
    });
  }

  if (el.orbTapZone) {
    el.orbTapZone.addEventListener('click', () => {
      speechQueue.unlockMobileAudio();
      if (speechQueue.running) {
        conversation.interruptCurrentTurn('tap-eyes');
        eyes.setMood('surprised', 1800);
        log('TOUCH', 'Toque AMOLED interrompeu fala', 'sys');
      } else {
        playChime(780, 0.09);
        const mood = eyes.pet(); // 1º toque: feliz; toques seguidos: corações
        if (el.heardLine) el.heardLine.textContent = mood === 'love' ? '♥ ♥ Que carinho bom!' : '^ ^ Que carinho bom!';
        log('TOUCH', `Carinho nos olhinhos AMOLED -> expressão ${mood.toUpperCase()}`, 'sys');
        if (!alwaysListening) startAlwaysListening();
      }
    });
  }

  if (el.textChatForm) {
    el.textChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = el.textInput?.value.trim();
      if (!val) return;
      el.textInput.value = '';
      speechQueue.unlockMobileAudio();
      conversation.handleSpokenText(val, 'UART-SIM');
    });
  }

  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      speechQueue.unlockMobileAudio();
      conversation.sendMessage(chip.dataset.prompt, 'QUICK-TEST');
    });
  });

  if (el.brightnessSlider) el.brightnessSlider.addEventListener('input', (e) => setBrightness(e.target.value));
  if (el.ledColorPicker) el.ledColorPicker.addEventListener('input', (e) => setLedColor(e.target.value));

  if (el.btnResetMem) {
    el.btnResetMem.addEventListener('click', async () => {
      await memory.clearSynced();
      if (!staticHost) {
        try {
          await fetch('/api/reset', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sessionId }),
          });
        } catch (_) {}
      }
      if (el.heardLine) el.heardLine.textContent = 'Memória limpa (local e nuvem)!';
      if (el.replyLine) el.replyLine.textContent = 'Pronto para uma nova conversa.';
      log('MEMÓRIA', 'Histórico de conversa reiniciado e sincronizado.', 'warn');
    });
  }

  if (el.btnClearSerial) el.btnClearSerial.addEventListener('click', () => diag.clear());

  // Destravamento de áudio mobile em gestos do usuário
  const unlockAll = () => {
    mic.ensureAudioContext();
    speechQueue.unlockMobileAudio();
    outputAnalyser.ensure();
  };
  document.addEventListener('pointerdown', unlockAll, { passive: true });
  document.addEventListener('touchend', unlockAll, { passive: true });

  // Recuperação segura ao voltar do segundo plano ou reconexão de rede
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      mic.requestWakeLock();
      memory.loadFromCloud().then((r) => {
        if (r?.version) diag.updateMetrics({ memVersion: r.version });
      });
      if (alwaysListening && !mic.isStreamAlive() && !speechQueue.running) {
        log('PWA', 'Voltando do segundo plano — verificando microfone...', 'sys');
        mic.start().then(() => updateListeningUI());
      } else if (!alwaysListening && !autoListenAttempted) {
        setTimeout(tryAutoListen, 600);
      }
    }
  });

  window.addEventListener('online', () => {
    log('REDE', 'Conexão restaurada; sincronizando memória pendente...', 'info');
    memory.flushSync().then((r) => {
      if (r?.version) diag.updateMetrics({ memVersion: r.version });
    });
  });

  window.addEventListener('pagehide', () => {
    mic.releaseWakeLock();
  });

  // Telemetria (leve e pausada quando em segundo plano)
  const pageStartMs = Date.now();
  async function pollTelemetry() {
    if (document.hidden) return;
    if (staticHost) {
      if (el.uptimeLabel) {
        const upSec = Math.floor((Date.now() - pageStartMs) / 1000);
        const h = String(Math.floor(upSec / 3600)).padStart(2, '0');
        const m = String(Math.floor((upSec % 3600) / 60)).padStart(2, '0');
        const sec = String(upSec % 60).padStart(2, '0');
        el.uptimeLabel.textContent = `up ${h}:${m}:${sec}`;
      }
      return;
    }
    try {
      const res = await fetch('/api/state');
      if (!res.ok) return;
      const s = await res.json();
      if (el.psramVal) el.psramVal.textContent = `${(s.psramUsedKB / 1024).toFixed(1)} / ${(s.psramTotalKB / 1024).toFixed(1)} MB`;
      if (el.heapVal) el.heapVal.textContent = `${s.freeHeapKB} KB`;
      if (el.uptimeLabel) {
        const h = String(Math.floor(s.uptimeSec / 3600)).padStart(2, '0');
        const m = String(Math.floor((s.uptimeSec % 3600) / 60)).padStart(2, '0');
        const sec = String(s.uptimeSec % 60).padStart(2, '0');
        el.uptimeLabel.textContent = `up ${h}:${m}:${sec}`;
      }
    } catch (_) {}
  }
  pollTelemetry();
  setInterval(pollTelemetry, 3000);

  // Inicialização
  setLedColor('#38bdf8');
  setBrightness(85);
  diag.bootSequence();
  registerSafeServiceWorker({ state, antigravity, log });

  // Carrega memória, atalhos e retoma tarefa pendente em segundo plano
  memory.loadFromCloud().then((r) => {
    if (r?.version) diag.updateMetrics({ memVersion: r.version });
  });
  setTimeout(() => antigravity.carregarAtalhos(), 2500);
  setTimeout(() => {
    antigravity.retomarJobPendente({
      onProgress: (txt) => {
        if (el.replyLine) el.replyLine.textContent = `Antigravity: ${txt}`;
        log('AGY', txt, 'info');
      },
      onDone: async (r) => {
        if (el.replyLine) el.replyLine.textContent = r || 'O Antigravity terminou a tarefa anterior.';
        await conversation.speakImmediate(
          r ? 'Sobre a tarefa que você pediu antes, o Antigravity respondeu: ' + r : 'O Antigravity terminou a tarefa que você pediu antes.'
        );
      },
    });
  }, 3800);

  tabletSettings({
    storage, vad, pause:stopAlwaysListening, setMode:setListenMode,
    interrupt:()=>{ if (speechQueue.running) conversation.interruptCurrentTurn('voice-settings'); },
    idle:()=>alwaysListening && conversation.listenMode==='wake' && conversation.inConversation &&
      !state.isBusyForReload() && !speechQueue.running && !antigravity.isWorking &&
      !passwordCtrl.isActive() && !conversation.pendingAuthAction,
    sleep:()=>{ conversation.inConversation=false; setScreenSleep(true); },
  });

  // Auto-escuta gentil ao abrir (respeitando bloqueio de gesto do iOS/Android)
  let autoListenAttempted = false;
  async function tryAutoListen() {
    if (safeGet('c2.paused','no',storage) === 'yes' || autoListenAttempted || alwaysListening) return;
    autoListenAttempted = true;
    const ok = await startAlwaysListening();
    if (!ok) autoListenAttempted = false;
  }
  setTimeout(tryAutoListen, 1200);

  const onFirstGesture = (ev) => {
    if (alwaysListening) {
      document.removeEventListener('pointerup', onFirstGesture, true);
      return;
    }
    if (ev?.target?.closest?.('#btnStartAlwaysOn, #touchMic, #btnHwBoot, #orbTapZone')) return;
    tryAutoListen();
  };
  document.addEventListener('pointerup', onFirstGesture, true);
}

bootstrapClaudinho();
