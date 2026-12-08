function r(e, l) {
  const t = e;
  return t.install = (s) => {
    const a = [t];
    for (const n of a) {
      const o = n == null ? void 0 : n.name;
      o && typeof o == "string" ? s.component(o, n) : console.warn("[withInstall] 组件缺少 name 属性，无法注册:", n);
    }
  }, t;
}
export {
  r as w
};
