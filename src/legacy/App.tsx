import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  CopyPlus,
  Download,
  Eye,
  EyeOff,
  FolderOpen,
  GripVertical,
  ImagePlus,
  Layers,
  Lock,
  Maximize2,
  MessageSquarePlus,
  Monitor,
  Moon,
  MousePointer2,
  Palette,
  Pencil,
  Play,
  Plus,
  Redo2,
  Save,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
  Trash2,
  Undo2,
  Unlock,
  X,
} from 'lucide-react';
import type {
  EditorMode,
  ElementEffect,
  LayerNode,
  LibraryData,
  PageSection,
  PageTokens,
  PinAnnotation,
  ScrollEffect,
  SelectedElement,
  UiCatalog,
  ViewportSize,
  VisualReference,
  WorkspaceInfo,
} from './types';

type FxCat = 'button' | 'text' | 'card' | '3d' | 'section' | 'image' | 'other';

const ELEMENT_EFFECTS: { id: ElementEffect; label: string; desc: string; cats: FxCat[] }[] = [
  { id: 'none', label: 'Nenhum (Original)', desc: 'Sem efeito extra', cats: ['button', 'text', 'card', '3d', 'section', 'image', 'other'] },
  { id: 'spotlight', label: 'Holofote', desc: 'Luz seguindo o mouse', cats: ['button', 'text', 'card', '3d', 'section', 'other'] },
  { id: 'shimmer-beam', label: 'Feixe Shimmer', desc: 'Brilho diagonal', cats: ['button', 'card', '3d'] },
  { id: 'border-beam', label: 'Borda luminosa', desc: 'Contorno animado', cats: ['button', 'card', '3d'] },
  { id: 'hover-lift', label: 'Levitar no hover', desc: 'Sobe com sombra suave', cats: ['button', 'card', '3d', 'image'] },
  { id: 'zoom-hover', label: 'Zoom In no hover', desc: 'Aumenta suavemente', cats: ['button', 'text', 'card', '3d', 'image'] },
  { id: 'tilt-3d', label: 'Inclinação 3D', desc: 'Perspectiva no hover', cats: ['card', '3d', 'image'] },
  { id: 'flip-3d-hover', label: 'Virar 3D no hover', desc: 'Vira ao passar o mouse', cats: ['card', '3d'] },
  { id: 'flip-3d-loop', label: 'Giro 3D contínuo', desc: 'Frente e verso girando', cats: ['card', '3d'] },
  { id: 'zoom-pulse', label: 'Zoom In / Out', desc: 'Pulso contínuo', cats: ['card', '3d', 'image'] },
  { id: 'scroll-zoom', label: 'Zoom no scroll', desc: 'Cresce ao rolar', cats: ['card', '3d', 'section', 'image'] },
  { id: 'scroll-pixel-fade', label: 'Pixelado no scroll', desc: 'Dissolve ao rolar', cats: ['card', '3d', 'section', 'image'] },
  { id: 'marquee-left', label: 'Loop ← horizontal', desc: 'Faixa / logos passando', cats: ['card', 'section', 'other'] },
  { id: 'marquee-right', label: 'Loop → horizontal', desc: 'Passando pra direita', cats: ['card', 'section', 'other'] },
  { id: 'marquee-up', label: 'Subindo em loop ↑', desc: 'Depoimentos subindo', cats: ['card', 'section', 'other'] },
  { id: 'marquee-down', label: 'Descendo em loop ↓', desc: 'Depoimentos descendo', cats: ['card', 'section', 'other'] },
  { id: 'text-gradient', label: 'Texto gradiente', desc: 'Cor animada no texto', cats: ['text'] },
  { id: 'blur-in', label: 'Blur Reveal', desc: 'Entrada com desfoque', cats: ['text', 'card', 'section'] },
  { id: 'float-slow', label: 'Flutuar suave', desc: 'Movimento contínuo', cats: ['text', 'card', '3d', 'image'] },
];

function getPresetStageBg(styles: Record<string, string>): string {
  const bg = String(styles.background || '').toLowerCase();
  const col = String(styles.color || '').toLowerCase();
  const border = String(styles.border || '').toLowerCase();
  // Transparent or light-page dark-outline buttons need a light stage so they stay 100% visible
  if (
    bg === '' ||
    bg === 'transparent' ||
    bg.includes('#09090b') ||
    bg.includes('#18181b') ||
    bg.includes('#111') ||
    col.includes('#18181b') ||
    col.includes('#09090b') ||
    col.includes('#111') ||
    border.includes('#18181b') ||
    border.includes('#09090b')
  ) {
    return '#F4F4F5';
  }
  return '#18181B';
}

const SCROLL_EFFECTS: { id: ScrollEffect; label: string; desc: string }[] = [
  { id: 'original', label: 'Original', desc: 'Mantém o scroll padrão da página' },
  { id: 'fade-up', label: 'Subir suave', desc: 'Seções aparecem deslizando para cima' },
  { id: 'zoom-in', label: 'Zoom sutil', desc: 'Entrada cinematográfica com leve escala' },
  { id: 'slide-alt', label: 'Deslizar lateral', desc: 'Alterna esquerda e direita ao rolar' },
  { id: 'parallax', label: 'Parallax suave', desc: 'Profundidade dinâmica durante a rolagem' },
  { id: 'static', label: 'Sem animação', desc: 'Tudo fixo e imediato (máxima velocidade)' },
];

const FONT_OPTIONS = [
  'Plus Jakarta Sans',
  'Inter',
  'DM Sans',
  'Space Grotesk',
  'Cormorant Garamond',
  'Playfair Display',
  'Instrument Serif',
  'JetBrains Mono',
];

const QUICK_PALETTES = [
  { name: 'Verde Floresta', bg: '#F2F6F4', ink: '#0F1D18', accent: '#164A3B', font: '"Space Grotesk", system-ui, sans-serif' },
  { name: 'Azul Petróleo', bg: '#F3F6F9', ink: '#101B28', accent: '#1E4E79', font: '"Plus Jakarta Sans", system-ui, sans-serif' },
  { name: 'Grafite Editorial', bg: '#F5F4F0', ink: '#18181B', accent: '#27272A', font: '"DM Sans", system-ui, sans-serif' },
  { name: 'Terracota Quente', bg: '#FAF6F2', ink: '#1E1916', accent: '#7C4A32', font: '"Plus Jakarta Sans", system-ui, sans-serif' },
];

