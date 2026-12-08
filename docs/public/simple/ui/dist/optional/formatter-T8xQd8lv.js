function a(t, e) {
  return t.type === "table" ? n(t, e) : t.type === "grid" || t.type === "tabs" ? s(t, e) : t.type === "card" || t.type === "hidden" ? o(t, e) : t.type === "nestedColumn" ? p(t, e) : e.push({
    dataIndex: t.model,
    title: t.label,
    options: t.options,
    type: t.type,
    ellipsis: !0,
    // width: 80,
    width: (t.label.replace(/[\p{P}\p{S}\s]/gu, "").length + 2) * 14,
    sorter: !0
  }), e;
}
function o(t, e) {
  return t.list.forEach((i) => {
    a(i, e);
  }), e;
}
function s(t, e) {
  return t.columns.forEach((i) => {
    i.list.forEach((r) => {
      a(r, e);
    });
  }), e;
}
function n(t, e) {
  return t.trs.forEach((i) => {
    i.tds.forEach((r) => {
      r.list.forEach((l) => {
        a(l, e);
      });
    });
  }), e;
}
function p(t, e) {
  let i = [];
  return t.list.forEach((r) => {
    i = i.concat(a(r, []));
  }), e.push({
    title: t.options.colName,
    type: t.type,
    options: t.options,
    children: i
  }), e;
}
function y(t, e) {
  return t.type === "table" ? n(t, e) : t.type === "grid" || t.type === "tabs" ? s(t, e) : t.type === "card" || t.type === "hidden" ? o(t, e) : t.type === "nestedColumn" ? p(t, e) : e.push({
    filed: t.model,
    filedName: t.label,
    isEdit: !1,
    isLook: !1
  }), e;
}
function d(t, e) {
  return e.forEach((i) => {
    t.type === i.type && (t.type === "grid" || t.type === "tabs" ? t.columns.forEach((r) => {
      f(r.list, e);
    }) : i.children.push(t));
  }), e;
}
function f(t, e) {
  t.forEach((i) => {
    e.forEach((r) => {
      r.type === i.type && r.children.push(i);
    });
  });
}
export {
  d as a,
  y as g
};
