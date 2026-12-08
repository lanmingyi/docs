function s(t, o = ",", c = ":") {
  if (!t) return {};
  const e = t.split(o), n = {};
  return e.forEach((i) => {
    const r = i.split(c);
    n[r[0]] = r[1];
  }), n;
}
export {
  s as g
};