const SVG_ICONS = [
  { name: 'Seta', inner: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>' },
  { name: 'Check', inner: '<path d="M20 6 9 17l-5-5"/>' },
  { name: 'Estrela', inner: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' },
  { name: 'Raio', inner: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>' },
  { name: 'Escudo', inner: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
  { name: 'Gráfico', inner: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>' },
  { name: 'Relógio', inner: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' },
  { name: 'Carteira', inner: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>' },
  { name: 'Mensagem', inner: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' },
  { name: 'Coração', inner: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>' },
  { name: 'Cadeado', inner: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' },
  { name: 'Globo', inner: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>' },
];

type UiLevel = 'simple' | 'advanced';
type DrawerTab = 'structure' | 'theme' | 'library' | 'ai' | null;
type ThemeSubTab = 'colors' | 'fonts' | 'scroll';
type AiSubTab = 'notes' | 'ux';
type InspectorTab = 'content' | 'style' | 'effects';

type AiVariant = { name: string; html: string };
type AiUsage = { inputTokens: number; outputTokens: number; costUsd: number | null } | null;
type AiStatus = { listening: boolean; engine: string; quality: string; engines: string[]; running: number };
type AiReplyMsg = {
  id: string;
  kind: 'swap' | 'brief';
  file: string;
  token: string;
  selector: string;
  friendlyName: string;
  engine: string;
  variants: AiVariant[];
  note: string;
  usage: AiUsage;
};
type AiReview = AiReplyMsg & { idx: number };

const ENGINE_LABEL: Record<string, string> = { claude: 'Claude', codex: 'Codex', terminal: 'Terminal' };
const QUALITY_LABEL: Record<string, string> = { fast: 'Rápida', good: 'Caprichada', max: 'Máxima' };

function formatUsage(u: AiUsage) {
  if (!u) return '';
  const t = u.inputTokens + u.outputTokens;
  const tk = t >= 1000 ? `${(t / 1000).toFixed(1)}k` : String(t);
  return `~${tk} tokens${u.costUsd != null ? ` · US$ ${u.costUsd.toFixed(4)}` : ''}`;
}

export default function App() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const pendingScrollRef = useRef<number | null>(null);
  const exportActionRef = useRef<'save' | 'download' | 'done'>('save');
  const initialFileRef = useRef<string | null>(new URLSearchParams(window.location.search).get('file'));
  const [aiStatus, setAiStatus] = useState<AiStatus>({
    listening: false,
    engine: 'terminal',
    quality: 'good',
    engines: ['terminal'],
    running: 0,
  });
  const agentListening = aiStatus.listening;
  const [swapSending, setSwapSending] = useState(false);
  const [swapVariants, setSwapVariants] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('pc-ai-variants')) || 2;
    } catch {
      return 2;
    }
  });
  const [designNotes, setDesignNotes] = useState('');
  const [aiReview, setAiReview] = useState<AiReview | null>(null);
  const aiReviewRef = useRef<AiReview | null>(null);
  const aiInboxRef = useRef<AiReplyMsg[]>([]);
  const bridgeReadyRef = useRef(false);
  const pendingBridgeRef = useRef<{ type: string; payload: unknown }[]>([]);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('pc-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [uiLevel, setUiLevel] = useState<UiLevel>('simple');
  const [workspace, setWorkspace] = useState<WorkspaceInfo | null>(null);
  const [activeFile, setActiveFile] = useState<string>('');
  const [iframeKey, setIframeKey] = useState<number>(0);

  // All drawers start CLOSED so the page takes 100% of the viewport
  const [openDrawer, setOpenDrawer] = useState<DrawerTab>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const [mode, setMode] = useState<EditorMode>('edit');
  const [viewport, setViewport] = useState<ViewportSize>('desktop');

  const [sections, setSections] = useState<PageSection[]>([]);
  const [tokens, setTokens] = useState<PageTokens | null>(null);
  const [selected, setSelected] = useState<SelectedElement | null>(null);
  const [dirty, setDirty] = useState(false);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const [liveConnected, setLiveConnected] = useState(false);
  const [livePulse, setLivePulse] = useState(false);
  const [lastAgentEvent, setLastAgentEvent] = useState<string>('');

  const [library, setLibrary] = useState<LibraryData>({ styles: [], blocks: [], presets: [] });
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [pageBgMode, setPageBgMode] = useState<'original' | 'solid' | 'gradient' | 'image'>('original');
  const [pageBgColor1, setPageBgColor1] = useState('#FAF6F2');
  const [pageBgColor2, setPageBgColor2] = useState('#EAE3DA');
  const [pageBgAngle, setPageBgAngle] = useState(135);
  const [pageBgPattern, setPageBgPattern] = useState<'none' | 'grid' | 'dots'>('none');
  const [pageBgImage, setPageBgImage] = useState('');
  const [pageBgOverlay, setPageBgOverlay] = useState(0.35);
  const [pageBgAmbient, setPageBgAmbient] = useState<'none' | 'aurora' | 'clouds' | 'particles'>('none');
  const [rotatorTarget, setRotatorTarget] = useState('');
  const [rotatorWords, setRotatorWords] = useState('Autônomos, Médicos, Advogados, Designers, Agências');
  const [rotatorAnim, setRotatorAnim] = useState<'slide' | 'flip'>('slide');
  const [catalog, setCatalog] = useState<UiCatalog>({
    palettes: [],
    typography: [],
    cards: [],
    buttons: [],
    uxGuidelines: [],
  });
  const [structureAddOpen, setStructureAddOpen] = useState(false);
  const [themeTab, setThemeTab] = useState<ThemeSubTab>('colors');
  const [aiTab, setAiTab] = useState<AiSubTab>('notes');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('content');
  const [catalogQuery, setCatalogQuery] = useState('');
  const [annotations, setAnnotations] = useState<PinAnnotation[]>([]);
  const [references, setReferences] = useState<VisualReference[]>([]);

  const [dragSid, setDragSid] = useState<string | null>(null);
  const [dragOverSid, setDragOverSid] = useState<string | null>(null);

  // Modals (all closed by default)
  const [folderModalOpen, setFolderModalOpen] = useState(false);
  const [folderInput, setFolderInput] = useState('');

  const [styleModalOpen, setStyleModalOpen] = useState(false);
  const [styleNameInput, setStyleNameInput] = useState('');

  const [refModalOpen, setRefModalOpen] = useState(false);
  const [refLabel, setRefLabel] = useState('');
  const [refNote, setRefNote] = useState('');
  const [refDataUrl, setRefDataUrl] = useState('');

  const [pinDraft, setPinDraft] = useState<Omit<PinAnnotation, 'id' | 'note' | 'resolved' | 'createdAt'> | null>(null);
  const [pinNoteInput, setPinNoteInput] = useState('');

  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const [briefTaskType, setBriefTaskType] = useState<'adjust' | 'section' | 'icon'>('adjust');
  const [briefCustomPrompt, setBriefCustomPrompt] = useState('');
  const [briefResult, setBriefResult] = useState<{ briefPath: string; markdown: string } | null>(null);

  const [scrollEffect, setScrollEffect] = useState<ScrollEffect>('original');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [hasCopiedEffect, setHasCopiedEffect] = useState(false);
  const [focusMode, setFocusMode] = useState<{
    active: boolean;
    label: string;
    zoom: number;
    testing: boolean;
  }>({ active: false, label: '', zoom: 1.12, testing: false });
  const [sketchColor, setSketchColor] = useState('#ef4444');
  const [sketchStrokes, setSketchStrokes] = useState(0);
  const [swapIncludeTheme, setSwapIncludeTheme] = useState(true);
  const [swapIncludeStructure, setSwapIncludeStructure] = useState(false);
  const [swapDraft, setSwapDraft] = useState<{
    swapToken?: string;
    designDna?: string;
    selector: string;
    friendlyName: string;
    is3d: boolean;
    elementHtml: string;
    totalHtmlChars: number;
    palette: { bg: string; ink: string; accent: string };
    pageContext?: { bodyBg: string; bodyColor: string; bodyFont: string; cssVars: { name: string; value: string }[] };
    parentStructureHtml?: string;
  } | null>(null);
  const [swapInstruction, setSwapInstruction] = useState('');
  const [swapBrief, setSwapBrief] = useState<{
    swapPath: string;
    markdown: string;
    elemTokens: number;
    fullTokens: number;
    savedPct: number;
  } | null>(null);
  const [swapPasteHtml, setSwapPasteHtml] = useState('');

  const [toast, setToast] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2800);
  }, []);

  const sendToBridge = useCallback((type: string, payload?: unknown) => {
    iframeRef.current?.contentWindow?.postMessage(
      { source: 'pagecraft-editor', type, payload },
      '*'
    );
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pc-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    document.documentElement.classList.add('theme-switching');
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.documentElement.classList.remove('theme-switching');
      });
    });
  };

  const loadWorkspace = useCallback(async () => {
    const res = await fetch('/api/workspace');
    const data: WorkspaceInfo = await res.json();
    setWorkspace(data);
    setFolderInput(data.workspaceDir);
    if (data.files.length > 0) {
      const urlFile = initialFileRef.current;
      initialFileRef.current = null;
      setActiveFile((prev) => {
        if (urlFile && data.files.some((f) => f.name === urlFile)) return urlFile;
        return data.files.some((f) => f.name === prev) ? prev : data.files[0].name;
      });
    } else {
      setActiveFile('');
    }
  }, []);

  const loadLibrary = useCallback(async () => {
    const res = await fetch('/api/library');
    const data: LibraryData = await res.json();
    setLibrary(data);
  }, []);

  const loadReferences = useCallback(async () => {
    const res = await fetch('/api/references');
    const data = await res.json();
    setReferences(data.references || []);
  }, []);

  const loadAnnotations = useCallback(async (file: string) => {
    if (!file) return;
    const res = await fetch(`/api/annotations?file=${encodeURIComponent(file)}`);
    const data = await res.json();
    setAnnotations(data.annotations || []);
  }, []);

  const loadCatalog = useCallback(async () => {
    const res = await fetch('/api/catalog');
    const data: UiCatalog = await res.json();
    setCatalog(data);
  }, []);

  useEffect(() => {
    loadWorkspace();
    loadLibrary();
    loadCatalog();
    loadReferences();
  }, [loadWorkspace, loadLibrary, loadCatalog, loadReferences]);

  useEffect(() => {
    if (activeFile) {
      loadAnnotations(activeFile);
      setSelected(null);
      setInspectorOpen(false);
      setDirty(false);
    }
  }, [activeFile, loadAnnotations]);

  useEffect(() => {
    sendToBridge('SYNC_PINS', annotations);
  }, [annotations, sendToBridge]);

  useEffect(() => {
    sendToBridge('SET_MODE', { mode });
    if (mode !== 'edit') {
      setSelected(null);
      setInspectorOpen(false);
    }
  }, [mode, sendToBridge]);

  useEffect(() => {
    sendToBridge('SET_UI_LEVEL', { level: uiLevel });
  }, [uiLevel, sendToBridge]);

  // SSE Live File Watcher
  useEffect(() => {
    const es = new EventSource('/api/events');
    es.addEventListener('connected', () => setLiveConnected(true));
    es.addEventListener('file-changed', (ev) => {
      try {
        const info = JSON.parse((ev as MessageEvent).data);
        setLivePulse(true);
        setTimeout(() => setLivePulse(false), 2200);
        const time = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setLastAgentEvent(`${info.filename} atualizado às ${time}`);
        loadWorkspace();
        if (!activeFile || info.filename === activeFile || /\.(css|js|jpg|png|svg|webp)$/i.test(info.filename)) {
          sendToBridge('GET_SCROLL');
          setTimeout(() => {
            setIframeKey((k) => k + 1);
          }, 80);
        }
      } catch {}
    });
    es.addEventListener('agent-status', (ev) => {
      try {
        setAiStatus(JSON.parse((ev as MessageEvent).data));
      } catch {}
    });
    es.addEventListener('agent-job', (ev) => {
      try {
        const j = JSON.parse((ev as MessageEvent).data);
        if (j.status === 'error') showToast(`A IA falhou: ${j.error}`);
      } catch {}
    });
    es.addEventListener('agent-reply', (ev) => {
      try {
        handleAiReplyRef.current(JSON.parse((ev as MessageEvent).data));
      } catch {}
    });
    es.onerror = () => setLiveConnected(false);
    return () => es.close();
  }, [activeFile, loadWorkspace, sendToBridge, showToast]);

  // Messages to the iframe are lost while it (re)loads: queue them until READY.
  const sendWhenReady = useCallback(
    (type: string, payload?: unknown) => {
      if (bridgeReadyRef.current) sendToBridge(type, payload);
      else pendingBridgeRef.current.push({ type, payload });
    },
    [sendToBridge]
  );

  useEffect(() => {
    bridgeReadyRef.current = false;
  }, [activeFile, iframeKey]);

  const ackAi = (id: string) => {
    fetch('/api/agent/ack', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    }).catch(() => {});
  };

  const openAiReview = (r: AiReplyMsg) => {
    const review = { ...r, idx: 0 };
    aiReviewRef.current = review;
    setAiReview(review);
    sendWhenReady('APPLY_AI_SWAP', { id: r.id, token: r.token, selector: r.selector, html: r.variants[0].html });
  };

  const handleAiReply = (r: AiReplyMsg) => {
    if (r.file && activeFile && r.file !== activeFile) {
      showToast(`A IA respondeu para ${r.file} — abra esse arquivo para ver`);
      return;
    }
    if (r.kind === 'brief') {
      ackAi(r.id);
      showToast(r.note ? `IA: ${r.note}` : 'A IA terminou o pedido');
      return;
    }
    if (!r.variants?.length) {
      ackAi(r.id);
      showToast('A IA respondeu sem HTML');
      return;
    }
    const cur = aiReviewRef.current;
    if (cur?.id === r.id || aiInboxRef.current.some((x) => x.id === r.id)) return;
    if (cur) {
      aiInboxRef.current.push(r);
      showToast(`Mais uma resposta da IA pronta (${r.friendlyName})`);
      return;
    }
    openAiReview(r);
  };
  const handleAiReplyRef = useRef(handleAiReply);
  handleAiReplyRef.current = handleAiReply;

  const finishAiReview = (accept: boolean) => {
    const cur = aiReviewRef.current;
    if (!cur) return;
    sendToBridge(accept ? 'ACCEPT_AI_SWAP' : 'DISCARD_AI_SWAP', { id: cur.id });
    ackAi(cur.id);
    aiReviewRef.current = null;
    setAiReview(null);
    showToast(accept ? 'Troca aceita — clique em Salvar para gravar' : 'Troca descartada');
    const next = aiInboxRef.current.shift();
    if (next) setTimeout(() => openAiReview(next), 250);
  };

  const pickAiVariant = (idx: number) => {
    const cur = aiReviewRef.current;
    if (!cur || idx === cur.idx || !cur.variants[idx]) return;
    const next = { ...cur, idx };
    aiReviewRef.current = next;
    setAiReview(next);
    sendToBridge('APPLY_AI_SWAP', { id: cur.id, token: cur.token, selector: cur.selector, html: cur.variants[idx].html });
  };

  const updateAiConfig = async (patch: { engine?: string; quality?: string }) => {
    const res = await fetch('/api/agent/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    });
    const data = await res.json();
    if (data.ok) setAiStatus(data);
  };

  const saveDesignNotes = async () => {
    await fetch('/api/design-notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ file: activeFile, notes: designNotes }),
    });
  };

  const persistAnnotations = useCallback(
    async (next: PinAnnotation[]) => {
      setAnnotations(next);
      if (!activeFile) return;
      await fetch('/api/annotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: activeFile, annotations: next }),
      });
    },
    [activeFile]
  );

  useEffect(() => {
    const onMessage = async (e: MessageEvent) => {
      const msg = e.data;
      if (!msg || msg.source !== 'pagecraft-bridge') return;

      switch (msg.type) {
        case 'READY': {
          bridgeReadyRef.current = true;
          setTimeout(() => {
            const q = pendingBridgeRef.current.splice(0);
            q.forEach((m) => sendToBridge(m.type, m.payload));
          }, 50);
          setSections(msg.payload.sections || []);
          setTokens(msg.payload.tokens || null);
          sendToBridge('SET_MODE', { mode });
          sendToBridge('SET_UI_LEVEL', { level: uiLevel });
          sendToBridge('SYNC_PINS', annotations);
          if (pendingScrollRef.current !== null) {
            sendToBridge('SET_SCROLL', { y: pendingScrollRef.current });
            pendingScrollRef.current = null;
          }
          break;
        }
        case 'ELEMENT_SELECTED': {
          setSelected(msg.payload);
          if (!msg.payload) {
            setInspectorOpen(false);
          } else {
            // Clean Studio rule: clicking an element closes left page-drawers so only ONE focused panel is open
            setOpenDrawer(null);
            setInspectorOpen(true);
            const cat = msg.payload.elementCategory || 'card';
            if (msg.payload.rotatorWords) setRotatorWords(msg.payload.rotatorWords);
            if (cat === '3d') setInspectorTab('effects');
            else if (cat === 'card') setInspectorTab('style');
            else setInspectorTab('content');
          }
          break;
        }
        case 'SKETCH_UPDATED': {
          setSketchStrokes(Number(msg.payload?.strokeCount || 0));
          break;
        }
        case 'EFFECT_NOTICE': {
          if (msg.payload?.message) showToast(String(msg.payload.message));
          break;
        }
        case 'SKETCH_EXPORTED': {
          const dataUrl = String(msg.payload?.dataUrl || '');
          if (dataUrl) {
            const res = await fetch('/api/references', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                label: `Desenho na tela (${activeFile || 'página'})`,
                note: 'Esboço desenhado diretamente sobre a página no PageCraft',
                dataUrl,
              }),
            });
            const data = await res.json();
            if (data.references) setReferences(data.references);
            setMode('edit');
            sendToBridge('CLEAR_SKETCH');
            setSketchStrokes(0);
            setBriefResult(null);
            setBriefModalOpen(true);
            showToast('Desenho anexado ao pedido pra IA');
          }
          break;
        }
        case 'OPEN_INSPECTOR': {
          setSelected(msg.payload);
          setInspectorOpen(true);
          break;
        }
        case 'DIRTY': {
          setDirty(true);
          if (msg.payload.sections) setSections(msg.payload.sections);
          if (msg.payload.selected !== undefined) {
            setSelected(msg.payload.selected);
            if (!msg.payload.selected) setInspectorOpen(false);
          }
          break;
        }
        case 'TOKENS_SCANNED': {
          setTokens(msg.payload);
          break;
        }
        case 'HISTORY_STATE': {
          setCanUndo(Boolean(msg.payload.canUndo));
          setCanRedo(Boolean(msg.payload.canRedo));
          break;
        }
        case 'SCROLL_POSITION': {
          pendingScrollRef.current = msg.payload.y || 0;
          break;
        }
        case 'CREATE_PIN_REQUEST': {
          setPinDraft(msg.payload);
          setPinNoteInput('');
          break;
        }
        case 'SWAP_ELEMENT_REQUEST': {
          setSwapDraft(msg.payload);
          fetch(`/api/design-notes?file=${encodeURIComponent(activeFile)}`)
            .then((r) => r.json())
            .then((d) => setDesignNotes(d.notes || ''))
            .catch(() => {});
          setSwapInstruction('');
          setSwapBrief(null);
          setSwapPasteHtml('');
          break;
        }
        case 'ELEMENT_PRESET_EXTRACTED': {
          const payload = msg.payload || {};
          const res = await fetch('/api/library/preset', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: payload.name || 'Estilo salvo',
              kind: payload.kind || 'card',
              sourceFile: activeFile,
              styles: payload.styles || {},
              effect: payload.effect || 'none',
            }),
          });
          const data = await res.json();
          if (data.library) setLibrary(data.library);
          showToast(`"${payload.name || 'Estilo'}" salvo na Minha Biblioteca`);
          break;
        }
        case 'FOCUS_STATE': {
          if (msg.payload?.active) {
            setFocusMode({
              active: true,
              label: msg.payload.label || 'Card',
              zoom: msg.payload.zoom || 1.12,
              testing: Boolean(msg.payload.testing),
            });
          } else {
            setFocusMode({ active: false, label: '', zoom: 1.12, testing: false });
          }
          break;
        }
        case 'EFFECT_COPIED': {
          setHasCopiedEffect(Boolean(msg.payload?.hasEffect));
          break;
        }
        case 'TOAST': {
          if (msg.payload?.message) showToast(msg.payload.message);
          break;
        }
        case 'PIN_CLICKED': {
          setOpenDrawer('ai');
          setAiTab('notes');
          break;
        }
        case 'SECTION_HTML_RESULT': {
          const { label, html } = msg.payload;
          const res = await fetch('/api/library/block', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: label, sourceFile: activeFile, html }),
          });
          const data = await res.json();
          if (data.library) setLibrary(data.library);
          showToast(`Seção "${label}" salva na biblioteca`);
          break;
        }
        case 'AI_SWAP_RESULT': {
          if (!msg.payload?.ok && aiReviewRef.current?.id === msg.payload?.id) {
            ackAi(msg.payload.id);
            aiReviewRef.current = null;
            setAiReview(null);
            showToast(`Não deu para aplicar: ${msg.payload?.reason || 'erro'}`);
          }
          break;
        }
        case 'EXPORT_HTML_RESULT': {
          const html: string = msg.payload.html;
          if (exportActionRef.current === 'download') {
            const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = activeFile || 'landing-page.html';
            a.click();
            URL.revokeObjectURL(url);
            showToast(`Arquivo ${activeFile} baixado`);
          } else {
            const res = await fetch('/api/save', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ file: activeFile, html }),
            });
            const data = await res.json();
            if (data.ok) {
              setDirty(false);
              if (exportActionRef.current === 'done') {
                exportActionRef.current = 'save';
                await fetch('/api/agent/done', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ file: activeFile }),
                });
                showToast(`Salvo e validado — o terminal foi avisado`);
              } else {
                showToast(`Salvo em ${activeFile}`);
              }
            } else {
              showToast(data.error || 'Erro ao salvar');
            }
          }
          break;
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [activeFile, annotations, mode, uiLevel, sendToBridge, showToast]);

  const handleSave = () => {
    if (!activeFile) return;
    exportActionRef.current = 'save';
    sendToBridge('REQUEST_EXPORT_HTML', { requestId: 'save' });
  };

  const handleDone = () => {
    if (!activeFile) return;
    exportActionRef.current = 'done';
    sendToBridge('REQUEST_EXPORT_HTML', { requestId: 'save' });
  };

  const swapRequestBody = () =>
    swapDraft && {
      file: activeFile,
      swapToken: swapDraft.swapToken,
      designDna: swapDraft.designDna,
      friendlyName: swapDraft.friendlyName,
      variants: swapVariants,
      selector: swapDraft.selector,
      elementHtml: swapDraft.elementHtml,
      totalHtmlChars: swapDraft.totalHtmlChars,
      instruction: swapInstruction,
      palette: swapDraft.palette,
      includeTheme: swapIncludeTheme,
      includeStructure: swapIncludeStructure,
      pageContext: swapDraft.pageContext,
      parentStructureHtml: swapDraft.parentStructureHtml,
    };

  const handleSendSwapToAgent = async () => {
    if (!swapDraft || !swapInstruction.trim()) return;
    setSwapSending(true);
    try {
      const res = await fetch('/api/agent/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'swap', ...swapRequestBody() }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'erro');
      if (designNotes.trim()) saveDesignNotes();
      setSwapDraft(null);
      showToast(
        data.engine !== 'terminal'
          ? `${ENGINE_LABEL[data.engine] || 'IA'} gerando (brief ~${data.elemTokens} tokens). Continue editando.`
          : data.listening
            ? `Enviado ao terminal (~${data.elemTokens} tokens).`
            : `Na fila (~${data.elemTokens} tokens). Rode o wait no terminal para pegar.`
      );
    } catch (err) {
      showToast(`Erro ao enviar: ${(err as Error).message}`);
    } finally {
      setSwapSending(false);
    }
  };

  const handleSendBriefToAgent = async () => {
    const res = await fetch('/api/agent/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'brief',
        file: activeFile,
        taskType: briefTaskType,
        customPrompt: briefCustomPrompt,
        annotations,
        references,
      }),
    });
    const data = await res.json();
    if (data.ok) {
      setBriefModalOpen(false);
      showToast(
        data.listening
          ? `Enviado para a IA (~${data.elemTokens} tokens). A página recarrega quando ela terminar.`
          : 'Na fila. Rode o wait no terminal para a IA pegar.'
      );
    }
  };

  const handleDownload = () => {
    if (!activeFile) return;
    exportActionRef.current = 'download';
    sendToBridge('REQUEST_EXPORT_HTML', { requestId: 'download' });
  };

  const handleChangeWorkspace = async () => {
    const res = await fetch('/api/workspace', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workspaceDir: folderInput }),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || 'Pasta inválida');
      return;
    }
    setWorkspace(data);
    setActiveFile(data.files[0]?.name || '');
    setIframeKey((k) => k + 1);
    setFolderModalOpen(false);
    showToast('Pasta atualizada');
  };

  const handleSaveStyle = async () => {
    if (!tokens || !styleNameInput.trim()) return;
    const res = await fetch('/api/library/style', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: styleNameInput.trim(),
        sourceFile: activeFile,
        bodyBg: tokens.bodyBg,
        bodyColor: tokens.bodyColor,
        bodyFont: tokens.bodyFont,
        tokens: tokens.tokens,
      }),
    });
    const data = await res.json();
    if (data.library) setLibrary(data.library);
    setStyleModalOpen(false);
    setStyleNameInput('');
    showToast('Estilo salvo na biblioteca');
  };

  const handleDeleteStyle = async (id: string) => {
    const res = await fetch(`/api/library/style/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.library) setLibrary(data.library);
  };

  const handleDeleteBlock = async (id: string) => {
    const res = await fetch(`/api/library/block/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.library) setLibrary(data.library);
  };

  const handleDeletePreset = async (id: string) => {
    const res = await fetch(`/api/library/preset/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.library) setLibrary(data.library);
  };

  const handleSaveSelectedToLibrary = () => {
    if (!selected) return;
    const defaultName = `${selected.friendlyName}${selected.activeEffect && selected.activeEffect !== 'none' ? ` + ${selected.activeEffect}` : ''}`;
    sendToBridge('EXTRACT_ELEMENT_PRESET', { name: defaultName });
  };

  const handleUploadRefFile = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setRefDataUrl(String(reader.result || ''));
      if (!refLabel) setRefLabel(file.name.replace(/\.[^.]+$/, ''));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveReference = async () => {
    if (!refDataUrl) return;
    const res = await fetch('/api/references', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ label: refLabel || 'Referência', note: refNote, dataUrl: refDataUrl }),
    });
    const data = await res.json();
    if (data.references) setReferences(data.references);
    setRefModalOpen(false);
    setRefLabel('');
    setRefNote('');
    setRefDataUrl('');
    showToast('Referência salva');
  };

  const handleDeleteReference = async (id: string) => {
    const res = await fetch(`/api/references/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.references) setReferences(data.references);
  };

  const handleConfirmPin = async () => {
    if (!pinDraft || !pinNoteInput.trim()) return;
    const nextPin: PinAnnotation = {
      ...pinDraft,
      id: 'pin_' + Date.now().toString(36),
      note: pinNoteInput.trim(),
      resolved: false,
      createdAt: new Date().toISOString(),
    };
    await persistAnnotations([...annotations, nextPin]);
    setPinDraft(null);
    setPinNoteInput('');
    setOpenDrawer('ai');
    setAiTab('notes');
    showToast('Anotação fixada na página');
  };

  const handleGenerateBrief = async () => {
    const res = await fetch('/api/brief', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        file: activeFile,
        taskType: briefTaskType,
        customPrompt: briefCustomPrompt,
        annotations,
        references,
      }),
    });
    const data = await res.json();
    if (data.ok) {
      setBriefResult({ briefPath: data.briefPath, markdown: data.markdown });
      showToast('Brief salvo em .pagecraft-brief.md');
    }
  };

  const handleCopyBrief = async () => {
    if (!briefResult) return;
    await navigator.clipboard.writeText(briefResult.markdown);
    showToast('Prompt copiado');
  };

  const handleGenerateSwapBrief = async () => {
    if (!swapDraft) return;
    const res = await fetch('/api/swap-brief', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(swapRequestBody()),
    });
    const data = await res.json();
    if (data.ok) {
      setSwapBrief(data);
      showToast(`Micro-brief salvo (~${data.elemTokens} tokens · economia de ${data.savedPct}%)`);
    }
  };

  const toggleDrawer = (tab: Exclude<DrawerTab, null>) => {
    setOpenDrawer((cur) => {
      const next = cur === tab ? null : tab;
      if (next && next !== 'library') {
        setInspectorOpen(false);
      }
      return next;
    });
  };

  const renderLayerNodes = (nodes: LayerNode[] | undefined) => {
    if (!nodes || nodes.length === 0) return null;
    return (
      <div className="layer-children">
        {nodes.map((node) => (
          <div key={node.lid}>
            <div
              className={`layer-row ${selected?.lid === node.lid ? 'active' : ''} ${node.hidden ? 'is-hidden' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                sendToBridge('SELECT_LAYER', { lid: node.lid });
              }}
            >
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                {uiLevel === 'simple' ? node.label : `<${node.tag}> ${node.label}`}
              </span>
              <div style={{ display: 'flex', gap: 2 }} onClick={(e) => e.stopPropagation()}>
                <button
                  className="mini-btn"
                  title={node.locked ? 'Destravar camada' : 'Travar camada'}
                  onClick={() => sendToBridge('TOGGLE_LAYER_LOCK', { lid: node.lid })}
                >
                  {node.locked ? <Lock size={11} /> : <Unlock size={11} />}
                </button>
                <button
                  className="mini-btn"
                  title={node.hidden ? 'Mostrar camada' : 'Ocultar camada'}
                  onClick={() => sendToBridge('TOGGLE_LAYER_VISIBILITY', { lid: node.lid })}
                >
                  {node.hidden ? <EyeOff size={11} /> : <Eye size={11} />}
                </button>
              </div>
            </div>
            {node.children && node.children.length > 0 && renderLayerNodes(node.children)}
          </div>
        ))}
      </div>
    );
  };

  const openCount = annotations.filter((a) => !a.resolved).length;

  return (
    <div className="app-shell">
      {/* Slim, Uncluttered Topbar */}
      <header className="topbar">
        <div className="topbar-left">
          <div className="brand">
            <span className="brand-mark">
              <Layers size={13} />
            </span>
            <span>PageCraft</span>
          </div>

          <select
            className="file-select"
            value={activeFile}
            onChange={(e) => setActiveFile(e.target.value)}
            aria-label="Selecionar página"
          >
            {workspace?.files.length ? (
              workspace.files.map((f) => (
                <option key={f.name} value={f.name}>
                  {f.name}
                </option>
              ))
            ) : (
              <option value="">Nenhuma página</option>
            )}
          </select>

          <button
            className="btn btn-icon"
            onClick={() => setFolderModalOpen(true)}
            title={`Pasta: ${workspace?.workspaceDir || 'Escolher pasta'}`}
          >
            <FolderOpen size={14} />
          </button>

          <span
            className={`live-dot ${livePulse ? 'is-pulsing' : ''}`}
            style={{ background: liveConnected ? 'var(--live)' : 'var(--ink-3)', marginLeft: 2 }}
            title={lastAgentEvent || (liveConnected ? 'Sincronizado ao vivo' : 'Offline')}
          />
        </div>

        <div className="topbar-center">
          <div className="segmented" role="group" aria-label="Modo">
            <button className={mode === 'edit' ? 'active' : ''} onClick={() => setMode('edit')}>
              <MousePointer2 size={13} />
              Editar
            </button>
            <button className={mode === 'sketch' ? 'active' : ''} onClick={() => setMode('sketch')} title="Desenhar na tela para pedir pra IA">
              <Pencil size={13} />
              Desenhar
            </button>
            <button className={mode === 'preview' ? 'active' : ''} onClick={() => setMode('preview')}>
              <Play size={13} />
              Prévia
            </button>
          </div>

          <div className="segmented" role="group" aria-label="Tela">
            <button className={viewport === 'desktop' ? 'active' : ''} onClick={() => setViewport('desktop')} title="Computador">
              <Monitor size={13} />
            </button>
            {uiLevel === 'advanced' && (
              <button className={viewport === 'tablet' ? 'active' : ''} onClick={() => setViewport('tablet')} title="Tablet">
                <Tablet size={13} />
              </button>
            )}
            <button className={viewport === 'mobile' ? 'active' : ''} onClick={() => setViewport('mobile')} title="Celular">
              <Smartphone size={13} />
            </button>
          </div>
        </div>

        <div className="topbar-right">
          <button className="btn btn-icon" disabled={!canUndo} onClick={() => sendToBridge('UNDO')} title="Desfazer (Ctrl+Z)">
            <Undo2 size={14} />
          </button>
          <button className="btn btn-icon" disabled={!canRedo} onClick={() => sendToBridge('REDO')} title="Refazer (Ctrl+Y)">
            <Redo2 size={14} />
          </button>

          <div className="segmented" role="group" aria-label="Nível">
            <button className={uiLevel === 'simple' ? 'active' : ''} onClick={() => setUiLevel('simple')}>
              Simples
            </button>
            <button className={uiLevel === 'advanced' ? 'active' : ''} onClick={() => setUiLevel('advanced')}>
              Avançado
            </button>
          </div>

          <button className="btn btn-icon" onClick={handleDownload} disabled={!activeFile} title="Baixar HTML">
            <Download size={14} />
          </button>

          <span
            className="mono"
            title={
              aiStatus.engine === 'terminal'
                ? agentListening
                  ? 'Um agente está ouvindo no terminal'
                  : 'Nenhum agente ouvindo no terminal'
                : `Cada pedido roda num ${ENGINE_LABEL[aiStatus.engine]} novo, só com o brief do elemento`
            }
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}
          >
            <span
              style={{ width: 7, height: 7, borderRadius: 99, background: agentListening ? 'var(--live)' : 'var(--ink-3)' }}
            />
            {aiStatus.running > 0
              ? `IA gerando (${aiStatus.running})`
              : aiStatus.engine === 'terminal'
                ? agentListening
                  ? 'IA no terminal'
                  : 'IA offline'
                : `IA: ${ENGINE_LABEL[aiStatus.engine]} · ${QUALITY_LABEL[aiStatus.quality] || ''}`}
          </span>

          <button className="btn btn-sm" onClick={handleSave} disabled={!activeFile}>
            {dirty && <span className="dirty-dot" />}
            <Save size={13} />
            Salvar
          </button>

          <button
            className="btn btn-sm btn-primary"
            onClick={handleDone}
            disabled={!activeFile}
            title="Salva e avisa o Claude/Codex que a página está pronta"
          >
            <Check size={13} />
            Pronto
          </button>

          <button className="btn btn-icon" onClick={toggleTheme} title="Tema claro/escuro">
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          </button>
        </div>
      </header>

      {/* Clean 3-Zone Studio Body: Left Rail + Optional Left Panel | Full Canvas | Contextual Right Inspector */}
      <div className="workspace-body">
        {/* Slim Left Rail — ONLY 3 Page-Level Pillars */}
        <nav className="left-rail" aria-label="Ferramentas da página">
          <button
            className={`rail-btn ${openDrawer === 'structure' ? 'active' : ''}`}
            onClick={() => toggleDrawer('structure')}
            title="Seções, camadas e adicionar blocos"
          >
            <Layers size={16} />
            <span>Camadas</span>
          </button>
          <button
            className={`rail-btn ${openDrawer === 'theme' ? 'active' : ''}`}
            onClick={() => toggleDrawer('theme')}
            title="Fundo, cores, fontes e scroll da página inteira"
          >
            <Palette size={16} />
            <span>Tema</span>
          </button>
          <button
            className={`rail-btn ${openDrawer === 'library' ? 'active' : ''}`}
            onClick={() => toggleDrawer('library')}
            title="Estilos, cards e efeitos que você salvou para reusar em outras páginas"
          >
            <BookmarkPlus size={16} />
            <span>Salvos</span>
            {((library.presets?.length || 0) + library.blocks.length) > 0 && (
              <span className="rail-badge">{(library.presets?.length || 0) + library.blocks.length}</span>
            )}
          </button>
          <button
            className={`rail-btn ${openDrawer === 'ai' ? 'active' : ''}`}
            onClick={() => toggleDrawer('ai')}
            title="Anotações, referências e pedidos pra IA"
          >
            <Sparkles size={16} />
            <span>IA</span>
            {openCount > 0 && <span className="rail-badge">{openCount}</span>}
          </button>
        </nav>

        {/* Docked Left Panel — Page-Level Controls Only (never covers the canvas) */}
        {openDrawer && (
          <aside className="docked-left-panel">
            <div className="inspector-head">
              <strong style={{ fontSize: 12.5 }}>
                {openDrawer === 'structure' && (structureAddOpen ? 'Adicionar seção' : 'Seções e camadas')}
                {openDrawer === 'theme' && 'Tema & Fundo da página'}
                {openDrawer === 'library' && 'Minha Biblioteca'}
                {openDrawer === 'ai' && 'Assistente IA & UX'}
              </strong>
              <button className="mini-btn" onClick={() => setOpenDrawer(null)} title="Fechar painel">
                <X size={14} />
              </button>
            </div>

            {/* PILLAR 1: STRUCTURE (Layers + Add Section) */}
            {openDrawer === 'structure' && (
              <div className="sidebar-content">
                <div className="studio-section">
                  <div className="panel-header">
                    <span className="panel-title">
                      {structureAddOpen ? 'Escolha um bloco' : `Estrutura (${sections.length})`}
                    </span>
                    <button
                      className={`btn btn-sm ${structureAddOpen ? 'btn-primary' : 'btn-outline'}`}
                      onClick={() => setStructureAddOpen((v) => !v)}
                    >
                      {structureAddOpen ? 'Voltar' : (
                        <>
                          <Plus size={12} />
                          Nova seção
                        </>
                      )}
                    </button>
                  </div>

                  {structureAddOpen ? (
                    <>
                      <div className="option-list">
                        <button
                          className="option-row"
                          onClick={() => {
                            sendToBridge('INSERT_BLOCK', { kind: 'cards' });
                            setStructureAddOpen(false);
                            showToast('Grade de 3 cards inserida');
                          }}
                        >
                          <div>
                            <div className="option-row-title">Grade de 3 cards</div>
                            <div className="option-row-desc">Benefícios, passos ou diferenciais</div>
                          </div>
                          <Plus size={13} style={{ color: 'var(--ink-3)' }} />
                        </button>
                        <button
                          className="option-row"
                          onClick={() => {
                            sendToBridge('INSERT_BLOCK', { kind: 'cta' });
                            setStructureAddOpen(false);
                            showToast('Faixa de chamada inserida');
                          }}
                        >
                          <div>
                            <div className="option-row-title">Faixa de chamada (CTA)</div>
                            <div className="option-row-desc">Título direto com botão em destaque</div>
                          </div>
                          <Plus size={13} style={{ color: 'var(--ink-3)' }} />
                        </button>
                        <button
                          className="option-row"
                          onClick={() => {
                            sendToBridge('INSERT_BLOCK', { kind: 'text' });
                            setStructureAddOpen(false);
                            showToast('Bloco de texto inserido');
                          }}
                        >
                          <div>
                            <div className="option-row-title">Bloco de texto</div>
                            <div className="option-row-desc">História, aviso ou explicação limpa</div>
                          </div>
                          <Plus size={13} style={{ color: 'var(--ink-3)' }} />
                        </button>
                      </div>

                      {library.blocks.length > 0 && (
                        <>
                          <span className="panel-title" style={{ marginTop: 8 }}>
                            Seções salvas ({library.blocks.length})
                          </span>
                          <div className="option-list">
                            {library.blocks.map((b) => (
                              <div key={b.id} className="option-row">
                                <span className="option-row-title" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  {b.name}
                                </span>
                                <div style={{ display: 'flex', gap: 2 }}>
                                  <button
                                    className="btn btn-sm"
                                    onClick={() => {
                                      sendToBridge('INSERT_BLOCK', { html: b.html });
                                      setStructureAddOpen(false);
                                      showToast(`Seção "${b.name}" inserida`);
                                    }}
                                  >
                                    Inserir
                                  </button>
                                  <button className="mini-btn" onClick={() => handleDeleteBlock(b.id)} title="Remover">
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  ) : sections.length === 0 ? (
                    <div className="empty-state">Nenhuma seção detectada nesta página.</div>
                  ) : (
                    <div className="section-list">
                      {sections.map((sec) => {
                        const hasLayers = Boolean(sec.layers && sec.layers.length > 0);
                        const isExpanded = Boolean(expandedSections[sec.sid]);
                        return (
                          <div key={sec.sid}>
                            <div
                              draggable
                              onDragStart={() => setDragSid(sec.sid)}
                              onDragOver={(e) => {
                                e.preventDefault();
                                setDragOverSid(sec.sid);
                              }}
                              onDragLeave={() => setDragOverSid(null)}
                              onDrop={(e) => {
                                e.preventDefault();
                                if (dragSid && dragSid !== sec.sid) {
                                  sendToBridge('REORDER_SECTIONS', { fromSid: dragSid, toSid: sec.sid });
                                }
                                setDragSid(null);
                                setDragOverSid(null);
                              }}
                              onClick={() => sendToBridge('SELECT_SECTION', { sid: sec.sid })}
                              className={`section-item ${selected?.sectionSid === sec.sid ? 'active' : ''} ${
                                dragOverSid === sec.sid ? 'drag-over' : ''
                              } ${sec.hidden ? 'is-hidden' : ''}`}
                            >
                              {hasLayers ? (
                                <button
                                  className="mini-btn"
                                  style={{ width: 18, height: 18 }}
                                  title={isExpanded ? 'Recolher camadas' : 'Ver camadas'}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setExpandedSections((prev) => ({ ...prev, [sec.sid]: !prev[sec.sid] }));
                                  }}
                                >
                                  {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                                </button>
                              ) : (
                                <GripVertical size={13} style={{ color: 'var(--ink-3)', flexShrink: 0 }} />
                              )}
                              <div className="section-meta">
                                <div className="section-name">{sec.label}</div>
                                <div className="section-tag">
                                  {uiLevel === 'simple'
                                    ? `${sec.kindLabel}${hasLayers ? ` · ${sec.layers?.length}` : ''}`
                                    : `${sec.kindLabel} · <${sec.tag}>${sec.id ? ` #${sec.id}` : ''}`}
                                </div>
                              </div>
                              <div className="section-actions" onClick={(e) => e.stopPropagation()}>
                                <button
                                  className="mini-btn"
                                  title="Salvar na biblioteca"
                                  onClick={() => sendToBridge('GET_SECTION_HTML', { sid: sec.sid })}
                                >
                                  <BookmarkPlus size={12} />
                                </button>
                                <button
                                  className="mini-btn"
                                  title="Duplicar"
                                  onClick={() => sendToBridge('DUPLICATE_SECTION', { sid: sec.sid })}
                                >
                                  <CopyPlus size={12} />
                                </button>
                                <button
                                  className="mini-btn"
                                  title={sec.hidden ? 'Mostrar' : 'Ocultar'}
                                  onClick={() => sendToBridge('TOGGLE_SECTION_VISIBILITY', { sid: sec.sid })}
                                >
                                  {sec.hidden ? <EyeOff size={12} /> : <Eye size={12} />}
                                </button>
                                <button
                                  className="mini-btn"
                                  title="Remover seção"
                                  onClick={() => sendToBridge('DELETE_SECTION', { sid: sec.sid })}
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>
                            {isExpanded && renderLayerNodes(sec.layers)}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PILLAR 2: PAGE THEME (Colors + Fonts + Scroll — single place for global styling) */}
            {openDrawer === 'theme' && (
              <>
                <div className="panel-tabs">
                  <button className={`panel-tab ${themeTab === 'colors' ? 'active' : ''}`} onClick={() => setThemeTab('colors')}>
                    Cores
                  </button>
                  <button className={`panel-tab ${themeTab === 'fonts' ? 'active' : ''}`} onClick={() => setThemeTab('fonts')}>
                    Fontes
                  </button>
                  <button className={`panel-tab ${themeTab === 'scroll' ? 'active' : ''}`} onClick={() => setThemeTab('scroll')}>
                    Scroll
                  </button>
                </div>

                <div className="sidebar-content">
                  {themeTab === 'colors' && (
                    <>
                      <div className="studio-section">
                        <span className="panel-title">Fundo da página</span>
                        <div className="pill-choices cols-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
                          {(['original', 'solid', 'gradient', 'image'] as const).map((m) => (
                            <button
                              key={m}
                              className={`pill-choice ${pageBgMode === m ? 'active' : ''}`}
                              onClick={() => {
                                setPageBgMode(m);
                                sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                  mode: m,
                                  color1: pageBgColor1,
                                  color2: pageBgColor2,
                                  angle: pageBgAngle,
                                  pattern: pageBgPattern,
                                  imageUrl: pageBgImage,
                                  overlay: pageBgOverlay,
                                  ambient: pageBgAmbient,
                                });
                              }}
                            >
                              {m === 'original' ? 'Original' : m === 'solid' ? 'Cor' : m === 'gradient' ? 'Grad.' : 'Foto'}
                            </button>
                          ))}
                        </div>

                        {pageBgMode === 'image' && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <div style={{ display: 'flex', gap: 4 }}>
                              <input
                                className="input"
                                placeholder="URL da foto de fundo..."
                                value={pageBgImage}
                                onChange={(e) => {
                                  const url = e.target.value;
                                  setPageBgImage(url);
                                  if (url.trim()) {
                                    sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                      mode: 'image',
                                      imageUrl: url.trim(),
                                      overlay: pageBgOverlay,
                                      ambient: pageBgAmbient,
                                    });
                                  }
                                }}
                              />
                              <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer', flexShrink: 0 }} title="Enviar foto do computador">
                                <ImagePlus size={12} />
                                <input
                                  type="file"
                                  accept="image/*"
                                  style={{ display: 'none' }}
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    const reader = new FileReader();
                                    reader.onload = async () => {
                                      const dataUrl = String(reader.result || '');
                                      const res = await fetch('/api/upload-image', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ filename: file.name, dataUrl }),
                                      });
                                      const data = await res.json();
                                      if (data.url) {
                                        setPageBgImage(data.url);
                                        sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                          mode: 'image',
                                          imageUrl: data.url,
                                          overlay: pageBgOverlay,
                                          ambient: pageBgAmbient,
                                        });
                                        showToast('Foto de fundo aplicada');
                                      }
                                    };
                                    reader.readAsDataURL(file);
                                  }}
                                />
                              </label>
                            </div>
                            <div>
                              <div className="panel-header">
                                <span style={{ fontSize: 11, color: 'var(--ink-2)' }}>Escurecer foto</span>
                                <span className="mono" style={{ fontSize: 10.5 }}>{Math.round(pageBgOverlay * 100)}%</span>
                              </div>
                              <input
                                type="range"
                                min={0}
                                max={0.85}
                                step={0.05}
                                value={pageBgOverlay}
                                onChange={(e) => {
                                  const ov = Number(e.target.value);
                                  setPageBgOverlay(ov);
                                  sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                    mode: 'image',
                                    imageUrl: pageBgImage,
                                    overlay: ov,
                                    ambient: pageBgAmbient,
                                  });
                                }}
                              />
                            </div>
                          </div>
                        )}

                        {(pageBgMode === 'solid' || pageBgMode === 'gradient') && (
                          <>
                            <div className="field-row">
                              <div className="token-row">
                                <span>{pageBgMode === 'gradient' ? 'Cor 1' : 'Cor do fundo'}</span>
                                <input
                                  type="color"
                                  className="color-input"
                                  value={pageBgColor1}
                                  onChange={(e) => {
                                    const c1 = e.target.value;
                                    setPageBgColor1(c1);
                                    sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                      mode: pageBgMode,
                                      color1: c1,
                                      color2: pageBgColor2,
                                      angle: pageBgAngle,
                                      pattern: pageBgPattern,
                                      ambient: pageBgAmbient,
                                    });
                                  }}
                                />
                              </div>
                              {pageBgMode === 'gradient' && (
                                <div className="token-row">
                                  <span>Cor 2</span>
                                  <input
                                    type="color"
                                    className="color-input"
                                    value={pageBgColor2}
                                    onChange={(e) => {
                                      const c2 = e.target.value;
                                      setPageBgColor2(c2);
                                      sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                        mode: pageBgMode,
                                        color1: pageBgColor1,
                                        color2: c2,
                                        angle: pageBgAngle,
                                        pattern: pageBgPattern,
                                        ambient: pageBgAmbient,
                                      });
                                    }}
                                  />
                                </div>
                              )}
                            </div>

                            {pageBgMode === 'gradient' && (
                              <div>
                                <div className="panel-header">
                                  <span style={{ fontSize: 11, color: 'var(--ink-2)' }}>Ângulo</span>
                                  <span className="mono" style={{ fontSize: 10.5 }}>{pageBgAngle}°</span>
                                </div>
                                <input
                                  type="range"
                                  min={0}
                                  max={360}
                                  step={15}
                                  value={pageBgAngle}
                                  onChange={(e) => {
                                    const ang = Number(e.target.value);
                                    setPageBgAngle(ang);
                                    sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                      mode: pageBgMode,
                                      color1: pageBgColor1,
                                      color2: pageBgColor2,
                                      angle: ang,
                                      pattern: pageBgPattern,
                                      ambient: pageBgAmbient,
                                    });
                                  }}
                                />
                              </div>
                            )}

                            <div className="pill-choices cols-3">
                              {([
                                { id: 'none', label: 'Liso' },
                                { id: 'grid', label: 'Grade' },
                                { id: 'dots', label: 'Pontos' },
                              ] as const).map((pat) => (
                                <button
                                  key={pat.id}
                                  className={`pill-choice ${pageBgPattern === pat.id ? 'active' : ''}`}
                                  onClick={() => {
                                    setPageBgPattern(pat.id);
                                    sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                      mode: pageBgMode,
                                      color1: pageBgColor1,
                                      color2: pageBgColor2,
                                      angle: pageBgAngle,
                                      pattern: pat.id,
                                      ambient: pageBgAmbient,
                                    });
                                  }}
                                >
                                  {pat.label}
                                </button>
                              ))}
                            </div>
                          </>
                        )}

                        {pageBgMode !== 'original' && (
                          <div className="field-group">
                            <label className="field-label">Algo passando no fundo</label>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
                              {([
                                { id: 'none', label: 'Nada' },
                                { id: 'aurora', label: 'Aurora' },
                                { id: 'clouds', label: 'Nuvens' },
                                { id: 'particles', label: 'Partíc.' },
                              ] as const).map((amb) => (
                                <button
                                  key={amb.id}
                                  className={`pill-choice ${pageBgAmbient === amb.id ? 'active' : ''}`}
                                  onClick={() => {
                                    setPageBgAmbient(amb.id);
                                    sendToBridge('UPDATE_PAGE_BACKGROUND', {
                                      mode: pageBgMode,
                                      color1: pageBgColor1,
                                      color2: pageBgColor2,
                                      angle: pageBgAngle,
                                      pattern: pageBgPattern,
                                      imageUrl: pageBgImage,
                                      overlay: pageBgOverlay,
                                      ambient: amb.id,
                                    });
                                  }}
                                >
                                  {amb.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="studio-section">
                        <div className="panel-header">
                          <span className="panel-title">
                            {uiLevel === 'simple' ? 'Cores da página' : 'Tokens :root'}
                          </span>
                          <button
                            className="btn btn-sm"
                            onClick={() => {
                              setStyleNameInput(activeFile.replace(/\.html?$/i, '') || 'Meu tema');
                              setStyleModalOpen(true);
                            }}
                          >
                            <BookmarkPlus size={12} />
                            Salvar
                          </button>
                        </div>

                        {uiLevel === 'simple' ? (
                          <div className="token-list">
                            <div className="token-row">
                              <span>Cor principal</span>
                              <input
                                type="color"
                                className="color-input"
                                defaultValue="#164A3B"
                                onChange={(e) =>
                                  sendToBridge('APPLY_FULL_PALETTE', {
                                    bg: tokens?.bodyBg || '#FAF6F2',
                                    ink: tokens?.bodyColor || '#18181B',
                                    accent: e.target.value,
                                  })
                                }
                              />
                            </div>
                            <div className="token-row">
                              <span>Fundo</span>
                              <input
                                type="color"
                                className="color-input"
                                defaultValue={tokens?.bodyBg || '#ffffff'}
                                onChange={(e) => sendToBridge('UPDATE_BODY_STYLE', { backgroundColor: e.target.value })}
                              />
                            </div>
                            <div className="token-row">
                              <span>Textos</span>
                              <input
                                type="color"
                                className="color-input"
                                defaultValue={tokens?.bodyColor || '#111111'}
                                onChange={(e) => sendToBridge('UPDATE_BODY_STYLE', { color: e.target.value })}
                              />
                            </div>
                          </div>
                        ) : tokens && tokens.tokens.length > 0 ? (
                          <div className="token-list">
                            {tokens.tokens.filter((t) => t.kind === 'color').slice(0, 12).map((t) => (
                              <div key={t.name} className="token-row">
                                <span className="token-name" title={t.name}>{t.name}</span>
                                <div className="color-chip-wrap">
                                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>
                                    {t.value.slice(0, 9)}
                                  </span>
                                  <input
                                    type="color"
                                    className="color-input"
                                    defaultValue={t.value.startsWith('#') && t.value.length === 7 ? t.value : '#777777'}
                                    onChange={(e) => sendToBridge('UPDATE_ROOT_TOKEN', { name: t.name, value: e.target.value })}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="empty-state">Nenhuma variável de cor :root encontrada.</div>
                        )}
                      </div>

                      <div className="studio-section">
                        <span className="panel-title">Paletas prontas ({catalog.palettes.length + QUICK_PALETTES.length})</span>
                        <input
                          className="input"
                          value={catalogQuery}
                          onChange={(e) => setCatalogQuery(e.target.value)}
                          placeholder="Buscar nicho (ex: SaaS, Fintech, Dark)..."
                        />
                        <div className="option-list">
                          {!catalogQuery && QUICK_PALETTES.map((p) => (
                            <button
                              key={p.name}
                              className="option-row"
                              onClick={() => {
                                sendToBridge('APPLY_FULL_PALETTE', p);
                                showToast(`Paleta "${p.name}" aplicada`);
                              }}
                            >
                              <span className="option-row-title">{p.name}</span>
                              <div className="swatch-row">
                                <span className="swatch" style={{ background: p.bg }} />
                                <span className="swatch" style={{ background: p.accent }} />
                                <span className="swatch" style={{ background: p.ink }} />
                              </div>
                            </button>
                          ))}
                          {catalog.palettes
                            .filter((p) => !catalogQuery || (p.name + ' ' + p.notes).toLowerCase().includes(catalogQuery.toLowerCase()))
                            .slice(0, 35)
                            .map((p) => (
                              <button
                                key={p.id}
                                className="option-row"
                                onClick={() => {
                                  sendToBridge('APPLY_FULL_PALETTE', { bg: p.bg, ink: p.ink, accent: p.accent });
                                  showToast(`Paleta "${p.name}" aplicada`);
                                }}
                              >
                                <div style={{ minWidth: 0 }}>
                                  <div className="option-row-title" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {p.name}
                                  </div>
                                </div>
                                <div className="swatch-row" style={{ flexShrink: 0 }}>
                                  <span className="swatch" style={{ background: p.bg }} />
                                  <span className="swatch" style={{ background: p.accent }} />
                                  <span className="swatch" style={{ background: p.ink }} />
                                </div>
                              </button>
                            ))}
                        </div>
                      </div>

                      {library.styles.length > 0 && (
                        <div className="studio-section">
                          <span className="panel-title">Meus temas salvos ({library.styles.length})</span>
                          <div className="option-list">
                            {library.styles.map((s) => (
                              <div key={s.id} className="option-row">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                                  <div className="swatch-row">
                                    <span className="swatch" style={{ background: s.bodyBg }} />
                                    <span className="swatch" style={{ background: s.bodyColor }} />
                                  </div>
                                  <span className="option-row-title" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {s.name}
                                  </span>
                                </div>
                                <div style={{ display: 'flex', gap: 2 }}>
                                  <button
                                    className="btn btn-sm"
                                    onClick={() => {
                                      sendToBridge('APPLY_STYLE_PRESET', s);
                                      showToast(`Tema "${s.name}" aplicado`);
                                    }}
                                  >
                                    Usar
                                  </button>
                                  <button className="mini-btn" onClick={() => handleDeleteStyle(s.id)} title="Remover">
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {themeTab === 'fonts' && (
                    <>
                      <div className="studio-section">
                        <span className="panel-title">Fonte geral</span>
                        <select
                          className="select"
                          defaultValue={(tokens?.bodyFont || 'Plus Jakarta Sans').split(',')[0].replace(/['"]/g, '').trim()}
                          onChange={(e) =>
                            sendToBridge('UPDATE_BODY_STYLE', { fontFamily: `"${e.target.value}", system-ui, sans-serif` })
                          }
                        >
                          {FONT_OPTIONS.map((f) => (
                            <option key={f} value={f}>{f}</option>
                          ))}
                        </select>
                      </div>

                      <div className="studio-section">
                        <span className="panel-title">Pares prontos ({catalog.typography.length})</span>
                        <input
                          className="input"
                          value={catalogQuery}
                          onChange={(e) => setCatalogQuery(e.target.value)}
                          placeholder="Buscar fonte ou estilo (ex: Editorial, Modern)..."
                        />
                        <div className="option-list">
                          {catalog.typography
                            .filter(
                              (t) =>
                                !catalogQuery ||
                                (t.name + ' ' + t.headingFont + ' ' + t.bodyFont + ' ' + t.mood + ' ' + t.bestFor)
                                  .toLowerCase()
                                  .includes(catalogQuery.toLowerCase())
                            )
                            .slice(0, 40)
                            .map((t) => (
                              <button
                                key={t.id}
                                className="option-row"
                                onClick={() => {
                                  sendToBridge('APPLY_TYPOGRAPHY_PAIR', {
                                    headingFont: t.headingFont,
                                    bodyFont: t.bodyFont,
                                  });
                                  showToast(`Fontes: ${t.headingFont} + ${t.bodyFont}`);
                                }}
                              >
                                <div style={{ minWidth: 0 }}>
                                  <div className="option-row-title">{t.name}</div>
                                  <div className="option-row-desc">
                                    {t.headingFont} + {t.bodyFont}
                                  </div>
                                </div>
                                <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', flexShrink: 0 }}>
                                  {t.category}
                                </span>
                              </button>
                            ))}
                        </div>
                      </div>
                    </>
                  )}

                  {themeTab === 'scroll' && (
                    <div className="studio-section">
                      <span className="panel-title">Animação ao rolar a página</span>
                      <div className="option-list">
                        {SCROLL_EFFECTS.map((fx) => (
                          <button
                            key={fx.id}
                            className={`option-row ${scrollEffect === fx.id ? 'active' : ''}`}
                            onClick={() => {
                              setScrollEffect(fx.id);
                              sendToBridge('APPLY_SCROLL_EFFECT', { effect: fx.id });
                              showToast(`Scroll: ${fx.label}`);
                            }}
                          >
                            <div>
                              <div className="option-row-title">{fx.label}</div>
                              <div className="option-row-desc">{fx.desc}</div>
                            </div>
                            {scrollEffect === fx.id && <Check size={13} style={{ color: 'var(--live)' }} />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* PILLAR: MY SAVED LIBRARY (Reusa cards, estilos, efeitos e seções entre páginas) */}
            {openDrawer === 'library' && (
              <div className="sidebar-content">
                <div className="studio-section">
                  <div className="panel-header">
                    <span className="panel-title">Estilos & Efeitos salvos ({library.presets?.length || 0})</span>
                  </div>
                  {!library.presets || library.presets.length === 0 ? (
                    <div className="empty-state" style={{ padding: '16px 8px' }}>
                      Clique em qualquer card, botão ou efeito na página e aperte <strong>Salvar</strong> no inspetor pra reusar em qualquer outra página.
                    </div>
                  ) : (
                    <div className="visual-grid">
                      {library.presets.map((item) => (
                        <div key={item.id} style={{ position: 'relative' }}>
                          <button
                            className="visual-tile"
                            style={{ width: '100%' }}
                            onMouseEnter={() => {
                              if (selected) sendToBridge('PREVIEW_UI_PRESET', { styles: item.styles });
                            }}
                            onMouseLeave={() => {
                              if (selected) sendToBridge('CLEAR_UI_PREVIEW');
                            }}
                            onClick={() => {
                              if (!selected) {
                                showToast('Clique primeiro no elemento da página onde quer aplicar');
                                return;
                              }
                              sendToBridge('APPLY_UI_PRESET', { styles: item.styles });
                              if (item.effect && item.effect !== 'none') {
                                sendToBridge('APPLY_ELEMENT_EFFECT', { effect: item.effect });
                              }
                              showToast(`"${item.name}" aplicado`);
                            }}
                          >
                            <div className="tile-preview">
                              <div
                                style={{
                                  width: 82,
                                  height: 34,
                                  padding: '5px 7px',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                  gap: 2,
                                  background: item.styles.background || 'var(--surface)',
                                  color: item.styles.color || 'var(--ink)',
                                  border: item.styles.border || '1px solid var(--border-strong)',
                                  borderRadius: item.styles.borderRadius || '8px',
                                  boxShadow: item.styles.boxShadow || 'none',
                                  fontSize: 9,
                                  fontWeight: 700,
                                }}
                              >
                                <span style={{ opacity: 0.95 }}>Aa</span>
                                {item.effect && item.effect !== 'none' && (
                                  <span style={{ fontSize: 7.5, opacity: 0.7 }}>{item.effect}</span>
                                )}
                              </div>
                            </div>
                            <span className="tile-label">{item.name}</span>
                          </button>
                          <button
                            className="mini-btn"
                            style={{ position: 'absolute', top: 4, right: 4, width: 20, height: 20 }}
                            onClick={() => handleDeletePreset(item.id)}
                            title="Remover da biblioteca"
                          >
                            <Trash2 size={11} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {library.blocks.length > 0 && (
                  <div className="studio-section">
                    <span className="panel-title">Seções salvas ({library.blocks.length})</span>
                    <div className="option-list">
                      {library.blocks.map((b) => (
                        <div key={b.id} className="option-row">
                          <div style={{ minWidth: 0 }}>
                            <div className="option-row-title" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {b.name}
                            </div>
                            <div className="option-row-desc">{b.sourceFile}</div>
                          </div>
                          <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
                            <button
                              className="btn btn-sm"
                              onClick={() => {
                                sendToBridge('INSERT_BLOCK', { html: b.html });
                                showToast(`Seção "${b.name}" inserida`);
                              }}
                            >
                              Inserir
                            </button>
                            <button className="mini-btn" onClick={() => handleDeleteBlock(b.id)} title="Remover">
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PILLAR 3: AI & UX */}
            {openDrawer === 'ai' && (
              <>
                <div className="panel-tabs" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <button className={`panel-tab ${aiTab === 'notes' ? 'active' : ''}`} onClick={() => setAiTab('notes')}>
                    Pedidos ({openCount})
                  </button>
                  <button className={`panel-tab ${aiTab === 'ux' ? 'active' : ''}`} onClick={() => setAiTab('ux')}>
                    Guia UX ({catalog.uxGuidelines.length})
                  </button>
                </div>

                <div className="sidebar-content">
                  {aiTab === 'notes' ? (
                    <>
                      <div className="studio-section">
                        <button
                          className="btn btn-primary"
                          style={{ width: '100%' }}
                          onClick={() => {
                            setBriefResult(null);
                            setBriefModalOpen(true);
                          }}
                        >
                          <Sparkles size={13} />
                          Gerar pedido pro Claude / Codex
                        </button>
                      </div>

                      <div className="studio-section">
                        <div className="panel-header">
                          <span className="panel-title">Anotações na tela ({annotations.length})</span>
                          <button
                            className="btn btn-sm"
                            onClick={() => {
                              setMode('annotate');
                              setOpenDrawer(null);
                            }}
                          >
                            <MessageSquarePlus size={12} />
                            Marcar
                          </button>
                        </div>

                        {annotations.length === 0 ? (
                          <div className="empty-state">Clique em "Marcar" e aponte na página o que a IA deve mudar.</div>
                        ) : (
                          <div className="option-list" style={{ gap: 6 }}>
                            {annotations.map((pin, idx) => (
                              <div key={pin.id} className={`pin-card ${pin.resolved ? 'resolved' : ''}`}>
                                <div className="pin-head">
                                  <span className="pin-num">{idx + 1}</span>
                                  <span
                                    className="pin-selector"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => sendToBridge('FOCUS_SELECTOR', { selector: pin.selector })}
                                  >
                                    {uiLevel === 'simple' ? pin.sectionLabel || 'Elemento marcado' : pin.selector}
                                  </span>
                                  <button
                                    className="mini-btn"
                                    onClick={() =>
                                      persistAnnotations(
                                        annotations.map((a) => (a.id === pin.id ? { ...a, resolved: !a.resolved } : a))
                                      )
                                    }
                                  >
                                    <CheckCircle2 size={12} />
                                  </button>
                                  <button
                                    className="mini-btn"
                                    onClick={() => persistAnnotations(annotations.filter((a) => a.id !== pin.id))}
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                                <div style={{ fontSize: 12 }}>{pin.note}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="studio-section">
                        <div className="panel-header">
                          <span className="panel-title">Referências ({references.length})</span>
                          <button className="btn btn-sm" onClick={() => setRefModalOpen(true)}>
                            <ImagePlus size={12} />
                            Foto
                          </button>
                        </div>

                        {references.length === 0 ? (
                          <div className="empty-state">Suba prints de inspiração para enviar junto pro agente.</div>
                        ) : (
                          <div className="ref-grid">
                            {references.map((r) => (
                              <div key={r.id} className="ref-card">
                                <img className="ref-thumb" src={r.url} alt={r.label} />
                                <div className="ref-body">
                                  <span className="ref-label">{r.label}</span>
                                  <button className="mini-btn" onClick={() => handleDeleteReference(r.id)}>
                                    <Trash2 size={11} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="studio-section">
                      <input
                        className="input"
                        value={catalogQuery}
                        onChange={(e) => setCatalogQuery(e.target.value)}
                        placeholder="Buscar regra de UX..."
                      />
                      <div className="option-list" style={{ gap: 6 }}>
                        {catalog.uxGuidelines
                          .filter(
                            (u) =>
                              !catalogQuery ||
                              (u.title + ' ' + u.category + ' ' + u.doText).toLowerCase().includes(catalogQuery.toLowerCase())
                          )
                          .slice(0, 30)
                          .map((u) => (
                            <div key={u.id} className="pin-card">
                              <div className="panel-header">
                                <strong style={{ fontSize: 11.5 }}>{u.title}</strong>
                                <span className="mono" style={{ fontSize: 9.5, color: 'var(--ink-3)' }}>
                                  {u.category}
                                </span>
                              </div>
                              <div style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>{u.doText}</div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </aside>
        )}

        {/* Full-Height Canvas Stage — Never Obstructed by Floating Menus */}
        <main className="canvas-stage" style={{ padding: viewport === 'desktop' ? 8 : 16 }}>
          {activeFile ? (
            <div className={`canvas-frame-wrap ${viewport}`}>
              <iframe
                key={`${activeFile}-${iframeKey}`}
                ref={iframeRef}
                className="canvas-iframe"
                src={`/preview/${encodeURIComponent(activeFile)}?legacy=1&t=${iframeKey}`}
                title={activeFile}
              />
            </div>
          ) : (
            <div className="empty-state" style={{ margin: 'auto', maxWidth: 360, background: 'var(--surface)' }}>
              Nenhuma página HTML encontrada na pasta atual. Clique no ícone de pasta no topo para escolher um projeto.
            </div>
          )}

          {focusMode.active && (
            <div className="focus-bar">
              <strong style={{ fontSize: 12.5, paddingLeft: 4 }}>Foco: {focusMode.label}</strong>
              <div className="segmented">
                {[0.75, 1, 1.25, 1.5].map((z) => (
                  <button
                    key={z}
                    className={Math.abs(focusMode.zoom - z) < 0.08 ? 'active' : ''}
                    onClick={() => {
                      setFocusMode((f) => ({ ...f, zoom: z }));
                      sendToBridge('SET_FOCUS_ZOOM', { zoom: z });
                    }}
                  >
                    {Math.round(z * 100)}%
                  </button>
                ))}
              </div>
              <button
                className={`btn btn-sm ${focusMode.testing ? 'btn-primary' : ''}`}
                onClick={() => {
                  const next = !focusMode.testing;
                  setFocusMode((f) => ({ ...f, testing: next }));
                  sendToBridge('TOGGLE_FOCUS_TEST', { testing: next });
                }}
              >
                <Play size={12} />
                {focusMode.testing ? 'Testando' : 'Testar'}
              </button>
              <button className="btn btn-sm" onClick={() => sendToBridge('CANCEL_FOCUS_MODE')}>
                Cancelar
              </button>
              <button className="btn btn-sm btn-primary" onClick={() => sendToBridge('CONFIRM_FOCUS_MODE')}>
                <Check size={12} />
                Confirmar
              </button>
            </div>
          )}

          {mode === 'sketch' && (
            <div className="sketch-bar">
              <Pencil size={13} />
              <strong style={{ fontSize: 12 }}>Lápis</strong>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                {['#ef4444', '#2563eb', '#16a34a', '#eab308'].map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setSketchColor(c);
                      sendToBridge('SET_SKETCH_COLOR', { color: c });
                    }}
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 99,
                      background: c,
                      border: sketchColor === c ? '2px solid var(--ink)' : '1px solid var(--border-strong)',
                      cursor: 'pointer',
                    }}
                    title="Cor do lápis"
                  />
                ))}
              </div>
              <button
                className="btn btn-sm"
                disabled={sketchStrokes === 0}
                onClick={() => sendToBridge('UNDO_SKETCH')}
              >
                <Undo2 size={12} />
                Desfazer
              </button>
              <button
                className="btn btn-sm"
                disabled={sketchStrokes === 0}
                onClick={() => sendToBridge('CLEAR_SKETCH')}
              >
                Limpar
              </button>
              <button
                className="btn btn-sm btn-primary"
                disabled={sketchStrokes === 0}
                onClick={() => sendToBridge('EXPORT_SKETCH')}
              >
                <Sparkles size={12} />
                Pedir pra IA ({sketchStrokes})
              </button>
              <button className="btn btn-sm" onClick={() => setMode('edit')}>
                Sair
              </button>
            </div>
          )}

          {mode === 'annotate' && (
            <div className="canvas-banner" style={{ bottom: 18 }}>
              <MessageSquarePlus size={14} />
              Clique em qualquer ponto da página para marcar um ajuste
              <button className="btn btn-sm" style={{ color: '#fff', marginLeft: 4 }} onClick={() => setMode('edit')}>
                Voltar
              </button>
            </div>
          )}
        </main>

        {/* Contextual Right Inspector — EVERYTHING for the clicked element in ONE place (3 clean tabs) */}
        {selected && inspectorOpen && mode === 'edit' && (
          <aside className="docked-right-inspector">
            <div className="inspector-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                <strong style={{ fontSize: 12.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {uiLevel === 'simple' ? selected.friendlyName : `<${selected.tag}>`}
                </strong>
                {selected.is3d && (
                  <span className="live-pill" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>
                    3D
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <button
                  className="mini-btn"
                  onClick={handleSaveSelectedToLibrary}
                  title="Salvar este estilo/efeito na Minha Biblioteca para reusar em outras páginas"
                >
                  <BookmarkPlus size={13} />
                </button>
                {!focusMode.active && (
                  <button
                    className="mini-btn"
                    onClick={() => sendToBridge('ENTER_FOCUS_MODE')}
                    title="Editar isolado em tela cheia"
                  >
                    <Maximize2 size={13} />
                  </button>
                )}
                <button
                  className="mini-btn"
                  onClick={() => sendToBridge('REQUEST_SWAP_SELECTED')}
                  title="Trocar só este elemento com IA (economiza tokens)"
                >
                  <Sparkles size={13} />
                </button>
                <button
                  className="mini-btn"
                  onClick={() => {
                    setInspectorOpen(false);
                    sendToBridge('CLEAR_SELECTION');
                  }}
                  title="Fechar"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {((selected.detectedFeatures && selected.detectedFeatures.length > 0) || selected.hasStageSwitcher) && (
              <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {selected.detectedFeatures && selected.detectedFeatures.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {selected.detectedFeatures.map((feat) => (
                      <span
                        key={feat}
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          padding: '2px 6px',
                          borderRadius: 99,
                          background: 'var(--surface-2)',
                          color: 'var(--ink-2)',
                        }}
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                )}
                {selected.hasStageSwitcher && (
                  <div className="panel-header" style={{ gap: 6 }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink-2)' }}>Estágio 3D</span>
                    <div className="segmented">
                      {[1, 2, 3].slice(0, selected.stageCount || 3).map((st) => (
                        <button
                          key={st}
                          className={selected.activeStage === st ? 'active' : ''}
                          onClick={() => {
                            setSelected({ ...selected, activeStage: st });
                            sendToBridge('SET_3D_STAGE', { stage: st });
                          }}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="panel-tabs">
              <button
                className={`panel-tab ${inspectorTab === 'content' ? 'active' : ''}`}
                onClick={() => setInspectorTab('content')}
              >
                Conteúdo
              </button>
              <button
                className={`panel-tab ${inspectorTab === 'style' ? 'active' : ''}`}
                onClick={() => setInspectorTab('style')}
              >
                Visual
              </button>
              <button
                className={`panel-tab ${inspectorTab === 'effects' ? 'active' : ''}`}
                onClick={() => setInspectorTab('effects')}
              >
                Efeitos
              </button>
            </div>

            <div className="inspector-body">
              {/* TAB 1: CONTENT & SECTION FORMAT */}
              {inspectorTab === 'content' && (
                <>
                  {selected.editableText && (
                    <div className="studio-section">
                      <label className="panel-title">Texto</label>
                      <textarea
                        className="textarea"
                        value={selected.text}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSelected({ ...selected, text: val });
                          sendToBridge('UPDATE_ELEMENT_TEXT', { text: val });
                        }}
                      />
                      <div className="pill-choices cols-3">
                        {[
                          { label: 'Esquerda', val: 'left' },
                          { label: 'Centro', val: 'center' },
                          { label: 'Direita', val: 'right' },
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            className={`pill-choice ${selected.textAlign === opt.val ? 'active' : ''}`}
                            onClick={() => {
                              setSelected({ ...selected, textAlign: opt.val });
                              sendToBridge('UPDATE_ELEMENT_STYLE', { textAlign: opt.val });
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selected.editableText && selected.elementCategory === 'text' && (
                    <div className="studio-section">
                      <div className="panel-header">
                        <span className="panel-title">Palavra rotativa [NICHO]</span>
                        {selected.hasTextRotator && (
                          <button
                            className="mini-btn"
                            style={{ width: 'auto', padding: '0 6px', fontSize: 10.5 }}
                            onClick={() => {
                              sendToBridge('APPLY_TEXT_ROTATOR', { remove: true });
                              showToast('Rotação removida');
                            }}
                          >
                            Remover
                          </button>
                        )}
                      </div>
                      <input
                        className="input"
                        placeholder="Palavra a trocar (opcional)"
                        value={rotatorTarget}
                        onChange={(e) => setRotatorTarget(e.target.value)}
                      />
                      <input
                        className="input"
                        placeholder="Ex: Autônomos, Médicos, Advogados, Devs"
                        value={rotatorWords}
                        onChange={(e) => setRotatorWords(e.target.value)}
                      />
                      <div style={{ display: 'flex', gap: 4 }}>
                        <div className="segmented" style={{ flex: 1 }}>
                          <button
                            className={rotatorAnim === 'slide' ? 'active' : ''}
                            style={{ flex: 1, justifyContent: 'center' }}
                            onClick={() => setRotatorAnim('slide')}
                          >
                            Deslizar
                          </button>
                          <button
                            className={rotatorAnim === 'flip' ? 'active' : ''}
                            style={{ flex: 1, justifyContent: 'center' }}
                            onClick={() => setRotatorAnim('flip')}
                          >
                            Flip 3D
                          </button>
                        </div>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            sendToBridge('APPLY_TEXT_ROTATOR', {
                              targetWord: rotatorTarget,
                              wordsStr: rotatorWords,
                              anim: rotatorAnim,
                            });
                            showToast('Palavra rotativa ativada!');
                          }}
                        >
                          Aplicar
                        </button>
                      </div>
                    </div>
                  )}

                  {selected.elementCategory === 'section' && (
                    <div className="studio-section">
                      <div className="panel-header">
                        <span className="panel-title">Seção & Scroll</span>
                        <button
                          className={`btn btn-sm ${selected.isPinned ? 'btn-primary' : 'btn-outline'}`}
                          onClick={() => {
                            const nextPin = !selected.isPinned;
                            setSelected({ ...selected, isPinned: nextPin });
                            sendToBridge('SET_SCROLL_PIN', { pinned: nextPin });
                            showToast(nextPin ? 'Trava no scroll ativada nesta seção' : 'Trava no scroll removida');
                          }}
                          title="Trava a seção na tela enquanto o usuário rola (Sticky/Pin)"
                        >
                          {selected.isPinned ? <Lock size={11} /> : <Unlock size={11} />}
                          {selected.isPinned ? 'Travada no scroll' : 'Travar no scroll'}
                        </button>
                      </div>

                      <div>
                        <div className="panel-header">
                          <span style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>Altura da seção</span>
                          <span className="mono" style={{ fontSize: 11 }}>{selected.height ?? 420}px</span>
                        </div>
                        <input
                          type="range"
                          min={80}
                          max={1600}
                          step={20}
                          value={Math.min(1600, Math.max(80, selected.height ?? 420))}
                          onChange={(e) => {
                            const h = Number(e.target.value);
                            setSelected({ ...selected, height: h });
                            sendToBridge('RESIZE_SECTION_HEIGHT', { height: h });
                          }}
                        />
                      </div>

                      <div className="field-group">
                        <label className="field-label">Formato da seção / rodapé</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                          {[
                            { id: 'rect', label: 'Retângulo' },
                            { id: 'wave-top', label: 'Curva orgânica' },
                            { id: 'diagonal', label: 'Diagonal' },
                            { id: 'floating-card', label: 'Cartão flutuante' },
                            { id: 'mega-editorial', label: 'Mega escuro' },
                          ].map((sh) => (
                            <button
                              key={sh.id}
                              className={`pill-choice ${(selected.sectionShape || 'rect') === sh.id ? 'active' : ''}`}
                              onClick={() => {
                                setSelected({ ...selected, sectionShape: sh.id });
                                sendToBridge('APPLY_SECTION_SHAPE', { shape: sh.id });
                                showToast(`Formato "${sh.label}" aplicado`);
                              }}
                            >
                              {sh.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="field-group">
                        <label className="field-label">Foto de fundo da seção</label>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <label className="btn btn-outline btn-sm" style={{ flex: 1, cursor: 'pointer' }}>
                            <ImagePlus size={12} />
                            Enviar foto de fundo
                            <input
                              type="file"
                              accept="image/*"
                              style={{ display: 'none' }}
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = async () => {
                                  const dataUrl = String(reader.result || '');
                                  const res = await fetch('/api/upload-image', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ filename: file.name, dataUrl }),
                                  });
                                  const data = await res.json();
                                  if (data.url) {
                                    sendToBridge('UPDATE_SECTION_BACKGROUND', { mode: 'image', imageUrl: data.url, overlay: 0.4 });
                                    showToast('Foto aplicada no fundo da seção');
                                  }
                                };
                                reader.readAsDataURL(file);
                              }}
                            />
                          </label>
                          <button
                            className="btn btn-sm"
                            onClick={() => {
                              sendToBridge('UPDATE_SECTION_BACKGROUND', { mode: 'original' });
                              showToast('Fundo da seção restaurado');
                            }}
                          >
                            Limpar
                          </button>
                        </div>
                      </div>

                      <div className="field-group">
                        <label className="field-label">Pontilhados do fundo</label>
                        <div className="pill-choices cols-3" style={{ gridTemplateColumns: '1fr 1fr' }}>
                          <button
                            className="pill-choice"
                            onClick={() => {
                              sendToBridge('TOGGLE_SECTION_DOTS', { hide: false });
                              showToast('Pontilhados visíveis');
                            }}
                          >
                            Mostrar
                          </button>
                          <button
                            className="pill-choice"
                            onClick={() => {
                              sendToBridge('TOGGLE_SECTION_DOTS', { hide: true });
                              showToast('Pontilhados ocultos');
                            }}
                          >
                            Ocultar
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {selected.isLink && (
                    <div className="studio-section">
                      <label className="panel-title">Link de destino</label>
                      <input
                        className="input"
                        value={selected.href || ''}
                        placeholder="https://... ou #precos"
                        onChange={(e) => {
                          const href = e.target.value;
                          setSelected({ ...selected, href });
                          sendToBridge('UPDATE_LINK', { href, targetBlank: selected.targetBlank });
                        }}
                      />
                      <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--ink-2)', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={Boolean(selected.targetBlank)}
                          onChange={(e) => {
                            const targetBlank = e.target.checked;
                            setSelected({ ...selected, targetBlank });
                            sendToBridge('UPDATE_LINK', { href: selected.href || '#', targetBlank });
                          }}
                        />
                        Abrir em nova aba
                      </label>
                    </div>
                  )}

                  {selected.isImage && (
                    <div className="studio-section">
                      <label className="panel-title">Imagem</label>
                      <input
                        type="file"
                        accept="image/*"
                        className="input"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = async () => {
                            const res = await fetch('/api/upload-image', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ dataUrl: String(reader.result || '') }),
                            });
                            const data = await res.json();
                            if (data.ok) {
                              setSelected({ ...selected, imageSrc: data.src });
                              sendToBridge('UPDATE_IMAGE', { src: data.previewUrl, objectFit: selected.objectFit });
                              showToast('Imagem atualizada');
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                      />
                      <div className="pill-choices cols-3" style={{ gridTemplateColumns: '1fr 1fr' }}>
                        {[
                          { label: 'Preencher', val: 'cover' },
                          { label: 'Inteira', val: 'contain' },
                        ].map((opt) => (
                          <button
                            key={opt.val}
                            className={`pill-choice ${selected.objectFit === opt.val ? 'active' : ''}`}
                            onClick={() => {
                              setSelected({ ...selected, objectFit: opt.val });
                              sendToBridge('UPDATE_IMAGE', { objectFit: opt.val });
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selected.isSvg && (
                    <div className="studio-section">
                      <label className="panel-title">Trocar ícone</label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4 }}>
                        {SVG_ICONS.map((ic) => (
                          <button
                            key={ic.name}
                            className="pill-choice"
                            title={ic.name}
                            style={{ display: 'grid', placeItems: 'center', height: 34 }}
                            onClick={() => {
                              sendToBridge('REPLACE_SVG', { inner: ic.inner });
                              showToast(`Ícone: ${ic.name}`);
                            }}
                          >
                            <svg
                              width="15"
                              height="15"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              dangerouslySetInnerHTML={{ __html: ic.inner }}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selected.elementCategory === 'section' &&
                    selected.sectionSid &&
                    selected.sectionVariants &&
                    selected.sectionVariants.length > 0 && (
                    <div className="studio-section">
                      <span className="panel-title">Formato · {selected.sectionKindLabel}</span>
                      <div className="option-list">
                        {selected.sectionVariants.map((v) => (
                          <button
                            key={v.id}
                            className={`option-row ${selected.activeVariant === v.id ? 'active' : ''}`}
                            onClick={() => {
                              sendToBridge('APPLY_SECTION_VARIANT', {
                                sid: selected.sectionSid,
                                variantId: v.id,
                              });
                              showToast(`Formato: "${v.label}"`);
                            }}
                          >
                            <div>
                              <div className="option-row-title">{v.label}</div>
                              <div className="option-row-desc">{v.description}</div>
                            </div>
                            {selected.activeVariant === v.id && <Check size={13} style={{ color: 'var(--live)' }} />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="studio-section">
                    <span className="panel-title">Ações do bloco</span>
                    <div className="inspector-actions-row">
                      <button className="btn btn-outline btn-sm" onClick={() => sendToBridge('SELECT_PARENT')}>
                        Bloco pai
                      </button>
                      <button className="btn btn-outline btn-sm" onClick={() => sendToBridge('DUPLICATE_SELECTED')}>
                        Duplicar
                      </button>
                      <button className="btn btn-outline btn-sm btn-danger" onClick={() => sendToBridge('DELETE_SELECTED')}>
                        Remover
                      </button>
                    </div>
                    <button
                      className="btn btn-outline btn-sm"
                      style={{ width: '100%' }}
                      onClick={() => sendToBridge('REQUEST_SWAP_SELECTED')}
                    >
                      <Sparkles size={12} />
                      Trocar só este bloco com IA
                    </button>
                  </div>
                </>
              )}

              {/* TAB 2: STYLE (Visual Presets + Colors + Typography + Finish) */}
              {inspectorTab === 'style' && (
                <>
                  {(selected.elementCategory === 'card' ||
                    selected.elementCategory === '3d' ||
                    selected.elementCategory === 'button') && (
                  <div className="studio-section">
                    <div className="panel-header">
                      <span className="panel-title">
                        {selected.elementCategory === 'button' ? 'Estilos de botão' : 'Formatos de card'}
                      </span>
                    </div>

                    <div className="visual-grid">
                      <button
                        className="visual-tile"
                        onClick={() => {
                          sendToBridge('RESET_UI_PRESET');
                          showToast('Estilo original restaurado');
                        }}
                      >
                        <div className="tile-preview" style={{ background: '#F4F4F5' }}>
                          <div
                            style={{
                              width: 82,
                              height: 30,
                              display: 'grid',
                              placeItems: 'center',
                              border: '1px dashed #A1A1AA',
                              borderRadius: 6,
                              fontSize: 9.5,
                              fontWeight: 600,
                              color: '#52525B',
                            }}
                          >
                            Original
                          </div>
                        </div>
                        <span className="tile-label">Nenhum / Original</span>
                      </button>

                      {(selected.elementCategory === 'button' ? catalog.buttons : catalog.cards).map((item) => (
                        <button
                          key={item.id}
                          className="visual-tile"
                          onMouseEnter={() => sendToBridge('PREVIEW_UI_PRESET', { styles: item.styles })}
                          onMouseLeave={() => sendToBridge('CLEAR_UI_PREVIEW')}
                          onClick={() => {
                            sendToBridge('APPLY_UI_PRESET', { styles: item.styles });
                            showToast(`Estilo "${item.name}" aplicado`);
                          }}
                        >
                          <div className="tile-preview" style={{ background: getPresetStageBg(item.styles) }}>
                            {selected.elementCategory !== 'button' ? (
                              <div
                                style={{
                                  width: 86,
                                  height: 38,
                                  padding: '5px 7px',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                  gap: 2,
                                  background: item.styles.background || 'transparent',
                                  color: item.styles.color || '#18181B',
                                  border: item.styles.border || 'none',
                                  borderRadius: item.styles.borderRadius || '6px',
                                  boxShadow: item.styles.boxShadow || 'none',
                                }}
                              >
                                <span style={{ fontSize: 8.5, fontWeight: 700, lineHeight: 1 }}>Título</span>
                                <span style={{ fontSize: 7, opacity: 0.75, lineHeight: 1 }}>Texto do card</span>
                              </div>
                            ) : (
                              <div
                                style={{
                                  width: 78,
                                  height: 26,
                                  display: 'grid',
                                  placeItems: 'center',
                                  fontSize: 9.5,
                                  fontWeight: 600,
                                  background: item.styles.background || 'transparent',
                                  color: item.styles.color || '#18181B',
                                  border: item.styles.border || 'none',
                                  borderRadius: item.styles.borderRadius || '6px',
                                  boxShadow: item.styles.boxShadow || 'none',
                                }}
                              >
                                Botão
                              </div>
                            )}
                          </div>
                          <span className="tile-label">{item.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  )}

                  {selected.elementCategory !== 'section' && (
                    <div className="studio-section">
                      <div className="panel-header">
                        <span className="panel-title">Largura e movimento</span>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button
                            className={`btn btn-sm ${snapEnabled ? 'btn-outline' : ''}`}
                            onClick={() => {
                              const next = !snapEnabled;
                              setSnapEnabled(next);
                              sendToBridge('SET_SNAP_ENABLED', { enabled: next });
                            }}
                            title="Guias magnéticas de alinhamento"
                          >
                            Snap {snapEnabled ? 'ON' : 'OFF'}
                          </button>
                          <button
                            className={`btn btn-sm ${selected.detached ? 'btn-primary' : 'btn-outline'}`}
                            onClick={() => sendToBridge('TOGGLE_DETACH')}
                            title={selected.detached ? 'Clique para prender de volta no layout' : 'Desprender para arrastar livremente com snap'}
                          >
                            {selected.detached ? <Unlock size={11} /> : <Lock size={11} />}
                            {selected.detached ? 'Livre' : 'Preso'}
                          </button>
                        </div>
                      </div>
                      <div>
                        <div className="panel-header">
                          <span style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>Largura (sem empurrar)</span>
                          <span className="mono" style={{ fontSize: 11 }}>{selected.width ?? 320}px</span>
                        </div>
                        <input
                          type="range"
                          min={80}
                          max={1200}
                          step={8}
                          value={Math.min(1200, Math.max(80, selected.width ?? 320))}
                          onChange={(e) => {
                            const w = Number(e.target.value);
                            setSelected({ ...selected, width: w });
                            sendToBridge('RESIZE_ELEMENT_WIDTH', { width: w });
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="studio-section">
                    <span className="panel-title">Fundo e Cores</span>
                    <div className="field-row">
                      <div className="token-row">
                        <span>Fundo</span>
                        <input
                          type="color"
                          className="color-input"
                          value={selected.backgroundColor || '#ffffff'}
                          onChange={(e) => {
                            setSelected({ ...selected, backgroundColor: e.target.value });
                            sendToBridge('UPDATE_ELEMENT_STYLE', { background: e.target.value });
                          }}
                        />
                      </div>
                      <button
                        className="btn btn-sm"
                        onClick={() => {
                          setSelected({ ...selected, backgroundColor: '' });
                          sendToBridge('UPDATE_ELEMENT_STYLE', { background: 'transparent' });
                        }}
                      >
                        Transparente
                      </button>
                    </div>
                    <div className="field-row">
                      <div className="token-row">
                        <span>Texto</span>
                        <input
                          type="color"
                          className="color-input"
                          value={selected.color || '#111111'}
                          onChange={(e) => {
                            setSelected({ ...selected, color: e.target.value });
                            sendToBridge('UPDATE_ELEMENT_STYLE', { color: e.target.value });
                          }}
                        />
                      </div>
                      <div />
                    </div>
                  </div>

                  <div className="studio-section">
                    <span className="panel-title">Borda e Forma</span>
                    <div className="field-group">
                      <label className="field-label">Espessura da borda</label>
                      <div className="segmented" style={{ width: '100%' }}>
                        {[
                          { bw: 0, label: 'Sem' },
                          { bw: 1, label: '1px' },
                          { bw: 2, label: '2px' },
                          { bw: 3, label: '3px' },
                        ].map((opt) => (
                          <button
                            key={opt.bw}
                            style={{ flex: 1, justifyContent: 'center' }}
                            className={(selected.borderWidth || 0) === opt.bw ? 'active' : ''}
                            onClick={() => {
                              setSelected({ ...selected, borderWidth: opt.bw });
                              sendToBridge('UPDATE_ELEMENT_STYLE', {
                                border: opt.bw === 0 ? 'none' : `${opt.bw}px solid ${selected.borderColor || '#18181b'}`,
                              });
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {(selected.borderWidth || 0) > 0 && (
                      <div className="token-row">
                        <span>Cor da borda</span>
                        <input
                          type="color"
                          className="color-input"
                          value={selected.borderColor || '#18181b'}
                          onChange={(e) => {
                            const col = e.target.value;
                            const bw = selected.borderWidth || 1;
                            setSelected({ ...selected, borderColor: col });
                            sendToBridge('UPDATE_ELEMENT_STYLE', { border: `${bw}px solid ${col}` });
                          }}
                        />
                      </div>
                    )}

                    <div>
                      <div className="panel-header">
                        <span style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>Arredondamento (cantos)</span>
                        <span className="mono" style={{ fontSize: 11 }}>{Math.round(selected.borderRadius || 0)}px</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={48}
                        step={2}
                        value={Math.min(48, Math.max(0, Math.round(selected.borderRadius || 0)))}
                        onChange={(e) => {
                          const px = Number(e.target.value);
                          setSelected({ ...selected, borderRadius: px });
                          sendToBridge('UPDATE_ELEMENT_STYLE', { borderRadius: `${px}px` });
                        }}
                      />
                    </div>

                    {(selected.elementCategory === 'card' || selected.elementCategory === '3d') && (
                      <div className="field-group">
                        <label className="field-label">Recorte do card</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
                          {[
                            { id: 'default', label: 'Normal' },
                            { id: 'chamfer', label: 'Chanfrado' },
                            { id: 'cut-tr', label: 'Canto cortado' },
                            { id: 'pill', label: 'Pílula' },
                          ].map((sh) => (
                            <button
                              key={sh.id}
                              className="pill-choice"
                              onClick={() => {
                                sendToBridge('APPLY_CARD_SHAPE', { shape: sh.id });
                                showToast(`Recorte "${sh.label}" aplicado`);
                              }}
                            >
                              {sh.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="studio-section">
                    <span className="panel-title">Tipografia</span>
                    <select
                      className="select"
                      value={selected.fontFamily.split(',')[0].replace(/['"]/g, '').trim()}
                      onChange={(e) => {
                        const font = `"${e.target.value}", system-ui, sans-serif`;
                        setSelected({ ...selected, fontFamily: font });
                        sendToBridge('UPDATE_ELEMENT_STYLE', { fontFamily: font });
                      }}
                    >
                      <option value={selected.fontFamily.split(',')[0].replace(/['"]/g, '').trim()}>
                        {selected.fontFamily.split(',')[0].replace(/['"]/g, '').trim()}
                      </option>
                      {FONT_OPTIONS.map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>

                    {uiLevel === 'simple' ? (
                      <div className="pill-choices">
                        {[
                          { label: 'P', px: 14, min: 0, max: 15 },
                          { label: 'M', px: 18, min: 16, max: 22 },
                          { label: 'G', px: 28, min: 23, max: 36 },
                          { label: 'GG', px: 44, min: 37, max: 999 },
                        ].map((opt) => (
                          <button
                            key={opt.label}
                            className={`pill-choice ${selected.fontSize >= opt.min && selected.fontSize <= opt.max ? 'active' : ''}`}
                            onClick={() => {
                              setSelected({ ...selected, fontSize: opt.px });
                              sendToBridge('UPDATE_ELEMENT_STYLE', { fontSize: `${opt.px}px` });
                            }}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="field-row">
                        <div>
                          <label className="field-label">Tamanho (px)</label>
                          <input
                            type="number"
                            className="input mono"
                            value={Math.round(selected.fontSize)}
                            onChange={(e) => {
                              const n = Number(e.target.value) || 16;
                              setSelected({ ...selected, fontSize: n });
                              sendToBridge('UPDATE_ELEMENT_STYLE', { fontSize: `${n}px` });
                            }}
                          />
                        </div>
                        <div>
                          <label className="field-label">Peso</label>
                          <select
                            className="select"
                            value={selected.fontWeight}
                            onChange={(e) => {
                              setSelected({ ...selected, fontWeight: e.target.value });
                              sendToBridge('UPDATE_ELEMENT_STYLE', { fontWeight: e.target.value });
                            }}
                          >
                            <option value="400">400</option>
                            <option value="500">500</option>
                            <option value="600">600</option>
                            <option value="700">700</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="studio-section">
                    <span className="panel-title">Acabamento</span>
                    {uiLevel === 'simple' ? (
                      <>
                        <div className="field-group">
                          <label className="field-label">Espaço interno</label>
                          <div className="pill-choices cols-3">
                            {[
                              { label: 'Compacto', px: 12 },
                              { label: 'Normal', px: 28 },
                              { label: 'Amplo', px: 56 },
                            ].map((opt) => (
                              <button
                                key={opt.label}
                                className={`pill-choice ${Math.abs(selected.paddingTop - opt.px) <= 8 ? 'active' : ''}`}
                                onClick={() => {
                                  setSelected({ ...selected, paddingTop: opt.px, paddingBottom: opt.px });
                                  sendToBridge('UPDATE_ELEMENT_STYLE', { paddingTop: `${opt.px}px`, paddingBottom: `${opt.px}px` });
                                }}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="field-group">
                          <label className="field-label">Cantos</label>
                          <div className="pill-choices cols-3">
                            {[
                              { label: 'Reto', px: 0 },
                              { label: 'Suave', px: 12 },
                              { label: 'Redondo', px: 999 },
                            ].map((opt) => (
                              <button
                                key={opt.label}
                                className={`pill-choice ${selected.borderRadius === opt.px ? 'active' : ''}`}
                                onClick={() => {
                                  setSelected({ ...selected, borderRadius: opt.px });
                                  sendToBridge('UPDATE_ELEMENT_STYLE', { borderRadius: `${opt.px}px` });
                                }}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="field-group">
                          <label className="field-label">Sombra</label>
                          <div className="pill-choices cols-3">
                            {[
                              { label: 'Sem', val: 'none' },
                              { label: 'Suave', val: '0 8px 24px -8px rgba(0,0,0,0.16)' },
                              { label: 'Forte', val: '0 18px 42px -10px rgba(0,0,0,0.32)' },
                            ].map((opt) => (
                              <button
                                key={opt.label}
                                className="pill-choice"
                                onClick={() => {
                                  setSelected({ ...selected, boxShadow: opt.val });
                                  sendToBridge('UPDATE_ELEMENT_STYLE', { boxShadow: opt.val });
                                }}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="field-row">
                        <div>
                          <label className="field-label">Padding V (px)</label>
                          <input
                            type="number"
                            className="input mono"
                            value={Math.round(selected.paddingTop)}
                            onChange={(e) => {
                              const n = Math.max(0, Number(e.target.value) || 0);
                              setSelected({ ...selected, paddingTop: n, paddingBottom: n });
                              sendToBridge('UPDATE_ELEMENT_STYLE', { paddingTop: `${n}px`, paddingBottom: `${n}px` });
                            }}
                          />
                        </div>
                        <div>
                          <label className="field-label">Raio (px)</label>
                          <input
                            type="number"
                            className="input mono"
                            value={Math.round(selected.borderRadius)}
                            onChange={(e) => {
                              const n = Math.max(0, Number(e.target.value) || 0);
                              setSelected({ ...selected, borderRadius: n });
                              sendToBridge('UPDATE_ELEMENT_STYLE', { borderRadius: `${n}px` });
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {selected.similarCount && selected.similarCount > 0 ? (
                      <button
                        className="btn btn-outline btn-sm"
                        style={{ width: '100%' }}
                        onClick={() => {
                          sendToBridge('APPLY_TO_SIMILAR');
                          showToast(`Estilo aplicado em +${selected.similarCount} iguais`);
                        }}
                      >
                        Aplicar em todos iguais (+{selected.similarCount})
                      </button>
                    ) : null}
                  </div>
                </>
              )}

              {/* TAB 3: EFFECTS & POSITION / 3D */}
              {inspectorTab === 'effects' && (
                <>
                  <div className="studio-section">
                    <div className="panel-header">
                      <span className="panel-title">Efeito do bloco</span>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button className="btn btn-sm" onClick={() => sendToBridge('COPY_EFFECT')}>
                          <Copy size={11} />
                          Copiar
                        </button>
                        <button
                          className="btn btn-sm btn-primary"
                          disabled={!hasCopiedEffect}
                          onClick={() => sendToBridge('PASTE_EFFECT')}
                        >
                          Colar
                        </button>
                      </div>
                    </div>

                    <div className="visual-grid">
                      {ELEMENT_EFFECTS.filter((ef) =>
                        ef.cats.includes((selected.elementCategory as FxCat) || 'other'),
                      ).map((ef) => (
                        <button
                          key={ef.id}
                          className={`visual-tile ${selected.activeEffect === ef.id ? 'active' : ''}`}
                          onClick={() => {
                            setSelected({ ...selected, activeEffect: ef.id });
                            sendToBridge('APPLY_ELEMENT_EFFECT', { effect: ef.id, speed: selected.marqueeSpeed || 24 });
                            showToast(`Efeito "${ef.label}" aplicado`);
                          }}
                        >
                          <span className="tile-label">{ef.label}</span>
                          <span style={{ fontSize: 10, color: 'var(--ink-3)' }}>{ef.desc}</span>
                        </button>
                      ))}
                    </div>

                    {(selected.activeEffect === 'marquee-left' ||
                      selected.activeEffect === 'marquee-right' ||
                      selected.activeEffect === 'marquee-up' ||
                      selected.activeEffect === 'marquee-down') && (
                      <div style={{ marginTop: 6 }}>
                        <div className="panel-header">
                          <span style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>Velocidade do loop</span>
                          <span className="mono" style={{ fontSize: 11 }}>{selected.marqueeSpeed || 22}s</span>
                        </div>
                        <div className="pill-choices cols-3">
                          {[
                            { label: 'Rápido', s: 12 },
                            { label: 'Normal', s: 22 },
                            { label: 'Lento', s: 38 },
                          ].map((opt) => (
                            <button
                              key={opt.label}
                              className={`pill-choice ${(selected.marqueeSpeed || 22) === opt.s ? 'active' : ''}`}
                              onClick={() => {
                                setSelected({ ...selected, marqueeSpeed: opt.s });
                                sendToBridge('APPLY_ELEMENT_EFFECT', { effect: selected.activeEffect, speed: opt.s });
                              }}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {(selected.activeEffect === 'flip-3d-loop' || selected.activeEffect === 'flip-3d-hover') && (
                      <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                        <span className="panel-title">Controle da virada 3D</span>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, color: 'var(--ink-2)', cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={Boolean(selected.flipHideText)}
                            onChange={(e) => {
                              const hideText = e.target.checked;
                              setSelected({ ...selected, flipHideText: hideText });
                              sendToBridge('APPLY_FLIP_OPTIONS', { hideText, backText: selected.flipBackText || '' });
                            }}
                          />
                          Sumir texto na virada (90°)
                        </label>
                        <input
                          className="input"
                          placeholder="Texto no verso do card (opcional)..."
                          value={selected.flipBackText || ''}
                          onChange={(e) => {
                            const backText = e.target.value;
                            setSelected({ ...selected, flipBackText: backText });
                            sendToBridge('APPLY_FLIP_OPTIONS', { hideText: Boolean(selected.flipHideText), backText });
                          }}
                        />
                      </div>
                    )}
                  </div>

                  <div className="studio-section">
                    <div className="panel-header">
                      <span className="panel-title">
                        {selected.is3d ? 'Tamanho, Posição & 3D' : 'Tamanho e Posição'}
                      </span>
                      <button
                        className="mini-btn"
                        style={{ width: 'auto', padding: '0 6px', fontSize: 11 }}
                        onClick={() => {
                          setSelected({ ...selected, tx: 0, ty: 0, scale: 1, rotateX: 0, rotateY: 0, rotateZ: 0 });
                          sendToBridge('RESET_TRANSFORM');
                        }}
                      >
                        Resetar
                      </button>
                    </div>

                    <div>
                      <div className="panel-header">
                        <span style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>Escala</span>
                        <span className="mono" style={{ fontSize: 11 }}>{Math.round((selected.scale ?? 1) * 100)}%</span>
                      </div>
                      <input
                        type="range"
                        min={0.5}
                        max={1.5}
                        step={0.05}
                        value={selected.scale ?? 1}
                        onChange={(e) => {
                          const scale = Number(e.target.value);
                          setSelected({ ...selected, scale });
                          sendToBridge('UPDATE_TRANSFORM', { scale });
                        }}
                      />
                    </div>

                    <div className="field-row">
                      <div>
                        <div className="panel-header">
                          <span style={{ fontSize: 11, color: 'var(--ink-2)' }}>X</span>
                          <span className="mono" style={{ fontSize: 10.5 }}>{selected.tx ?? 0}px</span>
                        </div>
                        <input
                          type="range"
                          min={-200}
                          max={200}
                          step={4}
                          value={selected.tx ?? 0}
                          onChange={(e) => {
                            const tx = Number(e.target.value);
                            setSelected({ ...selected, tx });
                            sendToBridge('UPDATE_TRANSFORM', { tx });
                          }}
                        />
                      </div>
                      <div>
                        <div className="panel-header">
                          <span style={{ fontSize: 11, color: 'var(--ink-2)' }}>Y</span>
                          <span className="mono" style={{ fontSize: 10.5 }}>{selected.ty ?? 0}px</span>
                        </div>
                        <input
                          type="range"
                          min={-200}
                          max={200}
                          step={4}
                          value={selected.ty ?? 0}
                          onChange={(e) => {
                            const ty = Number(e.target.value);
                            setSelected({ ...selected, ty });
                            sendToBridge('UPDATE_TRANSFORM', { ty });
                          }}
                        />
                      </div>
                    </div>

                    {(selected.is3d || uiLevel === 'advanced') && (
                      <div className="field-row" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
                        <div>
                          <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-2)' }}>
                            3D X {selected.rotateX ?? 0}°
                          </span>
                          <input
                            type="range"
                            min={-45}
                            max={45}
                            value={selected.rotateX ?? 0}
                            onChange={(e) => {
                              const rotateX = Number(e.target.value);
                              setSelected({ ...selected, rotateX });
                              sendToBridge('UPDATE_TRANSFORM', { rotateX });
                            }}
                          />
                        </div>
                        <div>
                          <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-2)' }}>
                            3D Y {selected.rotateY ?? 0}°
                          </span>
                          <input
                            type="range"
                            min={-45}
                            max={45}
                            value={selected.rotateY ?? 0}
                            onChange={(e) => {
                              const rotateY = Number(e.target.value);
                              setSelected({ ...selected, rotateY });
                              sendToBridge('UPDATE_TRANSFORM', { rotateY });
                            }}
                          />
                        </div>
                        <div>
                          <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-2)' }}>
                            Giro {selected.rotateZ ?? 0}°
                          </span>
                          <input
                            type="range"
                            min={-30}
                            max={30}
                            value={selected.rotateZ ?? 0}
                            onChange={(e) => {
                              const rotateZ = Number(e.target.value);
                              setSelected({ ...selected, rotateZ });
                              sendToBridge('UPDATE_TRANSFORM', { rotateZ });
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Modal: Change Workspace Folder */}
      {folderModalOpen && (
        <div className="modal-backdrop" onClick={() => setFolderModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <span className="modal-title">Pasta do projeto ao vivo</span>
              <button className="mini-btn" onClick={() => setFolderModalOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <div className="modal-body">
              <div className="field-group">
                <label className="field-label">Caminho da pasta observada</label>
                <input
                  className="input mono"
                  value={folderInput}
                  onChange={(e) => setFolderInput(e.target.value)}
                />
              </div>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-2)' }}>
                Toda alteração feita pelo Claude Code, Codex ou Cursor nesta pasta aparece aqui na hora.
              </p>
            </div>
            <div className="modal-foot">
              <button className="btn" onClick={() => setFolderModalOpen(false)}>
                Cancelar
              </button>
              <button className="btn btn-primary" onClick={handleChangeWorkspace}>
                Abrir pasta
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Save Style */}
      {styleModalOpen && (
        <div className="modal-backdrop" onClick={() => setStyleModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <span className="modal-title">Salvar estilo na biblioteca</span>
              <button className="mini-btn" onClick={() => setStyleModalOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <div className="modal-body">
              <div className="field-group">
                <label className="field-label">Nome do estilo</label>
                <input
                  className="input"
                  value={styleNameInput}
                  onChange={(e) => setStyleNameInput(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn" onClick={() => setStyleModalOpen(false)}>
                Cancelar
              </button>
              <button className="btn btn-primary" onClick={handleSaveStyle}>
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add Reference */}
      {refModalOpen && (
        <div className="modal-backdrop" onClick={() => setRefModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <span className="modal-title">Adicionar foto de referência</span>
              <button className="mini-btn" onClick={() => setRefModalOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <div className="modal-body">
              <div className="field-group">
                <label className="field-label">Imagem</label>
                <input
                  type="file"
                  accept="image/*"
                  className="input"
                  onChange={(e) => handleUploadRefFile(e.target.files?.[0] || null)}
                />
              </div>
              {refDataUrl && (
                <img
                  src={refDataUrl}
                  alt="Prévia"
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', borderRadius: 8 }}
                />
              )}
              <div className="field-group">
                <label className="field-label">Nome</label>
                <input className="input" value={refLabel} onChange={(e) => setRefLabel(e.target.value)} />
              </div>
              <div className="field-group">
                <label className="field-label">O que aproveitar dela (opcional)</label>
                <input className="input" value={refNote} onChange={(e) => setRefNote(e.target.value)} />
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn" onClick={() => setRefModalOpen(false)}>
                Cancelar
              </button>
              <button className="btn btn-primary" disabled={!refDataUrl} onClick={handleSaveReference}>
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Create Pin */}
      {pinDraft && (
        <div className="modal-backdrop" onClick={() => setPinDraft(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <span className="modal-title">O que mudar aqui?</span>
              <button className="mini-btn" onClick={() => setPinDraft(null)}>
                <X size={15} />
              </button>
            </div>
            <div className="modal-body">
              {uiLevel === 'advanced' && (
                <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)', background: 'var(--surface-2)', padding: '6px 9px', borderRadius: 6 }}>
                  {pinDraft.selector}
                </div>
              )}
              <div className="field-group">
                <label className="field-label">Descreva o ajuste pro Claude / Codex / Cursor</label>
                <textarea
                  className="textarea"
                  value={pinNoteInput}
                  onChange={(e) => setPinNoteInput(e.target.value)}
                  placeholder="Ex: trocar o ícone, deixar o botão mais chamativo ou criar uma seção nova abaixo"
                  autoFocus
                />
              </div>
            </div>
            <div className="modal-foot">
              <button className="btn" onClick={() => setPinDraft(null)}>
                Cancelar
              </button>
              <button className="btn btn-primary" disabled={!pinNoteInput.trim()} onClick={handleConfirmPin}>
                <Check size={13} />
                Salvar recado
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Generate Agent Brief */}
      {briefModalOpen && (
        <div className="modal-backdrop" onClick={() => setBriefModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <span className="modal-title">Gerar pedido pro Claude / Codex / Cursor</span>
              <button className="mini-btn" onClick={() => setBriefModalOpen(false)}>
                <X size={15} />
              </button>
            </div>
            <div className="modal-body">
              <div className="segmented" style={{ width: '100%' }}>
                <button
                  style={{ flex: 1, justifyContent: 'center' }}
                  className={briefTaskType === 'adjust' ? 'active' : ''}
                  onClick={() => setBriefTaskType('adjust')}
                >
                  Ajustar anotações ({openCount})
                </button>
                <button
                  style={{ flex: 1, justifyContent: 'center' }}
                  className={briefTaskType === 'section' ? 'active' : ''}
                  onClick={() => setBriefTaskType('section')}
                >
                  Nova seção
                </button>
                <button
                  style={{ flex: 1, justifyContent: 'center' }}
                  className={briefTaskType === 'icon' ? 'active' : ''}
                  onClick={() => setBriefTaskType('icon')}
                >
                  Novo ícone
                </button>
              </div>

              <div className="field-group">
                <label className="field-label">O que você quer pedir?</label>
                <textarea
                  className="textarea"
                  value={briefCustomPrompt}
                  onChange={(e) => setBriefCustomPrompt(e.target.value)}
                  placeholder="Ex: crie uma seção de garantia de 7 dias seguindo as cores da página"
                />
              </div>

              {briefResult && (
                <>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--live)' }}>
                    Salvo em: {briefResult.briefPath}
                  </div>
                  <pre className="code-preview">{briefResult.markdown}</pre>
                </>
              )}
            </div>
            <div className="modal-foot">
              <button className="btn" onClick={() => setBriefModalOpen(false)}>
                Fechar
              </button>
              {briefResult && (
                <button className="btn" onClick={handleCopyBrief}>
                  <Copy size={13} />
                  Copiar prompt
                </button>
              )}
              <button className="btn" onClick={handleGenerateBrief}>
                <Copy size={13} />
                {briefResult ? 'Atualizar texto' : 'Só gerar texto'}
              </button>
              <button className="btn btn-primary" onClick={handleSendBriefToAgent}>
                <Sparkles size={13} />
                Enviar para a IA
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Surgical Element Swap with AI (only this element, saves 95%+ tokens) */}
      {swapDraft && (
        <div className="modal-backdrop" onClick={() => setSwapDraft(null)}>
          <div className="modal" style={{ maxWidth: 580 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="modal-title">Trocar só este elemento com IA</span>
                {swapDraft.is3d && (
                  <span className="live-pill" style={{ height: 22, fontSize: 10.5 }}>
                    3D detectado
                  </span>
                )}
              </div>
              <button className="mini-btn" onClick={() => setSwapDraft(null)}>
                <X size={15} />
              </button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '8px 10px', borderRadius: 8, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{swapDraft.friendlyName}</span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--live)' }}>
                  ~{Math.max(
                    1,
                    Math.round(
                      (swapDraft.elementHtml.length +
                        (swapIncludeTheme ? 520 : 0) +
                        (swapIncludeStructure && swapDraft.parentStructureHtml ? swapDraft.parentStructureHtml.length : 0)) /
                        4
                    )
                  )}{' '}
                  tokens (vs ~{Math.max(1, Math.round(swapDraft.totalHtmlChars / 4))} da página toda)
                </span>
              </div>

              <div className="field-group" style={{ gap: 6, padding: '8px 10px', borderRadius: 8, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                <span className="panel-title">Contexto enviado junto para combinar com o site</span>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={swapIncludeTheme}
                    onChange={(e) => setSwapIncludeTheme(e.target.checked)}
                  />
                  <span>
                    <strong>Tema da página</strong> (cores, fontes e tokens :root · ~130 tokens)
                  </span>
                </label>
                {swapDraft.parentStructureHtml && (
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={swapIncludeStructure}
                      onChange={(e) => setSwapIncludeStructure(e.target.checked)}
                    />
                    <span>
                      <strong>Estrutura da seção ao redor</strong> (layout pai e vizinhos · +~{Math.round(swapDraft.parentStructureHtml.length / 4)} tokens)
                    </span>
                  </label>
                )}
              </div>

              <div className="field-group">
                <label className="field-label">O que a IA deve colocar no lugar deste elemento?</label>
                <textarea
                  className="textarea"
                  value={swapInstruction}
                  onChange={(e) => setSwapInstruction(e.target.value)}
                  placeholder="Ex: não gostei desse cartão 3D, renderiza um mockup minimalista de dashboard financeiro com saldo e gráfico de barras na mesma paleta"
                  autoFocus
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', fontSize: 12 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  IA
                  <select
                    className="input"
                    style={{ height: 28, padding: '0 6px' }}
                    value={aiStatus.engine}
                    onChange={(e) => updateAiConfig({ engine: e.target.value })}
                  >
                    {aiStatus.engines.map((en) => (
                      <option key={en} value={en}>
                        {ENGINE_LABEL[en] || en}
                      </option>
                    ))}
                  </select>
                </label>
                {aiStatus.engine !== 'terminal' && (
                  <div className="segmented">
                    {(['fast', 'good', 'max'] as const).map((q) => (
                      <button key={q} className={aiStatus.quality === q ? 'active' : ''} onClick={() => updateAiConfig({ quality: q })}>
                        {QUALITY_LABEL[q]}
                      </button>
                    ))}
                  </div>
                )}
                <div className="segmented" title="Quantas versões diferentes a IA devolve para você escolher">
                  {[1, 2, 3].map((n) => (
                    <button
                      key={n}
                      className={swapVariants === n ? 'active' : ''}
                      onClick={() => {
                        setSwapVariants(n);
                        try {
                          localStorage.setItem('pc-ai-variants', String(n));
                        } catch {}
                      }}
                    >
                      {n} {n === 1 ? 'versão' : 'versões'}
                    </button>
                  ))}
                </div>
              </div>
              {aiStatus.engine === 'terminal' && (
                <div className="mono" style={{ fontSize: 11, color: agentListening ? 'var(--live)' : 'var(--ink-3)' }}>
                  {agentListening ? '● Um agente está ouvindo no terminal.' : '○ Ninguém ouvindo: o pedido fica na fila até rodar o wait.'}
                </div>
              )}

              <details style={{ fontSize: 12 }}>
                <summary style={{ cursor: 'pointer', color: 'var(--ink-3)' }}>
                  DNA de design da página (vai junto em todo pedido){designNotes.trim() ? ' · com notas' : ''}
                </summary>
                <div className="field-group" style={{ paddingTop: 8 }}>
                  <label className="field-label">Notas de estilo (tom, direção, o que evitar), salvas em .pagecraft/design.md</label>
                  <textarea
                    className="textarea"
                    style={{ minHeight: 60 }}
                    value={designNotes}
                    onChange={(e) => setDesignNotes(e.target.value)}
                    onBlur={saveDesignNotes}
                    placeholder="Ex: tom terroso e calmo, minimalista, cantos suaves, nada de gradiente nem neon, ícones de traço fino"
                  />
                  {swapDraft.designDna && (
                    <>
                      <label className="field-label">Lido da página automaticamente</label>
                      <pre className="code-preview" style={{ maxHeight: 120, fontSize: 11 }}>{swapDraft.designDna}</pre>
                    </>
                  )}
                </div>
              </details>

              <details style={{ fontSize: 12 }}>
                <summary style={{ cursor: 'pointer', color: 'var(--ink-3)' }}>Fazer manual (copiar o brief e colar a resposta)</summary>
                <div className="field-group" style={{ paddingTop: 8 }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-sm" onClick={handleGenerateSwapBrief}>
                      <Sparkles size={13} />
                      {swapBrief ? 'Atualizar brief' : 'Gerar brief'}
                    </button>
                    {swapBrief && (
                      <button
                        className="btn btn-sm"
                        onClick={async () => {
                          await navigator.clipboard.writeText(swapBrief.markdown);
                          showToast('Micro-brief copiado');
                        }}
                      >
                        <Copy size={13} />
                        Copiar
                      </button>
                    )}
                  </div>
                  {swapBrief && (
                    <>
                      <div className="mono" style={{ fontSize: 11, color: 'var(--live)' }}>
                        Salvo em {swapBrief.swapPath} · economia de {swapBrief.savedPct}% de tokens
                      </div>
                      <pre className="code-preview" style={{ maxHeight: 150 }}>{swapBrief.markdown}</pre>
                    </>
                  )}
                  <textarea
                    className="textarea mono"
                    style={{ minHeight: 72, fontSize: 11.5 }}
                    value={swapPasteHtml}
                    onChange={(e) => setSwapPasteHtml(e.target.value)}
                    placeholder="<div ...>cole aqui o bloco que a IA devolveu</div>"
                  />
                  <button
                    className="btn btn-sm"
                    disabled={!swapPasteHtml.trim()}
                    onClick={() => {
                      sendToBridge('REPLACE_SELECTED_HTML', { html: swapPasteHtml });
                      setSwapDraft(null);
                      showToast('Elemento substituído sem mexer no resto');
                    }}
                  >
                    <Check size={13} />
                    Aplicar HTML colado
                  </button>
                </div>
              </details>
            </div>
            <div className="modal-foot">
              <button className="btn" onClick={() => setSwapDraft(null)}>
                Fechar
              </button>
              <button
                className="btn btn-primary"
                disabled={!swapInstruction.trim() || swapSending}
                onClick={handleSendSwapToAgent}
              >
                <Sparkles size={13} />
                {swapSending ? 'Enviando…' : 'Enviar para a IA'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI reply review bar: the change is already live in the page; keep or roll back */}
      {aiReview && (
        <div className="ai-review" role="dialog" aria-label="Revisar troca da IA">
          <div className="ai-review-head">
            <Sparkles size={14} />
            <span>
              IA trocou <strong>{aiReview.friendlyName}</strong>
            </span>
            {aiReview.usage && <span className="ai-review-cost mono">{formatUsage(aiReview.usage)}</span>}
          </div>
          {aiReview.variants.length > 1 && (
            <div className="ai-review-variants">
              {aiReview.variants.map((v, i) => (
                <button key={i} className={i === aiReview.idx ? 'active' : ''} onClick={() => pickAiVariant(i)} title={v.name}>
                  <span className="mono">{String.fromCharCode(65 + i)}</span>
                  {v.name}
                </button>
              ))}
            </div>
          )}
          <div className="ai-review-actions">
            <button className="btn btn-sm" onClick={() => finishAiReview(false)}>
              <X size={13} />
              Descartar
            </button>
            <button className="btn btn-sm btn-primary" onClick={() => finishAiReview(true)}>
              <Check size={13} />
              Aceitar
            </button>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
