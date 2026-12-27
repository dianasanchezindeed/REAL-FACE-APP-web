const PATHS = {
  chat: <><path d="M8 11h32v21H23l-9 8v-8H8z"/><path d="M6 42 42 6"/></>,
  persona: <><circle cx="24" cy="17" r="7"/><path d="M10 41c0-8 6-13 14-13s14 5 14 13"/><path d="M4 14V5h9M35 5h9v9M44 34v9h-9M13 43H4v-9"/></>,
  numero: <><path d="M24 5a19 19 0 1 1-17 10.5"/><path d="m17 31 14-14"/><circle cx="18" cy="19" r="2.5"/><circle cx="30" cy="29" r="2.5"/></>,
  verificado: <><path d="m24 4 5.5 5h8v8l5.5 7-5.5 7v8h-8L24 44l-5.5-5h-8v-8L5 24l5.5-7V9h8z"/><path d="m16.5 24.5 5.5 5.5 10-11"/></>,
  cita: <><path d="M8 7h13l-1 11a5.5 5.5 0 0 1-11 0zM14.5 24v16M9 40h11M27 7h13l-1 11a5.5 5.5 0 0 1-11 0zM33.5 24v16M28 40h11"/></>,
}

export default function Icon({ name }) {
  return <svg className="icon" viewBox="0 0 48 48" aria-hidden="true">{PATHS[name]}</svg>
}
