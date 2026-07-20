 function date() {
  const d = new Date();
  return d.toLocaleDateString();
}

function time() {
  const t = new Date();
  return t.toLocaleTimeString();
}

export { date, time }; 
