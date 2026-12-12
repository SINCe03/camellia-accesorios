function fallbackCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '0'
  area.style.opacity = '0'
  // Dentro del <dialog> abierto (top layer) hay que colgarlo del dialog para que sea seleccionable.
  const host = document.querySelector('dialog[open]') ?? document.body
  host.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

// Devuelve una promesa con true/false. Se llama sin await previo para no romper el gesto del usuario.
export function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text))
  }
  return Promise.resolve(fallbackCopy(text))
}
