// Styles calculés des éléments clés de la référence, dans un thème donné.
import { writeFileSync } from 'node:fs';
import { ouvrirSession } from './chrome.mjs';
const [url, sortie, l='1440', schema='dark'] = process.argv.slice(2);
const s = await ouvrirSession({ largeur: Number(l), hauteur: 900, marque: 'mes' });
try {
  await s.envoyer('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: schema }] });
  await s.envoyer('Page.navigate', { url });
  for (let i=0;i<60;i++){ await s.dormir(400); if (await s.evaluer(`document.body && document.body.innerText.length > 200`)) break; }
  await s.dormir(2500);
  const r = await s.evaluer(`(() => {
    const P = ['display','width','height','padding','margin','gap','background-color','background-image','color','border','border-top','border-bottom','border-radius','box-shadow','font-family','font-size','font-weight','line-height','letter-spacing','opacity','outline','text-transform'];
    const cs = (e) => { if (!e) return null; const c = getComputedStyle(e); const o = {}; for (const p of P) { const v = c.getPropertyValue(p); if (v && v !== 'none' && v !== 'normal' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)' ) o[p] = v; } const b = e.getBoundingClientRect(); o._box = [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)].join(','); o._txt = (e.innerText||'').trim().slice(0,30); return o; };
    const q = (s, i=0) => document.querySelectorAll(s)[i];
    const parTexte = (sel, t) => [...document.querySelectorAll(sel)].find(e => (e.innerText||'').trim() === t);
    const root = getComputedStyle(document.documentElement);
    const vars = {}; for (const v of ['--radius','--spacing','--background','--foreground','--card','--card-foreground','--popover','--primary','--primary-foreground','--secondary','--muted','--muted-foreground','--accent','--accent-foreground','--destructive','--border','--input','--ring','--sidebar','--sidebar-accent','--sidebar-border','--chart-1','--chart-2','--chart-3','--chart-4','--chart-5','--font-sans','--font-heading','--text-xs','--text-sm','--text-base','--text-lg','--text-2xl','--radius-md','--radius-lg','--radius-xl','--sidebar-width','--sidebar-width-icon','--surface','--color-chart-label','--shadow-xs','--shadow-sm']) vars[v] = root.getPropertyValue(v).trim();
    const wrap = q('[data-slot=sidebar-wrapper]'); const wcs = getComputedStyle(wrap); const wvars = {}; for (const v of ['--surface','--sidebar','--sidebar-accent','--background','--card','--secondary','--sidebar-width']) wvars[v] = wcs.getPropertyValue(v).trim();
    return {
      vars, wvars,
      body: cs(document.body),
      wrapper: cs(wrap),
      sidebarContainer: cs(q('[data-slot=sidebar-container]')),
      sidebarInner: cs(q('[data-slot=sidebar-inner]')),
      logo: cs(q('[data-slot=sidebar-header] a')),
      toggle: cs(q('[data-slot=sidebar-header] button[data-slot=tooltip-trigger]')),
      search: cs(q('[data-slot=sidebar-header] [data-slot=sidebar-menu-button]')),
      searchSvg: cs(q('[data-slot=sidebar-header] [data-slot=sidebar-menu-button] svg')),
      kbd: cs(q('[data-slot=kbd]')),
      groupLabel: cs(q('[data-slot=sidebar-group-label]')),
      group: cs(q('[data-slot=sidebar-group]')),
      menu: cs(q('[data-slot=sidebar-content] [data-slot=sidebar-menu]')),
      menuActive: cs(q('[data-slot=sidebar-content] [data-active=true]')),
      menuActiveSvg: cs(q('[data-slot=sidebar-content] [data-active=true] svg')),
      menuInactive: cs(q('[data-slot=sidebar-content] [data-active=false]')),
      menuInactiveSvg: cs(q('[data-slot=sidebar-content] [data-active=false] svg')),
      whatsNew: cs(q('.group\\\\/whats-new')),
      whatsNewTitle: cs(q('.group\\\\/whats-new p')),
      whatsNewItem: cs(q('.group\\\\/whats-new a')),
      footerSm: cs(q('[data-slot=sidebar-footer] [data-size=sm]')),
      user: cs(q('[data-slot=sidebar-footer] [data-slot=dropdown-menu-trigger]')),
      userAvatar: cs(q('[data-slot=sidebar-footer] [data-slot=avatar]')),
      userAvatarFallback: cs(q('[data-slot=sidebar-footer] [data-slot=avatar-fallback]')),
      inset: cs(q('[data-slot=sidebar-inset]')),
      insetBody: cs(q('[data-slot=sidebar-inset] > div')),
      h1: cs(q('[data-slot=sidebar-inset] > div h1')),
      askAi: cs(q('[data-slot=button-group] button')),
      askAiSvg: cs(q('[data-slot=button-group] button svg')),
      askMore: cs(q('[data-slot=button-group] button', 1)),
      groupSep: cs(q('[data-slot=button-group-separator]')),
      card: cs(q('[data-slot=card]')),
      cardHeader: cs(q('[data-slot=card-header]')),
      cardTitle: cs(q('[data-slot=card-title]')),
      cardContent: cs(q('[data-slot=card-content]')),
      kpiValue: cs(q('[data-slot=card-content] .text-2xl')),
      kpiSub: cs(q('[data-slot=card-content] .text-muted-foreground')),
      delta: cs(q('[data-slot=delta]')),
      deltaIcon: cs(q('[data-slot=delta-icon]')),
      deltaDown: cs([...document.querySelectorAll('[data-slot=delta]')].find(e => e.className.includes('rose'))),
      deltaDownIcon: cs(q('[data-slot=delta-icon].bg-red-500')),
      hint: cs(q('[data-slot=hint-trigger]')),
      hintSvg: cs(q('[data-slot=hint-trigger] svg')),
      chartLabel: cs(q('.text-chart-label')),
      tabsList: cs(q('[data-slot=tabs-list]')),
      tabActive: cs(q('[data-slot=tabs-trigger][data-state=active]')),
      tabInactive: cs(q('[data-slot=tabs-trigger][data-state=inactive]')),
      tabDay: cs(q('[data-slot=tabs-trigger] span')),
      tabNum: cs(q('[data-slot=tabs-trigger] span', 1)),
      calHour: cs(q('.grid-cols-\\\\[2rem_1fr\\\\] > span')),
      calLine: cs(q('.grid-cols-\\\\[2rem_1fr\\\\] > div.border-b')),
      event: cs(q('.rounded-md.border.bg-card')),
      eventTitle: cs(q('.rounded-md.border.bg-card p')),
      eventTime: cs(q('.rounded-md.border.bg-card p', 1)),
      outlineXs: cs(q('[data-variant=outline][data-size=xs]')),
      ghostXs: cs(q('[data-variant=ghost][data-size=xs]')),
      ghostIconSm: cs(q('[data-variant=ghost][data-size=icon-sm]')),
      avatarGroupCount: cs(q('[data-slot=avatar-group-count]')),
      avatarSm: cs(q('[data-slot=avatar][data-size=sm]')),
      avatarImg: cs(q('[data-slot=avatar-image]')),
      legendSwatch: cs(q('.rounded-\\\\[2px\\\\]')),
      legend: cs(q('.rounded-\\\\[2px\\\\]')?.parentElement),
      funnel: cs(q('.relative.select-none.cn-rounded')),
      funnelPill: cs(q('.rounded-full.bg-foreground')),
      tableWrap: cs(q('.cn-rounded.bg-card.lg\\\\:bg-transparent')),
      tableHead: cs(q('.grid-cols-\\\\[1\\\\.2fr_1fr_\\\\.7fr_\\\\.9fr_\\\\.5fr_\\\\.5fr\\\\].rounded-lg')),
      tableRowWrap: cs(q('.border-b.last\\\\:border-b-0')),
      tableRow: cs(q('.grid-cols-\\\\[1\\\\.2fr_1fr_\\\\.7fr_\\\\.9fr_\\\\.5fr_\\\\.5fr\\\\].min-h-14')),
      tableCellName: cs(q('.min-h-14 .truncate.font-medium')),
      tableCellSub: cs(q('.min-h-14 .truncate.text-muted-foreground')),
      badge: cs(q('.min-h-14 [data-slot=badge]')),
      badges: [...document.querySelectorAll('.min-h-14 [data-slot=badge]')].map(b => [b.innerText, getComputedStyle(b).backgroundColor, getComputedStyle(b).color, b.className.match(/(bg|text)-[a-z]+-[0-9]+[^ ]*/g)]),
      progress: cs(q('.min-h-14 [data-slot=progress]')),
      progressInd: cs(q('.min-h-14 [data-slot=progress-indicator]')),
      secondaryXs: cs(q('.min-h-14 [data-variant=secondary][data-size=xs]')),
      value: cs(q('.min-h-14 .font-medium.tabular-nums')),
      grids: [...document.querySelectorAll('[data-slot=sidebar-inset] .grid')].slice(0,6).map(g => [g.className.slice(0,80), getComputedStyle(g).gap, getComputedStyle(g).gridTemplateColumns]),
    };
  })()`);
  writeFileSync(sortie, JSON.stringify(r, null, 1));
  console.log('ok', Object.keys(r).length, s.soucis.slice(0,5));
} finally { s.fermer(); }
process.exit(0);
