export interface HtmlFileEntry {
  name: string;
  size: number;
  modifiedAt: string;
}

export interface WorkspaceInfo {
  workspaceDir: string;
  exists: boolean;
  files: HtmlFileEntry[];
}

export type SectionKind = 'header' | 'hero' | 'cards' | 'pricing' | 'faq' | 'footer' | 'generic';

export interface SectionVariant {
  id: string;
  label: string;
  description: string;
}

export interface LayerNode {
  lid: string;
  tag: string;
  label: string;
  kind: string;
  hidden: boolean;
  locked: boolean;
  children: LayerNode[];
}

export interface PageSection {
  sid: string;
  tag: string;
  id: string;
  label: string;
  kind: SectionKind;
  kindLabel: string;
  variants: SectionVariant[];
  activeVariant: string;
  hidden: boolean;
  locked?: boolean;
  parentTag: string;
  layers?: LayerNode[];
}

export interface CssToken {
  name: string;
  value: string;
  kind: 'color' | 'font';
}

export interface PageTokens {
  tokens: CssToken[];
  bodyBg: string;
  bodyColor: string;
  bodyFont: string;
}

export type ElementCategory = 'section' | 'card' | 'button' | 'text' | 'image' | 'icon' | '3d';

export interface SelectedElement {
  tag: string;
  elementCategory?: ElementCategory;
  friendlyName: string;
  selector: string;
  sectionSid: string | null;
  sectionKind?: SectionKind;
  sectionKindLabel?: string;
  sectionVariants?: SectionVariant[];
  activeVariant?: string;
  text: string;
  editableText: boolean;
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  textAlign: string;
  lineHeight?: number;
  width?: number;
  height?: number;
  detached?: boolean;
  isPinned?: boolean;
  hasTextRotator?: boolean;
  rotatorWords?: string;
  flipHideText?: boolean;
  flipBackText?: string;
  sectionShape?: string;
  color: string;
  backgroundColor: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius: number;
  paddingTop: number;
  paddingBottom: number;
  paddingLeft: number;
  paddingRight: number;
  opacity: number;
  boxShadow?: string;
  isImage?: boolean;
  imageSrc?: string;
  objectFit?: string;
  isLink?: boolean;
  href?: string;
  targetBlank?: boolean;
  isSvg?: boolean;
  similarCount?: number;
  is3d?: boolean;
  hasStageSwitcher?: boolean;
  activeStage?: number;
  stageCount?: number;
  detectedFeatures?: string[];
  marqueeSpeed?: number;
  tx?: number;
  ty?: number;
  scale?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  lid?: string | null;
  activeEffect?: string;
}

export type ScrollEffect = 'original' | 'fade-up' | 'zoom-in' | 'slide-alt' | 'parallax' | 'static';
export type ElementEffect =
  | 'none'
  | 'marquee-left'
  | 'marquee-right'
  | 'marquee-up'
  | 'marquee-down'
  | 'spotlight'
  | 'flip-3d-loop'
  | 'flip-3d-hover'
  | 'zoom-hover'
  | 'zoom-pulse'
  | 'scroll-zoom'
  | 'scroll-pixel-fade'
  | 'hover-lift'
  | 'hover-glow'
  | 'tilt-3d'
  | 'float-slow'
  | 'fade-up'
  | 'blur-in'
  | 'shimmer-beam'
  | 'border-beam'
  | 'scroll-sticky'
  | 'text-gradient'
  | 'pulse-soft';

export interface CatalogPalette {
  id: string;
  name: string;
  accent: string;
  secondary: string;
  bg: string;
  ink: string;
  card: string;
  notes: string;
}

export interface CatalogTypography {
  id: string;
  name: string;
  category: string;
  headingFont: string;
  bodyFont: string;
  mood: string;
  bestFor: string;
}

export interface CatalogPresetItem {
  id: string;
  name: string;
  tags: string;
  styles: Record<string, string>;
}

export interface CatalogUxItem {
  id: string;
  category: string;
  title: string;
  doText: string;
  dontText: string;
  severity: string;
}

export interface UiCatalog {
  palettes: CatalogPalette[];
  typography: CatalogTypography[];
  cards: CatalogPresetItem[];
  buttons: CatalogPresetItem[];
  uxGuidelines: CatalogUxItem[];
}

export interface PinAnnotation {
  id: string;
  selector: string;
  tag: string;
  textSnippet: string;
  sectionLabel: string;
  rx: number;
  ry: number;
  note: string;
  resolved: boolean;
  createdAt: string;
}

export interface SavedStyle {
  id: string;
  name: string;
  sourceFile: string;
  bodyBg: string;
  bodyColor: string;
  bodyFont: string;
  tokens: CssToken[];
  createdAt: string;
}

export interface SavedBlock {
  id: string;
  name: string;
  sourceFile: string;
  html: string;
  createdAt: string;
}

export interface SavedElementPreset {
  id: string;
  name: string;
  kind: 'card' | 'button' | 'text' | 'effect';
  sourceFile: string;
  styles: Record<string, string>;
  effect: string;
  createdAt: string;
}

export interface LibraryData {
  styles: SavedStyle[];
  blocks: SavedBlock[];
  presets?: SavedElementPreset[];
}

export interface VisualReference {
  id: string;
  label: string;
  note: string;
  filename: string;
  url: string;
  workspacePath: string;
  createdAt: string;
}

export type EditorMode = 'edit' | 'annotate' | 'sketch' | 'preview';
export type ViewportSize = 'desktop' | 'tablet' | 'mobile';
export type SidebarTab = 'sections' | 'styles' | 'annotations';
