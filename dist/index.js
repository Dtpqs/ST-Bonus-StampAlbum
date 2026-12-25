// @__NO_SIDE_EFFECTS__
function Pn(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const s of e.split(",")) t[s] = 1;
  return (s) => s in t;
}
const ke = {}, as = [], yt = () => {
}, co = () => !1, Ma = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), $a = (e) => e.startsWith("onUpdate:"), Ae = Object.assign, zn = (e, t) => {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}, qr = Object.prototype.hasOwnProperty, he = (e, t) => qr.call(e, t), Z = Array.isArray, Ft = (e) => ys(e) === "[object Map]", Lt = (e) => ys(e) === "[object Set]", ai = (e) => ys(e) === "[object Date]", le = (e) => typeof e == "function", Se = (e) => typeof e == "string", wt = (e) => typeof e == "symbol", be = (e) => e !== null && typeof e == "object", uo = (e) => (be(e) || le(e)) && le(e.then) && le(e.catch), fo = Object.prototype.toString, ys = (e) => fo.call(e), Gr = (e) => ys(e).slice(8, -1), po = (e) => ys(e) === "[object Object]", Nn = (e) => Se(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, $s = /* @__PURE__ */ Pn(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Wr = 1e4, Oa = (e) => {
  let t = /* @__PURE__ */ Object.create(null), s = 0;
  return ((a) => {
    const n = t[a];
    return n !== void 0 ? n : (++s > Wr && (t = /* @__PURE__ */ Object.create(null), s = 1), t[a] = e(a));
  });
}, Xr = /-\w/g, dt = /* @__PURE__ */ Oa((e) => e.replace(Xr, (t) => t.slice(1).toUpperCase())), Yr = /\B([A-Z])/g, Gt = /* @__PURE__ */ Oa(
  (e) => e.replace(Yr, "-$1").toLowerCase()
), go = /* @__PURE__ */ Oa((e) => e.charAt(0).toUpperCase() + e.slice(1)), Xa = /* @__PURE__ */ Oa((e) => e ? `on${go(e)}` : ""), vt = (e, t) => !Object.is(e, t), pa = (e, ...t) => {
  for (let s = 0; s < e.length; s++)
    e[s](...t);
}, ho = (e, t, s, a = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: a,
    value: s
  });
}, ea = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Jr = (e) => {
  const t = Se(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ni;
const La = () => ni || (ni = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function Ut(e) {
  if (Z(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++) {
      const a = e[s], n = Se(a) ? tl(a) : Ut(a);
      if (n)
        for (const i in n)
          t[i] = n[i];
    }
    return t;
  } else if (Se(e) || be(e))
    return e;
}
const Zr = /;(?![^(]*\))/g, Qr = /:([^]+)/, el = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function tl(e) {
  const t = {};
  return e.replace(el, (s) => s.startsWith("/*") ? "" : s).split(Zr).forEach((s) => {
    if (s) {
      const a = s.split(Qr);
      a.length > 1 && (t[a[0].trim()] = a[1].trim());
    }
  }), t;
}
function Q(e) {
  let t = "";
  if (Se(e))
    t = e;
  else if (Z(e))
    for (let s = 0; s < e.length; s++) {
      const a = Q(e[s]);
      a && (t += a + " ");
    }
  else if (be(e))
    for (const s in e)
      e[s] && (t += s + " ");
  return t.trim();
}
const sl = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", al = /* @__PURE__ */ Pn(sl);
function mo(e) {
  return !!e || e === "";
}
function nl(e, t, s) {
  if (e.length !== t.length) return !1;
  let a = !0;
  for (let n = 0; a && n < e.length; n++)
    a = Pt(e[n], t[n], s);
  return a;
}
function ii(e, t, s) {
  if (e.size !== t.size) return !1;
  const a = Array.from(t), n = new Uint8Array(a.length);
  for (const i of e) {
    let o = -1;
    for (let r = 0; r < a.length; r++)
      if (!n[r] && Pt(i, a[r], s)) {
        o = r;
        break;
      }
    if (o < 0) return !1;
    n[o] = 1;
  }
  return !0;
}
function il(e, t, s) {
  let a = Ft(e), n = Ft(t);
  if (a || n || (a = Lt(e), n = Lt(t), a || n))
    return a && n ? ii(e, t, s) : !1;
  const i = Object.keys(e).length, o = Object.keys(t).length;
  if (i !== o)
    return !1;
  for (const r in e) {
    const l = he(e, r), d = he(t, r);
    if (l && !d || !l && d || !Pt(e[r], t[r], s))
      return !1;
  }
  return ri(e) === ri(t);
}
function oi(e, t, s, a) {
  s || (s = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [n, i] = s;
  if (n.has(e) || i.has(t))
    return n.get(e) === t && i.get(t) === e;
  n.set(e, t), i.set(t, e);
  const o = a(e, t, s);
  return n.delete(e), i.delete(t), o;
}
function Pt(e, t, s) {
  if (e === t) return !0;
  let a = ai(e), n = ai(t);
  return a || n ? a && n ? e.getTime() === t.getTime() : !1 : (a = wt(e), n = wt(t), a || n ? e === t : (a = Z(e), n = Z(t), a || n ? a && n ? oi(e, t, s, nl) : !1 : (a = be(e), n = be(t), a || n ? !a || !n ? !1 : oi(e, t, s, il) : String(e) === String(t))));
}
function jn(e, t) {
  return e.findIndex((s) => Pt(s, t));
}
function ri(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? ys(e) : String(e);
}
const bo = (e) => !!(e && e.__v_isRef === !0), $ = (e) => Se(e) ? e : e == null ? "" : Z(e) || be(e) && (e.toString === fo || !le(e.toString)) ? bo(e) ? $(e.value) : JSON.stringify(e, vo, 2) : String(e), vo = (e, t) => bo(t) ? vo(e, t.value) : Ft(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (s, [a, n], i) => (s[Ya(a, i) + " =>"] = n, s),
    {}
  )
} : Lt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((s) => Ya(s))
} : wt(t) ? Ya(t) : be(t) && !Z(t) && !po(t) ? String(t) : t, Ya = (e, t = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    wt(e) ? `Symbol(${(s = e.description) != null ? s : t})` : e
  );
};
let Oe;
class xo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Oe && (Oe.active ? (this.parent = Oe, this.index = (Oe.scopes || (Oe.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, s;
      if (this.scopes) {
        const a = this.scopes.slice();
        for (t = 0, s = a.length; t < s; t++)
          a[t].pause();
      }
      for (t = 0, s = this.effects.length; t < s; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, s;
      if (this.scopes) {
        const n = this.scopes.slice();
        for (t = 0, s = n.length; t < s; t++)
          n[t].resume();
      }
      const a = this.effects.slice();
      for (t = 0, s = a.length; t < s; t++)
        a[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const s = Oe;
      try {
        return Oe = this, t();
      } finally {
        Oe = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Oe, Oe = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Oe === this)
        Oe = this.prevScope;
      else {
        let t = Oe;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let s, a;
      for (s = 0, a = this.effects.length; s < a; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, a = this.cleanups.length; s < a; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        const n = this.scopes.slice();
        for (s = 0, a = n.length; s < a; s++)
          n[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const n = this.parent.scopes.pop();
        n && n !== this && (this.parent.scopes[this.index] = n, n.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function yo() {
  return Oe;
}
function ol(e, t = !1) {
  Oe && (Oe.active ? Oe.cleanups.push(e) : e());
}
let Ce;
const Ja = /* @__PURE__ */ new WeakSet();
class ko {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Oe && (Oe.active ? Oe.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ja.has(this) && (Ja.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Co(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, li(this), _o(this);
    const t = Ce, s = ut;
    Ce = this, ut = !0;
    try {
      return this.fn();
    } finally {
      So(this), Ce = t, ut = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Rn(t);
      this.deps = this.depsTail = void 0, li(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ja.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    hn(this) && this.run();
  }
  get dirty() {
    return hn(this);
  }
}
let wo = 0, Os, Ls;
function Co(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ls, Ls = e;
    return;
  }
  e.next = Os, Os = e;
}
function Dn() {
  wo++;
}
function Bn() {
  if (--wo > 0)
    return;
  if (Ls) {
    let t = Ls;
    for (Ls = void 0; t; ) {
      const s = t.next;
      t.next = void 0, t.flags &= -9, t = s;
    }
  }
  let e;
  for (; Os; ) {
    let t = Os;
    for (Os = void 0; t; ) {
      const s = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (a) {
          e || (e = a);
        }
      t = s;
    }
  }
  if (e) throw e;
}
function _o(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function So(e) {
  let t, s = e.depsTail, a = s;
  for (; a; ) {
    const n = a.prevDep;
    a.version === -1 ? (a === s && (s = n), Rn(a), rl(a)) : t = a, a.dep.activeLink = a.prevActiveLink, a.prevActiveLink = void 0, a = n;
  }
  e.deps = t, e.depsTail = s;
}
function hn(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (To(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function To(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Us) || (e.globalVersion = Us, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !hn(e))))
    return;
  e.flags |= 2;
  const t = e.dep, s = Ce, a = ut;
  Ce = e, ut = !0;
  try {
    _o(e);
    const n = e.fn(e._value);
    (t.version === 0 || vt(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
  } catch (n) {
    throw t.version++, n;
  } finally {
    Ce = s, ut = a, So(e), e.flags &= -3;
  }
}
function Rn(e, t = !1) {
  const { dep: s, prevSub: a, nextSub: n } = e;
  if (a && (a.nextSub = n, e.prevSub = void 0), n && (n.prevSub = a, e.nextSub = void 0), s.subs === e && (s.subs = a, !a && s.computed)) {
    s.computed.flags &= -5;
    for (let i = s.computed.deps; i; i = i.nextDep)
      Rn(i, !0);
  }
  !t && !--s.sc && s.map && s.map.delete(s.key);
}
function rl(e) {
  const { prevDep: t, nextDep: s } = e;
  t && (t.nextDep = s, e.prevDep = void 0), s && (s.prevDep = t, e.nextDep = void 0);
}
let ut = !0;
const Io = [];
function Ct() {
  Io.push(ut), ut = !1;
}
function _t() {
  const e = Io.pop();
  ut = e === void 0 ? !0 : e;
}
function li(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const s = Ce;
    Ce = void 0;
    try {
      t();
    } finally {
      Ce = s;
    }
  }
}
let Us = 0;
class ll {
  constructor(t, s) {
    this.sub = t, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Fn {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ce || !ut || Ce === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== Ce)
      s = this.activeLink = new ll(Ce, this), Ce.deps ? (s.prevDep = Ce.depsTail, Ce.depsTail.nextDep = s, Ce.depsTail = s) : Ce.deps = Ce.depsTail = s, Ao(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const a = s.nextDep;
      a.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = a), s.prevDep = Ce.depsTail, s.nextDep = void 0, Ce.depsTail.nextDep = s, Ce.depsTail = s, Ce.deps === s && (Ce.deps = a);
    }
    return s;
  }
  trigger(t) {
    this.version++, Us++, this.notify(t);
  }
  notify(t) {
    Dn();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      Bn();
    }
  }
}
function Ao(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let a = t.deps; a; a = a.nextDep)
        Ao(a);
    }
    const s = e.dep.subs;
    s !== e && (e.prevSub = s, s && (s.nextSub = e)), e.dep.subs = e;
  }
}
const mn = /* @__PURE__ */ new WeakMap(), os = /* @__PURE__ */ Symbol(
  ""
), bn = /* @__PURE__ */ Symbol(
  ""
), hs = /* @__PURE__ */ Symbol(
  ""
);
function Be(e, t, s) {
  if (ut && Ce) {
    let a = mn.get(e);
    a || mn.set(e, a = /* @__PURE__ */ new Map());
    let n = a.get(s);
    n || (a.set(s, n = new Fn()), n.map = a, n.key = s), n.track();
  }
}
function $t(e, t, s, a, n, i) {
  const o = mn.get(e);
  if (!o) {
    Us++;
    return;
  }
  const r = (l) => {
    l && l.trigger();
  };
  if (Dn(), t === "clear")
    o.forEach(r);
  else {
    const l = Z(e), d = l && Nn(s);
    if (l && s === "length") {
      const f = Number(a);
      o.forEach((g, b) => {
        (b === "length" || b === hs || !wt(b) && b >= f) && r(g);
      });
    } else
      switch ((s !== void 0 || o.has(void 0)) && r(o.get(s)), d && r(o.get(hs)), t) {
        case "add":
          l ? d && r(o.get("length")) : (r(o.get(os)), Ft(e) && r(o.get(bn)));
          break;
        case "delete":
          l || (r(o.get(os)), Ft(e) && r(o.get(bn)));
          break;
        case "set":
          Ft(e) && r(o.get(os));
          break;
      }
  }
  Bn();
}
function fs(e) {
  const t = /* @__PURE__ */ ge(e);
  return t === e || (Be(t, "iterate", hs), /* @__PURE__ */ tt(e)) ? t : /* @__PURE__ */ ft(e) ? /* @__PURE__ */ Ot(e) ? t.map((s) => Ht(st(s))) : t.map(Ht) : t.map(st);
}
function Pa(e) {
  return Be(e = /* @__PURE__ */ ge(e), "iterate", hs), e;
}
const cl = (e) => Ht(st(e));
function Et(e) {
  return /* @__PURE__ */ ft(e) ? /* @__PURE__ */ Ot(e) ? cl : Ht : st;
}
const dl = {
  __proto__: null,
  [Symbol.iterator]() {
    return Za(this, Symbol.iterator, Et(this));
  },
  concat(...e) {
    return fs(this).concat(
      ...e.map((t) => Z(t) ? fs(t) : t)
    );
  },
  entries() {
    const e = Et(this);
    return Za(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return Tt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Tt(
      this,
      "filter",
      e,
      t,
      (s) => s.map(Et(this)),
      arguments
    );
  },
  find(e, t) {
    return Tt(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (s) => Et(this)(s),
      arguments
    );
  },
  findIndex(e, t) {
    return Tt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Tt(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (s) => Et(this)(s),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Tt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Tt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Qa(this, "includes", e);
  },
  indexOf(...e) {
    return Qa(this, "indexOf", e);
  },
  join(e) {
    return fs(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Qa(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Tt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return ws(this, "pop");
  },
  push(...e) {
    return ws(this, "push", e);
  },
  reduce(e, ...t) {
    return di(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return di(this, "reduceRight", e, t);
  },
  shift() {
    return ws(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Tt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return ws(this, "splice", e);
  },
  toReversed() {
    return fs(this).toReversed();
  },
  toSorted(e) {
    return fs(this).toSorted(e);
  },
  toSpliced(...e) {
    return fs(this).toSpliced(...e);
  },
  unshift(...e) {
    return ws(this, "unshift", e);
  },
  values() {
    return Za(this, "values", Et(this));
  }
};
function Za(e, t, s) {
  const a = Pa(e), n = a[t], i = n.call(a);
  if (a !== e && !/* @__PURE__ */ tt(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => ci(i.next(), s), n !== Eo[t] && Object.defineProperties(o, {
        return: {
          get() {
            const r = i.return;
            return typeof r == "function" ? r.bind(i) : r;
          }
        },
        throw: {
          get() {
            const r = i.throw;
            return typeof r == "function" ? r.bind(i) : r;
          }
        }
      }), o;
    }
    i._next = i.next, i.next = () => ci(i._next(), s);
  }
  return i;
}
function ci(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Eo = Array.prototype;
function Tt(e, t, s, a, n, i) {
  const o = Pa(e), r = o !== e && !/* @__PURE__ */ tt(e), l = o[t];
  if (l !== Eo[t]) {
    const g = l.apply(e, i);
    return r ? st(g) : g;
  }
  let d = s;
  if (o !== e)
    if (r) {
      const g = Et(e);
      d = function(b, E) {
        return s.call(this, g(b), E, e);
      };
    } else s.length > 2 && (d = function(g, b) {
      return s.call(this, g, b, e);
    });
  const f = l.call(o, d, a);
  return r && n ? n(f) : f;
}
function di(e, t, s, a) {
  const n = Pa(e), i = n !== e && !/* @__PURE__ */ tt(e);
  let o = s, r = !1;
  if (n !== e)
    if (i) {
      const d = Et(e);
      r = a.length === 0, o = function(f, g, b) {
        return r && (r = !1, f = d(f)), s.call(this, f, d(g), b, e);
      };
    } else s.length > 3 && (o = function(d, f, g) {
      return s.call(this, d, f, g, e);
    });
  const l = n[t](o, ...a);
  return r ? Et(e)(l) : l;
}
function Qa(e, t, s) {
  const a = /* @__PURE__ */ ge(e);
  Be(a, "iterate", hs);
  const n = a[t](...s);
  return (n === -1 || n === !1) && /* @__PURE__ */ Hn(s[0]) ? (s[0] = /* @__PURE__ */ ge(s[0]), a[t](...s)) : n;
}
function ws(e, t, s = []) {
  Ct(), Dn();
  const a = (/* @__PURE__ */ ge(e))[t].apply(e, s);
  return Bn(), _t(), a;
}
const ul = /* @__PURE__ */ Pn("__proto__,__v_isRef,__isVue"), Mo = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(wt)
);
function fl(e) {
  wt(e) || (e = String(e));
  const t = /* @__PURE__ */ ge(this);
  return Be(t, "has", e), t.hasOwnProperty(e);
}
class $o {
  constructor(t = !1, s = !1) {
    this._isReadonly = t, this._isShallow = s;
  }
  get(t, s, a) {
    if (s === "__v_skip") return t.__v_skip;
    const n = this._isReadonly, i = this._isShallow;
    if (s === "__v_isReactive")
      return !n;
    if (s === "__v_isReadonly")
      return n;
    if (s === "__v_isShallow")
      return i;
    if (s === "__v_raw")
      return a === (n ? i ? wl : zo : i ? Po : Lo).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(a) ? t : void 0;
    const o = Z(t);
    if (!n) {
      let l;
      if (o && (l = dl[s]))
        return l;
      if (s === "hasOwnProperty")
        return fl;
    }
    const r = Reflect.get(
      t,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Re(t) ? t : a
    );
    if ((wt(s) ? Mo.has(s) : ul(s)) || (n || Be(t, "get", s), i))
      return r;
    if (/* @__PURE__ */ Re(r)) {
      const l = o && Nn(s) ? r : r.value;
      return n && be(l) ? /* @__PURE__ */ xn(l) : l;
    }
    return be(r) ? n ? /* @__PURE__ */ xn(r) : /* @__PURE__ */ za(r) : r;
  }
}
class Oo extends $o {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, s, a, n) {
    let i = t[s];
    const o = Z(t) && Nn(s);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ ft(i);
      if (!/* @__PURE__ */ tt(a) && !/* @__PURE__ */ ft(a) && (i = /* @__PURE__ */ ge(i), a = /* @__PURE__ */ ge(a)), !o && /* @__PURE__ */ Re(i) && !/* @__PURE__ */ Re(a))
        return d || (i.value = a), !0;
    }
    const r = o ? Number(s) < t.length : he(t, s), l = Reflect.set(
      t,
      s,
      a,
      /* @__PURE__ */ Re(t) ? t : n
    );
    return t === /* @__PURE__ */ ge(n) && l && (r ? vt(a, i) && $t(t, "set", s, a) : $t(t, "add", s, a)), l;
  }
  deleteProperty(t, s) {
    const a = he(t, s);
    t[s];
    const n = Reflect.deleteProperty(t, s);
    return n && a && $t(t, "delete", s, void 0), n;
  }
  has(t, s) {
    const a = Reflect.has(t, s);
    return (!wt(s) || !Mo.has(s)) && Be(t, "has", s), a;
  }
  ownKeys(t) {
    return Be(
      t,
      "iterate",
      Z(t) ? "length" : os
    ), Reflect.ownKeys(t);
  }
}
class pl extends $o {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, s) {
    return !0;
  }
  deleteProperty(t, s) {
    return !0;
  }
}
const gl = /* @__PURE__ */ new Oo(), hl = /* @__PURE__ */ new pl(), ml = /* @__PURE__ */ new Oo(!0);
const vn = (e) => e, ra = (e) => Reflect.getPrototypeOf(e);
function bl(e, t, s) {
  return function(...a) {
    const n = this.__v_raw, i = /* @__PURE__ */ ge(n), o = Ft(i), r = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, d = n[e](...a), f = s ? vn : t ? Ht : st;
    return !t && Be(
      i,
      "iterate",
      l ? bn : os
    ), Ae(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: g, done: b } = d.next();
          return b ? { value: g, done: b } : {
            value: r ? [f(g[0]), f(g[1])] : f(g),
            done: b
          };
        }
      }
    );
  };
}
function la(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function vl(e, t) {
  const s = {
    get(n) {
      const i = this.__v_raw, o = /* @__PURE__ */ ge(i), r = /* @__PURE__ */ ge(n);
      e || (vt(n, r) && Be(o, "get", n), Be(o, "get", r));
      const { has: l } = ra(o), d = t ? vn : e ? Ht : st;
      if (l.call(o, n))
        return d(i.get(n));
      if (l.call(o, r))
        return d(i.get(r));
      i !== o && i.get(n);
    },
    get size() {
      const n = this.__v_raw;
      return !e && Be(/* @__PURE__ */ ge(n), "iterate", os), n.size;
    },
    has(n) {
      const i = this.__v_raw, o = /* @__PURE__ */ ge(i), r = /* @__PURE__ */ ge(n);
      return e || (vt(n, r) && Be(o, "has", n), Be(o, "has", r)), n === r ? i.has(n) : i.has(n) || i.has(r);
    },
    forEach(n, i) {
      const o = this, r = o.__v_raw, l = /* @__PURE__ */ ge(r), d = t ? vn : e ? Ht : st;
      return !e && Be(l, "iterate", os), r.forEach((f, g) => n.call(i, d(f), d(g), o));
    }
  };
  return Ae(
    s,
    e ? {
      add: la("add"),
      set: la("set"),
      delete: la("delete"),
      clear: la("clear")
    } : {
      add(n) {
        const i = /* @__PURE__ */ ge(this), o = ra(i), r = /* @__PURE__ */ ge(n), l = !t && !/* @__PURE__ */ tt(n) && !/* @__PURE__ */ ft(n) ? r : n;
        return o.has.call(i, l) || vt(n, l) && o.has.call(i, n) || vt(r, l) && o.has.call(i, r) || (i.add(l), $t(i, "add", l, l)), this;
      },
      set(n, i) {
        !t && !/* @__PURE__ */ tt(i) && !/* @__PURE__ */ ft(i) && (i = /* @__PURE__ */ ge(i));
        const o = /* @__PURE__ */ ge(this), { has: r, get: l } = ra(o);
        let d = r.call(o, n);
        d || (n = /* @__PURE__ */ ge(n), d = r.call(o, n));
        const f = l.call(o, n);
        return o.set(n, i), d ? vt(i, f) && $t(o, "set", n, i) : $t(o, "add", n, i), this;
      },
      delete(n) {
        const i = /* @__PURE__ */ ge(this), { has: o, get: r } = ra(i);
        let l = o.call(i, n);
        l || (n = /* @__PURE__ */ ge(n), l = o.call(i, n)), r && r.call(i, n);
        const d = i.delete(n);
        return l && $t(i, "delete", n, void 0), d;
      },
      clear() {
        const n = /* @__PURE__ */ ge(this), i = n.size !== 0, o = n.clear();
        return i && $t(
          n,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((n) => {
    s[n] = bl(n, e, t);
  }), s;
}
function Un(e, t) {
  const s = vl(e, t);
  return (a, n, i) => n === "__v_isReactive" ? !e : n === "__v_isReadonly" ? e : n === "__v_isShallow" ? t : n === "__v_raw" ? a : Reflect.get(
    he(s, n) && n in a ? s : a,
    n,
    i
  );
}
const xl = {
  get: /* @__PURE__ */ Un(!1, !1)
}, yl = {
  get: /* @__PURE__ */ Un(!1, !0)
}, kl = {
  get: /* @__PURE__ */ Un(!0, !1)
};
const Lo = /* @__PURE__ */ new WeakMap(), Po = /* @__PURE__ */ new WeakMap(), zo = /* @__PURE__ */ new WeakMap(), wl = /* @__PURE__ */ new WeakMap();
function Cl(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function za(e) {
  return /* @__PURE__ */ ft(e) ? e : Vn(
    e,
    !1,
    gl,
    xl,
    Lo
  );
}
// @__NO_SIDE_EFFECTS__
function _l(e) {
  return Vn(
    e,
    !1,
    ml,
    yl,
    Po
  );
}
// @__NO_SIDE_EFFECTS__
function xn(e) {
  return Vn(
    e,
    !0,
    hl,
    kl,
    zo
  );
}
function Vn(e, t, s, a, n) {
  if (!be(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = n.get(e);
  if (i)
    return i;
  const o = Cl(Gr(e));
  if (o === 0)
    return e;
  const r = new Proxy(
    e,
    o === 2 ? a : s
  );
  return n.set(e, r), r;
}
// @__NO_SIDE_EFFECTS__
function Ot(e) {
  return /* @__PURE__ */ ft(e) ? /* @__PURE__ */ Ot(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ft(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function tt(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Hn(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function ge(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ ge(t) : e;
}
function Sl(e) {
  return !he(e, "__v_skip") && Object.isExtensible(e) && ho(e, "__v_skip", !0), e;
}
const st = (e) => be(e) ? /* @__PURE__ */ za(e) : e, Ht = (e) => be(e) ? /* @__PURE__ */ xn(e) : e;
// @__NO_SIDE_EFFECTS__
function Re(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ee(e) {
  return Tl(e, !1);
}
function Tl(e, t) {
  return /* @__PURE__ */ Re(e) ? e : new Il(e, t);
}
class Il {
  constructor(t, s) {
    this.dep = new Fn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? t : /* @__PURE__ */ ge(t), this._value = s ? t : st(t), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const s = this._rawValue, a = this.__v_isShallow || /* @__PURE__ */ tt(t) || /* @__PURE__ */ ft(t);
    t = a ? t : /* @__PURE__ */ ge(t), vt(t, s) && (this._rawValue = t, this._value = a ? t : st(t), this.dep.trigger());
  }
}
function F(e) {
  return /* @__PURE__ */ Re(e) ? e.value : e;
}
const Al = {
  get: (e, t, s) => t === "__v_raw" ? e : F(Reflect.get(e, t, s)),
  set: (e, t, s, a) => {
    const n = e[t];
    return /* @__PURE__ */ Re(n) && !/* @__PURE__ */ Re(s) ? (n.value = s, !0) : Reflect.set(e, t, s, a);
  }
};
function No(e) {
  return /* @__PURE__ */ Ot(e) ? e : new Proxy(e, Al);
}
class El {
  constructor(t, s, a) {
    this.fn = t, this.setter = s, this._value = void 0, this.dep = new Fn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Us - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = a;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ce !== this)
      return Co(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return To(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Ml(e, t, s = !1) {
  let a, n;
  return le(e) ? a = e : (a = e.get, n = e.set), new El(a, n, s);
}
const ca = {}, ba = /* @__PURE__ */ new WeakMap();
let es;
function $l(e, t = !1, s = es) {
  if (s) {
    let a = ba.get(s);
    a || ba.set(s, a = []), a.push(e);
  }
}
function Ol(e, t, s = ke) {
  const { immediate: a, deep: n, once: i, scheduler: o, augmentJob: r, call: l, onStop: d } = s, f = (K) => n ? K : /* @__PURE__ */ tt(K) || n === !1 || n === 0 ? ht(K, 1) : ht(K);
  let g, b, E, C, _ = !1, v = !1;
  if (/* @__PURE__ */ Re(e) ? (b = () => e.value, _ = /* @__PURE__ */ tt(e)) : /* @__PURE__ */ Ot(e) ? (b = () => f(e), _ = !0) : Z(e) ? (v = !0, _ = e.some((K) => /* @__PURE__ */ Ot(K) || /* @__PURE__ */ tt(K)), b = () => e.map((K) => {
    if (/* @__PURE__ */ Re(K))
      return K.value;
    if (/* @__PURE__ */ Ot(K))
      return f(K);
    if (le(K))
      return l ? l(K, 2) : K();
  })) : le(e) ? t ? b = l ? () => l(e, 2) : e : b = () => {
    if (E) {
      Ct();
      try {
        E();
      } finally {
        _t();
      }
    }
    const K = es;
    es = g;
    try {
      return l ? l(e, 3, [C]) : e(C);
    } finally {
      es = K;
    }
  } : b = yt, t && n) {
    const K = b, ae = n === !0 ? 1 / 0 : n;
    b = () => ht(K(), v ? ae + 1 : ae);
  }
  const P = yo(), q = () => {
    g.stop(), P && P.active && zn(P.effects, g);
  };
  let W = !1;
  if (i && t) {
    const K = t;
    t = (...ae) => {
      W = !0;
      try {
        return K(...ae);
      } finally {
        q();
      }
    };
  }
  let te = v ? new Array(e.length).fill(ca) : ca;
  const B = (K) => {
    if (!(W || !(g.flags & 1) || !g.dirty && !K))
      if (t) {
        const ae = g.run();
        if (K || n || _ || (v ? ae.some((Y, ie) => vt(Y, te[ie])) : vt(ae, te))) {
          const Y = es;
          Ct();
          try {
            E && E(), es = g;
            const ie = [
              ae,
              // pass undefined as the old value when it's changed for the first time
              te === ca ? void 0 : v && te[0] === ca ? [] : te,
              C
            ];
            te = ae, l ? l(t, 3, ie) : (
              // @ts-expect-error
              t(...ie)
            );
          } finally {
            es = Y, _t();
          }
        }
      } else
        g.run();
  };
  return r && r(B), g = new ko(b), g.scheduler = o ? () => o(B, !1) : B, C = (K) => $l(K, !1, g), E = g.onStop = () => {
    const K = ba.get(g);
    if (K) {
      if (l)
        l(K, 4);
      else
        for (const ae of K) ae();
      ba.delete(g);
    }
  }, d && (g.onStop = () => {
    E(), d();
  }), t ? a ? B(!0) : te = g.run() : o ? o(B.bind(null, !0), !0) : g.run(), q.pause = g.pause.bind(g), q.resume = g.resume.bind(g), q.stop = q, q;
}
function ht(e, t = 1 / 0, s) {
  if (t <= 0 || !be(e) || e.__v_skip || (s = s || /* @__PURE__ */ new Map(), (s.get(e) || 0) >= t))
    return e;
  if (s.set(e, t), t--, /* @__PURE__ */ Re(e))
    ht(e.value, t, s);
  else if (Z(e))
    if (/* @__PURE__ */ Ot(e) && !/* @__PURE__ */ ft(e) && !/* @__PURE__ */ tt(e)) {
      const a = /* @__PURE__ */ ge(e);
      Be(a, "iterate", hs);
      for (let n = 0; n < a.length; n++) {
        const i = a[n];
        ht(/* @__PURE__ */ Re(i) ? i : st(i), t, s);
      }
    } else
      for (let a = 0; a < e.length; a++)
        ht(e[a], t, s);
  else if (Lt(e) || Ft(e))
    e.forEach((a) => {
      ht(a, t, s);
    });
  else if (po(e)) {
    for (const n in e)
      ht(e[n], t, s);
    const a = /* @__PURE__ */ ge(e);
    for (const n of Object.getOwnPropertySymbols(a))
      Object.prototype.propertyIsEnumerable.call(a, n) && ht(e[n], t, s);
  }
  return e;
}
function ta(e, t, s, a) {
  try {
    return a ? e(...a) : e();
  } catch (n) {
    Na(n, t, s);
  }
}
function rt(e, t, s, a) {
  if (le(e)) {
    const n = ta(e, t, s, a);
    return n && uo(n) && n.catch((i) => {
      Na(i, t, s, void 0, !0);
    }), n;
  }
  if (Z(e)) {
    const n = [];
    for (let i = 0; i < e.length; i++)
      n.push(rt(e[i], t, s, a));
    return n;
  }
}
function Na(e, t, s, a = !0, n = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || ke;
  if (t) {
    let l = t.parent;
    const d = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; l; ) {
      const g = l.ec;
      if (g && !l.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!n || l.scope.active)) {
        for (let b = 0; b < g.length; b++)
          if (g[b](e, d, f) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      Ct(), ta(o, null, 10, [
        e,
        d,
        f
      ]), _t();
      return;
    }
  }
  Ll(e, s, i, a, r);
}
function Ll(e, t, s, a = !0, n = !1) {
  if (n)
    throw e;
  console.error(e);
}
const qe = [];
let lt = -1;
const mt = [];
let Bt = null, ps = 0;
const jo = /* @__PURE__ */ Promise.resolve();
let va = null;
function Do(e) {
  const t = va || jo;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Pl(e) {
  let t = lt + 1, s = qe.length;
  for (; t < s; ) {
    const a = t + s >>> 1, n = qe[a], i = Vs(n);
    i < e || i === e && n.flags & 2 ? t = a + 1 : s = a;
  }
  return t;
}
function ja(e) {
  if (!(e.flags & 1)) {
    const t = Vs(e), s = qe[qe.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= Vs(s) ? qe.push(e) : qe.splice(Pl(t), 0, e), e.flags |= 1, Bo();
  }
}
function Bo() {
  va || (va = jo.then(Uo));
}
function zl(e) {
  if (!Z(e))
    Bt && e.id === -1 ? Bt.splice(ps + 1, 0, e) : e.flags & 1 || (mt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      mt.push(e[t]);
  Bo();
}
function Ro(e, t, s, a = lt + 1) {
  for (; a < qe.length; a++) {
    const n = qe[a];
    if (n && n.flags & 2) {
      if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t))
        continue;
      qe.splice(a, 1), a = e ? a - 1 : lt, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Fo(e, t, s = 0) {
  if (mt.length) {
    let a = mt, n = 0;
    if (t) {
      a = [];
      for (let o = 0; o < mt.length; o++) {
        const r = mt[o];
        (r.i !== void 0 ? !r.i || r.i.uid < s : t.has(r)) ? mt[n++] = r : a.push(r);
      }
    }
    const i = [...new Set(a)].sort((o, r) => Vs(o) - Vs(r));
    if (mt.length = n, Bt) {
      for (let o = 0; o < i.length; o++)
        Bt.push(i[o]);
      return;
    }
    for (Bt = i, ps = 0; ps < Bt.length; ps++) {
      const o = Bt[ps];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Bt = null, ps = 0;
  }
}
let en = !1;
function Nl(e, t) {
  if (en) {
    e();
    return;
  }
  const s = t === void 0 ? void 0 : new Set(mt);
  e(), en = !0;
  try {
    Ro(void 0, t), Fo(void 0, s, t);
  } finally {
    en = !1;
  }
}
const Vs = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Uo(e) {
  try {
    for (lt = 0; lt < qe.length; lt++) {
      const t = qe[lt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ta(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; lt < qe.length; lt++) {
      const t = qe[lt];
      t && (t.flags &= -2);
    }
    lt = -1, qe.length = 0, Fo(), va = null, (qe.length || mt.length) && Uo();
  }
}
let ot = null, Vo = null;
function xa(e) {
  const t = ot;
  return ot = e, Vo = e && e.type.__scopeId || null, t;
}
function yn(e, t = ot, s) {
  if (!t || e._n)
    return e;
  const a = (...n) => {
    a._d && Ca(-1);
    const i = xa(t), o = ls.length;
    let r;
    try {
      r = e(...n);
    } finally {
      for (let l = ls.length; l > o; l--) hr();
      xa(i), a._d && Ca(1);
    }
    return r;
  };
  return a._n = !0, a._c = !0, a._d = !0, a;
}
function De(e, t) {
  if (ot === null)
    return e;
  const s = Ha(ot), a = e.dirs || (e.dirs = []);
  for (let n = 0; n < t.length; n++) {
    let [i, o, r, l = ke] = t[n];
    i && (le(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && ht(o), a.push({
      dir: i,
      instance: s,
      value: o,
      oldValue: void 0,
      arg: r,
      modifiers: l
    }));
  }
  return e;
}
function Wt(e, t, s, a) {
  let n = e;
  if (a === "beforeMount")
    e._mount = e;
  else if (a === "beforeUpdate") {
    const r = t && t._mount;
    r && (r._latest = e, e._mount = r);
  } else if (a === "mounted") {
    const r = e._latest;
    e._mount = e._latest = void 0, r && (n = r, r._mount = void 0);
  }
  const i = n.dirs, o = t && t.dirs;
  for (let r = 0; r < i.length; r++) {
    let l = i[r];
    o ? l.oldValue = o[r].value : a === "mounted" && l.oldValue !== void 0 && (l = Ae({}, l, { oldValue: void 0 }));
    let d = l.dir[a];
    d && (Ct(), rt(d, s, 8, [
      e.el,
      l,
      n,
      t
    ]), _t());
  }
}
function jl(e, t) {
  if (Ge) {
    let s = Ge.provides;
    const a = Ge.parent && Ge.parent.provides;
    a === s && (s = Ge.provides = Object.create(a)), s[e] = t;
  }
}
function ga(e, t, s = !1) {
  const a = xr();
  if (a || gs) {
    let n = gs ? gs._context.provides : a ? a.parent == null || a.ce ? a.vnode.appContext && a.vnode.appContext.provides : a.parent.provides : void 0;
    if (n && e in n)
      return n[e];
    if (arguments.length > 1)
      return s && le(t) ? t.call(a && a.proxy) : t;
  }
}
const Dl = /* @__PURE__ */ Symbol.for("v-scx"), Bl = () => ga(Dl);
function We(e, t, s) {
  return Ho(e, t, s);
}
function Ho(e, t, s = ke) {
  const { immediate: a, deep: n, flush: i, once: o } = s, r = Ae({}, s), l = t && a || !t && i !== "post";
  let d;
  if (Xs) {
    if (i === "sync") {
      const C = Bl();
      d = C.__watcherHandles || (C.__watcherHandles = []);
    } else if (!l) {
      const C = () => {
      };
      return C.stop = yt, C.resume = yt, C.pause = yt, C;
    }
  }
  let f = Ge, g;
  if (f && yo() !== f.scope)
    if (f.scope.active) {
      const C = f.scope.run(() => new xo());
      C.run(
        () => ol(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, g && (g.i = null);
            })
          )
        )
      ), r.onStop = () => C.stop();
    } else
      f = null;
  r.call = (C, _, v) => rt(C, f, _, v);
  let b = !1;
  i === "post" ? r.scheduler = (C) => {
    C.i = f, Ke(C, f && f.suspense);
  } : i !== "sync" && (b = !0, r.scheduler = (C, _) => {
    _ ? C() : ja(C);
  }), r.augmentJob = (C) => {
    g = C, t && (C.flags |= 4), b && (C.flags |= 2, f && (C.id = f.uid, C.i = f));
  };
  const E = Ol(e, t, r);
  return Xs && (d ? d.push(E) : l && E()), E;
}
function Rl(e, t, s) {
  const a = this.proxy, n = Se(e) ? e.includes(".") ? Ko(a, e) : () => a[e] : e.bind(a, a);
  let i;
  le(t) ? i = t : (i = t.handler, s = t);
  const o = aa(this), r = Ho(n, i.bind(a), s);
  return o(), r;
}
function Ko(e, t) {
  const s = t.split(".");
  return () => {
    let a = e;
    for (let n = 0; n < s.length && a; n++)
      a = a[s[n]];
    return a;
  };
}
const Fl = /* @__PURE__ */ Symbol("_vte"), Da = (e) => e.__isTeleport, Ze = /* @__PURE__ */ Symbol("_leaveCb"), Cs = /* @__PURE__ */ Symbol("_enterCb");
function Ul() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Ra(() => {
    e.isMounted = !0;
  }), Fa(() => {
    e.isUnmounting = !0;
  }), e;
}
const nt = [Function, Array], qo = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: nt,
  onEnter: nt,
  onAfterEnter: nt,
  onEnterCancelled: nt,
  // leave
  onBeforeLeave: nt,
  onLeave: nt,
  onAfterLeave: nt,
  onLeaveCancelled: nt,
  // appear
  onBeforeAppear: nt,
  onAppear: nt,
  onAfterAppear: nt,
  onAppearCancelled: nt
}, Vl = {
  name: "BaseTransition",
  props: qo,
  setup(e, { slots: t }) {
    const s = xr(), a = Ul();
    return () => {
      const n = t.default && Xo(t.default(), !0), i = n && n.length ? Go(n) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        s.subTree ? G() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ ge(e), { mode: r } = o;
      if (a.isLeaving)
        return tn(i);
      const l = ya(i);
      if (!l)
        return tn(i);
      const d = kn(
        l,
        o,
        a,
        s
      );
      l.type !== Ue && rs(l, d);
      let f = s.subTree && ya(s.subTree);
      if (f && f.type !== Ue && !ts(f, l) && Hs(s.subTree)) {
        let g = kn(
          f,
          o,
          a,
          s
        );
        if (rs(f, g), r === "out-in" && l.type !== Ue)
          return a.isLeaving = !0, g.afterLeave = () => {
            if (a.isLeaving = !1, !(s.job.flags & 8))
              if (s.effect.flags & 2) {
                const b = () => {
                  s.job.flags & 8 || s.update();
                };
                b.i = s, ja(b);
              } else
                s.update();
            delete g.afterLeave, f = void 0;
          }, tn(i);
        r === "in-out" && l.type !== Ue ? g.delayLeave = (b, E, C) => {
          const _ = Wo(
            a,
            f
          );
          _[String(f.key)] = f, b[Ze] = () => {
            E(), b[Ze] = void 0, delete d.delayedLeave, delete g.delayLeave, f = void 0;
          }, d.delayedLeave = () => {
            C(), delete d.delayedLeave, delete g.delayLeave, f = void 0;
          };
        } : f = void 0;
      } else f && (f = void 0);
      return i;
    };
  }
};
function Go(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const s of e)
      if (s.type !== Ue) {
        t = s;
        break;
      }
  }
  return t;
}
const Hl = Vl;
function Wo(e, t) {
  const { leavingVNodes: s } = e;
  let a = s.get(t.type);
  return a || (a = /* @__PURE__ */ Object.create(null), s.set(t.type, a)), a;
}
function kn(e, t, s, a) {
  const {
    appear: n,
    mode: i,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: l,
    onAfterEnter: d,
    onEnterCancelled: f,
    onBeforeLeave: g,
    onLeave: b,
    onAfterLeave: E,
    onLeaveCancelled: C,
    onBeforeAppear: _,
    onAppear: v,
    onAfterAppear: P,
    onAppearCancelled: q
  } = t, W = String(e.key), te = Wo(s, e), B = (Y, ie) => {
    Y && rt(
      Y,
      a,
      9,
      ie
    );
  }, K = (Y, ie) => {
    const H = ie[1];
    B(Y, ie), Z(Y) ? Y.every((fe) => fe.length <= 1) && H() : Y.length <= 1 && H();
  }, ae = {
    mode: i,
    persisted: o,
    beforeEnter(Y) {
      let ie = r;
      if (!s.isMounted)
        if (n)
          ie = _ || r;
        else
          return;
      Y[Ze] && Y[Ze](
        !0
        /* cancelled */
      );
      const H = te[W];
      if (H && ts(e, H)) {
        let fe = H.el[Ze];
        if (!fe) {
          const L = Hs(H);
          fe = L && L.el[Ze];
        }
        fe && fe();
      }
      B(ie, [Y]);
    },
    enter(Y) {
      if (Y[Ze]) {
        ae.delayedLeave && ae.delayedLeave();
        return;
      }
      let ie = l, H = d, fe = f;
      if (!s.isMounted)
        if (n)
          ie = v || l, H = P || d, fe = q || f;
        else
          return;
      let L = !1;
      Y[Cs] = (ve) => {
        L || (L = !0, ve ? B(fe, [Y]) : B(H, [Y]), ae.delayedLeave && ae.delayedLeave(), Y[Cs] = void 0);
      };
      const ce = Y[Cs].bind(null, !1);
      ie ? K(ie, [Y, ce]) : ce();
    },
    leave(Y, ie) {
      const H = String(e.key);
      if (Y[Cs] && Y[Cs](
        !0
        /* cancelled */
      ), s.isUnmounting)
        return ie();
      B(g, [Y]);
      let fe = !1;
      Y[Ze] = (ce) => {
        fe || (fe = !0, ie(), ce ? B(C, [Y]) : B(E, [Y]), Y[Ze] = void 0, te[H] === e && delete te[H]);
      };
      const L = Y[Ze].bind(null, !1);
      te[H] = e, b ? K(b, [Y, L]) : L();
    },
    clone(Y) {
      const ie = kn(Y, t, s, a);
      return ie.afterLeave = () => {
        ae.afterLeave && ae.afterLeave();
      }, ie.delayLeave = (H, fe, L) => {
        ae.delayLeave ? ae.delayLeave(H, fe, L) : L();
      }, ie.delayedLeave = () => {
        ae.delayedLeave && ae.delayedLeave();
      }, ie;
    }
  };
  return ae;
}
function tn(e) {
  if (Ba(e))
    return e = Kt(e), e.children = null, e;
}
function ya(e) {
  if (!Ba(e))
    return Da(e.type) && e.children ? Go(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: s } = e;
  if (s) {
    if (t & 16)
      return s[0];
    if (t & 32 && le(s.default))
      return s.default();
  }
}
function rs(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const s = e.component.subTree;
    rs(
      Da(s.type) && ya(s) || s,
      t
    );
  } else if (e.shapeFlag & 128) {
    const s = e.suspense;
    if (s) {
      const a = s.isHydrating ? s.pendingBranch : s.activeBranch;
      a && rs(a, t.clone(a));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === re && Z(e.children)) {
    const s = sr(e.children, !1);
    s && rs(s, t);
  }
}
function Xo(e, t = !1, s) {
  let a = [], n = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = s == null ? o.key : String(s) + String(o.key != null ? o.key : i);
    o.type === re ? (o.patchFlag & 128 && n++, a = a.concat(
      Xo(o.children, t, r)
    )) : (t || o.type !== Ue) && a.push(r != null ? Kt(o, { key: r }) : o);
  }
  if (n > 1)
    for (let i = 0; i < a.length; i++)
      a[i].patchFlag = -2;
  return a;
}
function Hs(e) {
  if (e.component)
    return Hs(e.component.subTree);
  if (e.type === re) {
    const t = Z(e.children) && sr(e.children, !1);
    return t ? Hs(t) : void 0;
  }
  if (e.type !== Ue)
    return e;
}
// @__NO_SIDE_EFFECTS__
function sa(e, t) {
  return le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ae({ name: e.name }, t, { setup: e })
  ) : e;
}
function Yo(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function ui(e, t) {
  let s;
  return !!((s = Object.getOwnPropertyDescriptor(e, t)) && !s.configurable);
}
const ka = /* @__PURE__ */ new WeakMap();
function Ps(e, t, s, a, n = !1) {
  if (Z(e)) {
    e.forEach(
      (_, v) => Ps(
        _,
        t && (Z(t) ? t[v] : t),
        s,
        a,
        n
      )
    );
    return;
  }
  if (zs(a) && !n) {
    a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && Ps(e, t, s, a.component.subTree);
    return;
  }
  const i = a.shapeFlag & 4 ? Ha(a.component) : a.el, o = n ? null : i, { i: r, r: l } = e, d = t && t.r, f = r.refs === ke ? r.refs = {} : r.refs, g = r.setupState, b = /* @__PURE__ */ ge(g), E = g === ke ? co : (_) => ui(f, _) ? !1 : he(b, _), C = (_, v) => !(v && ui(f, v));
  if (d != null && d !== l) {
    if (fi(t), Se(d))
      f[d] = null, E(d) && (g[d] = null);
    else if (/* @__PURE__ */ Re(d)) {
      const _ = t;
      C(d, _.k) && (d.value = null), _.k && (f[_.k] = null);
    }
  }
  if (le(l))
    ta(l, r, 12, [o, f]);
  else {
    const _ = Se(l), v = /* @__PURE__ */ Re(l);
    if (_ || v) {
      const P = () => {
        if (e.f) {
          const q = _ ? E(l) ? g[l] : f[l] : C() || !e.k ? l.value : f[e.k];
          if (n)
            Z(q) && zn(q, i);
          else if (Z(q))
            q.includes(i) || q.push(i);
          else if (_)
            f[l] = [i], E(l) && (g[l] = f[l]);
          else {
            const W = [i];
            C(l, e.k) && (l.value = W), e.k && (f[e.k] = W);
          }
        } else _ ? (f[l] = o, E(l) && (g[l] = o)) : v && (C(l, e.k) && (l.value = o), e.k && (f[e.k] = o));
      };
      if (o) {
        const q = () => {
          P(), ka.delete(e);
        };
        q.id = -1, ka.set(e, q), Ke(q, s);
      } else
        fi(e), P();
    }
  }
}
function fi(e) {
  const t = ka.get(e);
  t && (t.flags |= 8, ka.delete(e));
}
La().requestIdleCallback;
La().cancelIdleCallback;
const zs = (e) => !!e.type.__asyncLoader, Ba = (e) => e.type.__isKeepAlive;
function Kl(e, t) {
  Jo(e, "a", t);
}
function ql(e, t) {
  Jo(e, "da", t);
}
function Jo(e, t, s = Ge) {
  const a = e.__wdc || (e.__wdc = () => {
    let n = s;
    for (; n; ) {
      if (n.isDeactivated)
        return;
      n = n.parent;
    }
    return e();
  });
  if (Ks(t, a, s), s) {
    let n = s.parent;
    for (; n && n.parent; )
      Ba(n.parent.vnode) && Gl(a, t, s, n), n = n.parent;
  }
}
function Gl(e, t, s, a) {
  const n = Ks(
    t,
    e,
    a,
    !0
    /* prepend */
  ), i = Ks(
    "um",
    () => zn(a[t], n),
    s
  );
  i.flags = 16;
}
function Ks(e, t, s = Ge, a = !1) {
  if (s) {
    const n = s[e] || (s[e] = []), i = t.__weh || (t.__weh = (...o) => {
      Ct();
      const r = aa(s), l = rt(t, s, e, o);
      return r(), _t(), l;
    });
    return a ? n.unshift(i) : n.push(i), i;
  }
}
const zt = (e) => (t, s = Ge) => {
  (!Xs || e === "sp") && Ks(e, (...a) => t(...a), s);
}, Wl = zt("bm"), Ra = zt("m"), Xl = zt(
  "bu"
), Yl = zt("u"), Fa = zt(
  "bum"
), Jl = zt("um"), Zl = zt(
  "sp"
), Ql = zt("rtg"), ec = zt("rtc");
function tc(e, t = Ge) {
  Ks("ec", e, t);
}
const sc = /* @__PURE__ */ Symbol.for("v-ndc");
function ze(e, t, s, a) {
  let n;
  const i = s, o = Z(e);
  if (o || Se(e)) {
    const r = o && /* @__PURE__ */ Ot(e);
    let l = !1, d = !1;
    r && (l = !/* @__PURE__ */ tt(e), d = /* @__PURE__ */ ft(e), e = Pa(e)), n = new Array(e.length);
    for (let f = 0, g = e.length; f < g; f++)
      n[f] = t(
        l ? d ? Ht(st(e[f])) : st(e[f]) : e[f],
        f,
        void 0,
        i
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      n = [];
    else {
      n = new Array(e);
      for (let r = 0; r < e; r++)
        n[r] = t(r + 1, r, void 0, i);
    }
  else if (be(e))
    if (e[Symbol.iterator])
      n = Array.from(
        e,
        (r, l) => t(r, l, void 0, i)
      );
    else {
      const r = Object.keys(e);
      n = new Array(r.length);
      for (let l = 0, d = r.length; l < d; l++) {
        const f = r[l];
        n[l] = t(e[f], f, l, i);
      }
    }
  else
    n = [];
  return n;
}
const wn = (e) => e ? yr(e) ? Ha(e) : wn(e.parent) : null, Ns = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ae(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => wn(e.parent),
    $root: (e) => wn(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Qo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ja(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Do.bind(e.proxy)),
    $watch: (e) => Rl.bind(e)
  })
), sn = (e, t) => e !== ke && !e.__isScriptSetup && he(e, t), ac = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: s, setupState: a, data: n, props: i, accessCache: o, type: r, appContext: l } = e;
    if (t[0] !== "$") {
      const b = o[t];
      if (b !== void 0)
        switch (b) {
          case 1:
            return a[t];
          case 2:
            return n[t];
          case 4:
            return s[t];
          case 3:
            return i[t];
        }
      else {
        if (sn(a, t))
          return o[t] = 1, a[t];
        if (n !== ke && he(n, t))
          return o[t] = 2, n[t];
        if (he(i, t))
          return o[t] = 3, i[t];
        if (s !== ke && he(s, t))
          return o[t] = 4, s[t];
        Cn && (o[t] = 0);
      }
    }
    const d = Ns[t];
    let f, g;
    if (d)
      return t === "$attrs" && Be(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (f = r.__cssModules) && (f = f[t])
    )
      return f;
    if (s !== ke && he(s, t))
      return o[t] = 4, s[t];
    if (
      // global properties
      g = l.config.globalProperties, he(g, t)
    )
      return g[t];
  },
  set({ _: e }, t, s) {
    const { data: a, setupState: n, ctx: i } = e;
    return sn(n, t) ? (n[t] = s, !0) : a !== ke && he(a, t) ? (a[t] = s, !0) : he(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = s, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: s, ctx: a, appContext: n, props: i, type: o }
  }, r) {
    let l;
    return !!(s[r] || e !== ke && r[0] !== "$" && he(e, r) || sn(t, r) || he(i, r) || he(a, r) || he(Ns, r) || he(n.config.globalProperties, r) || (l = o.__cssModules) && l[r]);
  },
  defineProperty(e, t, s) {
    return s.get != null ? e._.accessCache[t] = 0 : he(s, "value") && this.set(e, t, s.value, null), Reflect.defineProperty(e, t, s);
  }
};
function pi(e) {
  return Z(e) ? e.reduce(
    (t, s) => (t[s] = null, t),
    {}
  ) : e;
}
let Cn = !0;
function nc(e) {
  const t = Qo(e), s = e.proxy, a = e.ctx;
  Cn = !1, t.beforeCreate && gi(t.beforeCreate, e, "bc");
  const {
    // state
    data: n,
    computed: i,
    methods: o,
    watch: r,
    provide: l,
    inject: d,
    // lifecycle
    created: f,
    beforeMount: g,
    mounted: b,
    beforeUpdate: E,
    updated: C,
    activated: _,
    deactivated: v,
    beforeDestroy: P,
    beforeUnmount: q,
    destroyed: W,
    unmounted: te,
    render: B,
    renderTracked: K,
    renderTriggered: ae,
    errorCaptured: Y,
    serverPrefetch: ie,
    // public API
    expose: H,
    inheritAttrs: fe,
    // assets
    components: L,
    directives: ce,
    filters: ve
  } = t;
  if (d && ic(d, a, null), o)
    for (const ne in o) {
      const oe = o[ne];
      le(oe) && (a[ne] = oe.bind(s));
    }
  if (n) {
    const ne = n.call(s, s);
    be(ne) && (e.data = /* @__PURE__ */ za(ne));
  }
  if (Cn = !0, i)
    for (const ne in i) {
      const oe = i[ne], Ee = le(oe) ? oe.bind(s, s) : le(oe.get) ? oe.get.bind(s, s) : yt, _e = !le(oe) && le(oe.set) ? oe.set.bind(s) : yt, Ie = J({
        get: Ee,
        set: _e
      });
      Object.defineProperty(a, ne, {
        enumerable: !0,
        configurable: !0,
        get: () => Ie.value,
        set: (me) => Ie.value = me
      });
    }
  if (r)
    for (const ne in r)
      Zo(r[ne], a, s, ne);
  if (l) {
    const ne = le(l) ? l.call(s) : l;
    Reflect.ownKeys(ne).forEach((oe) => {
      jl(oe, ne[oe]);
    });
  }
  f && gi(f, e, "c");
  function se(ne, oe) {
    Z(oe) ? oe.forEach((Ee) => ne(Ee.bind(s))) : oe && ne(oe.bind(s));
  }
  if (se(Wl, g), se(Ra, b), se(Xl, E), se(Yl, C), se(Kl, _), se(ql, v), se(tc, Y), se(ec, K), se(Ql, ae), se(Fa, q), se(Jl, te), se(Zl, ie), Z(H))
    if (H.length) {
      const ne = e.exposed || (e.exposed = {});
      H.forEach((oe) => {
        Object.defineProperty(ne, oe, {
          get: () => s[oe],
          set: (Ee) => s[oe] = Ee,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  B && e.render === yt && (e.render = B), fe != null && (e.inheritAttrs = fe), L && (e.components = L), ce && (e.directives = ce), ie && Yo(e);
}
function ic(e, t, s = yt) {
  Z(e) && (e = _n(e));
  for (const a in e) {
    const n = e[a];
    let i;
    be(n) ? "default" in n ? i = ga(
      n.from || a,
      n.default,
      !0
    ) : i = ga(n.from || a) : i = ga(n), /* @__PURE__ */ Re(i) ? Object.defineProperty(t, a, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[a] = i;
  }
}
function gi(e, t, s) {
  rt(
    Z(e) ? e.map((a) => a.bind(t.proxy)) : e.bind(t.proxy),
    t,
    s
  );
}
function Zo(e, t, s, a) {
  let n = a.includes(".") ? Ko(s, a) : () => s[a];
  if (Se(e)) {
    const i = t[e];
    le(i) && We(n, i);
  } else if (le(e))
    We(n, e.bind(s));
  else if (be(e))
    if (Z(e))
      e.forEach((i) => Zo(i, t, s, a));
    else {
      const i = le(e.handler) ? e.handler.bind(s) : t[e.handler];
      le(i) && We(n, i, e);
    }
}
function Qo(e) {
  const t = e.type, { mixins: s, extends: a } = t, {
    mixins: n,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let l;
  return r ? l = r : !n.length && !s && !a ? l = t : (l = {}, n.length && n.forEach(
    (d) => wa(l, d, o, !0)
  ), wa(l, t, o)), be(t) && i.set(t, l), l;
}
function wa(e, t, s, a = !1) {
  const { mixins: n, extends: i } = t;
  i && wa(e, i, s, !0), n && n.forEach(
    (o) => wa(e, o, s, !0)
  );
  for (const o in t)
    if (!(a && o === "expose")) {
      const r = oc[o] || s && s[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const oc = {
  data: hi,
  props: mi,
  emits: mi,
  // objects
  methods: Es,
  computed: Es,
  // lifecycle
  beforeCreate: He,
  created: He,
  beforeMount: He,
  mounted: He,
  beforeUpdate: He,
  updated: He,
  beforeDestroy: He,
  beforeUnmount: He,
  destroyed: He,
  unmounted: He,
  activated: He,
  deactivated: He,
  errorCaptured: He,
  serverPrefetch: He,
  // assets
  components: Es,
  directives: Es,
  // watch
  watch: lc,
  // provide / inject
  provide: hi,
  inject: rc
};
function hi(e, t) {
  return t ? e ? function() {
    return Ae(
      le(e) ? e.call(this, this) : e,
      le(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function rc(e, t) {
  return Es(_n(e), _n(t));
}
function _n(e) {
  if (Z(e)) {
    const t = {};
    for (let s = 0; s < e.length; s++)
      t[e[s]] = e[s];
    return t;
  }
  return e;
}
function He(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Es(e, t) {
  return e ? Ae(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function mi(e, t) {
  return e ? Z(e) && Z(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ae(
    /* @__PURE__ */ Object.create(null),
    pi(e),
    pi(t ?? {})
  ) : t;
}
function lc(e, t) {
  if (!e) return t;
  if (!t) return e;
  const s = Ae(/* @__PURE__ */ Object.create(null), e);
  for (const a in t)
    s[a] = He(e[a], t[a]);
  return s;
}
function er() {
  return {
    app: null,
    config: {
      isNativeTag: co,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let cc = 0;
function dc(e, t) {
  return function(a, n = null) {
    le(a) || (a = Ae({}, a)), n != null && !be(n) && (n = null);
    const i = er(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let l = !1;
    const d = i.app = {
      _uid: cc++,
      _component: a,
      _props: n,
      _container: null,
      _context: i,
      _instance: null,
      version: Vc,
      get config() {
        return i.config;
      },
      set config(f) {
      },
      use(f, ...g) {
        return o.has(f) || (f && le(f.install) ? (o.add(f), f.install(d, ...g)) : le(f) && (o.add(f), f(d, ...g))), d;
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), d;
      },
      component(f, g) {
        return g ? (i.components[f] = g, d) : i.components[f];
      },
      directive(f, g) {
        return g ? (i.directives[f] = g, d) : i.directives[f];
      },
      mount(f, g, b) {
        if (!l) {
          const E = d._ceVNode || R(a, n);
          return E.appContext = i, b === !0 ? b = "svg" : b === !1 && (b = void 0), e(E, f, b), l = !0, d._container = f, f.__vue_app__ = d, Ha(E.component);
        }
      },
      onUnmount(f) {
        r.push(f);
      },
      unmount() {
        l && (rt(
          r,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(f, g) {
        return i.provides[f] = g, d;
      },
      runWithContext(f) {
        const g = gs;
        gs = d;
        try {
          return f();
        } finally {
          gs = g;
        }
      }
    };
    return d;
  };
}
let gs = null;
const uc = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${dt(t)}Modifiers`] || e[`${Gt(t)}Modifiers`];
function fc(e, t, ...s) {
  if (e.isUnmounted) return;
  const a = e.vnode.props || ke;
  let n = s;
  const i = t.startsWith("update:"), o = i && uc(a, t.slice(7));
  o && (o.trim && (n = s.map((f) => Se(f) ? f.trim() : f)), o.number && (n = n.map(ea)));
  let r, l = a[r = Xa(t)] || // also try camelCase event handler (#2249)
  a[r = Xa(dt(t))];
  !l && i && (l = a[r = Xa(Gt(t))]), l && rt(
    l,
    e,
    6,
    n
  );
  const d = a[r + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, rt(
      d,
      e,
      6,
      n
    );
  }
}
const pc = /* @__PURE__ */ new WeakMap();
function tr(e, t, s = !1) {
  const a = s ? pc : t.emitsCache, n = a.get(e);
  if (n !== void 0)
    return n;
  const i = e.emits;
  let o = {}, r = !1;
  if (!le(e)) {
    const l = (d) => {
      const f = tr(d, t, !0);
      f && (r = !0, Ae(o, f));
    };
    !s && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !i && !r ? (be(e) && a.set(e, null), null) : (Z(i) ? i.forEach((l) => o[l] = null) : Ae(o, i), be(e) && a.set(e, o), o);
}
function Ua(e, t) {
  return !e || !Ma(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), he(e, t[0].toLowerCase() + t.slice(1)) || he(e, Gt(t)) || he(e, t));
}
function bi(e) {
  const {
    type: t,
    vnode: s,
    proxy: a,
    withProxy: n,
    propsOptions: [i],
    slots: o,
    attrs: r,
    emit: l,
    render: d,
    renderCache: f,
    props: g,
    data: b,
    setupState: E,
    ctx: C,
    inheritAttrs: _
  } = e, v = xa(e);
  let P, q;
  try {
    if (s.shapeFlag & 4) {
      const te = n || a, B = te;
      P = bt(
        d.call(
          B,
          te,
          f,
          g,
          E,
          b,
          C
        )
      ), q = r;
    } else {
      const te = t;
      P = bt(
        te.length > 1 ? te(
          g,
          { attrs: r, slots: o, emit: l }
        ) : te(
          g,
          null
        )
      ), q = t.props ? r : gc(r);
    }
  } catch (te) {
    ls.length = 0, Na(te, e, 1), P = R(Ue);
  }
  let W = P;
  if (q && _ !== !1) {
    const te = Object.keys(q), { shapeFlag: B } = W;
    te.length && B & 7 && (i && te.some($a) && (q = hc(
      q,
      i
    )), W = Kt(W, q, !1, !0));
  }
  if (s.dirs && (W = Kt(W, null, !1, !0), W.dirs = W.dirs ? W.dirs.concat(s.dirs) : s.dirs), s.transition) {
    const te = Da(W.type) && ya(W) || W;
    rs(te, s.transition);
  }
  return P = W, xa(v), P;
}
function sr(e, t = !0) {
  let s;
  for (let a = 0; a < e.length; a++) {
    const n = e[a];
    if (Gs(n)) {
      if (n.type !== Ue || n.children === "v-if") {
        if (s)
          return;
        s = n;
      }
    } else
      return;
  }
  return s;
}
const gc = (e) => {
  let t;
  for (const s in e)
    (s === "class" || s === "style" || Ma(s)) && ((t || (t = {}))[s] = e[s]);
  return t;
}, hc = (e, t) => {
  const s = {};
  for (const a in e)
    (!$a(a) || !(a.slice(9) in t)) && (s[a] = e[a]);
  return s;
};
function mc(e, t, s) {
  const { props: a, children: n, component: i } = e, { props: o, children: r, patchFlag: l } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (s && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return a ? vi(a, o, d) : !!o;
    if (l & 8) {
      const f = t.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        const b = f[g];
        if (ar(o, a, b) && !Ua(d, b))
          return !0;
      }
    }
  } else
    return (n || r) && (!r || !r.$stable) ? !0 : a === o ? !1 : a ? o ? vi(a, o, d) : !0 : !!o;
  return !1;
}
function vi(e, t, s) {
  const a = Object.keys(t);
  if (a.length !== Object.keys(e).length)
    return !0;
  for (let n = 0; n < a.length; n++) {
    const i = a[n];
    if (!he(e, i) || ar(t, e, i) && !Ua(s, i))
      return !0;
  }
  return !1;
}
function ar(e, t, s) {
  const a = e[s], n = t[s];
  return s === "style" && be(a) && be(n) ? !Pt(a, n) : a !== n;
}
function bc({ vnode: e, parent: t, suspense: s }, a) {
  for (; t; ) {
    const n = t.subTree;
    if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = a, e = n), n === e)
      (e = t.vnode).el = a, t = t.parent;
    else
      break;
  }
  s && s.activeBranch === e && (s.vnode.el = a);
}
const nr = {}, ir = () => Object.create(nr), or = (e) => Object.getPrototypeOf(e) === nr;
function vc(e, t, s, a = !1) {
  const n = {}, i = ir();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), rr(e, t, n, i);
  for (const o in e.propsOptions[0])
    o in n || (n[o] = void 0);
  s ? e.props = a ? n : /* @__PURE__ */ _l(n) : e.type.props ? e.props = n : e.props = i, e.attrs = i;
}
function xc(e, t, s, a) {
  const {
    props: n,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ ge(n), [l] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (a || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let g = 0; g < f.length; g++) {
        let b = f[g];
        if (Ua(e.emitsOptions, b))
          continue;
        const E = t[b];
        if (l)
          if (he(i, b))
            E !== i[b] && (i[b] = E, d = !0);
          else {
            const C = dt(b);
            n[C] = Sn(
              l,
              r,
              C,
              E,
              e,
              !1
            );
          }
        else
          E !== i[b] && (i[b] = E, d = !0);
      }
    }
  } else {
    rr(e, t, n, i) && (d = !0);
    let f;
    for (const g in r)
      (!t || // for camelCase
      !he(t, g) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Gt(g)) === g || !he(t, f))) && (l ? s && // for camelCase
      (s[g] !== void 0 || // for kebab-case
      s[f] !== void 0) && (n[g] = Sn(
        l,
        r,
        g,
        void 0,
        e,
        !0
      )) : delete n[g]);
    if (i !== r)
      for (const g in i)
        (!t || !he(t, g)) && (delete i[g], d = !0);
  }
  d && $t(e.attrs, "set", "");
}
function rr(e, t, s, a) {
  const [n, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let l in t) {
      if ($s(l))
        continue;
      const d = t[l];
      let f;
      n && he(n, f = dt(l)) ? !i || !i.includes(f) ? s[f] = d : (r || (r = {}))[f] = d : Ua(e.emitsOptions, l) || (!(l in a) || d !== a[l]) && (a[l] = d, o = !0);
    }
  if (i) {
    const l = /* @__PURE__ */ ge(s), d = r || ke;
    for (let f = 0; f < i.length; f++) {
      const g = i[f];
      s[g] = Sn(
        n,
        l,
        g,
        d[g],
        e,
        !he(d, g)
      );
    }
  }
  return o;
}
function Sn(e, t, s, a, n, i) {
  const o = e[s];
  if (o != null) {
    const r = he(o, "default");
    if (r && a === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && le(l)) {
        const { propsDefaults: d } = n;
        if (s in d)
          a = d[s];
        else {
          const f = aa(n);
          a = d[s] = l.call(
            null,
            t
          ), f();
        }
      } else
        a = l;
      n.ce && n.ce._setProp(s, a);
    }
    o[
      0
      /* shouldCast */
    ] && (i && !r ? a = !1 : o[
      1
      /* shouldCastTrue */
    ] && (a === "" || a === Gt(s)) && (a = !0));
  }
  return a;
}
const yc = /* @__PURE__ */ new WeakMap();
function lr(e, t, s = !1) {
  const a = s ? yc : t.propsCache, n = a.get(e);
  if (n)
    return n;
  const i = e.props, o = {}, r = [];
  let l = !1;
  if (!le(e)) {
    const f = (g) => {
      l = !0;
      const [b, E] = lr(g, t, !0);
      Ae(o, b), E && r.push(...E);
    };
    !s && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!i && !l)
    return be(e) && a.set(e, as), as;
  if (Z(i))
    for (let f = 0; f < i.length; f++) {
      const g = dt(i[f]);
      xi(g) && (o[g] = ke);
    }
  else if (i)
    for (const f in i) {
      const g = dt(f);
      if (xi(g)) {
        const b = i[f], E = o[g] = Z(b) || le(b) ? { type: b } : Ae({}, b), C = E.type;
        let _ = !1, v = !0;
        if (Z(C))
          for (let P = 0; P < C.length; ++P) {
            const q = C[P], W = le(q) && q.name;
            if (W === "Boolean") {
              _ = !0;
              break;
            } else W === "String" && (v = !1);
          }
        else
          _ = le(C) && C.name === "Boolean";
        E[
          0
          /* shouldCast */
        ] = _, E[
          1
          /* shouldCastTrue */
        ] = v, (_ || he(E, "default")) && r.push(g);
      }
    }
  const d = [o, r];
  return be(e) && a.set(e, d), d;
}
function xi(e) {
  return e[0] !== "$" && !$s(e);
}
const Kn = (e) => e === "_" || e === "_ctx" || e === "$stable", qn = (e) => Z(e) ? e.map(bt) : [bt(e)], kc = (e, t, s) => {
  if (t._n)
    return t;
  const a = yn((...n) => qn(t(...n)), s);
  return a._c = !1, a;
}, cr = (e, t, s) => {
  const a = e._ctx;
  for (const n in e) {
    if (Kn(n)) continue;
    const i = e[n];
    if (le(i))
      t[n] = kc(n, i, a);
    else if (i != null) {
      const o = qn(i);
      t[n] = () => o;
    }
  }
}, dr = (e, t) => {
  const s = qn(t);
  e.slots.default = () => s;
}, ur = (e, t, s) => {
  for (const a in t)
    (s || !Kn(a)) && (e[a] = t[a]);
}, wc = (e, t, s) => {
  const a = e.slots = ir();
  if (e.vnode.shapeFlag & 32) {
    const n = t._;
    n ? (ur(a, t, s), s && ho(a, "_", n, !0)) : cr(t, a);
  } else t && dr(e, t);
}, Cc = (e, t, s) => {
  const { vnode: a, slots: n } = e;
  let i = !0, o = ke;
  if (a.shapeFlag & 32) {
    const r = t._;
    r ? s && r === 1 ? i = !1 : ur(n, t, s) : (i = !t.$stable, cr(t, n)), o = t;
  } else t && (dr(e, t), o = { default: 1 });
  if (i)
    for (const r in n)
      !Kn(r) && o[r] == null && delete n[r];
}, Ke = Ec;
function _c(e) {
  return Sc(e);
}
function Sc(e, t) {
  const s = La();
  s.__VUE__ = !0;
  const {
    insert: a,
    remove: n,
    patchProp: i,
    createElement: o,
    createText: r,
    createComment: l,
    setText: d,
    setElementText: f,
    parentNode: g,
    nextSibling: b,
    setScopeId: E = yt,
    insertStaticContent: C
  } = e, _ = (h, y, I, z = null, k = null, m = null, M = void 0, j = null, N = !!y.dynamicChildren) => {
    if (h === y)
      return;
    h && !ts(h, y) && (z = Me(h), me(h, k, m, !0), h = null), y.patchFlag === -2 && (N = !1, y.dynamicChildren = null), y.dynamicChildren && h && h.dynamicChildren && h.dynamicChildren.hasOnce && (y.dynamicChildren === as && (y.dynamicChildren = []), y.dynamicChildren.hasOnce = !0);
    const { type: O, ref: X, shapeFlag: S } = y;
    switch (O) {
      case Va:
        v(h, y, I, z);
        break;
      case Ue:
        P(h, y, I, z);
        break;
      case ha:
        h == null && q(y, I, z, M);
        break;
      case re:
        L(
          h,
          y,
          I,
          z,
          k,
          m,
          M,
          j,
          N
        );
        break;
      default:
        S & 1 ? B(
          h,
          y,
          I,
          z,
          k,
          m,
          M,
          j,
          N
        ) : S & 6 ? ce(
          h,
          y,
          I,
          z,
          k,
          m,
          M,
          j,
          N
        ) : (S & 64 || S & 128) && O.process(
          h,
          y,
          I,
          z,
          k,
          m,
          M,
          j,
          N,
          we
        );
    }
    X != null && k ? Ps(X, h && h.ref, m, y || h, !y) : X == null && h && h.ref != null && Ps(h.ref, null, m, h, !0);
  }, v = (h, y, I, z) => {
    if (h == null)
      a(
        y.el = r(y.children),
        I,
        z
      );
    else {
      const k = y.el = h.el;
      y.children !== h.children && d(k, y.children);
    }
  }, P = (h, y, I, z) => {
    h == null ? a(
      y.el = l(y.children || ""),
      I,
      z
    ) : y.el = h.el;
  }, q = (h, y, I, z) => {
    [h.el, h.anchor] = C(
      h.children,
      y,
      I,
      z,
      h.el,
      h.anchor
    );
  }, W = ({ el: h, anchor: y }, I, z) => {
    let k;
    for (; h && h !== y; )
      k = b(h), a(h, I, z), h = k;
    a(y, I, z);
  }, te = ({ el: h, anchor: y }) => {
    let I;
    for (; h && h !== y; )
      I = b(h), n(h), h = I;
    n(y);
  }, B = (h, y, I, z, k, m, M, j, N) => {
    if (y.type === "svg" ? M = "svg" : y.type === "math" && (M = "mathml"), h == null)
      K(
        y,
        I,
        z,
        k,
        m,
        M,
        j,
        N
      );
    else {
      const O = h.el && h.el._isVueCE ? h.el : null;
      try {
        O && O._beginPatch(), ie(
          h,
          y,
          k,
          m,
          M,
          j,
          N
        );
      } finally {
        O && O._endPatch();
      }
    }
  }, K = (h, y, I, z, k, m, M, j) => {
    let N, O;
    const { props: X, shapeFlag: S, transition: p, dirs: u } = h;
    if (N = h.el = o(
      h.type,
      m,
      X && X.is,
      X
    ), S & 8 ? f(N, h.children) : S & 16 && Y(
      h.children,
      N,
      null,
      z,
      k,
      an(h, m),
      M,
      j
    ), u && Wt(h, null, z, "created"), ae(N, h, h.scopeId, M, z), X) {
      for (const D in X)
        D !== "value" && !$s(D) && i(N, D, null, X[D], m, z);
      "value" in X && i(N, "value", null, X.value, m), (O = X.onVnodeBeforeMount) && pt(O, z, h);
    }
    u && Wt(h, null, z, "beforeMount");
    const x = Tc(k, p);
    x ? p.beforeEnter(N) : p && !p.persisted && (N[Ac] = !0), a(N, y, I), ((O = X && X.onVnodeMounted) || x || u) && Ke(() => {
      O && pt(O, z, h), x && p.enter(N), u && Wt(h, null, z, "mounted");
    }, k);
  }, ae = (h, y, I, z, k) => {
    if (I && E(h, I), z)
      for (let m = 0; m < z.length; m++)
        E(h, z[m]);
    if (k) {
      let m = k.subTree;
      if (y === m || gr(m.type) && (m.ssContent === y || m.ssFallback === y)) {
        const M = k.vnode;
        ae(
          h,
          M,
          M.scopeId,
          M.slotScopeIds,
          k.parent
        );
      }
    }
  }, Y = (h, y, I, z, k, m, M, j, N = 0) => {
    for (let O = N; O < h.length; O++) {
      const X = h[O] = j ? Mt(h[O]) : bt(h[O]);
      _(
        null,
        X,
        y,
        I,
        z,
        k,
        m,
        M,
        j
      );
    }
  }, ie = (h, y, I, z, k, m, M) => {
    const j = y.el = h.el;
    let { patchFlag: N, dynamicChildren: O, dirs: X } = y;
    N |= h.patchFlag & 16;
    const S = h.props || ke, p = y.props || ke;
    let u;
    if (I && Xt(I, !1), (u = p.onVnodeBeforeUpdate) && pt(u, I, y, h), X && Wt(y, h, I, "beforeUpdate"), I && Xt(I, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    O && (!h.dynamicChildren || h.dynamicChildren.length !== O.length) && (N = 0, M = !1, O = null), (S.innerHTML && p.innerHTML == null || S.textContent && p.textContent == null) && f(j, ""), O ? H(
      h.dynamicChildren,
      O,
      j,
      I,
      z,
      an(y, k),
      m
    ) : M || oe(
      h,
      y,
      j,
      null,
      I,
      z,
      an(y, k),
      m,
      !1
    ), N > 0) {
      if (N & 16)
        fe(j, S, p, I, k);
      else if (N & 2 && S.class !== p.class && i(j, "class", null, p.class, k), N & 4 && i(j, "style", S.style, p.style, k), N & 8) {
        const x = y.dynamicProps;
        for (let D = 0; D < x.length; D++) {
          const U = x[D], pe = S[U], ye = p[U];
          (ye !== pe || U === "value") && i(j, U, pe, ye, k, I);
        }
      }
      N & 1 && h.children !== y.children && f(j, y.children);
    } else !M && O == null && fe(j, S, p, I, k);
    ((u = p.onVnodeUpdated) || X) && Ke(() => {
      u && pt(u, I, y, h), X && Wt(y, h, I, "updated");
    }, z);
  }, H = (h, y, I, z, k, m, M) => {
    for (let j = 0; j < y.length; j++) {
      const N = h[j], O = y[j], X = N.el || js(N), S = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        X && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (N.type === re || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !ts(N, O) || // - In the case of a component, it could contain anything.
        N.shapeFlag & 198) ? g(X) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          I
        )
      );
      _(
        N,
        O,
        S,
        null,
        z,
        k,
        m,
        M,
        !0
      );
    }
  }, fe = (h, y, I, z, k) => {
    if (y !== I) {
      if (y !== ke)
        for (const m in y)
          !$s(m) && !(m in I) && i(
            h,
            m,
            y[m],
            null,
            k,
            z
          );
      for (const m in I) {
        if ($s(m)) continue;
        const M = I[m], j = y[m];
        M !== j && m !== "value" && i(h, m, j, M, k, z);
      }
      "value" in I && i(h, "value", y.value, I.value, k);
    }
  }, L = (h, y, I, z, k, m, M, j, N) => {
    const O = y.el = h ? h.el : r(""), X = y.anchor = h ? h.anchor : r("");
    let { patchFlag: S, dynamicChildren: p, slotScopeIds: u } = y;
    u && (j = j ? j.concat(u) : u), h == null ? (a(O, I, z), a(X, I, z), Y(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      y.children || [],
      I,
      X,
      k,
      m,
      M,
      j,
      N
    )) : S > 0 && S & 64 && p && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    h.dynamicChildren && h.dynamicChildren.length === p.length ? (H(
      h.dynamicChildren,
      p,
      I,
      k,
      m,
      M,
      j
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (y.key != null || k && y === k.subTree) && fr(
      h,
      y,
      !0
      /* shallow */
    )) : oe(
      h,
      y,
      I,
      X,
      k,
      m,
      M,
      j,
      N
    );
  }, ce = (h, y, I, z, k, m, M, j, N) => {
    y.slotScopeIds = j, h == null ? y.shapeFlag & 512 ? k.ctx.activate(
      y,
      I,
      z,
      M,
      N
    ) : ve(
      y,
      I,
      z,
      k,
      m,
      M,
      N
    ) : de(h, y, N);
  }, ve = (h, y, I, z, k, m, M) => {
    const j = h.component = Nc(
      h,
      z,
      k
    );
    if (Ba(h) && (j.ctx.renderer = we), jc(j, !1, M), j.asyncDep) {
      if (k && k.registerDep(
        j,
        se,
        M,
        m
      ), !h.el) {
        const N = j.subTree = R(Ue);
        P(null, N, y, I), h.placeholder = N.el;
      }
    } else
      se(
        j,
        h,
        y,
        I,
        k,
        m,
        M
      );
  }, de = (h, y, I) => {
    const z = y.component = h.component;
    if (mc(h, y, I))
      if (z.asyncDep && !z.asyncResolved) {
        y.el = h.el, y.placeholder = h.placeholder, ne(z, y, I);
        return;
      } else
        z.next = y, z.update();
    else
      y.el = h.el, y.placeholder = h.placeholder, z.vnode = y;
  }, se = (h, y, I, z, k, m, M) => {
    const j = () => {
      if (h.isMounted) {
        let { next: S, bu: p, u, parent: x, vnode: D } = h;
        {
          const Ye = pr(h);
          if (Ye) {
            S && (S.el = D.el, ne(h, S, M)), Ye.asyncDep.then(() => {
              const Je = () => {
                h.job.flags & 8 || (k && k.pendingBranch ? Ke(Je, k) : O());
              };
              Je.flags = 48, Ke(Je, k);
            });
            return;
          }
        }
        let U = S, pe;
        Xt(h, !1), S ? (S.el = D.el, ne(h, S, M)) : S = D, p && pa(p), (pe = S.props && S.props.onVnodeBeforeUpdate) && pt(pe, x, S, D), Xt(h, !0);
        const ye = bi(h), Fe = h.subTree;
        h.subTree = ye, _(
          Fe,
          ye,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          g(
            Fe.el || js(Fe)
          ),
          // anchor may have changed if it's in a fragment
          Me(Fe),
          h,
          k,
          m
        ), S.el = ye.el, U === null && bc(h, ye.el), u && Ke(u, k), (pe = S.props && S.props.onVnodeUpdated) && Ke(
          () => pt(pe, x, S, D),
          k
        );
      } else {
        let S;
        const { el: p, props: u } = y, { bm: x, m: D, parent: U, root: pe, type: ye } = h, Fe = zs(y);
        Xt(h, !1), x && pa(x), !Fe && (S = u && u.onVnodeBeforeMount) && pt(S, U, y), Xt(h, !0);
        {
          pe.ce && pe.ce._hasShadowRoot() && pe.ce._injectChildStyle(
            ye,
            h.parent ? h.parent.type : void 0
          );
          const Ye = h.subTree = bi(h);
          _(
            null,
            Ye,
            I,
            z,
            h,
            k,
            m
          ), y.el = Ye.el;
        }
        if (D && Ke(D, k), !Fe && (S = u && u.onVnodeMounted)) {
          const Ye = y;
          Ke(
            () => pt(S, U, Ye),
            k
          );
        }
        (y.shapeFlag & 256 || U && zs(U.vnode) && U.vnode.shapeFlag & 256) && h.a && Ke(h.a, k), h.isMounted = !0, y = I = z = null;
      }
    };
    h.scope.on();
    const N = h.effect = new ko(j);
    h.scope.off();
    const O = h.update = N.run.bind(N), X = h.job = N.runIfDirty.bind(N);
    X.i = h, X.id = h.uid, N.scheduler = () => ja(X), Xt(h, !0), O();
  }, ne = (h, y, I) => {
    y.component = h;
    const z = h.vnode.props;
    h.vnode = y, h.next = null, xc(h, y.props, z, I), Cc(h, y.children, I), Ct(), Ro(h), _t();
  }, oe = (h, y, I, z, k, m, M, j, N = !1) => {
    const O = h && h.children, X = h ? h.shapeFlag : 0, S = y.children, { patchFlag: p, shapeFlag: u } = y;
    if (p > 0) {
      if (p & 128) {
        _e(
          O,
          S,
          I,
          z,
          k,
          m,
          M,
          j,
          N
        );
        return;
      } else if (p & 256) {
        Ee(
          O,
          S,
          I,
          z,
          k,
          m,
          M,
          j,
          N
        );
        return;
      }
    }
    u & 8 ? (X & 16 && Pe(O, k, m), S !== O && f(I, S)) : X & 16 ? u & 16 ? _e(
      O,
      S,
      I,
      z,
      k,
      m,
      M,
      j,
      N
    ) : Pe(O, k, m, !0) : (X & 8 && f(I, ""), u & 16 && Y(
      S,
      I,
      z,
      k,
      m,
      M,
      j,
      N
    ));
  }, Ee = (h, y, I, z, k, m, M, j, N) => {
    h = h || as, y = y || as;
    const O = h.length, X = y.length, S = Math.min(O, X);
    let p;
    for (p = 0; p < S; p++) {
      const u = y[p] = N ? Mt(y[p]) : bt(y[p]);
      _(
        h[p],
        u,
        I,
        null,
        k,
        m,
        M,
        j,
        N
      );
    }
    O > X ? Pe(
      h,
      k,
      m,
      !0,
      !1,
      S
    ) : Y(
      y,
      I,
      z,
      k,
      m,
      M,
      j,
      N,
      S
    );
  }, _e = (h, y, I, z, k, m, M, j, N) => {
    let O = 0;
    const X = y.length;
    let S = h.length - 1, p = X - 1;
    for (; O <= S && O <= p; ) {
      const u = h[O], x = y[O] = N ? Mt(y[O]) : bt(y[O]);
      if (ts(u, x))
        _(
          u,
          x,
          I,
          null,
          k,
          m,
          M,
          j,
          N
        );
      else
        break;
      O++;
    }
    for (; O <= S && O <= p; ) {
      const u = h[S], x = y[p] = N ? Mt(y[p]) : bt(y[p]);
      if (ts(u, x))
        _(
          u,
          x,
          I,
          null,
          k,
          m,
          M,
          j,
          N
        );
      else
        break;
      S--, p--;
    }
    if (O > S) {
      if (O <= p) {
        const u = p + 1, x = u < X ? y[u].el : z;
        for (; O <= p; )
          _(
            null,
            y[O] = N ? Mt(y[O]) : bt(y[O]),
            I,
            x,
            k,
            m,
            M,
            j,
            N
          ), O++;
      }
    } else if (O > p)
      for (; O <= S; )
        me(h[O], k, m, !0), O++;
    else {
      const u = O, x = O, D = /* @__PURE__ */ new Map();
      for (O = x; O <= p; O++) {
        const Ve = y[O] = N ? Mt(y[O]) : bt(y[O]);
        Ve.key != null && D.set(Ve.key, O);
      }
      let U, pe = 0;
      const ye = p - x + 1;
      let Fe = !1, Ye = 0;
      const Je = new Array(ye);
      for (O = 0; O < ye; O++) Je[O] = 0;
      for (O = u; O <= S; O++) {
        const Ve = h[O];
        if (pe >= ye) {
          me(Ve, k, m, !0);
          continue;
        }
        let at;
        if (Ve.key != null)
          at = D.get(Ve.key);
        else
          for (U = x; U <= p; U++)
            if (Je[U - x] === 0 && ts(Ve, y[U])) {
              at = U;
              break;
            }
        at === void 0 ? me(Ve, k, m, !0) : (Je[at - x] = O + 1, at >= Ye ? Ye = at : Fe = !0, _(
          Ve,
          y[at],
          I,
          null,
          k,
          m,
          M,
          j,
          N
        ), pe++);
      }
      const ia = Fe ? Ic(Je) : as;
      for (U = ia.length - 1, O = ye - 1; O >= 0; O--) {
        const Ve = x + O, at = y[Ve], oa = y[Ve + 1], ks = Ve + 1 < X ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          oa.el || js(oa)
        ) : z;
        Je[O] === 0 ? _(
          null,
          at,
          I,
          ks,
          k,
          m,
          M,
          j,
          N
        ) : Fe && (U < 0 || O !== ia[U] ? Ie(at, I, ks, 2) : U--);
      }
    }
  }, Ie = (h, y, I, z, k = null) => {
    const { el: m, type: M, transition: j, children: N, shapeFlag: O } = h;
    if (O & 6) {
      Ie(h.component.subTree, y, I, z);
      return;
    }
    if (O & 128) {
      h.suspense.move(y, I, z);
      return;
    }
    if (O & 64) {
      M.move(h, y, I, we);
      return;
    }
    if (M === re) {
      a(m, y, I);
      for (let S = 0; S < N.length; S++)
        Ie(N[S], y, I, z);
      a(h.anchor, y, I);
      return;
    }
    if (M === ha) {
      W(h, y, I);
      return;
    }
    if (z !== 2 && O & 1 && j)
      if (z === 0)
        j.persisted && !m[Ze] ? a(m, y, I) : (j.beforeEnter(m), a(m, y, I), Ke(() => j.enter(m), k));
      else {
        const { leave: S, delayLeave: p, afterLeave: u } = j, x = () => {
          h.ctx.isUnmounted ? n(m) : a(m, y, I);
        }, D = () => {
          const U = m._isLeaving || !!m[Ze];
          m._isLeaving && m[Ze](
            !0
            /* cancelled */
          ), j.persisted && !U ? x() : S(m, () => {
            x(), u && u();
          });
        };
        p ? p(m, x, D) : D();
      }
    else
      a(m, y, I);
  }, me = (h, y, I, z = !1, k = !1) => {
    const {
      type: m,
      props: M,
      ref: j,
      children: N,
      dynamicChildren: O,
      shapeFlag: X,
      patchFlag: S,
      dirs: p,
      cacheIndex: u,
      memo: x
    } = h;
    if ((S === -2 || O && O.hasOnce) && (k = !1), j != null && (Ct(), Ps(j, null, I, h, !0), _t()), u != null && (!h.ctx || h.ctx === y) && (y.renderCache[u] = void 0), X & 256 && y.ctx.deactivate(h))
      return;
    const D = X & 1 && p, U = !zs(h);
    let pe;
    if (U && (pe = M && M.onVnodeBeforeUnmount) && pt(pe, y, h), X & 6)
      xe(h.component, I, z);
    else {
      if (X & 128) {
        h.suspense.unmount(I, z);
        return;
      }
      D && Wt(h, null, y, "beforeUnmount"), X & 64 ? h.type.remove(
        h,
        y,
        I,
        we,
        z
      ) : O && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !O.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (m !== re || S > 0 && S & 64) ? Pe(
        O,
        y,
        I,
        !1,
        !0
      ) : (m === re && S & 384 || !k && X & 16) && Pe(N, y, I), z && Le(h);
    }
    const ye = x != null && u == null;
    (U && (pe = M && M.onVnodeUnmounted) || D || ye) && Ke(() => {
      pe && pt(pe, y, h), D && Wt(h, null, y, "unmounted"), ye && (h.el = null);
    }, I);
  }, Le = (h) => {
    const { type: y, el: I, anchor: z, transition: k } = h, m = y === re;
    if (m && !k) {
      ue(I, z);
      return;
    }
    if (y === ha) {
      te(h), k && !k.persisted && k.afterLeave && k.afterLeave();
      return;
    }
    const M = m ? Hs(h) : h, j = () => {
      m ? g(I) && ue(I, z) : n(I), k && !k.persisted && k.afterLeave && k.afterLeave();
    };
    if (M && M.shapeFlag & 1 && k && !k.persisted) {
      const { leave: N, delayLeave: O } = k, X = M.el, S = () => N(X, j);
      O ? O(X, j, S) : S();
    } else
      j();
  }, ue = (h, y) => {
    let I;
    for (; h !== y; )
      I = b(h), n(h), h = I;
    n(y);
  }, xe = (h, y, I) => {
    const { bum: z, scope: k, job: m, subTree: M, um: j, m: N, a: O } = h;
    yi(N), yi(O), z && pa(z), k.stop(), m ? (m.flags |= 8, me(M, h, y, I)) : M && (M.transition = h.vnode.transition, me(M, h, y, I)), j && Ke(j, y);
    const X = () => {
      h.isUnmounted = !0;
    };
    X.flags = 16, Ke(X, y);
  }, Pe = (h, y, I, z = !1, k = !1, m = 0) => {
    for (let M = m; M < h.length; M++)
      me(h[M], y, I, z, k);
  }, Me = (h) => {
    if (h.shapeFlag & 6)
      return Me(h.component.subTree);
    if (h.shapeFlag & 128)
      return h.suspense.next();
    const y = b(h.anchor || h.el), I = y && y[Fl];
    return I ? b(I) : y;
  }, $e = (h, y, I) => {
    const z = h && y._vnode ? void 0 : h && h.component ? h.component.uid : zc();
    Nl(() => {
      h == null ? y._vnode && me(y._vnode, null, null, !0) : _(
        y._vnode || null,
        h,
        y,
        null,
        null,
        null,
        I
      ), y._vnode = h;
    }, z);
  }, we = {
    p: _,
    um: me,
    m: Ie,
    r: Le,
    mt: ve,
    mc: Y,
    pc: oe,
    pbc: H,
    n: Me,
    o: e
  };
  return {
    render: $e,
    hydrate: void 0,
    createApp: dc($e)
  };
}
function an({ type: e, props: t }, s) {
  return s === "svg" && e === "foreignObject" || s === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : s;
}
function Xt({ effect: e, job: t }, s) {
  s ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Tc(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function fr(e, t, s = !1) {
  const a = e.children, n = t.children;
  if (Z(a) && Z(n))
    for (let i = 0; i < a.length; i++) {
      const o = a[i];
      let r = n[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = n[i] = Mt(n[i]), r.el = o.el), !s && r.patchFlag !== -2 && fr(o, r)), r.type === Va && (r.patchFlag === -1 && (r = n[i] = Mt(r)), r.el = o.el), r.type === Ue && !r.el && (r.el = o.el);
    }
}
function Ic(e) {
  const t = e.slice(), s = [0];
  let a, n, i, o, r;
  const l = e.length;
  for (a = 0; a < l; a++) {
    const d = e[a];
    if (d !== 0) {
      if (n = s[s.length - 1], e[n] < d) {
        t[a] = n, s.push(a);
        continue;
      }
      for (i = 0, o = s.length - 1; i < o; )
        r = i + o >> 1, e[s[r]] < d ? i = r + 1 : o = r;
      d < e[s[i]] && (i > 0 && (t[a] = s[i - 1]), s[i] = a);
    }
  }
  for (i = s.length, o = s[i - 1]; i-- > 0; )
    s[i] = o, o = t[o];
  return s;
}
function pr(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : pr(t);
}
function yi(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function js(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return js(t.subTree);
  const s = e.suspense;
  return s && s.activeBranch ? js(s.activeBranch) : null;
}
const gr = (e) => e.__isSuspense, Ac = /* @__PURE__ */ Symbol("_deferredEnter");
function Ec(e, t) {
  t && t.pendingBranch ? Z(e) ? t.effects.push(...e) : t.effects.push(e) : zl(e);
}
const re = /* @__PURE__ */ Symbol.for("v-fgt"), Va = /* @__PURE__ */ Symbol.for("v-txt"), Ue = /* @__PURE__ */ Symbol.for("v-cmt"), ha = /* @__PURE__ */ Symbol.for("v-stc"), ls = [];
let Qe = null;
function T(e = !1) {
  ls.push(Qe = e ? null : []);
}
function hr() {
  ls.pop(), Qe = ls[ls.length - 1] || null;
}
let qs = 1;
function Ca(e, t = !1) {
  qs += e, e < 0 && Qe && t && (Qe.hasOnce = !0);
}
function mr(e) {
  return e.dynamicChildren = qs > 0 ? Qe || as : null, hr(), qs > 0 && Qe && Qe.push(e), e;
}
function A(e, t, s, a, n, i) {
  return mr(
    c(
      e,
      t,
      s,
      a,
      n,
      i,
      !0
    )
  );
}
function Ds(e, t, s, a, n) {
  return mr(
    R(
      e,
      t,
      s,
      a,
      n,
      !0
    )
  );
}
function Gs(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function ts(e, t) {
  return e.type === t.type && e.key === t.key;
}
const br = ({ key: e }) => e ?? null, ma = ({
  ref: e,
  ref_key: t,
  ref_for: s
}) => (typeof e == "number" && (e = "" + e), e != null ? Se(e) || /* @__PURE__ */ Re(e) || le(e) ? { i: ot, r: e, k: t, f: !!s } : e : null);
function c(e, t = null, s = null, a = 0, n = null, i = e === re ? 0 : 1, o = !1, r = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && br(t),
    ref: t && ma(t),
    scopeId: Vo,
    slotScopeIds: null,
    children: s,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: a,
    dynamicProps: n,
    dynamicChildren: null,
    appContext: null,
    ctx: ot
  };
  return r ? (_a(l, s), i & 128 && e.normalize(l)) : s && (l.shapeFlag |= Se(s) ? 8 : 16), qs > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Qe && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Qe.push(l), l;
}
const R = Mc;
function Mc(e, t = null, s = null, a = 0, n = null, i = !1) {
  if ((!e || e === sc) && (e = Ue), Gs(e)) {
    const r = Kt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return s && _a(r, s), qs > 0 && !i && Qe && (r.shapeFlag & 6 ? Qe[Qe.indexOf(e)] = r : Qe.push(r)), r.patchFlag = -2, r;
  }
  if (Fc(e) && (e = e.__vccOpts), t) {
    t = $c(t);
    let { class: r, style: l } = t;
    r && !Se(r) && (t.class = Q(r)), be(l) && (/* @__PURE__ */ Hn(l) && !Z(l) && (l = Ae({}, l)), t.style = Ut(l));
  }
  const o = Se(e) ? 1 : gr(e) ? 128 : Da(e) ? 64 : be(e) ? 4 : le(e) ? 2 : 0;
  return c(
    e,
    t,
    s,
    a,
    n,
    o,
    i,
    !0
  );
}
function $c(e) {
  return e ? /* @__PURE__ */ Hn(e) ? Ae({}, e) : or(e) ? Ae({}, e[wr] || e) : e : null;
}
function Kt(e, t, s = !1, a = !1) {
  const { props: n, ref: i, patchFlag: o, children: r, transition: l } = e, d = t ? Lc(n || {}, t) : n, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && br(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && i ? Z(i) ? i.concat(ma(t)) : [i, ma(t)] : ma(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: r,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== re ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: l,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Kt(e.ssContent),
    ssFallback: e.ssFallback && Kt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && a && rs(
    f,
    l.clone(f)
  ), f;
}
function je(e = " ", t = 0) {
  return R(Va, null, e, t);
}
function Oc(e, t) {
  const s = R(ha, null, e);
  return s.staticCount = t, s;
}
function G(e = "", t = !1) {
  return t ? (T(), Ds(Ue, null, e)) : R(Ue, null, e);
}
function bt(e) {
  return e == null || typeof e == "boolean" ? R(Ue) : Z(e) ? R(
    re,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Gs(e) ? Mt(e) : R(Va, null, String(e));
}
function Mt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Kt(e);
}
function _a(e, t) {
  let s = 0;
  const { shapeFlag: a } = e;
  if (t == null)
    t = null;
  else if (Z(t))
    s = 16;
  else if (typeof t == "object")
    if (a & 65) {
      const n = t.default;
      n && (n._c && (n._d = !1), _a(e, n()), n._c && (n._d = !0));
      return;
    } else {
      s = 32;
      const n = t._;
      !n && !or(t) ? t._ctx = ot : n === 3 && ot && (ot.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (le(t)) {
    if (a & 65) {
      _a(e, { default: t });
      return;
    }
    t = { default: t, _ctx: ot }, s = 32;
  } else
    t = String(t), a & 64 ? (s = 16, t = [je(t)]) : s = 8;
  e.children = t, e.shapeFlag |= s;
}
function Lc(...e) {
  const t = {};
  for (let s = 0; s < e.length; s++) {
    const a = e[s];
    for (const n in a)
      if (n === "class")
        t.class !== a.class && (t.class = Q([t.class, a.class]));
      else if (n === "style")
        t.style = Ut([t.style, a.style]);
      else if (Ma(n)) {
        const i = t[n], o = a[n];
        o && i !== o && !(Z(i) && i.includes(o)) ? t[n] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !$a(n) && (t[n] = o);
      } else n !== "" && (t[n] = a[n]);
  }
  return t;
}
function pt(e, t, s, a = null) {
  rt(e, t, 7, [
    s,
    a
  ]);
}
const Pc = /* @__PURE__ */ er();
let vr = 0;
function zc() {
  return vr;
}
function Nc(e, t, s) {
  const a = e.type, n = (t ? t.appContext : e.appContext) || Pc, i = {
    uid: vr++,
    vnode: e,
    type: a,
    parent: t,
    appContext: n,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new xo(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(n.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: lr(a, n),
    emitsOptions: tr(a, n),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ke,
    // inheritAttrs
    inheritAttrs: a.inheritAttrs,
    // state
    ctx: ke,
    data: ke,
    props: ke,
    attrs: ke,
    slots: ke,
    refs: ke,
    setupState: ke,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = fc.bind(null, i), e.ce && e.ce(i), i;
}
let Ge = null;
const xr = () => Ge || ot;
let Sa, Ws;
{
  const e = La(), t = (s, a) => {
    let n;
    return (n = e[s]) || (n = e[s] = []), n.push(a), (i) => {
      n.length > 1 ? n.forEach((o) => o(i)) : n[0](i);
    };
  };
  Sa = t(
    "__VUE_INSTANCE_SETTERS__",
    (s) => Ge = s
  ), Ws = t(
    "__VUE_SSR_SETTERS__",
    (s) => Xs = s
  );
}
const aa = (e) => {
  const t = Ge;
  return Sa(e), e.scope.on(), () => {
    e.scope.off(), Sa(t);
  };
}, ki = () => {
  Ge && Ge.scope.off(), Sa(null);
};
function yr(e) {
  return e.vnode.shapeFlag & 4;
}
let Xs = !1;
function jc(e, t = !1, s = !1) {
  t && Ws(t);
  const { props: a, children: n } = e.vnode, i = yr(e);
  vc(e, a, i, t), wc(e, n, s || t);
  const o = i ? Dc(e, t) : void 0;
  return t && Ws(!1), o;
}
function Dc(e, t) {
  const s = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ac);
  const { setup: a } = s;
  if (a) {
    Ct();
    const n = e.setupContext = a.length > 1 ? Rc(e) : null, i = aa(e), o = ta(
      a,
      e,
      0,
      [
        e.props,
        n
      ]
    ), r = uo(o);
    if (_t(), i(), (r || e.sp) && !zs(e) && Yo(e), r) {
      if (o.then(ki, ki), t)
        return o.then((l) => {
          Ws(!0);
          try {
            wi(e, l, t);
          } finally {
            Ws(!1);
          }
        }).catch((l) => {
          Na(l, e, 0, void 0, !0), e.ssrRender = (d, f) => f("<!---->");
        });
      e.asyncDep = o;
    } else
      wi(e, o);
  } else
    kr(e);
}
function wi(e, t, s) {
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : be(t) && (e.setupState = No(t)), kr(e);
}
function kr(e, t, s) {
  const a = e.type;
  e.render || (e.render = a.render || yt);
  {
    const n = aa(e);
    Ct();
    try {
      nc(e);
    } finally {
      _t(), n();
    }
  }
}
const wr = /* @__PURE__ */ Symbol(), Bc = {
  get(e, t) {
    return Be(e, "get", ""), t === wr ? e : e[t];
  }
};
function Rc(e) {
  const t = (s) => {
    e.exposed = s || {};
  };
  return {
    attrs: new Proxy(e.attrs, Bc),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ha(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(No(Sl(e.exposed)), {
    get(t, s) {
      if (s in t)
        return t[s];
      if (s in Ns)
        return Ns[s](e);
    },
    has(t, s) {
      return s in t || s in Ns;
    }
  })) : e.proxy;
}
function Fc(e) {
  return le(e) && "__vccOpts" in e;
}
const J = (e, t) => /* @__PURE__ */ Ml(e, t, Xs);
function Uc(e, t, s) {
  try {
    Ca(-1);
    const a = arguments.length;
    return a === 2 ? be(t) && !Z(t) ? Gs(t) ? R(e, null, [t]) : R(e, t) : R(e, null, t) : (a > 3 ? s = Array.prototype.slice.call(arguments, 2) : a === 3 && Gs(s) && (s = [s]), R(e, t, s));
  } finally {
    Ca(1);
  }
}
const Vc = "3.5.47";
let Tn;
const Ci = typeof window < "u" && window.trustedTypes;
if (Ci)
  try {
    Tn = /* @__PURE__ */ Ci.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Cr = Tn ? (e) => Tn.createHTML(e) : (e) => e, Hc = "http://www.w3.org/2000/svg", Kc = "http://www.w3.org/1998/Math/MathML", At = typeof document < "u" ? document : null, _i = At && /* @__PURE__ */ At.createElement("template"), qc = {
  insert: (e, t, s) => {
    t.insertBefore(e, s || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, s, a) => {
    const n = t === "svg" ? At.createElementNS(Hc, e) : t === "mathml" ? At.createElementNS(Kc, e) : s ? At.createElement(e, { is: s }) : At.createElement(e);
    return e === "select" && a && a.multiple != null && n.setAttribute("multiple", a.multiple), n;
  },
  createText: (e) => At.createTextNode(e),
  createComment: (e) => At.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => At.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, s, a, n, i) {
    const o = s ? s.previousSibling : t.lastChild;
    if (n && (n === i || n.nextSibling))
      for (; t.insertBefore(n.cloneNode(!0), s), !(n === i || !(n = n.nextSibling)); )
        ;
    else {
      _i.innerHTML = Cr(
        a === "svg" ? `<svg>${e}</svg>` : a === "mathml" ? `<math>${e}</math>` : e
      );
      const r = _i.content;
      if (a === "svg" || a === "mathml") {
        const l = r.firstChild;
        for (; l.firstChild; )
          r.appendChild(l.firstChild);
        r.removeChild(l);
      }
      t.insertBefore(r, s);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      s ? s.previousSibling : t.lastChild
    ];
  }
}, jt = "transition", _s = "animation", Ys = /* @__PURE__ */ Symbol("_vtc"), _r = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Gc = /* @__PURE__ */ Ae(
  {},
  qo,
  _r
), Wc = (e) => (e.displayName = "Transition", e.props = Gc, e), Si = /* @__PURE__ */ Wc(
  (e, { slots: t }) => Uc(Hl, Xc(e), t)
), Yt = (e, t = []) => {
  Z(e) ? e.forEach((s) => s(...t)) : e && e(...t);
}, Ti = (e) => e ? Z(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Xc(e) {
  const t = {};
  for (const L in e)
    L in _r || (t[L] = e[L]);
  if (e.css === !1)
    return t;
  const {
    name: s = "v",
    type: a,
    duration: n,
    enterFromClass: i = `${s}-enter-from`,
    enterActiveClass: o = `${s}-enter-active`,
    enterToClass: r = `${s}-enter-to`,
    appearFromClass: l = i,
    appearActiveClass: d = o,
    appearToClass: f = r,
    leaveFromClass: g = `${s}-leave-from`,
    leaveActiveClass: b = `${s}-leave-active`,
    leaveToClass: E = `${s}-leave-to`
  } = e, C = Yc(n), _ = C && C[0], v = C && C[1], {
    onBeforeEnter: P,
    onEnter: q,
    onEnterCancelled: W,
    onLeave: te,
    onLeaveCancelled: B,
    onBeforeAppear: K = P,
    onAppear: ae = q,
    onAppearCancelled: Y = W
  } = t, ie = (L, ce, ve, de) => {
    L._enterResolve = void 0, L._enterCancelled = de, Jt(L, ce ? f : r), Jt(L, ce ? d : o), ve && ve();
  }, H = (L, ce) => {
    L._leaveResolve = void 0, L._isLeaving = !1, Jt(L, g), Jt(L, E), Jt(L, b), ce && ce();
  }, fe = (L) => (ce, ve) => {
    const de = L ? ae : q, se = () => {
      ce._enterResolve === se && ie(ce, L, ve);
    };
    ce._enterResolve = se, Yt(de, [ce, se]), Ii(() => {
      Jt(ce, L ? l : i), ce._enterResolve === se && (It(ce, L ? f : r), Ti(de) || Ai(ce, a, _, se));
    });
  };
  return Ae(t, {
    onBeforeEnter(L) {
      Yt(P, [L]), It(L, i), It(L, o);
    },
    onBeforeAppear(L) {
      Yt(K, [L]), It(L, l), It(L, d);
    },
    onEnter: fe(!1),
    onAppear: fe(!0),
    onLeave(L, ce) {
      L._isLeaving = !0;
      const ve = () => {
        L._leaveResolve === ve && H(L, ce);
      };
      L._leaveResolve = ve, It(L, g), L._enterCancelled ? (It(L, b), $i(L)) : ($i(L), It(L, b)), Ii(() => {
        L._leaveResolve === ve && (Jt(L, g), It(L, E), Ti(te) || Ai(L, a, v, ve));
      }), Yt(te, [L, ve]);
    },
    onEnterCancelled(L) {
      ie(L, !1, void 0, !0), Yt(W, [L]);
    },
    onAppearCancelled(L) {
      ie(L, !0, void 0, !0), Yt(Y, [L]);
    },
    onLeaveCancelled(L) {
      H(L), Yt(B, [L]);
    }
  });
}
function Yc(e) {
  if (e == null)
    return null;
  if (be(e))
    return [nn(e.enter), nn(e.leave)];
  {
    const t = nn(e);
    return [t, t];
  }
}
function nn(e) {
  return Jr(e);
}
function It(e, t) {
  t.split(/\s+/).forEach((s) => s && e.classList.add(s)), (e[Ys] || (e[Ys] = /* @__PURE__ */ new Set())).add(t);
}
function Jt(e, t) {
  t.split(/\s+/).forEach((a) => a && e.classList.remove(a));
  const s = e[Ys];
  s && (s.delete(t), s.size || (e[Ys] = void 0));
}
function Ii(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Jc = 0;
function Ai(e, t, s, a) {
  const n = e._endId = ++Jc, i = () => {
    n === e._endId && a();
  };
  if (s != null)
    return setTimeout(i, s);
  const { type: o, timeout: r, propCount: l } = Zc(e, t);
  if (!o)
    return a();
  const d = o + "end";
  let f = 0;
  const g = () => {
    e.removeEventListener(d, b), i();
  }, b = (E) => {
    E.target === e && ++f >= l && g();
  };
  setTimeout(() => {
    f < l && g();
  }, r + 1), e.addEventListener(d, b);
}
function Zc(e, t) {
  const s = window.getComputedStyle(e), a = (C) => (s[C] || "").split(", "), n = a(`${jt}Delay`), i = a(`${jt}Duration`), o = Ei(n, i), r = a(`${_s}Delay`), l = a(`${_s}Duration`), d = Ei(r, l);
  let f = null, g = 0, b = 0;
  t === jt ? o > 0 && (f = jt, g = o, b = i.length) : t === _s ? d > 0 && (f = _s, g = d, b = l.length) : (g = Math.max(o, d), f = g > 0 ? o > d ? jt : _s : null, b = f ? f === jt ? i.length : l.length : 0);
  const E = f === jt && /\b(?:transform|all)(?:,|$)/.test(
    a(`${jt}Property`).toString()
  );
  return {
    type: f,
    timeout: g,
    propCount: b,
    hasTransform: E
  };
}
function Ei(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((s, a) => Mi(s) + Mi(e[a])));
}
function Mi(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function $i(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Qc(e, t, s) {
  const a = e[Ys];
  a && (t = (t ? [t, ...a] : [...a]).join(" ")), t == null ? e.removeAttribute("class") : s ? e.setAttribute("class", t) : e.className = t;
}
const Ta = /* @__PURE__ */ Symbol("_vod"), Sr = /* @__PURE__ */ Symbol("_vsh"), on = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: s }) {
    e[Ta] = e.style.display === "none" ? "" : e.style.display, s && t ? s.beforeEnter(e) : Ss(e, t);
  },
  mounted(e, { value: t }, { transition: s }) {
    s && t && s.enter(e);
  },
  updated(e, { value: t, oldValue: s }, { transition: a }) {
    !t != !s && (a ? t ? (a.beforeEnter(e), Ss(e, !0), a.enter(e)) : a.leave(e, () => {
      Ss(e, !1);
    }) : Ss(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ss(e, t);
  }
};
function Ss(e, t) {
  e.style.display = t ? e[Ta] : "none", e[Sr] = !t;
}
const ed = /* @__PURE__ */ Symbol(""), td = /(?:^|;)\s*display\s*:/;
function sd(e, t, s) {
  const a = e.style, n = Se(s);
  let i = !1;
  if (s && !n) {
    if (t)
      if (Se(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          s[r] == null && Ms(a, r, "");
        }
      else
        for (const o in t)
          s[o] == null && Ms(a, o, "");
    for (const o in s) {
      o === "display" && (i = !0);
      const r = s[o];
      r != null ? nd(
        e,
        o,
        !Se(t) && t ? t[o] : void 0,
        r
      ) || Ms(a, o, r) : Ms(a, o, "");
    }
  } else if (n) {
    if (t !== s) {
      const o = a[ed];
      o && (s += ";" + o), a.cssText = s, i = td.test(s);
    }
  } else t && e.removeAttribute("style");
  Ta in e && ((!n || t !== s) && (e[Ta] = i ? a.display : ""), e[Sr] && (a.display = "none"));
}
const da = /\s*!important$/;
function Ms(e, t, s) {
  if (Z(s))
    s.forEach((a) => Ms(e, t, a));
  else if (s == null && (s = ""), t.startsWith("--"))
    da.test(s) ? e.setProperty(t, s.replace(da, ""), "important") : e.setProperty(t, s);
  else {
    const a = ad(e, t);
    da.test(s) ? e.setProperty(
      Gt(a),
      s.replace(da, ""),
      "important"
    ) : e[a] = s;
  }
}
const Oi = ["Webkit", "Moz", "ms"], rn = {};
function ad(e, t) {
  const s = rn[t];
  if (s)
    return s;
  let a = dt(t);
  if (a !== "filter" && a in e)
    return rn[t] = a;
  a = go(a);
  for (let n = 0; n < Oi.length; n++) {
    const i = Oi[n] + a;
    if (i in e)
      return rn[t] = i;
  }
  return t;
}
function nd(e, t, s, a) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Se(a) && s === a;
}
const Li = "http://www.w3.org/1999/xlink";
function Pi(e, t, s, a, n, i = al(t)) {
  a && t.startsWith("xlink:") ? s == null ? e.removeAttributeNS(Li, t.slice(6, t.length)) : e.setAttributeNS(Li, t, s) : s == null || i && !mo(s) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : wt(s) ? String(s) : s
  );
}
function zi(e, t, s, a, n) {
  if (t === "innerHTML" || t === "textContent") {
    s != null && (e[t] = t === "innerHTML" ? Cr(s) : s);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const r = i === "OPTION" ? e.getAttribute("value") || "" : e.value, l = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(s);
    (r !== l || !("_value" in e)) && (e.value = l), s == null && e.removeAttribute(t), e._value = s;
    return;
  }
  let o = !1;
  if (s === "" || s == null) {
    const r = typeof e[t];
    r === "boolean" ? s = mo(s) : s == null && r === "string" ? (s = "", o = !0) : r === "number" && (s = 0, o = !0);
  }
  try {
    e[t] = s;
  } catch {
  }
  o && e.removeAttribute(n || t);
}
function Rt(e, t, s, a) {
  e.addEventListener(t, s, a);
}
function id(e, t, s, a) {
  e.removeEventListener(t, s, a);
}
const Ni = /* @__PURE__ */ Symbol("_vei");
function od(e, t, s, a, n = null) {
  const i = e[Ni] || (e[Ni] = {}), o = i[t];
  if (a && o)
    o.value = a;
  else {
    const [r, l] = cd(t);
    if (a) {
      const d = i[t] = fd(
        a,
        n
      );
      Rt(e, r, d, l);
    } else o && (id(e, r, o, l), i[t] = void 0);
  }
}
const rd = /(Once|Passive|Capture)$/, ld = /^on:?(?:Once|Passive|Capture)$/;
function cd(e) {
  let t, s;
  for (; (s = e.match(rd)) && !ld.test(e); )
    t || (t = {}), e = e.slice(0, e.length - s[1].length), t[s[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Gt(e.slice(2)), t];
}
let ln = 0;
const dd = /* @__PURE__ */ Promise.resolve(), ud = () => ln || (dd.then(() => ln = 0), ln = Date.now());
function fd(e, t) {
  const s = (a) => {
    if (!a._vts)
      a._vts = Date.now();
    else if (a._vts <= s.attached)
      return;
    const n = s.value;
    if (Z(n)) {
      const i = a.stopImmediatePropagation;
      a.stopImmediatePropagation = () => {
        i.call(a), a._stopped = !0;
      };
      const o = n.slice(), r = [a];
      for (let l = 0; l < o.length && !a._stopped; l++) {
        const d = o[l];
        d && rt(
          d,
          t,
          5,
          r
        );
      }
    } else
      rt(
        n,
        t,
        5,
        [a]
      );
  };
  return s.value = e, s.attached = ud(), s;
}
const ji = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, pd = (e, t, s, a, n, i) => {
  const o = n === "svg";
  t === "class" ? Qc(e, a, o) : t === "style" ? sd(e, s, a) : Ma(t) ? $a(t) || od(e, t, s, a, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : gd(e, t, a, o)) ? (zi(e, t, a), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Pi(e, t, a, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (hd(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Se(a))) ? zi(e, dt(t), a, i, t) : (t === "true-value" ? e._trueValue = a : t === "false-value" && (e._falseValue = a), Pi(e, t, a, o));
};
function gd(e, t, s, a) {
  if (a)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ji(t) && le(s));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const n = e.tagName;
    if (n === "IMG" || n === "VIDEO" || n === "CANVAS" || n === "SOURCE")
      return !1;
  }
  return ji(t) && Se(s) ? !1 : t in e;
}
function hd(e, t) {
  const s = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!s)
    return !1;
  const a = dt(t);
  return Array.isArray(s) ? s.some((n) => dt(n) === a) : Object.keys(s).some((n) => dt(n) === a);
}
const ms = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Z(t) ? (s) => pa(t, s) : t;
};
function md(e) {
  e.target.composing = !0;
}
function Di(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const xt = /* @__PURE__ */ Symbol("_assign"), ua = /* @__PURE__ */ Symbol("_initialValue");
function cn(e, t, s) {
  return t && (e = e.trim()), s && (e = ea(e)), e;
}
const Dt = {
  created(e, { modifiers: { lazy: t, trim: s, number: a } }, n) {
    e.parentNode && (e.type === "text" ? e[ua] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ua] = e.defaultValue.replace(/\r\n?/g, `
`))), e[xt] = ms(n);
    const i = a || n.props && n.props.type === "number";
    Rt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[xt](cn(e.value, s, i));
    }), (s || i) && Rt(e, "change", () => {
      e.value = cn(e.value, s, i);
    }), t || (Rt(e, "compositionstart", md), Rt(e, "compositionend", Di), Rt(e, "change", Di));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: s, number: a } }) {
    const n = t ?? "", i = e[ua];
    delete e[ua], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[xt](cn(e.value, s, a)) : e.value = n;
  },
  beforeUpdate(e, { value: t, oldValue: s, modifiers: { lazy: a, trim: n, number: i } }, o) {
    if (e[xt] = ms(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? ea(e.value) : e.value, l = t ?? "";
    if (r === l)
      return;
    const d = e.getRootNode();
    (d instanceof Document || d instanceof ShadowRoot) && d.activeElement === e && e.type !== "range" && (a && t === s || n && e.value.trim() === l) || (e.value = l);
  }
}, bd = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, s) {
    e[xt] = ms(s), Rt(e, "change", () => {
      const a = e._modelValue, n = Js(e), i = e.checked, o = e[xt];
      if (Z(a)) {
        const r = jn(a, n), l = r !== -1;
        if (i && !l)
          o(a.concat(n));
        else if (!i && l) {
          const d = [...a];
          d.splice(r, 1), o(d);
        }
      } else if (Lt(a)) {
        const r = new Set(a);
        i ? r.add(n) : r.delete(n), o(r);
      } else
        o(Tr(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Bi,
  beforeUpdate(e, t, s) {
    e[xt] = ms(s), Bi(e, t, s);
  }
};
function Bi(e, { value: t, oldValue: s }, a) {
  e._modelValue = t;
  let n;
  if (Z(t))
    n = jn(t, a.props.value) > -1;
  else if (Lt(t))
    n = t.has(a.props.value);
  else {
    if (t === s) return;
    n = Pt(t, Tr(e, !0));
  }
  e.checked !== n && (e.checked = n);
}
const Ts = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: s } }, a) {
    e._modelValue = t, Rt(e, "change", () => {
      const n = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => s ? ea(Js(l)) : Js(l)
      ), i = e.multiple, o = i ? Lt(e._modelValue) ? new Set(n) : n : n[0], r = e._pendingValue = [
        i,
        i ? Z(o) ? n.slice() : n : o
      ];
      try {
        e[xt](o);
      } finally {
        Do(() => {
          e._pendingValue === r && (e._pendingValue = void 0);
        });
      }
    }), e[xt] = ms(a);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: s } }) {
    Ri(e, t, s);
  },
  beforeUpdate(e, { value: t }, s) {
    e._modelValue = t, e[xt] = ms(s);
  },
  updated(e, { value: t, modifiers: { number: s } }) {
    const a = e._pendingValue;
    e._pendingValue = void 0, (!a || a[0] !== e.multiple || !vd(t, a[1], a[0])) && Ri(e, t, s);
  }
};
function vd(e, t, s) {
  if (!s || Z(e)) return Pt(e, t);
  if (Lt(e)) {
    if (e.size !== t.length) return !1;
    for (const a of t)
      if (!e.has(a)) return !1;
    return !0;
  }
  return !1;
}
function Ri(e, t, s = !1) {
  const a = e.multiple, n = Z(t);
  if (!(a && !n && !Lt(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const r = e.options[i], l = Js(r);
      if (a)
        if (n) {
          const d = typeof l;
          d === "string" || d === "number" ? r.selected = t.some((f) => String(f) === String(l)) : r.selected = jn(t, l) > -1;
        } else
          r.selected = t.has(l) || s && typeof l == "string" && t.has(ea(l));
      else if (Pt(Js(r), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !a && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function Js(e) {
  return "_value" in e ? e._value : e.value;
}
function Tr(e, t) {
  const s = t ? "_trueValue" : "_falseValue";
  return s in e ? e[s] : t;
}
const xd = ["ctrl", "shift", "alt", "meta"], yd = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => xd.some((s) => e[`${s}Key`] && !t.includes(s))
}, ct = (e, t) => {
  if (!e) return e;
  const s = e._withMods || (e._withMods = {}), a = t.join(".");
  return s[a] || (s[a] = ((n, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = yd[t[o]];
      if (r && r(n, t)) return;
    }
    return e(n, ...i);
  }));
}, kd = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, wd = (e, t) => {
  const s = e._withKeys || (e._withKeys = {}), a = t.join("."), n = s[a];
  if (n) return n;
  const i = t.some((o) => o === "left" || o === "right");
  return s[a] = ((o) => {
    if (!("key" in o))
      return i ? e(o) : void 0;
    const r = Gt(o.key);
    if (t.some(
      (l) => l === r || kd[l] === r
    ))
      return e(o);
  });
}, Cd = /* @__PURE__ */ Ae({ patchProp: pd }, qc);
let Fi;
function _d() {
  return Fi || (Fi = _c(Cd));
}
const Sd = ((...e) => {
  const t = _d().createApp(...e), { mount: s } = t;
  return t.mount = (a) => {
    const n = Id(a);
    if (!n) return;
    const i = t._component;
    !le(i) && !i.render && !i.template && (i.template = n.innerHTML), n.nodeType === 1 && (n.textContent = "");
    const o = s(n, !1, Td(n));
    return n instanceof Element && (n.removeAttribute("v-cloak"), n.setAttribute("data-v-app", "")), o;
  }, t;
});
function Td(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Id(e) {
  return Se(e) ? document.querySelector(e) : e;
}
const Ad = ["innerHTML"], Ed = /* @__PURE__ */ sa({
  __name: "BsaIcon",
  props: {
    name: {},
    size: {}
  },
  setup(e) {
    const t = e, s = {
      stamp: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><rect x="7" y="7" width="10" height="10" rx="1" stroke-dasharray="2 1.5"/><circle cx="10.2" cy="10.2" r="1.2"/><path d="M8 15.4 10.8 12.6l2 2 1.4-1.4 1.8 2.2"/>',
      book: '<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v17H7a2.5 2.5 0 0 0-2.5 2.5V5.5z"/><path d="M4.5 18.5A2.5 2.5 0 0 1 7 16h12.5"/><path d="M9.5 7.5h6M9.5 11h4"/>',
      chart: '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="6" rx="0.8"/><rect x="10.5" y="8" width="3" height="10" rx="0.8"/><rect x="15" y="5" width="3" height="13" rx="0.8"/>',
      palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-1 1.4-2.2-.6-1.3.2-2.3 1.6-2.3h1.5a4 4 0 0 0 4-4C20.5 7.3 16.7 3.5 12 3.5z"/><circle cx="8" cy="9.5" r="1.1"/><circle cx="12" cy="7.5" r="1.1"/><circle cx="16" cy="9.5" r="1.1"/>',
      scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M7 12h10"/>',
      eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
      "eye-off": '<path d="M4 4l16 16"/><path d="M9.6 5.8A8.6 8.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a15.8 15.8 0 0 1-3.3 3.9"/><path d="M6.3 8.1A15.9 15.9 0 0 0 2.5 12S6 18.5 12 18.5a8.5 8.5 0 0 0 3.2-.6"/>',
      lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
      unlock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.6"/>',
      user: '<circle cx="12" cy="8" r="3.5"/><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/>',
      users: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19.5c0-3 2.4-5 5.5-5s5.5 2 5.5 5"/><path d="M16 5.6a3 3 0 0 1 0 4.8"/><path d="M17 14.8c2.3.5 3.9 2.3 3.9 4.7"/>',
      search: '<circle cx="11" cy="11" r="6.8"/><path d="M20.5 20.5l-4.2-4.2"/>',
      close: '<path d="M6 6l12 12M18 6 6 18"/>',
      "chevron-left": '<path d="M15 6l-6 6 6 6"/>',
      "chevron-right": '<path d="M9 6l6 6-6 6"/>',
      "chevron-down": '<path d="M6 9l6 6 6-6"/>',
      maximize: '<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>',
      minimize: '<path d="M9 4v4a1 1 0 0 1-1 1H4M20 9h-4a1 1 0 0 1-1-1V4M15 20v-4a1 1 0 0 1 1-1h4M4 15h4a1 1 0 0 1 1 1v4"/>',
      "book-open": '<path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h5.5a2.5 2.5 0 0 1 1.5.5A2.5 2.5 0 0 1 13.5 3H19a2.5 2.5 0 0 1 2.5 2.5V19a1.5 1.5 0 0 1-1.5 1.5h-6.5A2.5 2.5 0 0 0 12 21a2.5 2.5 0 0 0-1.5-.5H4A1.5 1.5 0 0 1 2.5 19V5.5z"/><path d="M12 3.5V21"/>',
      grid9: '<rect x="3.5" y="3.5" width="4.5" height="4.5" rx="0.8"/><rect x="9.75" y="3.5" width="4.5" height="4.5" rx="0.8"/><rect x="16" y="3.5" width="4.5" height="4.5" rx="0.8"/><rect x="3.5" y="9.75" width="4.5" height="4.5" rx="0.8"/><rect x="9.75" y="9.75" width="4.5" height="4.5" rx="0.8"/><rect x="16" y="9.75" width="4.5" height="4.5" rx="0.8"/><rect x="3.5" y="16" width="4.5" height="4.5" rx="0.8"/><rect x="9.75" y="16" width="4.5" height="4.5" rx="0.8"/><rect x="16" y="16" width="4.5" height="4.5" rx="0.8"/>',
      grid24: '<rect x="3" y="3" width="3.5" height="3.5" rx="0.6"/><rect x="8.2" y="3" width="3.5" height="3.5" rx="0.6"/><rect x="13.3" y="3" width="3.5" height="3.5" rx="0.6"/><rect x="18.5" y="3" width="3.5" height="3.5" rx="0.6"/><rect x="3" y="8.2" width="3.5" height="3.5" rx="0.6"/><rect x="8.2" y="8.2" width="3.5" height="3.5" rx="0.6"/><rect x="13.3" y="8.2" width="3.5" height="3.5" rx="0.6"/><rect x="18.5" y="8.2" width="3.5" height="3.5" rx="0.6"/><rect x="3" y="13.3" width="3.5" height="3.5" rx="0.6"/><rect x="8.2" y="13.3" width="3.5" height="3.5" rx="0.6"/><rect x="13.3" y="13.3" width="3.5" height="3.5" rx="0.6"/><rect x="18.5" y="13.3" width="3.5" height="3.5" rx="0.6"/><rect x="3" y="18.5" width="3.5" height="3.5" rx="0.6"/><rect x="8.2" y="18.5" width="3.5" height="3.5" rx="0.6"/><rect x="13.3" y="18.5" width="3.5" height="3.5" rx="0.6"/><rect x="18.5" y="18.5" width="3.5" height="3.5" rx="0.6"/>',
      flip: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
      crown: '<path d="M4 18h16l-1.5-10-4.2 4L12 6l-2.3 6-4.2-4L4 18z"/>',
      download: '<path d="M12 4v11"/><path d="M8 11l4 4 4-4"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
      upload: '<path d="M12 15V4"/><path d="M8 8l4-4 4 4"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
      "send-studio": '<path d="M13 4.5H5.2A1.7 1.7 0 0 0 3.5 6.2v8.6a1.7 1.7 0 0 0 1.7 1.7h13.6a1.7 1.7 0 0 0 1.7-1.7V11"/><path d="M8.5 20h7M12 16.5V20"/><path d="M18.5 3.5v5M16 6h5"/>',
      brush: '<path d="M18.5 3.5a2.1 2.1 0 0 1 2.1 2.1c0 .6-.2 1.1-.6 1.5L11 16.1l-3.6.9.9-3.6L17 4.1c.4-.4.9-.6 1.5-.6z"/><path d="M5.5 19.5c1.5 0 2.5-.8 2.5-2.1 0-.9-.7-1.6-1.6-1.6-.9 0-1.6.7-1.6 1.6 0 .9-.6 1.5-1.3 1.6.5.3 1.2.5 2 .5z"/>',
      copy: '<rect x="8" y="8" width="11" height="12" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v10A1.5 1.5 0 0 0 5.5 17H8"/>',
      sparkles: '<path d="M12 3.5c.6 3.6 1.7 4.7 5.3 5.3-3.6.6-4.7 1.7-5.3 5.3-.6-3.6-1.7-4.7-5.3-5.3 3.6-.6 4.7-1.7 5.3-5.3z"/><path d="M18.5 14c.3 1.5.7 1.9 2.2 2.2-1.5.3-1.9.7-2.2 2.2-.3-1.5-.7-1.9-2.2-2.2 1.5-.3 1.9-.7 2.2-2.2z"/>',
      trash: '<path d="M4.5 6.5h15M9.5 6.5v-2h5v2M6.8 6.5l.8 13h8.8l.8-13"/>',
      gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/><path d="M12 8.5v12"/><path d="M12 8.5H8.5a2 2 0 1 1 0-4C10.8 4.5 12 8.5 12 8.5z"/><path d="M12 8.5h3.5a2 2 0 1 0 0-4C13.2 4.5 12 8.5 12 8.5z"/>',
      check: '<path d="M5 12.5 10 17.5 19 7"/>',
      sort: '<path d="M8 5v14M8 5 5 8M8 5l3 3M16 19V5M16 19l-3-3M16 19l3-3"/>',
      image: '<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17.5 10 12l4 4 3-3 3.5 3.5"/>'
    }, a = J(() => s[t.name] ?? ""), n = J(() => t.size ? typeof t.size == "number" ? `${t.size}px` : t.size : "1em");
    return (i, o) => (T(), A("svg", {
      class: "bsa-icon",
      style: Ut({ width: n.value, height: n.value }),
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      innerHTML: a.value
    }, null, 12, Ad));
  }
}), na = (e, t) => {
  const s = e.__vccOpts || e;
  for (const [a, n] of t)
    s[a] = n;
  return s;
}, V = /* @__PURE__ */ na(Ed, [["__scopeId", "data-v-124e2600"]]), Ui = /* @__PURE__ */ new Set(["sillytavern system", "system", "assistant"]);
function Ir() {
  const e = Nt();
  if (!e || !(!!((e.getCurrentChatId?.() ?? e.chatId ?? "") || "") || e.characterId !== void 0 && e.characterId !== null && String(e.characterId) !== "" || !!e.groupId)) return "";
  const a = typeof e.name2 == "string" ? e.name2.trim() : "";
  if (a && !Ui.has(a.toLowerCase()))
    return a;
  if (Array.isArray(e.chat))
    for (let n = e.chat.length - 1; n >= 0; n--) {
      const i = e.chat[n];
      if (!i || i.is_user || i.is_system) continue;
      const o = typeof i.name == "string" ? i.name.trim() : "";
      if (o && !Ui.has(o.toLowerCase())) return o;
    }
  return "";
}
function Nt() {
  try {
    return globalThis.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function Te(e) {
  if (!e || typeof e != "string") return "";
  let t = e.trim();
  t = t.replace(/^https?:\/\/[^/]+/i, ""), t = t.replace(/[?#].*$/, "");
  try {
    t = decodeURIComponent(t);
  } catch {
  }
  return t = t.replace(/^\/+/, ""), t;
}
function Xe(e) {
  const t = Te(e);
  return t ? "/" + t.split("/").filter(Boolean).map((s) => encodeURIComponent(s)).join("/") : "";
}
function Md(e) {
  const t = new TextEncoder().encode(e);
  let s = "";
  const a = 32768;
  for (let n = 0; n < t.length; n += a)
    s += String.fromCharCode(...t.subarray(n, n + a));
  return btoa(s);
}
async function $d(e, t) {
  const s = Nt();
  if (!s?.getRequestHeaders) return !1;
  try {
    const a = JSON.stringify(t);
    return (await fetch("/api/files/upload", {
      method: "POST",
      headers: s.getRequestHeaders(),
      body: JSON.stringify({
        name: e,
        data: Md(a)
      })
    })).ok;
  } catch (a) {
    return console.warn("[特典集邮册] 保存独立数据文件失败", a), !1;
  }
}
async function Od(e, t = 6e3) {
  const s = new AbortController(), a = setTimeout(() => s.abort(), t);
  try {
    const n = await fetch(`/user/files/${encodeURIComponent(e)}?t=${Date.now()}`, {
      cache: "no-store",
      signal: s.signal
    });
    return n.ok ? await n.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(a);
  }
}
async function Ia(e, t) {
  const s = Nt();
  if (!s?.getRequestHeaders) throw new Error("SillyTavern 上下文不可用");
  const a = await fetch(e, {
    method: "POST",
    headers: s.getRequestHeaders(),
    body: JSON.stringify(t)
  });
  if (!a.ok) throw new Error(`ST 接口失败 (${a.status})`);
  return await a.json();
}
async function Gn() {
  const e = await Ia("/api/images/folders", {});
  return Array.isArray(e) ? e.filter((t) => typeof t == "string") : [];
}
async function Wn(e, t = "desc") {
  const s = await Ia("/api/images/list", {
    folder: e,
    sortField: "date",
    sortOrder: t
  });
  return Array.isArray(s) ? s.filter((a) => typeof a == "string") : [];
}
function it(e) {
  if (typeof e == "number" && Number.isFinite(e))
    return e > 9466848e5 && e < 41024448e5 ? e : e > 946684800 && e < 4102444800 ? e * 1e3 : null;
  if (typeof e != "string") return null;
  const t = e.trim();
  if (!t) return null;
  if (/^\d{10,13}$/.test(t)) {
    const o = Number(t);
    if (o > 9466848e5 && o < 41024448e5) return o;
    if (o > 946684800 && o < 4102444800) return o * 1e3;
  }
  const s = t.match(/(\d{4})[./年-](\d{1,2})[./月-](\d{1,2})/);
  if (s) {
    const o = Number(s[1]), r = Number(s[2]), l = Number(s[3]);
    if (o >= 2e3 && o <= 2100 && r >= 1 && r <= 12 && l >= 1 && l <= 31) {
      const d = new Date(o, r - 1, l).getTime();
      if (Number.isFinite(d) && d > 9466848e5) return d;
    }
  }
  const a = t.match(/(?:^|[^\d])(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:[^\d]|$)/);
  if (a) {
    const o = new Date(Number(a[1]), Number(a[2]) - 1, Number(a[3])).getTime();
    if (Number.isFinite(o) && o > 9466848e5) return o;
  }
  const n = t.replace(/\b(\d{1,2})(st|nd|rd|th)\b/gi, "$1").replace(/@(\d{1,2})h\s*(\d{1,2})m(?:\s*(\d{1,2})s)?(?:\s*\d+ms)?/i, " $1:$2:$3").replace(/(\d)(am|pm)\b/i, "$1 $2"), i = Date.parse(n);
  return Number.isFinite(i) && i > 9466848e5 && i < 41024448e5 ? i : null;
}
function Ld(e, t) {
  if (!Array.isArray(e?.characters) || !t) return [];
  const s = t.trim().toLowerCase(), a = [], n = [];
  for (const i of e.characters) {
    if (!i) continue;
    const o = (i.name || "").trim().toLowerCase(), r = (i.data?.name || "").trim().toLowerCase(), l = (i.avatar || "").replace(/\.png$/i, "").trim().toLowerCase();
    o === s || r === s || l === s ? a.push(i) : (o && (o.startsWith(s) || s.startsWith(o)) || l && (l.startsWith(s) || s.startsWith(l))) && n.push(i);
  }
  return a.length ? a : n;
}
async function Pd(e, t = []) {
  const s = e.trim();
  if (!s) return { timestamp: null, sourceLabel: "" };
  const a = [], n = Nt(), i = Ir(), o = i && i.toLowerCase() === s.toLowerCase();
  if (o) {
    const b = it(n?.chatMetadata?.create_date);
    b && a.push(b);
  }
  if (Array.isArray(n?.chat))
    for (let b = 0; b < Math.min(n.chat.length, o ? 12 : 40); b++) {
      const E = n.chat[b];
      if (!E || !o && (E.name || "").trim().toLowerCase() !== s.toLowerCase()) continue;
      const C = it(E.send_date);
      if (C) {
        a.push(C);
        break;
      }
    }
  const r = Ld(n, s), l = /* @__PURE__ */ new Set();
  for (const b of r)
    b.avatar && l.add(b.avatar);
  l.size || l.add(`${s}.png`);
  for (const b of l)
    try {
      const E = await Ia("/api/characters/chats", {
        avatar_url: b,
        simple: !0
      });
      if (!Array.isArray(E) || !E.length) continue;
      let C = !1;
      for (const _ of E) {
        const v = typeof _ == "string" ? _ : _ && typeof _ == "object" ? String(_.file_name ?? _.file_id ?? "") : "", P = it(v);
        P ? a.push(P) : v && (C = !0);
      }
      if (C)
        try {
          const _ = await Ia("/api/characters/chats", {
            avatar_url: b,
            metadata: !0
          });
          if (Array.isArray(_))
            for (const v of _) {
              if (!v || typeof v != "object") continue;
              const P = v, q = [
                it(P.chat_metadata?.create_date),
                it(P.file_name),
                it(P.file_id),
                it(P.last_mes)
              ].filter((W) => W !== null);
              q.length && a.push(Math.min(...q));
            }
        } catch {
        }
    } catch {
    }
  if (a.length > 0)
    return { timestamp: Math.min(...a), sourceLabel: "已自动读取最早聊天记录日期" };
  const d = [];
  for (const b of r) {
    const E = [
      it(b.date_added),
      it(b.create_date),
      it(b.data?.create_date),
      it(b.date_last_chat)
    ];
    for (const C of E)
      C && d.push(C);
  }
  if (d.length > 0)
    return { timestamp: Math.min(...d), sourceLabel: "已读取角色卡入库日期（未查到带日期历史聊天）" };
  const f = [];
  try {
    const b = await Gn(), E = `柏宝绘_${s}`;
    if (b.includes(E)) {
      const _ = (await Wn(E, "asc")).find((v) => /^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(v));
      if (_) {
        const v = Xn(_);
        if (v) {
          const P = await fetch(v);
          if (P.ok) {
            const q = await P.json(), W = it(q?.createdAt);
            W && f.push(W);
          }
        }
      }
    }
  } catch {
  }
  if (f.length > 0)
    return { timestamp: Math.min(...f), sourceLabel: "已读取该角色首张生图日期" };
  const g = t.filter(
    (b) => typeof b == "number" && Number.isFinite(b) && b > 9466848e5
  );
  return g.length ? { timestamp: Math.min(...g), sourceLabel: "未查到更早聊天记录，暂按首张特典日（可手动修改）" } : { timestamp: null, sourceLabel: "未探测到日期，请手动选择" };
}
function Xn(e) {
  const t = e.split("/").pop() ?? "";
  return /^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(t) ? `/user/files/${t.replace(/\.[^./]*$/, "")}.json` : "";
}
async function Ka(e, t = 4500, s) {
  const a = Xe(e);
  if (!a) return "unknown";
  const n = new AbortController(), i = () => n.abort();
  s?.addEventListener("abort", i, { once: !0 });
  const o = setTimeout(() => n.abort(), t);
  try {
    const r = await fetch(a, {
      method: "HEAD",
      cache: "no-store",
      signal: n.signal
    });
    return r.status === 404 || r.status === 410 ? "missing" : r.ok || r.status === 304 ? "exists" : "unknown";
  } catch {
    return "unknown";
  } finally {
    clearTimeout(o), s?.removeEventListener("abort", i);
  }
}
async function zd(e) {
  const t = Te(e);
  if (!t || !/^user\/images\//i.test(t)) return !1;
  const s = Nt();
  if (!s?.getRequestHeaders) throw new Error("SillyTavern 上下文不可用");
  const a = await fetch("/api/images/delete", {
    method: "POST",
    headers: s.getRequestHeaders(),
    body: JSON.stringify({ path: t })
  });
  if (a.ok || a.status === 404) return !0;
  const n = await a.text().catch(() => "");
  throw new Error(`图片删除失败 (${a.status})${n ? `：${n.slice(0, 160)}` : ""}`);
}
async function Nd(e) {
  const t = Xn(Te(e));
  if (!t) return;
  const s = Nt();
  if (s?.getRequestHeaders)
    try {
      await fetch("/api/files/delete", {
        method: "POST",
        headers: s.getRequestHeaders(),
        body: JSON.stringify({ path: t.replace(/^\/+/, "") })
      });
    } catch {
    }
}
async function jd(e, t) {
  const s = Te(e), a = Xe(s);
  if (!a) return !1;
  const n = s.split("/").pop() || "stamp.png", i = n.match(/\.[a-z0-9]+$/i), o = i ? i[0].toLowerCase() : ".png", r = (t || "").replace(/[\\/:*?"<>|]/g, "_").trim(), l = r ? `${r}${o}` : n;
  try {
    const d = await fetch(a);
    if (!d.ok) throw new Error(`HTTP ${d.status}`);
    const f = await d.blob(), g = URL.createObjectURL(f);
    try {
      const b = document.createElement("a");
      return b.href = g, b.download = l, document.body.appendChild(b), b.click(), b.remove(), !0;
    } finally {
      setTimeout(() => URL.revokeObjectURL(g), 1800);
    }
  } catch {
    try {
      const d = document.createElement("a");
      return d.href = a, d.download = l, document.body.appendChild(d), d.click(), d.remove(), !0;
    } catch {
      return !1;
    }
  }
}
const Dd = /\b(nsfw|r18|r-18|explicit|questionable|nude|completely\s+nude|naked|topless|bottomless|nipples?|areolae?|pussy|vagina|vaginal|penis|cock|testicles?|scrotum|cum|ejaculation|semen|fellatio|blowjob|paizuri|titfuck|handjob|footjob|sex|having\s+sex|intercourse|penetration|cowgirl\s+position|doggy\s+style|missionary|gangbang|threesome|orgasm|ahegao|bdsm|bondage|shibari|lactation|breast\s+grab|grope|groping|uncensored|censored|mosaic\s+censoring|bar\s+censor|erection|cameltoe|spread\s+pussy|spread\s+legs\s+nude|lingerie|micro\s+bikini|pasties|see-through\s+nipples?|camel\s+toe|sex\s+toy|vibrator|dildo|masturbation|fingering|cunnilingus|anilingus|anal|butt\s+plug|spitroast|imminent\s+rape|tentacle\s+sex|after\s+sex|post-sex|sweaty\s+sex|love\s+hotel\s+bed\s+nude)\b/i, Bd = /(私密限定|色情|情色|裸体|全裸|半裸|露点|乳头|乳晕|性爱|做爱|交合|高潮|潮吹|阿黑颜|束缚调教|绳艺调教|口交|乳交|足交|手交|自慰|情趣内衣|情趣睡衣|成人限定|里番|禁断床笫|床事|欢爱|事后温存|浴后裸|无码|肉欲|色气满满|18禁|R18)/i;
function Vt(e) {
  return !e || typeof e != "string" ? !1 : Dd.test(e) || Bd.test(e);
}
function qa(e) {
  return e.isNsfw || e.category === "nsfw" ? !0 : Vt(e.name) || Vt(e.prompt);
}
function ds(e, t, s) {
  return typeof e.manualNsfw == "boolean" ? e.manualNsfw : s && qa(s) || t && (t.isNsfwSnapshot || t.originalCategory === "nsfw" || Vt(t.originalTitle)) ? !0 : Vt(e.prompt) || Vt(e.note);
}
function Vi(e, t, s) {
  return e ? ds(e, t, s) : s ? qa(s) : t ? !!(t.isNsfwSnapshot || t.originalCategory === "nsfw" || Vt(t.originalTitle)) : !1;
}
const Ar = "bonus_stamp_album_v1.json", Er = "bonus_stamp_album", Mr = "bsa_stamp_album_cache_v1", Aa = 5e3;
function $r() {
  return {
    theme: "royal-post",
    layoutMode: "grid9",
    sortMode: "asc",
    privacyMask: !0,
    showUnlockToast: !0,
    showLockedInCharacterView: !1,
    characterThemes: {}
  };
}
function Yn() {
  return {
    v: 1,
    updatedAt: 0,
    slots: {},
    removedPaths: {}
  };
}
const w = /* @__PURE__ */ za({
  hydrated: !1,
  saving: !1,
  bridgeConnected: !1,
  bridgeVersion: "",
  currentChatCharacter: "",
  modalOpen: !1,
  activeTab: "album",
  activeCharacter: null,
  focusPresetId: null,
  library: null,
  data: Yn(),
  prefs: $r(),
  toast: null
});
let ns = null, Is = null, dn = !1, is = null, Rd = 0, us = null, Or = null;
function Lr(e) {
  us = e;
}
function Jn(e) {
  Or = e;
}
function cs() {
  const e = Ir();
  return w.currentChatCharacter = e, e;
}
function Zn(e) {
  let t = 3735928559, s = 1103547991;
  for (let a = 0; a < e.length; a++) {
    const n = e.charCodeAt(a);
    t = Math.imul(t ^ n, 2654435761), s = Math.imul(s ^ n, 1597334677);
  }
  return t = Math.imul(t ^ t >>> 16, 2246822507) ^ Math.imul(s ^ s >>> 13, 3266489909), s = Math.imul(s ^ s >>> 16, 2246822507) ^ Math.imul(t ^ t >>> 13, 3266489909), (4294967296 * (2097151 & s) + (t >>> 0)).toString(16).padStart(14, "0");
}
function Fd(e) {
  const t = typeof e.presetId == "string" ? e.presetId.trim() : "";
  if (t) return t;
  const s = (e.title || "").trim() || "untitled";
  return `legacy_${Zn(s.toLowerCase())}`;
}
function Hi(e) {
  return e === "royal-post" || e === "star-journal" || e === "obsidian-gold";
}
function Ud(e) {
  return e === "grid9" || e === "grid24";
}
function Pr(e) {
  return e === "asc" || e === "desc" || e === "newest" || e === "oldest";
}
function Vd() {
  const t = Nt()?.extensionSettings?.[Er], s = $r();
  if (t && typeof t == "object" && (Hi(t.theme) && (s.theme = t.theme), Ud(t.layoutMode) && (s.layoutMode = t.layoutMode), Pr(t.sortMode) && (s.sortMode = t.sortMode), typeof t.privacyMask == "boolean" && (s.privacyMask = t.privacyMask), typeof t.showUnlockToast == "boolean" && (s.showUnlockToast = t.showUnlockToast), typeof t.showLockedInCharacterView == "boolean" && (s.showLockedInCharacterView = t.showLockedInCharacterView), t.characterThemes && typeof t.characterThemes == "object"))
    for (const [a, n] of Object.entries(t.characterThemes))
      a.trim() && Hi(n) && (s.characterThemes[a.trim()] = n);
  w.prefs = s;
}
function bs() {
  const e = Nt();
  e?.extensionSettings && (e.extensionSettings[Er] = {
    theme: w.prefs.theme,
    layoutMode: w.prefs.layoutMode,
    sortMode: w.prefs.sortMode,
    privacyMask: w.prefs.privacyMask,
    showUnlockToast: w.prefs.showUnlockToast,
    showLockedInCharacterView: w.prefs.showLockedInCharacterView,
    characterThemes: { ...w.prefs.characterThemes }
  }, e.saveSettingsDebounced?.());
}
function Ki() {
  return w.prefs.layoutMode = w.prefs.layoutMode === "grid24" ? "grid9" : "grid24", bs(), w.prefs.layoutMode;
}
function Hd(e) {
  return w.prefs.sortMode = Pr(e) ? e : "asc", bs(), w.prefs.sortMode;
}
function Kd(e) {
  return e && w.prefs.characterThemes[e] ? w.prefs.characterThemes[e] : w.prefs.theme;
}
function qd(e, t) {
  t ? w.prefs.characterThemes[t] = e : w.prefs.theme = e, bs();
}
function Gd(e) {
  delete w.prefs.characterThemes[e], bs();
}
function Wd(e) {
  if (!e || typeof e != "object") return null;
  const t = e, s = Te(typeof t.path == "string" ? t.path : "");
  if (!s) return null;
  const a = typeof t.artistName == "string" && t.artistName.trim() ? t.artistName.trim() : "";
  return {
    id: typeof t.id == "string" && t.id ? t.id : `img_${Zn(s)}`,
    path: s,
    character: typeof t.character == "string" && t.character.trim() ? t.character.trim() : "未命名角色",
    cast: Array.isArray(t.cast) ? t.cast.filter((n) => typeof n == "string" && !!n.trim()) : [],
    note: typeof t.note == "string" ? t.note : "",
    prompt: typeof t.prompt == "string" ? t.prompt : "",
    seed: typeof t.seed == "number" && Number.isFinite(t.seed) ? t.seed : null,
    floor: typeof t.floor == "number" && Number.isInteger(t.floor) ? t.floor : null,
    chatId: typeof t.chatId == "string" ? t.chatId : null,
    unlockedAt: typeof t.unlockedAt == "number" && Number.isFinite(t.unlockedAt) ? t.unlockedAt : 0,
    ...a ? { artistName: a } : {},
    ...typeof t.manualNsfw == "boolean" ? { manualNsfw: t.manualNsfw } : {}
  };
}
function Xd(e) {
  if (!e || typeof e != "object") return {};
  const t = [], s = /* @__PURE__ */ new Map();
  for (const [n, i] of Object.entries(e)) {
    const o = Te(n), r = typeof i == "number" && Number.isFinite(i) && i > 0 ? i : 0;
    if (!o || !r) continue;
    const l = s.get(o) ?? 0;
    r > l && s.set(o, r);
  }
  for (const n of s.entries()) t.push(n);
  t.length > Aa && (t.sort((n, i) => i[1] - n[1]), t.length = Aa);
  const a = {};
  for (const [n, i] of t) a[n] = i;
  return a;
}
function Zs(e, t, s = 0) {
  if (!e || !t) return !1;
  const a = e[t];
  return typeof a == "number" && a > 0 && a >= s;
}
function In(e, t = 0) {
  const s = Te(e);
  return Zs(w.data.removedPaths, s, t);
}
function Qn() {
  return (!w.data.removedPaths || typeof w.data.removedPaths != "object") && (w.data.removedPaths = {}), w.data.removedPaths;
}
function Ga(e) {
  const t = Object.keys(e);
  if (t.length <= Aa) return;
  const s = t.map((a) => [a, e[a]]).sort((a, n) => n[1] - a[1]);
  for (let a = Aa; a < s.length; a++)
    delete e[s[a][0]];
}
function Bs(e) {
  e.images.sort((s, a) => s.unlockedAt - a.unlockedAt);
  const t = new Set(e.images.map((s) => s.path));
  t.has(e.globalCoverPath) || (e.globalCoverPath = e.images[e.images.length - 1].path);
  for (const [s, a] of Object.entries(e.characterCovers))
    if (!t.has(a)) {
      const n = [...e.images].reverse().find((i) => i.character === s);
      n ? e.characterCovers[s] = n.path : delete e.characterCovers[s];
    }
  e.firstUnlockedAt = e.images[0].unlockedAt, e.lastUnlockedAt = e.images[e.images.length - 1].unlockedAt;
}
function vs(e) {
  if (!e || typeof e != "object") return Yn();
  const t = e, s = Xd(t.removedPaths), a = {};
  if (t.slots && typeof t.slots == "object")
    for (const [n, i] of Object.entries(t.slots)) {
      if (!n || !i || typeof i != "object") continue;
      const o = i, r = /* @__PURE__ */ new Set(), l = [];
      if (Array.isArray(o.images))
        for (const b of o.images) {
          const E = Wd(b);
          !E || r.has(E.path) || Zs(s, E.path, E.unlockedAt) || (r.add(E.path), l.push(E));
        }
      if (!l.length) continue;
      l.sort((b, E) => b.unlockedAt - E.unlockedAt);
      const d = {};
      if (o.characterCovers && typeof o.characterCovers == "object")
        for (const [b, E] of Object.entries(o.characterCovers)) {
          const C = Te(typeof E == "string" ? E : "");
          b && C && r.has(C) && (d[b] = C);
        }
      const f = Te(typeof o.globalCoverPath == "string" ? o.globalCoverPath : ""), g = f && r.has(f) ? f : l[l.length - 1].path;
      a[n] = {
        presetId: typeof o.presetId == "string" && o.presetId ? o.presetId : n,
        originalTitle: typeof o.originalTitle == "string" && o.originalTitle.trim() ? o.originalTitle.trim() : n,
        originalCategory: typeof o.originalCategory == "string" && o.originalCategory ? o.originalCategory : "editorial",
        originalCategoryLabel: typeof o.originalCategoryLabel == "string" && o.originalCategoryLabel.trim() ? o.originalCategoryLabel.trim() : "画报媒介",
        firstUnlockedAt: typeof o.firstUnlockedAt == "number" && o.firstUnlockedAt > 0 ? Math.min(o.firstUnlockedAt, l[0].unlockedAt || o.firstUnlockedAt) : l[0].unlockedAt,
        lastUnlockedAt: typeof o.lastUnlockedAt == "number" && o.lastUnlockedAt > 0 ? Math.max(o.lastUnlockedAt, l[l.length - 1].unlockedAt) : l[l.length - 1].unlockedAt,
        globalCoverPath: g,
        characterCovers: d,
        isNsfwSnapshot: !!o.isNsfwSnapshot,
        images: l
      };
    }
  return {
    v: 1,
    updatedAt: typeof t.updatedAt == "number" && Number.isFinite(t.updatedAt) ? t.updatedAt : 0,
    slots: a,
    removedPaths: s
  };
}
function An(e, t) {
  const s = vs(e), a = vs(t), n = { ...s.removedPaths ?? {} };
  for (const [o, r] of Object.entries(a.removedPaths ?? {}))
    (!n[o] || r > n[o]) && (n[o] = r);
  Ga(n);
  const i = {
    v: 1,
    updatedAt: Math.max(s.updatedAt, a.updatedAt),
    slots: {},
    removedPaths: n
  };
  for (const [o, r] of Object.entries(s.slots)) {
    const l = r.images.filter((f) => !Zs(n, f.path, f.unlockedAt));
    if (!l.length) continue;
    const d = {
      ...r,
      characterCovers: { ...r.characterCovers },
      images: l
    };
    Bs(d), i.slots[o] = d;
  }
  for (const [o, r] of Object.entries(a.slots)) {
    const l = r.images.filter((g) => !Zs(n, g.path, g.unlockedAt));
    if (!l.length) continue;
    const d = i.slots[o];
    if (!d) {
      const g = {
        ...r,
        characterCovers: { ...r.characterCovers },
        images: l
      };
      Bs(g), i.slots[o] = g;
      continue;
    }
    const f = new Map(d.images.map((g) => [g.path, g]));
    for (const g of l) {
      const b = f.get(g.path);
      b ? !b.artistName && g.artistName && (b.artistName = g.artistName) : (d.images.push(g), f.set(g.path, g));
    }
    for (const [g, b] of Object.entries(r.characterCovers))
      !d.characterCovers[g] && f.has(b) && (d.characterCovers[g] = b);
    Bs(d);
  }
  return i;
}
function Yd() {
  try {
    if (typeof localStorage > "u") return null;
    const e = localStorage.getItem(Mr);
    return e ? vs(JSON.parse(e)) : null;
  } catch {
    return null;
  }
}
function qt(e) {
  try {
    if (typeof localStorage > "u") return;
    localStorage.setItem(Mr, JSON.stringify(e));
  } catch {
  }
}
async function Jd() {
  Vd();
  const e = Yd(), t = await Od(Ar), s = t ? vs(t) : null;
  let a = !1;
  if (s && e) {
    const n = s.updatedAt >= e.updatedAt ? An(s, e) : An(e, s);
    if (w.data = n, e.updatedAt > s.updatedAt)
      a = !0;
    else {
      const i = Object.keys(s.removedPaths ?? {}).length;
      Object.keys(n.removedPaths ?? {}).length > i && (a = !0);
    }
  } else s ? w.data = s : e ? (w.data = e, a = Object.keys(e.slots).length > 0 || Object.keys(e.removedPaths ?? {}).length > 0) : w.data = Yn();
  qt(w.data), w.hydrated = !0, us?.(), a && kt();
}
function St() {
  w.data.updatedAt = Date.now(), qt(w.data), us?.(), ns && clearTimeout(ns), ns = setTimeout(() => {
    ns = null, kt();
  }, 500);
}
async function kt() {
  return ns && (clearTimeout(ns), ns = null), qt(w.data), Is ? (dn = !0, await Is) : (Is = (async () => {
    w.saving = !0;
    let t = !0;
    try {
      do
        dn = !1, qt(w.data), t = await $d(Ar, w.data);
      while (dn);
      return t;
    } finally {
      w.saving = !1, Is = null;
    }
  })(), await Is);
}
function Ea(e, t = {}) {
  const s = Te(e.path), a = Fd(e.bonus), n = e.character.trim() || "未命名角色", i = (e.bonus.title || "").trim() || a;
  if (!s)
    return { added: !1, isNewSlot: !1, slotKey: a, title: i, character: n, path: "" };
  const o = e.unlockedAt || Date.now(), r = w.data.removedPaths;
  if (t.respectTombstone !== !1 && Zs(r, s, o))
    return { added: !1, isNewSlot: !1, slotKey: a, title: i, character: n, path: s };
  r && s in r && (t.respectTombstone === !1 || o > r[s]) && delete r[s];
  let l = w.data.slots[a];
  const d = !l, f = w.library?.presets.find((_) => _.id === a), g = !!(e.categoryIsNsfw || e.bonus.category === "nsfw" || f && qa(f) || Vt(i) || Vt(e.prompt));
  if (!l) {
    const _ = (e.bonus.categoryLabel || "").trim() || f?.categoryLabel || ou(e.bonus.category);
    l = {
      presetId: a,
      originalTitle: i,
      originalCategory: e.bonus.category || "editorial",
      originalCategoryLabel: _,
      firstUnlockedAt: e.unlockedAt || Date.now(),
      lastUnlockedAt: e.unlockedAt || Date.now(),
      globalCoverPath: s,
      characterCovers: { [n]: s },
      isNsfwSnapshot: g,
      images: []
    }, w.data.slots[a] = l;
  }
  const b = l.images.find((_) => _.path === s), E = typeof e.artistName == "string" ? e.artistName.trim() : "";
  if (b)
    return !b.artistName && E && (b.artistName = E, t.persist !== !1 && St()), { added: !1, isNewSlot: !1, slotKey: a, title: l.originalTitle, character: n, path: s };
  const C = {
    id: `img_${Zn(s)}`,
    path: s,
    character: n,
    cast: Array.isArray(e.bonus.cast) ? [...e.bonus.cast] : [],
    note: e.bonus.note || "",
    prompt: e.prompt || "",
    seed: e.seed ?? null,
    floor: e.floor ?? null,
    chatId: e.chatId ?? null,
    unlockedAt: o,
    ...E ? { artistName: E } : {}
  };
  return l.images.push(C), l.images.sort((_, v) => _.unlockedAt - v.unlockedAt), C.unlockedAt > 0 && (l.firstUnlockedAt = l.firstUnlockedAt ? Math.min(l.firstUnlockedAt, C.unlockedAt) : C.unlockedAt, l.lastUnlockedAt = Math.max(l.lastUnlockedAt, C.unlockedAt)), l.globalCoverPath || (l.globalCoverPath = s), l.characterCovers[n] || (l.characterCovers[n] = s), g && (l.isNsfwSnapshot = !0), t.persist !== !1 && St(), t.notifyToast && w.prefs.showUnlockToast && Zd({
    presetId: a,
    title: l.originalTitle,
    character: n,
    path: s,
    isNewSlot: d,
    isNsfw: ds(C, l, f ?? null)
  }), { added: !0, isNewSlot: d, slotKey: a, title: l.originalTitle, character: n, path: s };
}
function Zd(e) {
  is && clearTimeout(is), w.toast = { ...e, id: ++Rd }, is = setTimeout(() => {
    w.toast = null, is = null;
  }, 5200);
}
function un() {
  is && clearTimeout(is), is = null, w.toast = null;
}
function Qd(e, t) {
  const s = w.data.slots[e], a = Te(t);
  return !s || !s.images.some((n) => n.path === a) ? !1 : (s.globalCoverPath = a, St(), !0);
}
function eu(e, t, s) {
  const a = w.data.slots[e], n = Te(s);
  return !a || !t.trim() || !a.images.some((i) => i.path === n && i.character === t) ? !1 : (a.characterCovers[t] = n, St(), !0);
}
function tu(e, t, s) {
  const a = w.data.slots[e], n = Te(t), i = a?.images.find((o) => o.path === n);
  return i ? (s === void 0 ? delete i.manualNsfw : i.manualNsfw = s, St(), !0) : !1;
}
function su(e, t, s) {
  const a = s.trim();
  if (!a) return !1;
  const n = w.data.slots[e], i = Te(t), o = n?.images.find((r) => r.path === i);
  return !o || o.artistName === a ? !1 : (o.artistName = a, St(), !0);
}
function au() {
  const e = vs(w.data);
  return JSON.stringify(e, null, 2);
}
function nu(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return { ok: !1, slotsCount: 0, imagesCount: 0, error: "备份文件不是有效的 JSON 格式" };
  }
  if (!t || typeof t != "object" || typeof t.slots != "object")
    return { ok: !1, slotsCount: 0, imagesCount: 0, error: "备份文件缺少集邮册索引数据结构（slots）" };
  const s = vs(t), a = An(s, w.data);
  a.updatedAt = Date.now(), w.data = a, qt(w.data), us?.(), kt();
  const n = Object.keys(a.slots).length, i = Object.values(a.slots).reduce((o, r) => o + r.images.length, 0);
  return { ok: !0, slotsCount: n, imagesCount: i };
}
function zr(e, t = {}) {
  const s = Qn(), a = Date.now();
  let n = 0;
  for (const i of e) {
    const o = Te(i);
    o && (s[o] || (s[o] = a, n += 1));
  }
  return n > 0 && (Ga(s), w.data.updatedAt = Date.now(), qt(w.data), us?.(), t.persist !== !1 && (t.immediate !== !1 ? kt() : St())), n;
}
function iu(e, t, s = {}) {
  const a = w.data.slots[e], n = Te(t);
  if (!a || !n) return !1;
  const i = a.images.findIndex((l) => l.path === n);
  if (i < 0) return !1;
  const o = a.images[i];
  a.images.splice(i, 1);
  const r = Qn();
  return r[n] = Math.max(Date.now(), (o.unlockedAt || 0) + 1), Ga(r), a.images.length === 0 ? delete w.data.slots[e] : Bs(a), w.data.updatedAt = Date.now(), qt(w.data), us?.(), s.persist !== !1 && (s.immediate !== !1 ? kt() : St()), !0;
}
function ei(e, t = {}) {
  const s = /* @__PURE__ */ new Set();
  for (const r of e) {
    const l = Te(r);
    l && s.add(l);
  }
  if (!s.size) return 0;
  const a = Qn(), n = Date.now();
  let i = 0, o = !1;
  for (const [r, l] of Object.entries(w.data.slots)) {
    let d = !1;
    const f = [];
    for (const g of l.images)
      if (s.has(g.path)) {
        i += 1, d = !0;
        const b = Math.max(n, (g.unlockedAt || 0) + 1);
        (!a[g.path] || b > a[g.path]) && (a[g.path] = b, o = !0);
      } else
        f.push(g);
    d && (f.length === 0 ? delete w.data.slots[r] : (l.images = f, Bs(l)));
  }
  if (t.recordUnknownTombstones)
    for (const r of s)
      a[r] || (a[r] = n, o = !0);
  return (i > 0 || o) && (Ga(a), w.data.updatedAt = Date.now(), qt(w.data), us?.(), t.persist !== !1 && (t.immediate !== !1 ? kt() : St())), i;
}
function ou(e) {
  switch (e) {
    case "editorial":
      return "画报媒介";
    case "playful":
      return "趣味日常";
    case "au":
      return "AU 变身";
    case "nsfw":
      return "私密限定";
    default:
      return e || "典藏旧印";
  }
}
function qi(e, t) {
  if (!e.images.length) return null;
  if (t) {
    const a = e.images.filter((i) => i.character === t);
    if (!a.length) return null;
    const n = e.characterCovers[t];
    if (n) {
      const i = a.find((o) => o.path === n);
      if (i) return i;
    }
    return a[a.length - 1];
  }
  return e.images.find((a) => a.path === e.globalCoverPath) ?? e.images[e.images.length - 1];
}
function Gi(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Map();
  for (const s of e.images)
    t.set(s.character, (t.get(s.character) ?? 0) + 1);
  return [...t.entries()].map(([s, a]) => ({ name: s, count: a })).sort((s, a) => a.count - s.count || s.name.localeCompare(a.name, "zh-Hans-CN"));
}
function Wi(e, t, s, a = !1) {
  const n = e?.presets ?? [], i = /* @__PURE__ */ new Map();
  for (const l of n) i.set(l.id, l);
  const o = [], r = /* @__PURE__ */ new Set();
  for (const l of n) {
    r.add(l.id);
    const d = t.slots[l.id] ?? null, f = d ? s ? d.images.filter((_) => _.character === s) : d.images : [], g = f.length > 0;
    if (s && !g && !a) continue;
    const b = d ? qi(d, s) : null, E = d ? d.originalTitle : l.name, C = d && d.originalTitle !== l.name ? l.name : null;
    o.push({
      presetId: l.id,
      displayTitle: E,
      currentLibraryTitle: C,
      categoryId: l.category,
      categoryLabel: l.categoryLabel,
      unlocked: g,
      archived: !1,
      coverPath: b?.path ?? null,
      visibleImages: f,
      allImages: d?.images ?? [],
      triggeredCharacters: Gi(d),
      isNsfw: Vi(b, d, l),
      libraryPrompt: l.prompt,
      firstUnlockedAt: g ? s ? f[0].unlockedAt : d.firstUnlockedAt : null,
      lastUnlockedAt: g ? s ? f[f.length - 1].unlockedAt : d.lastUnlockedAt : null
    });
  }
  for (const l of Object.values(t.slots)) {
    if (r.has(l.presetId)) continue;
    const d = s ? l.images.filter((g) => g.character === s) : l.images;
    if (!d.length) continue;
    const f = qi(l, s);
    o.push({
      presetId: l.presetId,
      displayTitle: l.originalTitle,
      currentLibraryTitle: null,
      categoryId: "__archived__",
      categoryLabel: l.originalCategoryLabel || "典藏旧印",
      unlocked: !0,
      archived: !0,
      coverPath: f?.path ?? null,
      visibleImages: d,
      allImages: l.images,
      triggeredCharacters: Gi(l),
      isNsfw: Vi(f, l, null),
      libraryPrompt: "",
      firstUnlockedAt: s ? d[0].unlockedAt : l.firstUnlockedAt,
      lastUnlockedAt: s ? d[d.length - 1].unlockedAt : l.lastUnlockedAt
    });
  }
  return o;
}
function ru(e, t) {
  if (t === "asc") return [...e];
  if (t === "desc") return [...e].reverse();
  const s = e.map((a, n) => ({ item: a, idx: n }));
  return s.sort((a, n) => {
    if (a.item.unlocked !== n.item.unlocked)
      return a.item.unlocked ? -1 : 1;
    if (!a.item.unlocked && !n.item.unlocked)
      return a.idx - n.idx;
    if (t === "newest") {
      const r = a.item.lastUnlockedAt ?? a.item.firstUnlockedAt ?? 0;
      return (n.item.lastUnlockedAt ?? n.item.firstUnlockedAt ?? 0) - r || a.idx - n.idx;
    }
    const i = a.item.firstUnlockedAt ?? a.item.lastUnlockedAt ?? 0, o = n.item.firstUnlockedAt ?? n.item.lastUnlockedAt ?? 0;
    return i - o || a.idx - n.idx;
  }), s.map((a) => a.item);
}
function lu(e, t) {
  const s = e?.presets ?? [], a = new Set(s.map((l) => l.id));
  let n = 0, i = 0;
  for (const l of Object.values(t.slots))
    i += l.images.length, a.has(l.presetId) && (n += 1);
  const o = s.length || Object.keys(t.slots).length;
  return { unlockedCount: s.length ? n : Object.keys(t.slots).length, totalCount: o, totalImages: i };
}
function cu(e, t) {
  const s = e?.presets ?? [], a = e?.categories ?? [], n = new Map(s.map((_) => [_.id, _])), i = /* @__PURE__ */ new Map();
  for (const _ of a)
    i.set(_.id, { name: _.name, total: 0, unlocked: 0, isNsfw: !!_.isNsfw });
  let o = 0;
  for (const _ of s) {
    const v = i.get(_.category) ?? {
      name: _.categoryLabel,
      total: 0,
      unlocked: 0,
      isNsfw: qa(_)
    };
    v.total += 1, t.slots[_.id]?.images.length && (v.unlocked += 1, o += 1), i.set(_.category, v);
  }
  let r = 0, l = 0;
  const d = /* @__PURE__ */ new Map(), f = [];
  for (const _ of Object.values(t.slots)) {
    const v = n.get(_.presetId) ?? null;
    v || (r += 1), l += _.images.length;
    for (const P of _.images) {
      const q = ds(P, _, v);
      f.push({
        presetId: _.presetId,
        title: _.originalTitle,
        character: P.character,
        path: P.path,
        unlockedAt: P.unlockedAt,
        isNsfw: q
      });
      let W = d.get(P.character);
      W || (W = { slots: /* @__PURE__ */ new Set(), totalImages: 0, lastUnlockedAt: 0, coverPath: null, coverIsNsfw: !1 }, d.set(P.character, W)), W.slots.add(_.presetId), W.totalImages += 1, P.unlockedAt >= W.lastUnlockedAt && (W.lastUnlockedAt = P.unlockedAt, (!q || !W.coverPath) && (W.coverPath = P.path, W.coverIsNsfw = q));
    }
  }
  f.sort((_, v) => v.unlockedAt - _.unlockedAt);
  const g = [...i.entries()].filter(([, _]) => _.total > 0).map(([_, v]) => ({
    id: _,
    name: v.name,
    unlocked: v.unlocked,
    total: v.total,
    percent: v.total > 0 ? Math.round(v.unlocked / v.total * 1e3) / 10 : 0,
    isNsfw: v.isNsfw
  }));
  r > 0 && g.push({
    id: "__archived__",
    name: "典藏旧印（词库外）",
    unlocked: r,
    total: r,
    percent: 100,
    isNsfw: !1,
    archived: !0
  });
  const b = [...d.entries()].map(([_, v]) => ({
    name: _,
    unlockedSlots: v.slots.size,
    totalImages: v.totalImages,
    lastUnlockedAt: v.lastUnlockedAt,
    coverPath: v.coverPath,
    coverIsNsfw: v.coverIsNsfw
  })).sort((_, v) => v.unlockedSlots - _.unlockedSlots || v.totalImages - _.totalImages || _.name.localeCompare(v.name, "zh-Hans-CN")), E = s.length, C = E > 0 ? Math.round(o / E * 1e3) / 10 : 0;
  return {
    totalPresets: E,
    unlockedPresets: o,
    archivedUnlocked: r,
    totalUnlockedAll: o + r,
    totalImages: l,
    percent: C,
    characterCount: b.length,
    categories: g,
    characters: b,
    recentUnlocks: f.slice(0, 6)
  };
}
function ti(e) {
  cs(), Or?.(), w.activeTab = e?.tab ?? "album", w.activeCharacter = e?.character?.trim() ? e.character.trim() : null, w.focusPresetId = e?.presetId?.trim() ? e.presetId.trim() : null, w.modalOpen = !0;
}
function Zt() {
  w.modalOpen = !1, w.focusPresetId = null;
}
const du = "st-baibai-winter-snow-bonus:ready", uu = "st-baibai-winter-snow-bonus:generated", fu = "st-baibai-winter-snow-bonus:images-deleted";
let et = null, En = null, Mn = null, Xi = !1, Yi = !1, As = null;
function xs() {
  const e = globalThis.STBaiBaiWinterSnowBonus;
  return !e || typeof e != "object" || e.edition !== "winter-snow" || typeof e.bridgeVersion != "number" || e.bridgeVersion < 1 || typeof e.registerAlbum != "function" || typeof e.getBonusLibrary != "function" ? null : e;
}
function Ji() {
  return et;
}
function Nr(e) {
  if (!e || typeof e != "object" || (cs(), e.autoCollect === !1)) return;
  Ea(
    {
      path: e.path || e.rawPath,
      character: e.character,
      bonus: e.bonus,
      prompt: e.prompt,
      seed: e.seed,
      floor: e.floor,
      chatId: e.chatId,
      unlockedAt: e.createdAt || Date.now(),
      artistName: Qs(e.meta)
    },
    { persist: !0, notifyToast: !0 }
  ).added && et?.notifyAlbumUpdated();
}
function jr(e) {
  if (!e || !Array.isArray(e.paths) || !e.paths.length) return;
  ei(e.paths, {
    immediate: !0,
    recordUnknownTombstones: !1
  }) > 0 && et?.notifyAlbumUpdated();
}
async function $n() {
  if (As) return await As;
  const e = et ?? xs();
  return e ? (As = (async () => {
    try {
      const s = e.getBonusLibrary();
      if (s && s.autoCollect === !1) return 0;
      const a = /* @__PURE__ */ new Set();
      for (const l of Object.values(w.data.slots))
        for (const d of l.images) a.add(d.path);
      const n = e.getCurrentChatBonusEntries(), i = [];
      for (const l of n) {
        const d = Te(l.path || l.rawPath);
        !d || a.has(d) || In(d, l.createdAt || 0) || i.push({ norm: d, item: l });
      }
      if (!i.length)
        return e.notifyAlbumUpdated(), 0;
      let o = 0;
      const r = [];
      for (const { norm: l, item: d } of i) {
        if (/^user\/images\//i.test(l) && await Ka(l, 3500) === "missing") {
          r.push(l);
          continue;
        }
        Ea(
          {
            path: l,
            character: d.character,
            bonus: d.bonus,
            prompt: d.prompt,
            seed: d.seed,
            floor: d.floor,
            chatId: d.chatId,
            unlockedAt: d.createdAt || Date.now(),
            artistName: Qs(d.meta)
          },
          { persist: !1, notifyToast: !1 }
        ).added && (o += 1);
      }
      return r.length > 0 && zr(r, { immediate: !0 }), o > 0 && St(), e.notifyAlbumUpdated(), o;
    } catch (s) {
      return console.warn("[特典集邮册] 读取当前聊天存量盲盒失败", s), 0;
    }
  })().finally(() => {
    As = null;
  }), await As) : 0;
}
function Dr() {
  if (Yi) return;
  const e = Nt(), t = e?.eventSource, s = e?.event_types;
  if (!t?.on || !s) return;
  Yi = !0;
  const a = () => {
    cs(), setTimeout(() => {
      cs(), $n();
    }, 180);
  };
  s.CHAT_CHANGED && t.on(s.CHAT_CHANGED, a), s.CHARACTER_MESSAGE_RENDERED && t.on(s.CHARACTER_MESSAGE_RENDERED, () => cs());
}
function Zi(e) {
  et !== e && (pu(), et = e, w.bridgeConnected = !0, w.bridgeVersion = e.pluginVersion || "", w.library = e.getBonusLibrary(), cs(), Mn = e.subscribeLibraryChange((t) => {
    w.library = t, e.notifyAlbumUpdated();
  }), En = e.registerAlbum({
    id: "st-bonus-stamp-album",
    name: "特典集邮册",
    version: "0.0.3",
    open: (t) => ti(t),
    onBonusGenerated: Nr,
    onImagesDeleted: jr,
    getBadgeSummary: () => lu(w.library, w.data)
  }), Lr(() => {
    et?.notifyAlbumUpdated();
  }), Jn(() => {
    const t = et ?? xs();
    t && (w.library = t.getBonusLibrary(), $n()), Ur();
  }), Dr(), $n());
}
function pu() {
  En?.(), En = null, Mn?.(), Mn = null, et = null, w.bridgeConnected = !1, w.bridgeVersion = "", Lr(null), Jn(null);
}
function Qi() {
  if (Xi) return;
  Xi = !0, cs(), Dr();
  const e = xs();
  e ? Zi(e) : Jn(() => {
    Ur();
  }), typeof window < "u" && (window.addEventListener(du, () => {
    const t = xs();
    t && Zi(t);
  }), window.addEventListener(uu, (t) => {
    const s = t.detail;
    s && Nr(s);
  }), window.addEventListener(fu, (t) => {
    const s = t.detail;
    s && jr(s);
  }));
}
function gu(e) {
  return et?.openBonusDraw ? et.openBonusDraw({ presetId: e }) : !1;
}
function hu(e) {
  const t = et ?? xs();
  return typeof t?.openInStudio != "function" ? !1 : t.openInStudio(e);
}
async function mu(e) {
  const t = Te(e);
  if (!t || !/^user\/images\//i.test(t))
    return { deletedFile: !1 };
  const s = et ?? xs();
  return typeof s?.deleteImageFile == "function" ? { deletedFile: !!(await s.deleteImageFile(t))?.deletedFile } : (await zd(t), await Nd(t), { deletedFile: !0 });
}
const On = "柏宝绘_", Br = "柏宝绘_画师串", Rs = 6, Rr = 3500, bu = 15e3, eo = 5, to = 0.8;
let Qt = 0, ss = null, gt = !1;
const fn = /* @__PURE__ */ new Set(), pn = /* @__PURE__ */ new Map(), gn = /* @__PURE__ */ new Map();
function Qs(e) {
  if (!e || typeof e != "object") return "";
  const t = e.artist;
  return !t || typeof t != "object" ? "" : typeof t.name == "string" ? t.name.trim() : "";
}
function vu(e) {
  if (!e || typeof e != "object") return "";
  const t = e.artist;
  if (!t || typeof t != "object") return "";
  const s = typeof t.name == "string" ? t.name.trim() : "", a = typeof t.prompt == "string" ? t.prompt.trim() : "";
  if (!s && !a) return "";
  const n = typeof e.params?.quality == "string" ? e.params.quality.trim() : "", i = typeof e.negative == "string" ? e.negative.trim() : "", o = [];
  return a && o.push(`【正面】
${a}`), n && o.push(`【质量词】
${n}`), i && o.push(`【负面】
${i}`), o.join(`

`);
}
async function xu(e) {
  const t = Te(e);
  if (!t) return null;
  if (pn.has(t)) return pn.get(t) ?? null;
  const s = gn.get(t);
  if (s) return await s;
  const a = (async () => {
    const n = await Fr(t), i = n?.meta && typeof n.meta == "object" ? n.meta : null;
    return pn.set(t, i), i;
  })().finally(() => {
    gn.delete(t);
  });
  return gn.set(t, a), await a;
}
function yu(e) {
  if (!e || typeof e != "string") return null;
  const t = e.match(/<bonus>([\s\S]*?)<\/bonus>/i);
  if (!t) return null;
  try {
    const s = JSON.parse(t[1].trim());
    if (!s || typeof s != "object") return null;
    const a = typeof s.title == "string" ? s.title.replace(/\s+/g, " ").trim() : "";
    if (!a) return null;
    const n = typeof s.presetId == "string" ? s.presetId.trim() : "", i = typeof s.category == "string" && s.category.trim() ? s.category.trim() : "editorial", o = typeof s.categoryLabel == "string" ? s.categoryLabel.replace(/\s+/g, " ").trim() : "", r = typeof s.note == "string" ? s.note.replace(/\s+/g, " ").trim() : "", l = Array.isArray(s.cast) ? s.cast.filter((d) => typeof d == "string").map((d) => d.replace(/\s+/g, " ").trim()).filter(Boolean) : [];
    return {
      presetId: n,
      title: a,
      category: i,
      ...o ? { categoryLabel: o } : {},
      ...r ? { note: r } : {},
      ...l.length ? { cast: l } : {}
    };
  } catch {
    return null;
  }
}
async function Fr(e, t) {
  const s = Xn(e);
  if (!s) return null;
  const a = new AbortController(), n = () => a.abort();
  t?.addEventListener("abort", n, { once: !0 });
  const i = setTimeout(() => a.abort(), Rr);
  try {
    const o = await fetch(s, { signal: a.signal });
    return o.ok ? await o.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(i), t?.removeEventListener("abort", n);
  }
}
async function Fs(e, t, s, a) {
  let n = 0;
  const i = Array.from({ length: Math.min(t, e.length) }, async () => {
    for (; n < e.length; ) {
      if (a?.aborted) return;
      const o = n++;
      await s(e[o]);
    }
  });
  await Promise.all(i);
}
async function ku(e, t) {
  const s = {
    phase: "chat",
    scannedFolders: 0,
    totalFolders: 0,
    scannedFiles: 0,
    totalFiles: 0,
    discoveredCount: 0,
    newlyAddedCount: 0
  }, a = () => e?.({ ...s });
  a();
  const n = /* @__PURE__ */ new Set();
  for (const l of Object.values(w.data.slots))
    for (const d of l.images) n.add(d.path);
  const i = Ji();
  if (i)
    try {
      const l = i.getCurrentChatBonusEntries(), d = [];
      for (const g of l) {
        const b = Te(g.path || g.rawPath);
        !b || n.has(b) || In(b, g.createdAt || 0) || d.push({ norm: b, entry: g });
      }
      const f = [];
      await Fs(
        d,
        Rs,
        async ({ norm: g, entry: b }) => {
          if (/^user\/images\//i.test(g) && await Ka(g, Rr, t) === "missing") {
            f.push(g);
            return;
          }
          s.discoveredCount += 1, Ea(
            {
              path: g,
              character: b.character,
              bonus: b.bonus,
              prompt: b.prompt,
              seed: b.seed,
              floor: b.floor,
              chatId: b.chatId,
              unlockedAt: b.createdAt || Date.now(),
              artistName: Qs(b.meta)
            },
            { persist: !1, notifyToast: !1 }
          ).added && (n.add(g), s.newlyAddedCount += 1);
        },
        t
      ), f.length > 0 && zr(f, { persist: !1 });
    } catch (l) {
      console.warn("[特典集邮册] 扫描当前聊天失败", l);
    }
  if (t?.aborted)
    return s.phase = "cancelled", a(), s;
  s.phase = "folders", a();
  let o = [];
  try {
    o = (await Gn()).filter(
      (l) => l.startsWith(On) && l !== Br
    );
  } catch (l) {
    return console.warn("[特典集邮册] 读取图片目录列表失败", l), s.phase = "done", s.newlyAddedCount > 0 && await kt(), a(), s;
  }
  s.totalFolders = o.length, a();
  const r = [];
  return await Fs(
    o,
    Rs,
    async (l) => {
      try {
        const d = await Wn(l), f = l.slice(On.length) || "未命名角色";
        for (const g of d) {
          if (!/^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(g)) continue;
          const b = Te(`user/images/${l}/${g}`);
          n.has(b) || In(b) || r.push({ folder: l, character: f, file: g, normPath: b });
        }
      } catch {
      } finally {
        s.scannedFolders += 1, a();
      }
    },
    t
  ), t?.aborted ? (s.phase = "cancelled", s.newlyAddedCount > 0 && await kt(), a(), s) : (s.phase = "sidecars", s.totalFiles = r.length, a(), await Fs(
    r,
    Rs,
    async (l) => {
      try {
        const d = await Fr(l.normPath, t);
        if (d?.prompt) {
          const f = yu(d.prompt);
          f && (s.discoveredCount += 1, Ea(
            {
              path: l.normPath,
              character: d.character?.trim() || l.character,
              bonus: f,
              prompt: d.prompt,
              seed: typeof d.seed == "number" ? d.seed : null,
              floor: null,
              chatId: null,
              unlockedAt: typeof d.createdAt == "number" ? d.createdAt : Date.now(),
              artistName: Qs(d.meta)
            },
            { persist: !1, notifyToast: !1 }
          ).added && (n.add(l.normPath), s.newlyAddedCount += 1));
        }
      } finally {
        s.scannedFiles += 1, a();
      }
    },
    t
  ), s.phase = t?.aborted ? "cancelled" : "done", s.newlyAddedCount > 0 && (w.data.updatedAt = Date.now(), await kt(), Ji()?.notifyAlbumUpdated()), a(), s);
}
async function Ur(e = {}) {
  if (ss) return await ss;
  const t = Date.now();
  return !e.force && Qt > 0 && t - Qt < bu ? { removedCount: 0, skippedMassLoss: gt } : (ss = (async () => {
    const a = /* @__PURE__ */ new Map();
    let n = 0;
    for (const b of Object.values(w.data.slots))
      for (const E of b.images) {
        const C = E.path.match(/^user\/images\/([^/]+)\/(.+)$/i);
        if (!C) continue;
        n += 1;
        const _ = C[1], v = C[2], P = a.get(_) ?? [];
        P.push({ path: E.path, file: v }), a.set(_, P);
      }
    if (n === 0)
      return Qt = Date.now(), gt = !1, { removedCount: 0, skippedMassLoss: !1 };
    let i;
    try {
      i = await Gn();
    } catch {
      return { removedCount: 0, skippedMassLoss: gt };
    }
    const o = new Set(i), r = i.some(
      (b) => b.startsWith(On) && b !== Br
    ), l = [...a.keys()].filter((b) => o.has(b));
    if (!r || l.length === 0 && n >= 3)
      return Qt = Date.now(), gt = !0, { removedCount: 0, skippedMassLoss: !0 };
    const d = [];
    for (const [b, E] of a.entries())
      if (!o.has(b))
        for (const C of E) d.push(C.path);
    if (await Fs(l, Rs, async (b) => {
      try {
        const E = await Wn(b), C = /* @__PURE__ */ new Set();
        for (const _ of E) {
          C.add(_);
          try {
            C.add(decodeURIComponent(_));
          } catch {
          }
        }
        for (const _ of a.get(b) ?? [])
          C.has(_.file) || d.push(_.path);
      } catch {
      }
    }), d.length === 0)
      return Qt = Date.now(), gt = !1, { removedCount: 0, skippedMassLoss: !1 };
    if (n >= eo && d.length / n >= to)
      return Qt = Date.now(), gt = !0, { removedCount: 0, skippedMassLoss: !0 };
    const f = [];
    return await Fs(d, Rs, async (b) => {
      await Ka(b) === "missing" && f.push(b);
    }), Qt = Date.now(), n >= eo && f.length / n >= to ? (gt = !0, { removedCount: 0, skippedMassLoss: !0 }) : (gt = !1, f.length ? { removedCount: ei(f, { immediate: !0 }), skippedMassLoss: !1 } : { removedCount: 0, skippedMassLoss: !1 });
  })().finally(() => {
    ss = null;
  }), await ss);
}
async function Vr(e) {
  const t = Te(e);
  if (!t || !/^user\/(images|files)\//i.test(t)) return "unknown";
  if (ss && await ss, gt) return "protected";
  if (fn.has(t)) return "unknown";
  fn.add(t);
  try {
    const s = await Ka(t);
    return s === "missing" ? gt ? "protected" : (ei([t], { immediate: !0 }), "pruned") : s;
  } finally {
    fn.delete(t);
  }
}
const wu = { class: "bsa-stamp-frame" }, Cu = { class: "bsa-stamp-top" }, _u = { class: "bsa-stamp-serial" }, Su = { class: "bsa-stamp-badges" }, Tu = {
  key: 0,
  class: "bsa-badge bsa-badge--archived"
}, Iu = {
  key: 1,
  class: "bsa-badge bsa-badge--count"
}, Au = {
  key: 2,
  class: "bsa-badge bsa-badge--nsfw"
}, Eu = { class: "bsa-stamp-media" }, Mu = ["src", "alt"], $u = {
  key: 0,
  class: "bsa-foil-sheen",
  "aria-hidden": "true"
}, Ou = {
  key: 1,
  class: "bsa-privacy-veil"
}, Lu = { class: "bsa-seal-emblem" }, Pu = { class: "bsa-veil-title" }, zu = {
  key: 3,
  class: "bsa-postmark-svg",
  viewBox: "0 0 88 88",
  "aria-hidden": "true"
}, Nu = {
  x: "44",
  y: "47",
  "text-anchor": "middle",
  "font-size": "9.5",
  "font-weight": "700",
  fill: "currentColor"
}, ju = {
  key: 1,
  class: "bsa-stamp-broken"
}, Du = {
  key: 2,
  class: "bsa-stamp-empty"
}, Bu = {
  class: "bsa-empty-ornament",
  "aria-hidden": "true"
}, Ru = { class: "bsa-empty-label" }, Fu = { class: "bsa-empty-cat" }, Uu = { class: "bsa-stamp-foot" }, Vu = ["title"], Hu = { class: "bsa-stamp-meta" }, Ku = { class: "bsa-stamp-sub" }, qu = {
  key: 0,
  class: "bsa-stamp-date"
}, Gu = /* @__PURE__ */ sa({
  __name: "StampCard",
  props: {
    item: {},
    index: {},
    theme: {},
    layoutMode: {},
    privacyMask: { type: Boolean },
    activeCharacter: {}
  },
  emits: ["open"],
  setup(e, { emit: t }) {
    const s = e, a = t, n = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(!1);
    We(
      () => [s.item.presetId, s.item.coverPath, s.privacyMask],
      () => {
        n.value = !1, i.value = !1;
      }
    );
    const o = J(() => s.item.coverPath ? Xe(s.item.coverPath) : ""), r = J(() => s.privacyMask && s.item.isNsfw && !i.value), l = J(() => s.item.visibleImages.length), d = J(() => `NO.${String(s.index + 1).padStart(3, "0")}`), f = J(() => {
      const v = s.item.lastUnlockedAt || s.item.firstUnlockedAt;
      if (!v) return "POST";
      const P = new Date(v), q = P.getFullYear(), W = String(P.getMonth() + 1).padStart(2, "0"), te = String(P.getDate()).padStart(2, "0");
      return `${q}.${W}.${te}`;
    }), g = J(() => {
      if (!s.item.unlocked) return s.item.categoryLabel;
      if (s.activeCharacter)
        return l.value > 1 ? `${s.activeCharacter} · ${l.value} 张` : s.activeCharacter;
      const v = s.item.triggeredCharacters;
      return v.length ? v.length === 1 ? v[0].name : `${v[0].name} 等 ${v.length} 位` : s.item.categoryLabel;
    }), b = J(() => `bsa-tape--${s.index % 4 + 1}`), E = J(() => {
      if (s.theme !== "star-journal") return {};
      const v = [-1.15, 0.95, -0.7, 1.2, -0.9, 0.75];
      return { "--bsa-tilt": `${v[s.index % v.length]}deg` };
    });
    function C(v) {
      v.stopPropagation(), i.value = !i.value;
    }
    function _() {
      n.value = !0;
      const v = s.item.coverPath;
      v && Vr(v);
    }
    return (v, P) => (T(), A("article", {
      class: Q(["bsa-stamp", [
        `bsa-stamp--${e.theme}`,
        `bsa-stamp--${e.layoutMode}`,
        e.item.unlocked ? "is-unlocked" : "is-locked",
        { "is-masked": r.value, "is-archived": e.item.archived }
      ]]),
      style: Ut(E.value),
      role: "button",
      tabindex: "0",
      onClick: P[0] || (P[0] = (q) => a("open", e.item)),
      onKeydown: P[1] || (P[1] = wd(ct((q) => a("open", e.item), ["prevent"]), ["enter"]))
    }, [
      e.theme === "star-journal" ? (T(), A("div", {
        key: 0,
        class: Q(["bsa-washi-tape", b.value]),
        "aria-hidden": "true"
      }, null, 2)) : G("", !0),
      c("div", wu, [
        c("div", Cu, [
          c("span", _u, $(d.value), 1),
          c("div", Su, [
            e.item.archived ? (T(), A("span", Tu, "绝版")) : G("", !0),
            e.item.unlocked && l.value > 1 ? (T(), A("span", Iu, "×" + $(l.value), 1)) : G("", !0),
            e.item.isNsfw && !e.privacyMask ? (T(), A("span", Au, "私密")) : G("", !0)
          ])
        ]),
        c("div", Eu, [
          e.item.unlocked && o.value && !n.value ? (T(), A(re, { key: 0 }, [
            c("img", {
              class: Q(["bsa-stamp-img", { "is-blurred": r.value }]),
              src: o.value,
              alt: r.value ? "私密特典已遮罩" : e.item.displayTitle,
              loading: "lazy",
              decoding: "async",
              onError: _
            }, null, 42, Mu),
            e.theme === "obsidian-gold" && !r.value ? (T(), A("div", $u)) : G("", !0),
            r.value ? (T(), A("div", Ou, [
              c("div", Lu, [
                R(V, {
                  name: "lock",
                  size: 18
                })
              ]),
              c("span", Pu, $(e.theme === "royal-post" ? "火漆封缄" : e.theme === "star-journal" ? "硫酸纸遮罩" : "私密典藏"), 1),
              c("button", {
                type: "button",
                class: "bsa-peek-btn",
                title: "临时掀开预览",
                onClick: C
              }, [
                R(V, {
                  name: "eye",
                  size: 13
                }),
                P[2] || (P[2] = c("span", null, "掀开预览", -1))
              ])
            ])) : e.privacyMask && e.item.isNsfw && i.value ? (T(), A("button", {
              key: 2,
              type: "button",
              class: "bsa-remask-btn",
              title: "重新盖上私密遮罩",
              onClick: C
            }, [
              R(V, {
                name: "eye-off",
                size: 13
              })
            ])) : G("", !0),
            e.theme === "royal-post" && !r.value ? (T(), A("svg", zu, [
              P[3] || (P[3] = Oc('<circle cx="44" cy="44" r="39" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2" data-v-d58b849c></circle><circle cx="44" cy="44" r="31" fill="none" stroke="currentColor" stroke-width="1.2" data-v-d58b849c></circle><line x1="14" y1="36" x2="74" y2="36" stroke="currentColor" stroke-width="1" data-v-d58b849c></line><line x1="14" y1="52" x2="74" y2="52" stroke="currentColor" stroke-width="1" data-v-d58b849c></line><text x="44" y="27" text-anchor="middle" font-size="8" letter-spacing="1.6" fill="currentColor" data-v-d58b849c>POSTAGE</text>', 5)),
              c("text", Nu, $(f.value), 1),
              P[4] || (P[4] = c("text", {
                x: "44",
                y: "65",
                "text-anchor": "middle",
                "font-size": "7.5",
                "letter-spacing": "1.4",
                fill: "currentColor"
              }, "COLLECTED", -1))
            ])) : G("", !0)
          ], 64)) : e.item.unlocked && n.value ? (T(), A("div", ju, [
            R(V, {
              name: "image",
              size: 24
            }),
            P[5] || (P[5] = c("span", { class: "bsa-broken-title" }, "原图链路失效", -1)),
            P[6] || (P[6] = c("span", { class: "bsa-broken-sub" }, "点击切换同款或整理", -1))
          ])) : (T(), A("div", Du, [
            c("div", Bu, [
              R(V, {
                name: e.item.isNsfw && e.privacyMask ? "lock" : "stamp",
                size: 24
              }, null, 8, ["name"])
            ]),
            c("span", Ru, $(e.item.isNsfw && e.privacyMask ? "私密待寄达" : "待寄达 · UNCOLLECTED"), 1),
            c("span", Fu, $(e.item.categoryLabel), 1)
          ]))
        ]),
        c("div", Uu, [
          c("div", {
            class: "bsa-stamp-title",
            title: r.value && !e.item.unlocked ? "私密特典" : e.item.displayTitle
          }, $(!e.item.unlocked && r.value ? "私密限定 · 未解锁" : e.item.displayTitle), 9, Vu),
          c("div", Hu, [
            c("span", Ku, $(g.value), 1),
            e.item.unlocked ? (T(), A("span", qu, $(f.value), 1)) : G("", !0)
          ])
        ])
      ])
    ], 38));
  }
}), Wu = /* @__PURE__ */ na(Gu, [["__scopeId", "data-v-d58b849c"]]), Xu = { class: "bsa-detail-head" }, Yu = { class: "bsa-detail-titles" }, Ju = { class: "bsa-detail-name-row" }, Zu = { class: "bsa-detail-title" }, Qu = { class: "bsa-detail-cat" }, ef = {
  key: 0,
  class: "bsa-detail-tag"
}, tf = {
  key: 0,
  class: "bsa-detail-renamed"
}, sf = { class: "bsa-detail-head-actions" }, af = { class: "bsa-detail-body bsa-scroll" }, nf = {
  key: 0,
  class: "bsa-detail-front"
}, of = ["src", "alt", "title"], rf = {
  key: 1,
  class: "bsa-detail-broken"
}, lf = {
  key: 2,
  class: "bsa-detail-veil"
}, cf = { class: "bsa-veil-seal" }, df = {
  key: 0,
  class: "bsa-detail-note"
}, uf = {
  key: 1,
  class: "bsa-artist-bar"
}, ff = { class: "bsa-artist-tag" }, pf = { class: "bsa-artist-name" }, gf = { class: "bsa-detail-toolbar" }, hf = ["disabled"], mf = ["disabled"], bf = {
  key: 2,
  class: "bsa-strip-section"
}, vf = { class: "bsa-strip-label" }, xf = { class: "bsa-strip-list bsa-scroll" }, yf = ["onClick"], kf = ["src", "alt"], wf = { class: "bsa-strip-char" }, Cf = {
  key: 3,
  class: "bsa-chars-bar"
}, _f = { class: "bsa-chars-label" }, Sf = { class: "bsa-chars-chips" }, Tf = ["onClick"], If = {
  key: 1,
  class: "bsa-detail-back"
}, Af = { class: "bsa-postcard" }, Ef = { class: "bsa-postcard-head" }, Mf = { class: "bsa-postcard-stamp" }, $f = { class: "bsa-postcard-grid" }, Of = { class: "bsa-postcard-row" }, Lf = { class: "bsa-v" }, Pf = {
  key: 0,
  class: "bsa-postcard-row"
}, zf = { class: "bsa-v" }, Nf = { class: "bsa-postcard-row" }, jf = { class: "bsa-v" }, Df = {
  key: 1,
  class: "bsa-postcard-row"
}, Bf = { class: "bsa-v" }, Rf = { class: "bsa-postcard-row" }, Ff = { class: "bsa-v" }, Uf = {
  key: 2,
  class: "bsa-postcard-row"
}, Vf = { class: "bsa-v bsa-v--artist" }, Hf = {
  key: 3,
  class: "bsa-postcard-row bsa-postcard-row--box"
}, Kf = { class: "bsa-prompt-box bsa-prompt-box--artist bsa-scroll" }, qf = {
  key: 4,
  class: "bsa-postcard-row"
}, Gf = { class: "bsa-v" }, Wf = {
  key: 5,
  class: "bsa-postcard-row"
}, Xf = { class: "bsa-v" }, Yf = { class: "bsa-postcard-row" }, Jf = { class: "bsa-v bsa-v--mono" }, Zf = {
  key: 0,
  class: "bsa-postcard-note"
}, Qf = {
  key: 1,
  class: "bsa-postcard-prompt"
}, ep = { class: "bsa-prompt-head" }, tp = { class: "bsa-prompt-box bsa-scroll" }, sp = {
  key: 1,
  class: "bsa-locked-detail"
}, ap = { class: "bsa-locked-emblem" }, np = { class: "bsa-locked-desc" }, ip = {
  key: 0,
  class: "bsa-locked-preview"
}, op = {
  key: 0,
  class: "bsa-detail-footnav"
}, rp = ["disabled"], lp = {
  key: 0,
  class: "bsa-same-slot-pager",
  title: "点击切换同款图，或按键盘 ← / → 方向键"
}, cp = { class: "bsa-same-step-label" }, dp = {
  key: 1,
  class: "bsa-slot-nav-hint"
}, up = ["disabled"], fp = { class: "bsa-confirm-card" }, pp = { class: "bsa-confirm-head" }, gp = { class: "bsa-confirm-icon" }, hp = { class: "bsa-confirm-preview" }, mp = { class: "bsa-confirm-thumb" }, bp = ["src", "alt"], vp = { class: "bsa-confirm-info" }, xp = { key: 0 }, yp = { class: "bsa-confirm-desc" }, kp = { class: "bsa-confirm-actions" }, wp = ["disabled"], Cp = ["disabled"], _p = { class: "bsa-lightbox-top" }, Sp = { class: "bsa-lightbox-left" }, Tp = { class: "bsa-lightbox-cap" }, Ip = {
  key: 0,
  class: "bsa-lightbox-pager"
}, Ap = { class: "bsa-lightbox-count" }, Ep = { class: "bsa-lightbox-actions" }, Mp = ["disabled"], $p = { class: "bsa-lb-hide-xs" }, Op = { class: "bsa-lb-hide-xs" }, Lp = ["src", "alt"], Pp = /* @__PURE__ */ sa({
  __name: "StampDetailModal",
  props: {
    item: {},
    theme: {},
    activeCharacter: {},
    hasPrevSlot: { type: Boolean },
    hasNextSlot: { type: Boolean }
  },
  emits: ["close", "select-character", "drawn", "sent-to-studio", "prev-slot", "next-slot"],
  setup(e, { emit: t }) {
    const s = e, a = t, n = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), o = /* @__PURE__ */ ee(!1), r = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(!1), f = /* @__PURE__ */ ee(!1), g = /* @__PURE__ */ ee(!1), b = /* @__PURE__ */ ee(!1), E = /* @__PURE__ */ ee(!1), C = /* @__PURE__ */ ee(!1), _ = /* @__PURE__ */ ee(null);
    let v = 0;
    const P = J(() => s.item ? s.item.visibleImages.length ? s.item.visibleImages : s.item.allImages : []);
    We(
      () => [s.item?.presetId, s.activeCharacter],
      () => {
        n.value = !1, o.value = !1, r.value = !1, f.value = !1, g.value = !1, l.value = !1, d.value = !1, E.value = !1, C.value = !1, _.value = null, s.item ? i.value = s.item.coverPath || P.value[P.value.length - 1]?.path || "" : i.value = "";
      },
      { immediate: !0 }
    );
    function q() {
      de.value || r.value || !B.value || (C.value = !1, E.value = !0);
    }
    function W() {
      E.value = !1, C.value = !1;
    }
    const te = J(() => {
      if (!P.value.length) return -1;
      const k = P.value.findIndex((m) => m.path === i.value);
      return k >= 0 ? k : P.value.length - 1;
    }), B = J(() => te.value < 0 ? null : P.value[te.value] ?? null);
    We(
      () => [s.item?.presetId, B.value?.path],
      async ([k, m]) => {
        const M = ++v;
        if (_.value = null, d.value = !1, !k || !m) return;
        const j = await xu(m);
        if (M !== v) return;
        _.value = j;
        const N = Qs(j);
        N && B.value && !B.value.artistName && su(k, m, N);
      },
      { immediate: !0 }
    );
    function K(k) {
      if (P.value.length <= 1) return;
      const m = (te.value + k + P.value.length) % P.value.length;
      me(P.value[m].path);
    }
    let ae = 0, Y = 0;
    function ie(k) {
      k.touches.length === 1 && (ae = k.touches[0].clientX, Y = k.touches[0].clientY);
    }
    function H(k) {
      if (k.changedTouches.length !== 1 || P.value.length <= 1 || E.value && C.value) return;
      const m = k.changedTouches[0].clientX - ae, M = k.changedTouches[0].clientY - Y;
      Math.abs(m) > 42 && Math.abs(m) > Math.abs(M) * 1.35 && K(m < 0 ? 1 : -1);
    }
    function fe(k) {
      if (s.item) {
        if (k.key === "Escape") {
          k.preventDefault(), k.stopImmediatePropagation(), k.stopPropagation(), f.value ? g.value || (f.value = !1) : E.value ? W() : a("close");
          return;
        }
        if (k.key === "ArrowLeft" || k.key === "ArrowRight") {
          if (f.value || P.value.length <= 1 || n.value && !E.value) return;
          const m = document.activeElement;
          if (m && /^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName)) return;
          k.preventDefault(), k.stopImmediatePropagation(), k.stopPropagation(), K(k.key === "ArrowRight" ? 1 : -1);
        }
      }
    }
    Ra(() => {
      window.addEventListener("keydown", fe, !0);
    }), Fa(() => {
      window.removeEventListener("keydown", fe, !0);
    });
    const L = J(() => s.item ? w.data.slots[s.item.presetId] ?? null : null), ce = J(
      () => s.item ? w.library?.presets.find((k) => k.id === s.item.presetId) ?? null : null
    ), ve = J(() => B.value ? ds(B.value, L.value, ce.value) : !!s.item?.isNsfw), de = J(() => w.prefs.privacyMask && ve.value && !o.value), se = J(() => {
      const k = B.value?.artistName?.trim() || _.value?.artist?.name?.trim() || "";
      return k || (_.value?.artist?.prompt?.trim() ? "未命名画师串" : "");
    }), ne = J(() => vu(_.value)), oe = J(() => {
      const k = _.value;
      if (!k) return "";
      const m = [];
      return k.model && m.push(k.model), k.width && k.height && m.push(`${k.width}×${k.height}`), k.params?.sampler && m.push(k.params.sampler), typeof k.params?.steps == "number" && m.push(`${k.params.steps} 步`), typeof k.params?.cfg == "number" && m.push(`CFG ${k.params.cfg}`), k.vibes?.length && m.push(`Vibe: ${k.vibes.map((M) => M.name || "未命名").join("、")}`), m.join(" · ");
    }), Ee = J(() => !L.value || !B.value ? !1 : L.value.globalCoverPath === B.value.path), _e = J(() => !s.activeCharacter || !L.value || !B.value ? !1 : L.value.characterCovers[s.activeCharacter] === B.value.path), Ie = J(
      () => /^user\/images\//i.test(B.value?.path ?? "")
    );
    function me(k) {
      i.value = k, r.value = !1, f.value = !1, C.value = !1;
    }
    function Le(k) {
      !s.item || !B.value || (k === "character" && s.activeCharacter ? eu(s.item.presetId, s.activeCharacter, B.value.path) && toastr?.success?.(`已设为「${s.activeCharacter}」专属册封面`, "特典集邮册") : Qd(s.item.presetId, B.value.path) && toastr?.success?.("已设为图鉴封面", "特典集邮册"));
    }
    function ue() {
      if (!s.item || !B.value) return;
      const k = !ve.value;
      tu(s.item.presetId, B.value.path, k), o.value = !k, toastr?.info?.(k ? "已为这张特典开启私密遮罩" : "已取消这张特典的私密遮罩", "特典集邮册");
    }
    function xe() {
      !s.item || !B.value || g.value || (f.value = !0);
    }
    function Pe(k) {
      const m = w.data.slots[k];
      return m ? s.activeCharacter ? m.images.filter((M) => M.character === s.activeCharacter) : m.images : [];
    }
    async function Me() {
      if (!s.item || !B.value || g.value) return;
      const k = s.item.presetId, m = B.value.path, M = Math.max(0, te.value);
      g.value = !0;
      try {
        const j = await mu(m);
        iu(k, m, { immediate: !0 }), f.value = !1, E.value = !1;
        const N = Pe(k);
        N.length ? (i.value = N[Math.min(M, N.length - 1)].path, r.value = !1) : a("close"), toastr?.info?.(
          j.deletedFile ? "已永久删除原图文件，并同步移出集邮册记录" : "已从集邮册移出该条历史图记录（不删磁盘原文件）",
          "特典集邮册"
        );
      } catch (j) {
        const N = j instanceof Error ? j.message : "删除失败，请检查服务端连接";
        toastr?.warning?.(N, "特典集邮册");
      } finally {
        g.value = !1;
      }
    }
    function $e() {
      if (!B.value || r.value) return;
      hu({
        path: B.value.path,
        character: B.value.character,
        prompt: B.value.prompt,
        seed: B.value.seed
      }) ? (a("sent-to-studio"), a("close")) : toastr?.warning?.("未检测到支持绘台联动的柏宝绘·二创冬雪版，请升级冬雪版后再试", "特典集邮册");
    }
    async function we() {
      if (!(!B.value || b.value)) {
        b.value = !0;
        try {
          const k = s.item?.displayTitle || "特典画片", m = B.value.character || "";
          await jd(
            B.value.path,
            m ? `${m}_${k}` : k
          ) ? toastr?.success?.("已开始下载原图", "特典集邮册") : toastr?.warning?.("原图下载失败，请稍后重试", "特典集邮册");
        } finally {
          b.value = !1;
        }
      }
    }
    async function Ne() {
      r.value = !0;
      const k = s.item?.presetId, m = B.value?.path;
      if (!k || !m) return;
      const M = Math.max(0, te.value);
      if (await Vr(m) === "pruned") {
        const N = Pe(k);
        N.length ? (i.value = N[Math.min(M, N.length - 1)].path, r.value = !1) : a("close"), toastr?.info?.("检测到该原图已删除，已从集邮册同步移出", "特典集邮册");
      }
    }
    async function h() {
      const k = B.value?.prompt || s.item?.libraryPrompt || "";
      if (k)
        try {
          await navigator.clipboard.writeText(k), l.value = !0, setTimeout(() => {
            l.value = !1;
          }, 1800);
        } catch {
          toastr?.warning?.("复制失败，请手动选中复制", "特典集邮册");
        }
    }
    async function y() {
      const k = ne.value || se.value;
      if (k)
        try {
          await navigator.clipboard.writeText(k), d.value = !0, setTimeout(() => {
            d.value = !1;
          }, 1800);
        } catch {
          toastr?.warning?.("复制失败，请手动选中复制", "特典集邮册");
        }
    }
    function I() {
      if (!s.item) return;
      gu(s.item.presetId) ? (a("drawn"), a("close")) : toastr?.warning?.("请先进入一个角色聊天，再从集邮册补抽这一款盲盒", "特典集邮册");
    }
    function z(k) {
      if (!k) return "未知时间";
      const m = new Date(k), M = (j) => String(j).padStart(2, "0");
      return `${m.getFullYear()}-${M(m.getMonth() + 1)}-${M(m.getDate())} ${M(m.getHours())}:${M(m.getMinutes())}`;
    }
    return (k, m) => e.item ? (T(), A("div", {
      key: 0,
      class: "bsa-detail-mask",
      onClick: m[15] || (m[15] = ct((M) => a("close"), ["self"]))
    }, [
      c("div", {
        class: Q(["bsa-detail-sheet", `bsa-theme--${e.theme}`]),
        role: "dialog",
        "aria-modal": "true"
      }, [
        c("header", Xu, [
          c("div", Yu, [
            c("div", Ju, [
              c("h3", Zu, $(!e.item.unlocked && de.value ? "私密限定 · 未解锁" : e.item.displayTitle), 1),
              c("span", Qu, $(e.item.categoryLabel), 1),
              e.item.archived ? (T(), A("span", ef, "典藏绝版")) : G("", !0)
            ]),
            e.item.currentLibraryTitle ? (T(), A("p", tf, " 原解锁名已保留 · 当前词库名：" + $(e.item.currentLibraryTitle), 1)) : G("", !0)
          ]),
          c("div", sf, [
            e.item.unlocked ? (T(), A("button", {
              key: 0,
              type: "button",
              class: Q(["bsa-action-pill", { "is-active": n.value }]),
              onClick: m[0] || (m[0] = (M) => n.value = !n.value)
            }, [
              R(V, {
                name: "flip",
                size: 14
              }),
              c("span", null, $(n.value ? "看正面画片" : "翻看邮票背面"), 1)
            ], 2)) : G("", !0),
            c("button", {
              type: "button",
              class: "bsa-close-circle",
              title: "关闭",
              onClick: m[1] || (m[1] = (M) => a("close"))
            }, [
              R(V, {
                name: "close",
                size: 16
              })
            ])
          ])
        ]),
        c("div", af, [
          e.item.unlocked && B.value ? (T(), A(re, { key: 0 }, [
            n.value ? (T(), A("div", If, [
              c("div", Af, [
                c("div", Ef, [
                  m[23] || (m[23] = c("span", { class: "bsa-postcard-kicker" }, "POSTCARD ARCHIVE · 特典档案卡", -1)),
                  c("span", Mf, $(z(B.value.unlockedAt)), 1)
                ]),
                c("div", $f, [
                  c("div", Of, [
                    m[24] || (m[24] = c("span", { class: "bsa-k" }, "保留原名", -1)),
                    c("span", Lf, $(e.item.displayTitle), 1)
                  ]),
                  e.item.currentLibraryTitle ? (T(), A("div", Pf, [
                    m[25] || (m[25] = c("span", { class: "bsa-k" }, "现词库名", -1)),
                    c("span", zf, $(e.item.currentLibraryTitle), 1)
                  ])) : G("", !0),
                  c("div", Nf, [
                    m[26] || (m[26] = c("span", { class: "bsa-k" }, "归属角色", -1)),
                    c("span", jf, $(B.value.character), 1)
                  ]),
                  B.value.cast.length ? (T(), A("div", Df, [
                    m[27] || (m[27] = c("span", { class: "bsa-k" }, "画面参演", -1)),
                    c("span", Bf, $(B.value.cast.join(" · ")), 1)
                  ])) : G("", !0),
                  c("div", Rf, [
                    m[28] || (m[28] = c("span", { class: "bsa-k" }, "解锁进度", -1)),
                    c("span", Ff, "共 " + $(e.item.allImages.length) + " 张 · 涉及 " + $(e.item.triggeredCharacters.length) + " 位角色", 1)
                  ]),
                  se.value ? (T(), A("div", Uf, [
                    m[29] || (m[29] = c("span", { class: "bsa-k" }, "画师串", -1)),
                    c("span", Vf, [
                      c("strong", null, $(se.value), 1),
                      ne.value && !de.value ? (T(), A("button", {
                        key: 0,
                        type: "button",
                        class: "bsa-copy-btn bsa-copy-btn--inline",
                        onClick: y
                      }, [
                        R(V, {
                          name: d.value ? "check" : "copy",
                          size: 11
                        }, null, 8, ["name"]),
                        c("span", null, $(d.value ? "已复制" : "复制"), 1)
                      ])) : G("", !0)
                    ])
                  ])) : G("", !0),
                  ne.value && !de.value ? (T(), A("div", Hf, [
                    m[30] || (m[30] = c("span", { class: "bsa-k" }, "整串内容", -1)),
                    c("pre", Kf, $(ne.value), 1)
                  ])) : G("", !0),
                  oe.value ? (T(), A("div", qf, [
                    m[31] || (m[31] = c("span", { class: "bsa-k" }, "出图规格", -1)),
                    c("span", Gf, $(oe.value), 1)
                  ])) : G("", !0),
                  B.value.seed !== null ? (T(), A("div", Wf, [
                    m[32] || (m[32] = c("span", { class: "bsa-k" }, "生成种子", -1)),
                    c("span", Xf, $(B.value.seed), 1)
                  ])) : G("", !0),
                  c("div", Yf, [
                    m[33] || (m[33] = c("span", { class: "bsa-k" }, "图片链路", -1)),
                    c("span", Jf, $(B.value.path), 1)
                  ])
                ]),
                B.value.note ? (T(), A("div", Zf, [
                  m[34] || (m[34] = c("span", { class: "bsa-k" }, "特典题记", -1)),
                  c("p", null, "「" + $(B.value.note) + "」", 1)
                ])) : G("", !0),
                B.value.prompt ? (T(), A("div", Qf, [
                  c("div", ep, [
                    m[35] || (m[35] = c("span", { class: "bsa-k" }, "生图提示词", -1)),
                    c("button", {
                      type: "button",
                      class: "bsa-copy-btn",
                      onClick: h
                    }, [
                      R(V, {
                        name: l.value ? "check" : "copy",
                        size: 12
                      }, null, 8, ["name"]),
                      c("span", null, $(l.value ? "已复制" : "复制"), 1)
                    ])
                  ]),
                  c("pre", tp, $(de.value ? "（私密遮罩开启中，请先在正面掀开查看）" : B.value.prompt), 1)
                ])) : G("", !0)
              ])
            ])) : (T(), A("div", nf, [
              c("div", {
                class: "bsa-detail-stage",
                onTouchstartPassive: ie,
                onTouchendPassive: H
              }, [
                r.value ? (T(), A("div", rf, [
                  R(V, {
                    name: "image",
                    size: 36
                  }),
                  m[16] || (m[16] = c("p", null, "原图路径已失效（可能已在图库删除或更换了设备）", -1)),
                  c("small", null, $(B.value.path), 1)
                ])) : (T(), A("img", {
                  key: 0,
                  class: Q(["bsa-detail-img", { "is-blurred": de.value, "is-clickable": !de.value }]),
                  src: F(Xe)(B.value.path),
                  alt: e.item.displayTitle,
                  title: de.value ? "" : "点击放大查看原图",
                  onClick: q,
                  onError: Ne
                }, null, 42, of)),
                de.value && !r.value ? (T(), A("div", lf, [
                  c("div", cf, [
                    R(V, {
                      name: "lock",
                      size: 22
                    })
                  ]),
                  m[18] || (m[18] = c("p", null, "已启用私密遮罩保护", -1)),
                  c("button", {
                    type: "button",
                    class: "bsa-veil-open-btn",
                    onClick: m[2] || (m[2] = (M) => o.value = !0)
                  }, [
                    R(V, {
                      name: "eye",
                      size: 14
                    }),
                    m[17] || (m[17] = je(" 临时掀开查看 ", -1))
                  ])
                ])) : G("", !0)
              ], 32),
              B.value.note && !de.value ? (T(), A("blockquote", df, " 「" + $(B.value.note) + "」 ", 1)) : G("", !0),
              se.value && !de.value ? (T(), A("div", uf, [
                c("span", ff, [
                  R(V, {
                    name: "brush",
                    size: 13
                  }),
                  m[19] || (m[19] = c("span", { class: "bsa-artist-label" }, "画师串", -1)),
                  c("strong", pf, $(se.value), 1)
                ])
              ])) : G("", !0),
              c("div", gf, [
                e.activeCharacter ? (T(), A("button", {
                  key: 0,
                  type: "button",
                  class: Q(["bsa-tool-btn", { "is-current": _e.value }]),
                  onClick: m[3] || (m[3] = (M) => Le("character"))
                }, [
                  R(V, {
                    name: "crown",
                    size: 14
                  }),
                  c("span", null, $(_e.value ? "当前角色封面" : `设为「${e.activeCharacter}」封面`), 1)
                ], 2)) : G("", !0),
                c("button", {
                  type: "button",
                  class: Q(["bsa-tool-btn", { "is-current": Ee.value }]),
                  onClick: m[4] || (m[4] = (M) => Le("global"))
                }, [
                  R(V, {
                    name: "crown",
                    size: 14
                  }),
                  c("span", null, $(Ee.value ? "当前图鉴封面" : "设为图鉴封面"), 1)
                ], 2),
                c("button", {
                  type: "button",
                  class: "bsa-tool-btn",
                  onClick: ue
                }, [
                  R(V, {
                    name: ve.value ? "unlock" : "lock",
                    size: 14
                  }, null, 8, ["name"]),
                  c("span", null, $(ve.value ? "取消私密遮罩" : "标记私密遮罩"), 1)
                ]),
                c("button", {
                  type: "button",
                  class: "bsa-tool-btn bsa-tool-btn--danger",
                  disabled: g.value,
                  onClick: xe
                }, [
                  R(V, {
                    name: "trash",
                    size: 14
                  }),
                  m[20] || (m[20] = c("span", null, "删除", -1))
                ], 8, hf),
                c("button", {
                  type: "button",
                  class: "bsa-tool-btn bsa-tool-btn--studio",
                  disabled: r.value,
                  title: "送入柏宝绘绘台（图生图 / 重绘 / 修图 / 精准参考）",
                  onClick: $e
                }, [
                  R(V, {
                    name: "send-studio",
                    size: 14
                  }),
                  m[21] || (m[21] = c("span", null, "绘台", -1))
                ], 8, mf)
              ]),
              P.value.length > 1 ? (T(), A("div", bf, [
                c("div", vf, " 同款已收录 " + $(P.value.length) + " 张（点选预览或更换封面） ", 1),
                c("div", xf, [
                  (T(!0), A(re, null, ze(P.value, (M, j) => (T(), A("button", {
                    key: M.path,
                    type: "button",
                    class: Q(["bsa-strip-thumb", { "is-selected": M.path === B.value.path }]),
                    onClick: (N) => me(M.path)
                  }, [
                    c("img", {
                      src: F(Xe)(M.path),
                      alt: `第 ${j + 1} 张`,
                      class: Q({
                        "is-blurred": F(w).prefs.privacyMask && F(ds)(M, L.value, ce.value)
                      }),
                      loading: "lazy"
                    }, null, 10, kf),
                    c("span", wf, $(M.character), 1)
                  ], 10, yf))), 128))
                ])
              ])) : G("", !0),
              e.item.triggeredCharacters.length ? (T(), A("div", Cf, [
                c("span", _f, [
                  R(V, {
                    name: "users",
                    size: 13
                  }),
                  m[22] || (m[22] = je(" 触发过此特典的角色： ", -1))
                ]),
                c("div", Sf, [
                  (T(!0), A(re, null, ze(e.item.triggeredCharacters, (M) => (T(), A("button", {
                    key: M.name,
                    type: "button",
                    class: Q(["bsa-char-chip", { "is-active": M.name === e.activeCharacter }]),
                    onClick: (j) => {
                      a("select-character", M.name), a("close");
                    }
                  }, [
                    c("span", null, $(M.name), 1),
                    c("small", null, "×" + $(M.count), 1)
                  ], 10, Tf))), 128))
                ])
              ])) : G("", !0)
            ]))
          ], 64)) : (T(), A("div", sp, [
            c("div", ap, [
              R(V, {
                name: de.value ? "lock" : "gift",
                size: 36
              }, null, 8, ["name"])
            ]),
            c("h4", null, $(de.value ? "私密限定 · 尚未解锁" : e.item.displayTitle), 1),
            c("p", np, " 分类：" + $(e.item.categoryLabel) + " · 尚未在任何聊天中收集到这款特典盲盒。 ", 1),
            e.item.libraryPrompt && !de.value ? (T(), A("div", ip, [
              m[36] || (m[36] = c("span", { class: "bsa-k" }, "盲盒风格指引", -1)),
              c("p", null, $(e.item.libraryPrompt), 1)
            ])) : G("", !0),
            F(w).bridgeConnected ? (T(), A("button", {
              key: 1,
              type: "button",
              class: "bsa-draw-cta",
              onClick: I
            }, [
              R(V, {
                name: "sparkles",
                size: 15
              }),
              m[37] || (m[37] = c("span", null, "去当前楼层补抽这一款", -1))
            ])) : G("", !0)
          ]))
        ]),
        e.hasPrevSlot || e.hasNextSlot || P.value.length > 1 ? (T(), A("footer", op, [
          c("button", {
            type: "button",
            class: "bsa-slot-nav-btn",
            disabled: !e.hasPrevSlot,
            onClick: m[5] || (m[5] = (M) => a("prev-slot"))
          }, [
            R(V, {
              name: "chevron-left",
              size: 15
            }),
            m[38] || (m[38] = c("span", null, "上一款特典", -1))
          ], 8, rp),
          P.value.length > 1 ? (T(), A("div", lp, [
            c("button", {
              type: "button",
              class: "bsa-same-step-btn",
              "aria-label": "上一张同款图",
              onClick: m[6] || (m[6] = (M) => K(-1))
            }, [
              R(V, {
                name: "chevron-left",
                size: 14
              })
            ]),
            c("span", cp, "同款 " + $(te.value + 1) + "/" + $(P.value.length), 1),
            c("button", {
              type: "button",
              class: "bsa-same-step-btn",
              "aria-label": "下一张同款图",
              onClick: m[7] || (m[7] = (M) => K(1))
            }, [
              R(V, {
                name: "chevron-right",
                size: 14
              })
            ])
          ])) : (T(), A("span", dp, "点击图片可放大查看")),
          c("button", {
            type: "button",
            class: "bsa-slot-nav-btn",
            disabled: !e.hasNextSlot,
            onClick: m[8] || (m[8] = (M) => a("next-slot"))
          }, [
            m[39] || (m[39] = c("span", null, "下一款特典", -1)),
            R(V, {
              name: "chevron-right",
              size: 15
            })
          ], 8, up)
        ])) : G("", !0)
      ], 2),
      f.value && B.value ? (T(), A("div", {
        key: 0,
        class: "bsa-confirm-mask",
        role: "alertdialog",
        "aria-modal": "true",
        "aria-label": "确认删除图片",
        onClick: m[10] || (m[10] = ct((M) => !g.value && (f.value = !1), ["self"]))
      }, [
        c("div", fp, [
          c("div", pp, [
            c("span", gp, [
              R(V, {
                name: "trash",
                size: 18
              })
            ]),
            c("h4", null, $(Ie.value ? "确认永久删除这张图片？" : "确认移出这条历史图记录？"), 1)
          ]),
          c("div", hp, [
            c("div", mp, [
              c("img", {
                src: F(Xe)(B.value.path),
                alt: e.item.displayTitle,
                class: Q({ "is-blurred": de.value })
              }, null, 10, bp)
            ]),
            c("div", vp, [
              c("strong", null, $(e.item.displayTitle), 1),
              c("small", null, $(B.value.character) + " · " + $(z(B.value.unlockedAt)), 1),
              se.value ? (T(), A("small", xp, "画师串：" + $(se.value), 1)) : G("", !0)
            ])
          ]),
          c("p", yp, [
            Ie.value ? (T(), A(re, { key: 0 }, [
              m[40] || (m[40] = je(" 将同步删除服务器", -1)),
              m[41] || (m[41] = c("strong", null, "原始图片文件", -1)),
              m[42] || (m[42] = je("、侧写元数据与集邮册记录，删除后无法恢复。 ", -1))
            ], 64)) : (T(), A(re, { key: 1 }, [
              je(" 该图片为早期历史图，确认后将仅从集邮册移出记录，不删除磁盘原文件。 ")
            ], 64))
          ]),
          c("div", kp, [
            c("button", {
              type: "button",
              class: "bsa-confirm-btn",
              disabled: g.value,
              onClick: m[9] || (m[9] = (M) => f.value = !1)
            }, " 取消 ", 8, wp),
            c("button", {
              type: "button",
              class: "bsa-confirm-btn bsa-confirm-btn--danger",
              disabled: g.value,
              onClick: Me
            }, $(g.value ? "删除中…" : Ie.value ? "确认永久删除" : "确认移出"), 9, Cp)
          ])
        ])
      ])) : G("", !0),
      E.value && B.value && !de.value ? (T(), A("div", {
        key: 1,
        class: "bsa-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "放大查看原图",
        onClick: ct(W, ["self"])
      }, [
        c("div", _p, [
          c("div", Sp, [
            c("span", Tp, $(e.item.displayTitle), 1),
            P.value.length > 1 ? (T(), A("div", Ip, [
              c("button", {
                type: "button",
                class: "bsa-lightbox-step",
                "aria-label": "上一张同款图",
                onClick: m[11] || (m[11] = (M) => K(-1))
              }, [
                R(V, {
                  name: "chevron-left",
                  size: 15
                })
              ]),
              c("span", Ap, $(te.value + 1) + "/" + $(P.value.length), 1),
              c("button", {
                type: "button",
                class: "bsa-lightbox-step",
                "aria-label": "下一张同款图",
                onClick: m[12] || (m[12] = (M) => K(1))
              }, [
                R(V, {
                  name: "chevron-right",
                  size: 15
                })
              ])
            ])) : G("", !0)
          ]),
          c("div", Ep, [
            c("button", {
              type: "button",
              class: "bsa-lightbox-btn",
              disabled: b.value,
              title: "保存原图到本地设备",
              onClick: we
            }, [
              R(V, {
                name: "download",
                size: 15
              }),
              c("span", $p, $(b.value ? "下载中…" : "下载原图"), 1)
            ], 8, Mp),
            c("button", {
              type: "button",
              class: "bsa-lightbox-btn",
              onClick: m[13] || (m[13] = (M) => C.value = !C.value)
            }, [
              R(V, {
                name: C.value ? "minimize" : "maximize",
                size: 15
              }, null, 8, ["name"]),
              c("span", Op, $(C.value ? "适应屏幕" : "放大原图"), 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-lightbox-close",
              title: "关闭灯箱 (Esc)",
              onClick: W
            }, [
              R(V, {
                name: "close",
                size: 18
              })
            ])
          ])
        ]),
        c("div", {
          class: "bsa-lightbox-canvas bsa-scroll",
          onClick: ct(W, ["self"]),
          onTouchstartPassive: ie,
          onTouchendPassive: H
        }, [
          c("img", {
            src: F(Xe)(B.value.path),
            alt: e.item.displayTitle,
            class: Q(["bsa-lightbox-img", { "is-zoomed": C.value }]),
            onClick: m[14] || (m[14] = ct((M) => C.value = !C.value, ["stop"]))
          }, null, 10, Lp)
        ], 32)
      ])) : G("", !0)
    ])) : G("", !0);
  }
}), zp = /* @__PURE__ */ na(Pp, [["__scopeId", "data-v-36635ba4"]]);
function so(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Np(e) {
  const t = `帷幕尚未拉起之前，所有值得私藏的瞬间都该被妥善装裱、缄于火漆之下。从初遇的那场晚风算起，我们已在这座私人沙龙里共度了 ${e.companionDays} 天——这册编号档案从不对外展陈，只留待漫长的冬夜里，在壁炉与烛影间重温那些令心跳失衡的华美幕间。`, s = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(s).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${so(e.bookTitle)} — 欧式巴洛克金雕典藏本</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Noto+Serif+SC:wght@400;500;600;700;900&display=swap');

  :root {
    --bg-obsidian: #0a0807;
    --emerald-deep: #0b1c17;
    --ivory-1: #f7efe0;
    --ink-ivory: #241911;
    --ink-ivory-soft: #68523d;
    --gold-bright: #fff3c4;
    --gold-main: #dfb764;
    --gold-foil: linear-gradient(135deg, #fff6d1 0%, #e5be67 28%, #9b6e22 54%, #f7df99 78%, #b68432 100%);
    --gold-text: linear-gradient(180deg, #fff8dc 0%, #ecc774 48%, #b38231 100%);
    --crimson-wax: radial-gradient(circle at 32% 28%, #c93b4f 0%, #861828 58%, #470912 100%);
    --font-ornate: 'Cinzel Decorative', 'Cinzel', Georgia, serif;
    --font-latin: 'Cinzel', 'Cormorant Garamond', Georgia, serif;
    --font-italic: 'Cormorant Garamond', Georgia, serif;
    --font-serif: 'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

  html, body {
    width: 100%; height: 100%; height: 100vh; height: 100dvh;
    overflow: hidden; background: var(--bg-obsidian); color: #f6ebd6;
    font-family: var(--font-serif); -webkit-font-smoothing: antialiased;
  }

  .palace-backdrop {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(56% 50% at 22% 16%, rgba(223, 183, 100, 0.16), transparent 68%),
      radial-gradient(50% 48% at 82% 84%, rgba(134, 24, 40, 0.22), transparent 68%),
      radial-gradient(62% 52% at 50% 50%, rgba(19, 44, 36, 0.34), transparent 76%),
      linear-gradient(180deg, #090706 0%, #110c0a 100%);
  }

  .damask-veil {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 0; pointer-events: none; opacity: 0.24;
    background-image:
      radial-gradient(circle at 50% 50%, rgba(223, 183, 100, 0.18) 0 1px, transparent 1.5px),
      repeating-linear-gradient(45deg, rgba(223, 183, 100, 0.05) 0 1px, transparent 1px 22px),
      repeating-linear-gradient(-45deg, rgba(223, 183, 100, 0.05) 0 1px, transparent 1px 22px);
    background-size: 32px 32px;
  }

  .app-shell {
    position: relative; z-index: 1; width: 100%; height: 100%;
    display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    padding: 14px 20px max(16px, env(safe-area-inset-bottom)); gap: 12px;
  }

  .top-bar {
    width: 100%; max-width: 1120px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
    transition: opacity 0.22s ease, transform 0.22s ease;
  }
  body.immersive .top-bar { opacity: 0; pointer-events: none; height: 0; overflow: hidden; margin: -6px 0; }

  .brand-crest { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .brand-fleur { color: var(--gold-main); font-size: 16px; text-shadow: 0 0 12px rgba(223, 183, 100, 0.5); flex-shrink: 0; }
  .brand-label { font-family: var(--font-latin); font-size: 12px; letter-spacing: 0.18em; color: var(--gold-bright); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .top-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .top-btn {
    appearance: none; border: 1px solid rgba(223, 183, 100, 0.48);
    background: linear-gradient(180deg, rgba(223, 183, 100, 0.14), rgba(18, 12, 8, 0.72));
    color: var(--gold-bright); font-family: var(--font-serif); font-size: 12px; letter-spacing: 0.08em;
    padding: 6px 13px; border-radius: 999px; cursor: pointer;
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    transition: border-color 0.2s, background 0.2s, transform 0.15s; flex-shrink: 0;
  }
  .top-btn:hover { border-color: var(--gold-bright); background: linear-gradient(180deg, rgba(223, 183, 100, 0.28), rgba(45, 30, 12, 0.85)); }
  .top-btn:active { transform: scale(0.97); }

  .exit-immersive {
    position: fixed; top: 14px; right: 16px; z-index: 40; display: none;
    border: 1px solid rgba(223, 183, 100, 0.65); background: rgba(16, 12, 8, 0.85);
    color: var(--gold-bright); font-family: var(--font-serif); font-size: 12px; padding: 6px 14px; border-radius: 999px; cursor: pointer;
  }
  body.immersive .exit-immersive { display: inline-flex; }

  .book-stage { position: relative; flex: 1; width: 100%; max-width: 1120px; min-height: 0; display: flex; align-items: center; justify-content: center; }

  .folio-frame {
    position: relative; width: 100%; height: 100%; max-height: 700px; border-radius: 16px; overflow: hidden;
    background: var(--emerald-deep); border: 1.5px solid rgba(223, 183, 100, 0.62);
    box-shadow: 0 36px 96px rgba(0, 0, 0, 0.82), 0 0 0 1px rgba(255, 243, 196, 0.14) inset, 0 0 64px rgba(223, 183, 100, 0.12);
  }
  .folio-frame::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, transparent, #dfb764 20%, #fff6d1 50%, #dfb764 80%, transparent);
    z-index: 30; pointer-events: none;
  }
  .folio-frame.is-turning-next { animation: turnNext 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
  .folio-frame.is-turning-prev { animation: turnPrev 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
  @keyframes turnNext { 0% { opacity: 0.36; transform: translateX(22px) scale(0.992); } 100% { opacity: 1; transform: translateX(0) scale(1); } }
  @keyframes turnPrev { 0% { opacity: 0.36; transform: translateX(-22px) scale(0.992); } 100% { opacity: 1; transform: translateX(0) scale(1); } }

  .page-viewport { width: 100%; height: 100%; position: relative; }

  /* 封面 */
  .baroque-cover {
    position: relative; width: 100%; height: 100%;
    background:
      radial-gradient(62% 58% at 50% 42%, rgba(223, 183, 100, 0.16), transparent 68%),
      radial-gradient(80% 70% at 15% 15%, rgba(134, 24, 40, 0.25), transparent 65%),
      linear-gradient(155deg, #163026 0%, #0b1b16 52%, #07110e 100%);
    overflow: hidden; cursor: pointer; display: grid; grid-template-columns: 1.08fr 0.92fr; align-items: stretch;
  }
  .baroque-cover::before {
    content: ''; position: absolute; top: 0; right: 0; bottom: 0; left: 0;
    background-image:
      radial-gradient(circle at 50% 50%, rgba(245, 223, 157, 0.08) 0 1px, transparent 1.5px),
      repeating-linear-gradient(45deg, rgba(223, 183, 100, 0.045) 0 1px, transparent 1px 18px),
      repeating-linear-gradient(-45deg, rgba(223, 183, 100, 0.045) 0 1px, transparent 1px 18px);
    background-size: 26px 26px; pointer-events: none; z-index: 1;
  }
  .cover-filigree-frame { position: absolute; top: 10px; right: 10px; bottom: 10px; left: 10px; z-index: 12; pointer-events: none; }
  .cover-filigree-frame svg { width: 100%; height: 100%; display: block; }

  .cover-arch-col { position: relative; z-index: 4; padding: 36px 22px 36px 44px; display: flex; align-items: center; justify-content: center; }
  .gilded-arch-outer {
    position: relative; width: 100%; height: 100%; max-width: 470px; max-height: 610px; padding: 11px;
    border-radius: 240px 240px 14px 14px; background: var(--gold-foil);
    box-shadow: 0 26px 64px rgba(0, 0, 0, 0.72), 0 0 36px rgba(223, 183, 100, 0.24), inset 0 2px 5px rgba(255, 250, 224, 0.75);
    display: flex;
  }
  .arch-crown-jewel { position: absolute; top: -15px; left: 50%; transform: translateX(-50%); width: 138px; height: 36px; z-index: 6; filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.65)); }
  .gilded-arch-inner { position: relative; width: 100%; height: 100%; padding: 6px; border-radius: 230px 230px 9px 9px; background: #14090c; border: 1px solid rgba(255, 243, 196, 0.65); overflow: hidden; }
  .gilded-arch-inner img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; border-radius: 224px 224px 6px 6px; display: block; transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1); }
  .baroque-cover:hover .gilded-arch-inner img { transform: scale(1.045); }
  .arch-gloss { position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: linear-gradient(135deg, rgba(255, 245, 204, 0.16) 0%, transparent 38%, transparent 70%, rgba(12, 8, 6, 0.42) 100%); pointer-events: none; border-radius: 224px 224px 6px 6px; }

  .cover-royal-col { position: relative; z-index: 5; padding: 46px 52px 42px 24px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; }
  .royal-top-crest { display: flex; flex-direction: column; align-items: center; gap: 10px; }
  .royal-emblem-svg { width: 112px; height: 54px; filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.55)); }
  .royal-latin-kicker { font-family: var(--font-ornate); font-size: 11.5px; letter-spacing: 0.24em; color: var(--gold-bright); text-shadow: 0 2px 10px rgba(0, 0, 0, 0.6); }
  .royal-title-block { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 20px 14px; }
  .royal-divider { width: 86%; height: 18px; display: block; }
  .royal-cn-name {
    font-family: var(--font-serif); font-size: clamp(36px, 4.6vw, 58px); font-weight: 900; letter-spacing: 0.14em; line-height: 1.1;
    background: var(--gold-text); -webkit-background-clip: text; background-clip: text; color: transparent;
    filter: drop-shadow(0 6px 18px rgba(0, 0, 0, 0.6)); word-break: break-word;
  }
  .royal-edition-name { font-family: var(--font-serif); font-size: 15px; letter-spacing: 0.22em; color: #f6ebd6; font-weight: 600; }
  .royal-days-medallion {
    display: inline-flex; align-items: center; gap: 10px; padding: 7px 18px; border-radius: 999px;
    background: linear-gradient(180deg, rgba(134, 24, 40, 0.72), rgba(71, 9, 18, 0.88));
    border: 1px solid rgba(223, 183, 100, 0.72);
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45), inset 0 1px 2px rgba(255, 243, 196, 0.35);
    font-size: 12.5px; letter-spacing: 0.14em; color: var(--gold-bright);
  }
  .royal-bottom-seal { width: 100%; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .cover-date-band { font-family: var(--font-latin); font-size: 13px; letter-spacing: 0.18em; color: rgba(245, 223, 157, 0.88); }
  .cover-cta-row { display: inline-flex; align-items: center; gap: 14px; }
  .wax-seal-3d {
    width: 50px; height: 50px; border-radius: 50%; background: var(--crimson-wax); border: 2px solid rgba(245, 223, 157, 0.55);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.65), inset 0 2px 6px rgba(255, 210, 215, 0.35), inset 0 -4px 8px rgba(40, 4, 10, 0.75);
    display: inline-flex; align-items: center; justify-content: center;
    font-family: var(--font-ornate); font-size: 18px; font-weight: 700; color: var(--gold-bright); flex-shrink: 0;
  }
  .gilded-cta-btn {
    display: inline-flex; align-items: center; gap: 10px; padding: 11px 22px; border-radius: 999px;
    background: linear-gradient(135deg, rgba(223, 183, 100, 0.24), rgba(140, 96, 32, 0.36));
    border: 1px solid var(--gold-main); color: var(--gold-bright);
    font-family: var(--font-serif); font-size: 13px; letter-spacing: 0.16em;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.42); transition: transform 0.22s, background 0.22s, color 0.22s;
  }
  .baroque-cover:hover .gilded-cta-btn { background: var(--gold-foil); color: #1c1206; font-weight: 700; transform: translateX(3px); }

  /* 扉页 */
  .frontispiece-page {
    position: relative; width: 100%; height: 100%;
    background: radial-gradient(60% 60% at 24% 20%, rgba(255, 253, 245, 0.85), transparent 64%), radial-gradient(50% 50% at 85% 85%, rgba(202, 162, 88, 0.22), transparent 64%), var(--ivory-1);
    color: var(--ink-ivory); display: grid; grid-template-columns: 1fr 1fr; cursor: pointer; overflow: hidden;
  }
  .frontispiece-page::after {
    content: ''; position: absolute; top: 0; bottom: 0; left: 50%; width: 44px; transform: translateX(-50%);
    background: linear-gradient(90deg, transparent, rgba(72, 46, 18, 0.08) 38%, rgba(42, 26, 10, 0.18) 50%, rgba(72, 46, 18, 0.08) 62%, transparent);
    pointer-events: none; z-index: 6;
  }
  .exlibris-left { position: relative; padding: 36px 40px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; }
  .exlibris-card {
    position: relative; width: 100%; height: 100%; padding: 28px 26px;
    border: 1.5px solid rgba(176, 134, 62, 0.62);
    box-shadow: inset 0 0 0 6px var(--ivory-1), inset 0 0 0 7.5px rgba(176, 134, 62, 0.34);
    display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center;
    background: rgba(255, 251, 242, 0.65);
  }
  .exlibris-latin { font-family: var(--font-ornate); font-size: 11px; letter-spacing: 0.24em; color: #8b6524; }
  .exlibris-days-hero { display: flex; flex-direction: column; align-items: center; gap: 6px; }
  .exlibris-big-num {
    font-family: var(--font-ornate); font-size: clamp(60px, 7.2vw, 94px); font-weight: 700; line-height: 0.9;
    background: linear-gradient(180deg, #b6842c 0%, #6d4a13 100%); -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .exlibris-days-sub { font-family: var(--font-serif); font-size: 13.5px; letter-spacing: 0.2em; color: #7c1929; font-weight: 600; }
  .exlibris-ledger { width: 100%; display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid rgba(164, 126, 62, 0.38); border-bottom: 1px solid rgba(164, 126, 62, 0.38); }
  .ledger-cell { padding: 10px 8px; border-right: 1px solid rgba(164, 126, 62, 0.24); }
  .ledger-cell:nth-child(2n) { border-right: none; }
  .ledger-cell:nth-child(1), .ledger-cell:nth-child(2) { border-bottom: 1px solid rgba(164, 126, 62, 0.24); }
  .ledger-k { font-family: var(--font-latin); font-size: 9.5px; letter-spacing: 0.16em; color: var(--ink-ivory-soft); margin-bottom: 4px; }
  .ledger-v { font-family: var(--font-serif); font-size: 13px; font-weight: 700; color: var(--ink-ivory); }

  .exlibris-right { position: relative; padding: 42px 44px 36px 42px; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
  .preface-header { border-bottom: 1px solid rgba(164, 126, 62, 0.36); padding-bottom: 14px; }
  .preface-kicker { font-family: var(--font-latin); font-size: 11px; letter-spacing: 0.24em; color: #861828; margin-bottom: 6px; }
  .preface-title { font-family: var(--font-serif); font-size: clamp(22px, 2.6vw, 30px); font-weight: 700; letter-spacing: 0.1em; color: var(--ink-ivory); }
  .preface-copy { font-family: var(--font-serif); font-size: 15.5px; line-height: 2.1; color: #463526; text-align: justify; }
  .drop-cap {
    float: left; font-family: var(--font-serif); font-size: 46px; line-height: 0.92; font-weight: 900;
    margin: 4px 12px 0 0; padding: 6px 10px; color: #fff6dc;
    background: linear-gradient(145deg, #861828, #4d0b15); border: 1px solid #d4aa56;
    box-shadow: 0 6px 14px rgba(77, 11, 21, 0.28);
  }
  .frontispiece-next {
    display: flex; align-items: center; justify-content: space-between; padding: 13px 20px;
    border: 1px solid rgba(164, 126, 62, 0.65); background: linear-gradient(90deg, rgba(134, 24, 40, 0.08), rgba(212, 170, 86, 0.16));
    color: #7c1929; font-size: 13px; font-weight: 700; letter-spacing: 0.18em; transition: transform 0.2s, background 0.2s;
  }
  .frontispiece-page:hover .frontispiece-next { transform: translateX(4px); background: linear-gradient(90deg, rgba(134, 24, 40, 0.14), rgba(212, 170, 86, 0.28)); }

  /* 版式 A：卢浮宫鎏金画框 */
  .spread-salon {
    width: 100%; height: 100%; display: grid; grid-template-columns: 1.32fr 0.88fr;
    background: radial-gradient(64% 64% at 34% 48%, rgba(223, 183, 100, 0.14), transparent 70%), linear-gradient(150deg, #163329 0%, #0b1c17 62%, #07120e 100%);
    color: #f6ebd6; position: relative;
  }
  .salon-gallery-wall { position: relative; padding: 28px 26px 28px 34px; display: flex; align-items: center; justify-content: center; min-height: 0; }
  .baroque-picture-frame {
    position: relative; width: 100%; height: 100%; max-height: 620px; padding: 14px; border-radius: 6px;
    background: var(--gold-foil);
    box-shadow: 0 28px 66px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 248, 220, 0.45) inset, 0 0 36px rgba(223, 183, 100, 0.16);
    cursor: zoom-in; display: flex; transition: width 0.25s ease, height 0.25s ease;
  }
  .baroque-picture-mat {
    position: relative; width: 100%; height: 100%; padding: 6px;
    background: radial-gradient(circle at 50% 45%, #23180e 0%, #120c07 100%);
    border: 1.5px solid #6b4b18; box-shadow: inset 0 0 22px rgba(0, 0, 0, 0.8);
    overflow: hidden; display: flex; align-items: center; justify-content: center;
  }
  .baroque-picture-mat img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1); }
  .baroque-picture-frame:hover .baroque-picture-mat img { transform: scale(1.03); }
  body.fit-contain .baroque-picture-frame { width: fit-content; height: fit-content; max-width: 100%; max-height: 620px; }
  body.fit-contain .baroque-picture-mat { width: auto; height: auto; max-width: 100%; max-height: 592px; }
  body.fit-contain .baroque-picture-mat img { width: auto; height: auto; max-width: 100%; max-height: 576px; object-fit: contain; }

  .frame-corner { position: absolute; width: 34px; height: 34px; z-index: 5; pointer-events: none; }
  .frame-corner.tl { top: 4px; left: 4px; }
  .frame-corner.tr { top: 4px; right: 4px; transform: scaleX(-1); }
  .frame-corner.bl { bottom: 4px; left: 4px; transform: scaleY(-1); }
  .frame-corner.br { bottom: 4px; right: 4px; transform: scale(-1); }

  .salon-plaque-col {
    padding: 34px 36px 30px 26px; border-left: 1px solid rgba(223, 183, 100, 0.24);
    display: flex; flex-direction: column; justify-content: space-between; gap: 16px;
    background: linear-gradient(180deg, rgba(10, 22, 18, 0.48), rgba(7, 15, 12, 0.82));
  }
  .plaque-roman { font-family: var(--font-ornate); font-size: 13px; letter-spacing: 0.24em; color: var(--gold-main); }
  .plaque-title-gold {
    font-family: var(--font-serif); font-size: clamp(23px, 2.6vw, 32px); font-weight: 700; letter-spacing: 0.08em; line-height: 1.3;
    background: var(--gold-text); -webkit-background-clip: text; background-clip: text; color: transparent; margin-top: 8px;
  }
  .plaque-en-sub { font-family: var(--font-italic); font-style: italic; font-size: 14.5px; letter-spacing: 0.14em; color: rgba(245, 223, 157, 0.78); margin-top: 6px; }
  .plaque-note-dark { font-family: var(--font-serif); font-size: 14.5px; line-height: 2; color: rgba(246, 235, 214, 0.86); }
  .brass-museum-plate {
    padding: 14px 16px; border-radius: 6px;
    background: linear-gradient(135deg, rgba(223, 183, 100, 0.18), rgba(114, 78, 22, 0.14));
    border: 1px solid rgba(223, 183, 100, 0.52); display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
  }
  .brass-item span { display: block; font-family: var(--font-latin); font-size: 9.5px; letter-spacing: 0.16em; color: rgba(245, 223, 157, 0.68); margin-bottom: 3px; }
  .brass-item strong { font-size: 13px; color: var(--gold-bright); letter-spacing: 0.06em; }

  /* 版式 B：凡尔赛象牙宣 × 哥特拱门 */
  .spread-ivory {
    width: 100%; height: 100%; display: grid; grid-template-columns: 0.92fr 1.28fr;
    background: radial-gradient(60% 60% at 80% 20%, rgba(255, 253, 246, 0.82), transparent 64%), var(--ivory-1);
    color: var(--ink-ivory); position: relative;
  }
  .ivory-text-col { padding: 34px 32px 30px 38px; border-right: 1px solid rgba(164, 126, 62, 0.34); display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
  .ivory-roman-giant { font-family: var(--font-ornate); font-size: clamp(46px, 5.4vw, 72px); line-height: 0.9; color: rgba(164, 126, 62, 0.32); letter-spacing: 0.06em; }
  .ivory-title { font-family: var(--font-serif); font-size: clamp(22px, 2.5vw, 30px); font-weight: 700; letter-spacing: 0.08em; color: var(--ink-ivory); line-height: 1.3; margin-top: 6px; }
  .ivory-en { font-family: var(--font-italic); font-style: italic; font-size: 14.5px; letter-spacing: 0.12em; color: #861828; margin-top: 4px; }
  .ivory-note { font-family: var(--font-serif); font-size: 14.5px; line-height: 2; color: #4b3928; }
  .ivory-footer-stamp { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid rgba(164, 126, 62, 0.36); font-family: var(--font-latin); font-size: 11.5px; letter-spacing: 0.14em; color: var(--ink-ivory-soft); }
  .ivory-arch-stage { padding: 26px 34px; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 50% 50%, rgba(202, 162, 88, 0.14), transparent 72%); min-height: 0; }
  .ivory-arch-window {
    position: relative; width: 100%; height: 100%; max-width: 470px; max-height: 615px; padding: 10px;
    border-radius: 235px 235px 10px 10px; background: var(--gold-foil);
    box-shadow: 0 24px 52px rgba(56, 36, 12, 0.24); cursor: zoom-in; display: flex; transition: border-radius 0.25s ease;
  }
  .ivory-arch-inner {
    width: 100%; height: 100%; padding: 0; border-radius: 225px 225px 4px 4px;
    background: #140d08; border: 1.5px solid rgba(255, 248, 224, 0.72);
    overflow: hidden; display: flex; align-items: center; justify-content: center; transition: border-radius 0.25s ease;
  }
  .ivory-arch-inner img {
    width: 100%; height: 100%; object-fit: cover; object-position: center 22%;
    border-radius: 0; display: block;
  }
  body.fit-contain .ivory-arch-window { width: fit-content; height: fit-content; max-width: 100%; max-height: 615px; border-radius: 10px; }
  body.fit-contain .ivory-arch-inner { width: auto; height: auto; max-width: 100%; max-height: 595px; padding: 4px; background: #fbf6ea; border: 1.5px solid rgba(176, 134, 62, 0.45); border-radius: 6px; }
  body.fit-contain .ivory-arch-inner img { width: auto; height: auto; max-width: 100%; max-height: 583px; object-fit: contain; border-radius: 4px; }

  /* 版式 C：勃艮第红丝绒夜宴 */
  .spread-velvet {
    width: 100%; height: 100%; padding: 26px 34px; display: grid; grid-template-columns: 1.24fr 0.96fr; gap: 26px;
    background: radial-gradient(62% 58% at 72% 24%, rgba(223, 183, 100, 0.16), transparent 68%), linear-gradient(145deg, #35101c 0%, #1b070e 58%, #100408 100%);
    color: #f6ebd6; position: relative;
  }
  .velvet-frame {
    position: relative; border-radius: 10px; padding: 10px;
    background: linear-gradient(145deg, rgba(245, 223, 157, 0.85), rgba(132, 92, 28, 0.9), rgba(245, 223, 157, 0.72));
    box-shadow: 0 26px 62px rgba(0, 0, 0, 0.7); cursor: zoom-in; display: flex; min-height: 0;
  }
  .velvet-frame-inner { width: 100%; height: 100%; padding: 4px; border-radius: 5px; background: radial-gradient(circle at 50% 45%, #240a12 0%, #120408 100%); border: 1.5px solid #1e080f; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .velvet-frame-inner img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; }
  body.fit-contain .velvet-frame { width: fit-content; height: fit-content; max-width: 100%; max-height: 100%; align-self: center; justify-self: center; }
  body.fit-contain .velvet-frame-inner { width: auto; height: auto; }
  body.fit-contain .velvet-frame-inner img { width: auto; height: auto; max-width: 100%; max-height: 590px; object-fit: contain; }

  .velvet-info-col { display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
  .velvet-ornate-card {
    flex: 1; padding: 24px 24px 20px; border-radius: 10px; background: rgba(18, 6, 10, 0.62);
    border: 1px solid rgba(223, 183, 100, 0.48); box-shadow: inset 0 0 0 4px rgba(223, 183, 100, 0.08);
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    display: flex; flex-direction: column; justify-content: space-between; gap: 14px;
  }
  .velvet-badge-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .royal-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 999px; border: 1px solid rgba(223, 183, 100, 0.65); background: rgba(223, 183, 100, 0.12); color: var(--gold-bright); font-size: 11px; letter-spacing: 0.14em; }

  .zoom-pill {
    position: absolute; right: 16px; bottom: 16px; padding: 5px 12px; border-radius: 999px;
    background: rgba(14, 10, 8, 0.74); border: 1px solid rgba(223, 183, 100, 0.55);
    color: var(--gold-bright); font-family: var(--font-latin); font-size: 10.5px; letter-spacing: 0.14em;
    pointer-events: none; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  }

  /* 底部胶囊翻页 */
  .dock-bar { width: 100%; max-width: 1120px; display: flex; align-items: center; justify-content: center; }
  .dock-capsule {
    display: inline-flex; align-items: center; gap: 6px; padding: 7px 10px; border-radius: 999px;
    background: rgba(14, 11, 9, 0.86); border: 1px solid rgba(223, 183, 100, 0.42);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 12px 34px rgba(0, 0, 0, 0.58);
  }
  .dock-btn {
    appearance: none; border: 1px solid transparent; background: rgba(223, 183, 100, 0.09); color: #f6ebd6;
    font-family: var(--font-serif); font-size: 12px; height: 34px; padding: 0 13px; border-radius: 999px;
    cursor: pointer; transition: background 0.18s, border-color 0.18s, color 0.18s;
    display: inline-flex; align-items: center; justify-content: center; white-space: nowrap;
  }
  .dock-btn:hover:not(:disabled) { background: rgba(223, 183, 100, 0.24); border-color: rgba(223, 183, 100, 0.72); color: var(--gold-bright); }
  .dock-btn:disabled { opacity: 0.3; cursor: not-allowed; }
  .dock-jump { display: inline-flex; align-items: center; gap: 6px; padding: 0 10px; font-family: var(--font-latin); font-size: 12px; color: rgba(245, 223, 157, 0.8); }
  .dock-jump input {
    width: 44px; height: 30px; border-radius: 8px; border: 1px solid rgba(223, 183, 100, 0.45);
    background: rgba(8, 6, 5, 0.85); color: var(--gold-bright); font-family: var(--font-latin); font-size: 12.5px; font-weight: 700; text-align: center; outline: none;
  }

  .lightbox {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 99;
    background: rgba(8, 6, 5, 0.94); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    display: none; flex-direction: column; align-items: center; justify-content: center; padding: 20px; gap: 14px;
  }
  .lightbox.is-open { display: flex; }
  .lightbox img { max-width: 94vw; max-height: 82vh; object-fit: contain; border-radius: 8px; border: 2px solid rgba(223, 183, 100, 0.58); box-shadow: 0 24px 80px rgba(0, 0, 0, 0.85); }
  .lightbox-meta { font-family: var(--font-serif); font-size: 13px; letter-spacing: 0.12em; color: var(--gold-bright); text-align: center; }
  .lightbox-close {
    position: absolute; top: 18px; right: 20px; width: 40px; height: 40px; border-radius: 50%;
    border: 1px solid rgba(223, 183, 100, 0.52); background: rgba(18, 12, 8, 0.85); color: var(--gold-bright);
    font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center;
  }

  @media (max-width: 820px) {
    .app-shell { padding: 8px 10px max(10px, env(safe-area-inset-bottom)); gap: 8px; }
    .brand-label { font-size: 10.5px; letter-spacing: 0.1em; }
    .top-btn { font-size: 11px; padding: 5px 10px; }
    .folio-frame { max-height: none; border-radius: 14px; }
    .baroque-cover {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
      box-shadow: inset 0 0 0 6px rgba(223, 183, 100, 0.16), inset 0 0 0 7px rgba(223, 183, 100, 0.48);
    }
    .cover-filigree-frame { display: none; }
    .cover-arch-col { flex: 0 0 auto; padding: 26px 20px 10px; align-items: flex-start; justify-content: center; }
    .gilded-arch-outer { width: min(68vw, 290px); max-width: 100%; aspect-ratio: 3 / 4; height: auto; max-height: 44vh; }
    .cover-royal-col { flex: 0 0 auto; padding: 8px 18px 24px; gap: 10px; justify-content: flex-start; }
    .royal-emblem-svg { display: none; }
    .royal-title-block { padding: 8px 6px; gap: 8px; }
    .royal-cn-name { font-size: clamp(30px, 8.8vw, 44px); }

    .frontispiece-page {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
    }
    .frontispiece-page::after { display: none; }
    .exlibris-left { flex: 0 0 auto; padding: 14px 14px 8px; }
    .exlibris-card { height: auto; padding: 18px 16px; gap: 12px; }
    .exlibris-right { flex: 0 0 auto; padding: 10px 18px 22px; }

    .spread-salon, .spread-ivory, .spread-velvet {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch; gap: 0;
    }
    .salon-gallery-wall {
      flex: 0 0 auto; width: 100%; padding: 12px 14px 10px;
      display: flex; align-items: flex-start; justify-content: center;
    }
    .baroque-picture-frame {
      width: 100%; height: clamp(300px, 56vh, 480px); max-height: none; padding: 10px;
    }
    body.fit-contain .baroque-picture-frame {
      width: fit-content; max-width: 100%; height: auto; max-height: none;
    }
    body.fit-contain .baroque-picture-mat { max-height: none; }
    body.fit-contain .baroque-picture-mat img { max-width: 100%; max-height: 58vh; }
    .salon-plaque-col {
      flex: 0 0 auto; padding: 14px 18px 22px; border-left: none;
      border-top: 1px solid rgba(223, 183, 100, 0.24);
    }

    /* 用 order:-1 保证顶部从 0px 自然流式展开，绝不裁顶不重叠 */
    .ivory-arch-stage {
      order: -1; flex: 0 0 auto; width: 100%; padding: 12px 16px 10px;
      display: flex; align-items: flex-start; justify-content: center;
    }
    .ivory-arch-window {
      width: min(86vw, 370px); aspect-ratio: 3 / 4; height: auto; max-height: 62vh; padding: 9px;
      border-radius: 190px 190px 10px 10px;
    }
    .ivory-arch-inner { padding: 0; border-radius: 181px 181px 4px 4px; }
    .ivory-arch-inner img { border-radius: 0; }
    body.fit-contain .ivory-arch-window {
      width: fit-content; max-width: 100%; aspect-ratio: auto; height: auto; max-height: none; border-radius: 10px;
    }
    body.fit-contain .ivory-arch-inner { max-height: none; padding: 4px; border-radius: 6px; }
    body.fit-contain .ivory-arch-inner img { max-width: 100%; max-height: 58vh; border-radius: 4px; }
    .ivory-text-col {
      order: 1; flex: 0 0 auto; padding: 14px 18px 22px; border-right: none;
      border-top: 1px solid rgba(164, 126, 62, 0.34);
    }

    .spread-velvet { padding: 12px 14px 20px; gap: 14px; }
    .velvet-frame {
      flex: 0 0 auto; width: 100%; height: clamp(300px, 56vh, 480px); max-height: none;
    }
    body.fit-contain .velvet-frame {
      width: fit-content; max-width: 100%; height: auto; max-height: none; margin: 0 auto;
    }
    body.fit-contain .velvet-frame-inner img { max-width: 100%; max-height: 58vh; }
    .velvet-info-col { flex: 0 0 auto; }

    .dock-capsule { width: 100%; justify-content: space-between; padding: 5px 7px; gap: 4px; }
    .dock-btn { padding: 0 9px; font-size: 11px; height: 32px; flex-shrink: 0; }
    .dock-jump { padding: 0 3px; font-size: 11px; flex-shrink: 0; }
    .dock-jump input { width: 36px; height: 28px; }
  }
  @media (max-width: 390px) {
    .dock-btn { padding: 0 7px; font-size: 10.5px; }
    .dock-jump input { width: 32px; }
    .brand-label { max-width: 48vw; }
  }
</style>
</head>
<body data-style="monograph" class="fit-contain">
  <div class="palace-backdrop"></div>
  <div class="damask-veil"></div>

  <div class="app-shell">
    <header class="top-bar">
      <div class="brand-crest">
        <span class="brand-fleur">⚜</span>
        <span class="brand-label">${so(e.bookTitle)} · BAROQUE FOLIO</span>
      </div>
      <div class="top-actions">
        <button type="button" class="top-btn" id="btnFitMode" title="在完整原比例贴身画框与满幅裁切间切换">画幅：原比例</button>
        <button type="button" class="top-btn" id="btnImmersive">沉浸</button>
      </div>
    </header>
    <button type="button" class="exit-immersive" id="btnExitImmersive">退出沉浸</button>

    <main class="book-stage">
      <div class="folio-frame" id="folioFrame">
        <div class="page-viewport" id="pageViewport"></div>
      </div>
    </main>

    <nav class="dock-bar" aria-label="画集翻页导航">
      <div class="dock-capsule">
        <button type="button" class="dock-btn" id="btnFirst">首</button>
        <button type="button" class="dock-btn" id="btnPrev">← 上页</button>
        <div class="dock-jump">
          <input type="number" id="pageInput" inputmode="numeric" min="1" value="1" aria-label="跳转页码" />
          <span id="pageTotal">/ 1</span>
        </div>
        <button type="button" class="dock-btn" id="btnNext">下页 →</button>
        <button type="button" class="dock-btn" id="btnLast">尾</button>
      </div>
    </nav>
  </div>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true">
    <button type="button" class="lightbox-close" id="lightboxClose" aria-label="关闭放大预览">×</button>
    <img id="lightboxImg" src="" alt="" />
    <div class="lightbox-meta" id="lightboxMeta"></div>
  </div>

<script>
(function () {
  'use strict';
  var BOOK = ${a};
  var ROMAN = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX'];

  function esc(str) {
    return String(str == null ? '' : str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  var state = { page: 0, totalPages: 2 + BOOK.pages.length };
  var folioFrame = document.getElementById('folioFrame');
  var pageViewport = document.getElementById('pageViewport');
  var btnFirst = document.getElementById('btnFirst');
  var btnPrev = document.getElementById('btnPrev');
  var btnNext = document.getElementById('btnNext');
  var btnLast = document.getElementById('btnLast');
  var pageInput = document.getElementById('pageInput');
  var pageTotal = document.getElementById('pageTotal');
  var btnFitMode = document.getElementById('btnFitMode');
  var btnImmersive = document.getElementById('btnImmersive');
  var btnExitImmersive = document.getElementById('btnExitImmersive');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxMeta = document.getElementById('lightboxMeta');
  var lightboxClose = document.getElementById('lightboxClose');

  function coverFiligreeSvg() {
    return '<svg viewBox="0 0 1100 680" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff4c4"/><stop offset="35%" stop-color="#d9ae57"/><stop offset="70%" stop-color="#8f6520"/><stop offset="100%" stop-color="#f7de96"/></linearGradient></defs>' +
      '<rect x="6" y="6" width="1088" height="668" rx="10" fill="none" stroke="url(#goldStroke)" stroke-width="2"/>' +
      '<rect x="14" y="14" width="1072" height="652" rx="6" fill="none" stroke="url(#goldStroke)" stroke-width="0.9" stroke-dasharray="6 4" opacity="0.72"/>' +
      '<path d="M16 92 C16 40 40 16 92 16 M22 70 C24 38 38 24 70 22 M28 48 C42 48 48 42 48 28" fill="none" stroke="url(#goldStroke)" stroke-width="2.2"/><circle cx="34" cy="34" r="4.5" fill="#f7de96"/>' +
      '<path d="M1084 92 C1084 40 1060 16 1008 16 M1078 70 C1076 38 1062 24 1030 22 M1072 48 C1058 48 1052 42 1052 28" fill="none" stroke="url(#goldStroke)" stroke-width="2.2"/><circle cx="1066" cy="34" r="4.5" fill="#f7de96"/>' +
      '<path d="M16 588 C16 640 40 664 92 664 M22 610 C24 642 38 656 70 658 M28 632 C42 632 48 638 48 652" fill="none" stroke="url(#goldStroke)" stroke-width="2.2"/><circle cx="34" cy="646" r="4.5" fill="#f7de96"/>' +
      '<path d="M1084 588 C1084 640 1060 664 1008 664 M1078 610 C1076 642 1062 656 1030 658 M1072 632 C1058 632 1052 638 1052 652" fill="none" stroke="url(#goldStroke)" stroke-width="2.2"/><circle cx="1066" cy="646" r="4.5" fill="#f7de96"/>' +
      '</svg>';
  }
  function crownSvg() {
    return '<svg class="arch-crown-jewel" viewBox="0 0 140 38" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="crownG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff7d4"/><stop offset="50%" stop-color="#dfb764"/><stop offset="100%" stop-color="#9e7122"/></linearGradient></defs><path d="M12 30 C32 28 46 18 54 10 C60 18 65 18 70 4 C75 18 80 18 86 10 C94 18 108 28 128 30 C108 33 90 34 70 34 C50 34 32 33 12 30 Z" fill="url(#crownG)" stroke="#5b3d10" stroke-width="1"/><circle cx="70" cy="21" r="4.5" fill="#9c1b2e" stroke="#fff4c4" stroke-width="1.2"/></svg>';
  }
  function ornamentDividerSvg() {
    return '<svg class="royal-divider" viewBox="0 0 320 20" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="10" x2="124" y2="10" stroke="#dfb764" stroke-width="1" opacity="0.7"/><line x1="196" y1="10" x2="312" y2="10" stroke="#dfb764" stroke-width="1" opacity="0.7"/><path d="M134 10 Q147 2 160 10 Q173 18 186 10 Q173 2 160 10 Q147 18 134 10 Z" fill="#f7df99"/><circle cx="160" cy="10" r="3.2" fill="#9c1b2e" stroke="#fff6d1" stroke-width="1"/></svg>';
  }
  function cornerFoliageSvg(cls) {
    return '<svg class="frame-corner ' + cls + '" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M2 36 C2 16 16 2 36 2 L36 8 C20 8 8 20 8 36 Z" fill="#fff3c4" opacity="0.92"/><path d="M12 34 C12 20 20 12 34 12" fill="none" stroke="#8a5e18" stroke-width="1.5"/><circle cx="14" cy="14" r="3" fill="#9c1b2e" stroke="#fff3c4" stroke-width="1"/></svg>';
  }

  function renderCover() {
    var monogram = BOOK.character ? BOOK.character.slice(0, 1) : 'R';
    return '<section class="baroque-cover" data-action="next">' +
      '<div class="cover-filigree-frame">' + coverFiligreeSvg() + '</div>' +
      '<div class="cover-arch-col"><div class="gilded-arch-outer">' + crownSvg() +
        '<div class="gilded-arch-inner"><img src="' + BOOK.coverDataUrl + '" alt="' + esc(BOOK.character) + '"/><div class="arch-gloss"></div></div>' +
      '</div></div>' +
      '<div class="cover-royal-col">' +
        '<div class="royal-top-crest">' +
          '<svg class="royal-emblem-svg" viewBox="0 0 120 56" xmlns="http://www.w3.org/2000/svg"><path d="M14 42 C34 38 46 22 60 8 C74 22 86 38 106 42" fill="none" stroke="#dfb764" stroke-width="1.4"/><path d="M36 44 C48 34 54 24 60 14 C66 24 72 34 84 44" fill="none" stroke="#fff3c4" stroke-width="1.1"/><circle cx="60" cy="30" r="8" fill="#861828" stroke="#f7df99" stroke-width="1.4"/><text x="60" y="34" text-anchor="middle" fill="#fff4c4" font-family="Georgia,serif" font-size="10">⚜</text></svg>' +
          '<div class="royal-latin-kicker">EDITION ROYALE · BAROQUE FOLIO</div>' +
        '</div>' +
        '<div class="royal-title-block">' +
          ornamentDividerSvg() +
          '<h1 class="royal-cn-name">' + esc(BOOK.character) + '</h1>' +
          '<div class="royal-edition-name">' + esc(BOOK.bookTitle) + '</div>' +
          '<div class="royal-days-medallion">✦ 已相伴 ' + esc(BOOK.companionDays) + ' 天 · 私藏 ' + esc(BOOK.pages.length) + ' 幅 ✦</div>' +
          ornamentDividerSvg() +
        '</div>' +
        '<div class="royal-bottom-seal">' +
          '<div class="cover-date-band">' + esc(BOOK.dateRangeStr) + '</div>' +
          '<div class="cover-cta-row"><span class="wax-seal-3d">' + esc(monogram) + '</span><span class="gilded-cta-btn">向后翻页 · OUVRIR →</span></div>' +
        '</div>' +
      '</div></section>';
  }

  function renderFrontispiece() {
    var firstChar = BOOK.preface.slice(0, 1);
    var restText = BOOK.preface.slice(1);
    var monogram = BOOK.character ? BOOK.character.slice(0, 1) : 'R';
    return '<section class="frontispiece-page" data-action="next">' +
      '<div class="exlibris-left"><div class="exlibris-card">' +
        '<div class="exlibris-latin">EX LIBRIS · 宫廷藏书票</div>' +
        '<div class="exlibris-days-hero"><div class="wax-seal-3d" style="margin-bottom:8px;">' + esc(monogram) + '</div><div class="exlibris-big-num">' + esc(BOOK.companionDays) + '</div><div class="exlibris-days-sub">已相伴时光 · DAYS IN ARCHIVE</div></div>' +
        '<div class="exlibris-ledger">' +
          '<div class="ledger-cell"><div class="ledger-k">SUBJECT</div><div class="ledger-v">' + esc(BOOK.character) + '</div></div>' +
          '<div class="ledger-cell"><div class="ledger-k">PLATES</div><div class="ledger-v">共 ' + esc(BOOK.pages.length) + ' 幅私藏</div></div>' +
          '<div class="ledger-cell"><div class="ledger-k">FIRST CONTACT</div><div class="ledger-v">' + esc(BOOK.startDate) + '</div></div>' +
          '<div class="ledger-cell"><div class="ledger-k">LATEST ENTRY</div><div class="ledger-v">' + esc(BOOK.endDate) + '</div></div>' +
        '</div>' +
      '</div></div>' +
      '<div class="exlibris-right">' +
        '<div class="preface-header"><div class="preface-kicker">OVERTURE · 沙龙序幕</div><h2 class="preface-title">' + esc(BOOK.bookTitle) + '</h2></div>' +
        '<p class="preface-copy"><span class="drop-cap">' + esc(firstChar) + '</span>' + esc(restText) + '</p>' +
        '<div class="frontispiece-next"><span>向后翻页 · 步入鎏金画廊</span><span>SUITE →</span></div>' +
      '</div></section>';
  }

  function renderPlate(p, idx) {
    var roman = ROMAN[idx] || String(idx + 1);
    var mode = idx % 3;
    var noteText = p.note || '在壁炉与烛影交错的私人沙龙里，这幅作品已被细心装裱并永久归档。';
    var numStr = String(p.index).padStart(2, '0');
    if (mode === 0) {
      return '<section class="spread-salon">' +
        '<div class="salon-gallery-wall"><div class="baroque-picture-frame" data-zoom="' + idx + '">' +
          cornerFoliageSvg('tl') + cornerFoliageSvg('tr') + cornerFoliageSvg('bl') + cornerFoliageSvg('br') +
          '<div class="baroque-picture-mat"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/><span class="zoom-pill">INSPECT ⤢</span></div>' +
        '</div></div>' +
        '<div class="salon-plaque-col"><div>' +
          '<div class="plaque-roman">SALON D’OR · PLATE ' + esc(roman) + '</div>' +
          '<h2 class="plaque-title-gold">' + esc(p.title) + '</h2>' +
          '<div class="plaque-en-sub">' + esc(p.cast || BOOK.character) + '</div>' +
          '<div style="margin:14px 0;">' + ornamentDividerSvg() + '</div>' +
          '<p class="plaque-note-dark">' + esc(noteText) + '</p>' +
        '</div>' +
        '<div class="brass-museum-plate">' +
          '<div class="brass-item"><span>COLLECTION</span><strong>' + esc(p.categoryLabel) + '</strong></div>' +
          '<div class="brass-item"><span>DATE</span><strong>' + esc(p.date) + '</strong></div>' +
          '<div class="brass-item"><span>SUBJECT</span><strong>' + esc(BOOK.character) + '</strong></div>' +
          '<div class="brass-item"><span>ARCHIVE NO.</span><strong>NO.' + esc(numStr) + '</strong></div>' +
        '</div></div></section>';
    }
    if (mode === 1) {
      return '<section class="spread-ivory">' +
        '<div class="ivory-text-col"><div>' +
          '<div class="ivory-roman-giant">' + esc(roman) + '</div>' +
          '<h2 class="ivory-title">' + esc(p.title) + '</h2>' +
          '<div class="ivory-en">' + esc(p.cast || BOOK.character) + '</div>' +
        '</div>' +
        '<p class="ivory-note">' + esc(noteText) + '</p>' +
        '<div class="ivory-footer-stamp"><span>' + esc(p.categoryLabel) + ' · ' + esc(p.date) + '</span><span>⚜ ' + esc(BOOK.character) + '</span></div></div>' +
        '<div class="ivory-arch-stage"><div class="ivory-arch-window" data-zoom="' + idx + '">' +
          '<div class="ivory-arch-inner"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/></div>' +
          '<span class="zoom-pill">ZOOM ⤢</span>' +
        '</div></div></section>';
    }
    return '<section class="spread-velvet">' +
      '<div class="velvet-frame" data-zoom="' + idx + '"><div class="velvet-frame-inner"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/></div><span class="zoom-pill">ZOOM ⤢</span></div>' +
      '<div class="velvet-info-col"><div class="velvet-ornate-card"><div>' +
        '<div class="velvet-badge-row"><span class="royal-pill">⚜ ' + esc(p.categoryLabel) + '</span><span class="plaque-roman">PLATE ' + esc(roman) + '</span></div>' +
        '<h2 class="plaque-title-gold" style="margin-top:14px;">' + esc(p.title) + '</h2>' +
        '<div class="plaque-en-sub">' + esc(p.cast || BOOK.character) + '</div>' +
        '<div style="margin:14px 0;">' + ornamentDividerSvg() + '</div>' +
        '<p class="plaque-note-dark">' + esc(noteText) + '</p>' +
      '</div>' +
      '<div class="brass-museum-plate">' +
        '<div class="brass-item"><span>COLLECTED ON</span><strong>' + esc(p.date) + '</strong></div>' +
        '<div class="brass-item"><span>TIMELINE</span><strong>已相伴 ' + esc(BOOK.companionDays) + ' 天</strong></div>' +
      '</div></div></div></section>';
  }

  function render(direction) {
    state.totalPages = 2 + BOOK.pages.length;
    if (state.page < 0) state.page = 0;
    if (state.page >= state.totalPages) state.page = state.totalPages - 1;
    var html = state.page === 0 ? renderCover() : state.page === 1 ? renderFrontispiece() : renderPlate(BOOK.pages[state.page - 2], state.page - 2);
    pageViewport.innerHTML = html;
    folioFrame.classList.remove('is-turning-next', 'is-turning-prev');
    void folioFrame.offsetWidth;
    if (direction === 'next') folioFrame.classList.add('is-turning-next');
    if (direction === 'prev') folioFrame.classList.add('is-turning-prev');
    pageInput.max = String(state.totalPages);
    pageInput.value = String(state.page + 1);
    pageTotal.textContent = '/ ' + state.totalPages;
    btnFirst.disabled = btnPrev.disabled = state.page === 0;
    btnNext.disabled = btnLast.disabled = state.page === state.totalPages - 1;
  }

  function goTo(t) {
    var c = Math.max(0, Math.min(state.totalPages - 1, t));
    if (c === state.page) return;
    var dir = c > state.page ? 'next' : 'prev';
    state.page = c;
    render(dir);
  }

  pageViewport.addEventListener('click', function (e) {
    var z = e.target.closest('[data-zoom]');
    if (z) {
      var idx = parseInt(z.getAttribute('data-zoom'), 10);
      var p = BOOK.pages[idx];
      if (p) {
        lightboxImg.src = p.dataUrl;
        lightboxMeta.textContent = 'PLATE ' + (ROMAN[idx] || (idx + 1)) + ' · ' + p.title + ' · ' + p.date;
        lightbox.classList.add('is-open');
      }
      return;
    }
    if (e.target.closest('[data-action="next"]')) goTo(state.page + 1);
  });

  btnFirst.addEventListener('click', function () { goTo(0); });
  btnPrev.addEventListener('click', function () { goTo(state.page - 1); });
  btnNext.addEventListener('click', function () { goTo(state.page + 1); });
  btnLast.addEventListener('click', function () { goTo(state.totalPages - 1); });
  pageInput.addEventListener('change', function () { var v = parseInt(pageInput.value, 10); if (!isNaN(v)) goTo(v - 1); else pageInput.value = String(state.page + 1); });
  btnFitMode.addEventListener('click', function () { var on = document.body.classList.toggle('fit-contain'); btnFitMode.textContent = on ? '画幅：原比例' : '画幅：满幅'; });
  btnImmersive.addEventListener('click', function () { document.body.classList.add('immersive'); });
  btnExitImmersive.addEventListener('click', function () { document.body.classList.remove('immersive'); });
  lightboxClose.addEventListener('click', function () { lightbox.classList.remove('is-open'); });
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.classList.remove('is-open'); });

  document.addEventListener('keydown', function (e) {
    if (lightbox.classList.contains('is-open')) { if (e.key === 'Escape') lightbox.classList.remove('is-open'); return; }
    if (document.activeElement === pageInput) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goTo(state.page + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') goTo(state.page - 1);
    else if (e.key === 'Home') goTo(0);
    else if (e.key === 'End') goTo(state.totalPages - 1);
    else if (e.key === 'Escape') document.body.classList.remove('immersive');
  });

  var tx = 0, ty = 0;
  folioFrame.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  folioFrame.addEventListener('touchend', function (e) {
    if (!e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) goTo(state.page + 1); else goTo(state.page - 1); }
  }, { passive: true });

  render();
})();
<\/script>
</body>
</html>`;
}
function ao(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function jp(e) {
  const t = `初遇至今，寒来暑往，已相伴 ${e.companionDays} 日。拾取散落于日常与梦境间的几幅光影，宣纸线装成册，留待岁月长存。`, s = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(s).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${ao(e.bookTitle)} — 中式线装宣纸诗画集</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Noto+Serif+SC:wght@400;600;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  :root {
    --serif: "Noto Serif SC", "Songti SC", "STSong", "FangSong", Georgia, serif;
    --sans: "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
    --paper: #f7f4ec;
    --paper-soft: #efeae0;
    --ink: #24292d;
    --ink-soft: #687075;
    --vermilion: #b2372c;
    --line: rgba(52, 62, 70, 0.22);
  }

  html, body {
    width: 100%; height: 100%; height: 100vh; height: 100dvh;
    background: radial-gradient(ellipse 75% 65% at 50% 45%, #f4f0e6 0%, #e6dfd2 72%, #d9d1c2 100%);
    color: var(--ink); font-family: var(--sans); overflow: hidden; -webkit-font-smoothing: antialiased;
  }

  .topbar {
    position: fixed; top: 0; left: 0; right: 0; height: 52px; z-index: 30;
    display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 0 20px;
    background: rgba(247, 244, 236, 0.86); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(52, 62, 70, 0.14); transition: transform .28s ease, opacity .24s ease;
  }
  body.immersive .topbar { transform: translateY(-100%); opacity: 0; pointer-events: none; }
  .brand { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
  .brand h1 { font-family: var(--serif); font-size: 15px; letter-spacing: 0.14em; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .brand span { font-size: 11px; letter-spacing: 0.16em; color: var(--vermilion); font-family: var(--serif); white-space: nowrap; }
  .actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .btn {
    border: 1px solid rgba(52, 62, 70, 0.24); background: rgba(255, 255, 255, 0.74);
    color: var(--ink); font-size: 12px; padding: 5px 12px; border-radius: 999px; cursor: pointer;
    transition: all .16s ease; white-space: nowrap;
  }
  .btn:hover:not(:disabled) { border-color: var(--vermilion); color: var(--vermilion); background: #fff; }
  .btn:disabled { opacity: 0.34; cursor: not-allowed; }
  .btn-sm { padding: 5px 9px; font-size: 11.5px; }

  .exit-immersive {
    position: fixed; top: 14px; right: 16px; z-index: 40; display: none;
    border: 1px solid rgba(52, 62, 70, 0.28); background: rgba(247, 244, 236, 0.92);
    color: var(--ink); font-size: 12px; padding: 6px 14px; border-radius: 999px; cursor: pointer;
  }
  body.immersive .exit-immersive { display: inline-flex; }

  .stage {
    position: fixed; top: 52px; right: 0; bottom: calc(58px + env(safe-area-inset-bottom)); left: 0; z-index: 10;
    display: flex; align-items: center; justify-content: center; padding: 20px 24px; transition: top .28s ease;
  }
  body.immersive .stage { top: 0; }

  .book-shell {
    position: relative; width: min(1060px, 100%); height: min(688px, 100%); border-radius: 3px;
    background: var(--paper);
    box-shadow: 0 28px 64px rgba(42, 46, 50, 0.2), 0 6px 18px rgba(42, 46, 50, 0.1), 0 0 0 1px rgba(52, 62, 70, 0.16);
    overflow: hidden; display: flex; flex-direction: column; transition: width .35s cubic-bezier(.22, 1, .36, 1);
  }
  .book-shell.is-cover {
    width: min(468px, 100%);
    background:
      repeating-linear-gradient(90deg, rgba(255,255,255,0.032) 0 1px, transparent 1px 4px),
      repeating-linear-gradient(0deg, rgba(0,0,0,0.028) 0 1px, transparent 1px 4px),
      linear-gradient(155deg, #3c525f 0%, #2c3f4a 58%, #202f38 100%);
    box-shadow: 0 32px 72px rgba(28, 36, 42, 0.36), inset 0 0 0 1px rgba(255, 255, 255, 0.14);
  }

  .xuan-cover { position: relative; flex: 1; display: flex; cursor: pointer; overflow: hidden; }
  .xuan-cover-body { flex: 1; position: relative; padding: 24px 24px 24px 26px; display: flex; flex-direction: column; justify-content: space-between; }
  .xuan-cover-art {
    position: absolute; top: 24px; right: 16px; bottom: 72px; left: 24px; border-radius: 2px; overflow: hidden;
    box-shadow: 0 14px 32px rgba(14, 20, 24, 0.34); border: 1px solid rgba(255, 255, 255, 0.18);
  }
  .xuan-cover-art img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; transition: transform .55s ease; }
  .xuan-cover:hover .xuan-cover-art img { transform: scale(1.03); }

  .tiquan {
    position: relative; z-index: 4; align-self: flex-start; margin-top: 8px; margin-left: 8px; padding: 16px 11px;
    background: rgba(248, 245, 238, 0.96); color: var(--ink); border: 1px solid rgba(178, 55, 44, 0.58);
    box-shadow: inset 0 0 0 3px rgba(248, 245, 238, 0.96), inset 0 0 0 4px rgba(178, 55, 44, 0.28), 0 8px 20px rgba(18, 24, 28, 0.28);
    writing-mode: vertical-rl; font-family: var(--serif); display: flex; align-items: center; gap: 10px;
  }
  .tiquan-title { font-size: 19px; font-weight: 700; letter-spacing: 0.22em; }
  .tiquan-sub { font-size: 11px; letter-spacing: 0.18em; color: var(--ink-soft); }

  .cover-seal {
    position: relative; z-index: 4; align-self: flex-start; margin-left: 10px; margin-top: 10px;
    width: 28px; height: 28px; background: var(--vermilion); color: #f8f4eb;
    font-family: var(--serif); font-size: 11px; font-weight: 700; line-height: 1.05;
    display: grid; place-items: center; text-align: center; border-radius: 2px;
    box-shadow: 0 4px 10px rgba(96, 20, 14, 0.32);
  }
  .xuan-cover-foot {
    position: relative; z-index: 4; margin-top: auto; display: flex; justify-content: space-between; align-items: baseline;
    color: rgba(245, 241, 232, 0.92); font-family: var(--serif); font-size: 12px; letter-spacing: 0.1em;
  }

  .thread-spine {
    width: 44px; flex: 0 0 44px; position: relative;
    background: linear-gradient(90deg, rgba(0, 0, 0, 0.22), rgba(255, 255, 255, 0.04) 22%, rgba(0, 0, 0, 0.12));
    border-left: 1px solid rgba(244, 238, 224, 0.26);
  }
  .thread-spine svg { width: 100%; height: 100%; display: block; }

  .xuan-paper {
    flex: 1; min-height: 0; position: relative; background-color: var(--paper);
    background-image:
      radial-gradient(circle at 20% 20%, rgba(255, 254, 250, 0.65), transparent 55%),
      linear-gradient(90deg, rgba(52, 62, 70, 0.04) 0%, transparent 6%, transparent 94%, rgba(52, 62, 70, 0.04) 100%);
    display: flex; flex-direction: column;
  }

  .spread { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 28px 1fr; position: relative; }
  .banxin {
    position: relative; border-left: 1px solid rgba(48, 56, 62, 0.24); border-right: 1px solid rgba(48, 56, 62, 0.24);
    background: linear-gradient(90deg, rgba(40, 44, 48, 0.05), rgba(40, 44, 48, 0.11) 50%, rgba(40, 44, 48, 0.05));
    display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    padding: 34px 0; font-family: var(--serif); font-size: 11px; color: var(--ink-soft);
    writing-mode: vertical-rl; letter-spacing: 0.22em;
  }
  .fishtail { width: 14px; height: 10px; background: var(--ink); opacity: 0.68; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 62%, 0 100%); }

  .sheet { min-width: 0; min-height: 0; padding: 30px 36px; display: flex; flex-direction: column; justify-content: space-between; }

  .xuan-vellum {
    flex: 1; display: flex; flex-direction: column; justify-content: space-between; align-items: center;
    padding: 32px 26px; cursor: pointer; background: rgba(252, 250, 245, 0.8);
    border: 1px solid rgba(52, 62, 70, 0.2);
    box-shadow: inset 0 0 0 5px rgba(252, 250, 245, 0.72), inset 0 0 0 6px rgba(52, 62, 70, 0.1);
    transition: border-color .2s ease, transform .2s ease;
  }
  .xuan-vellum:hover { border-color: var(--vermilion); transform: translateY(-2px); }
  .vellum-vertical { flex: 1; display: flex; flex-direction: row-reverse; align-items: center; justify-content: center; gap: 26px; writing-mode: vertical-rl; font-family: var(--serif); }
  .vv-title { font-size: 26px; font-weight: 700; letter-spacing: 0.26em; color: var(--ink); }
  .vv-text { font-size: 14px; line-height: 2.15; letter-spacing: 0.14em; color: var(--ink-soft); max-height: 310px; }
  .vv-stamp { writing-mode: horizontal-tb; border: 1.5px solid var(--vermilion); color: var(--vermilion); padding: 4px 10px; font-size: 12px; font-weight: 700; letter-spacing: 0.14em; font-family: var(--serif); }
  .vellum-foot { width: 100%; display: flex; justify-content: space-between; align-items: center; padding-top: 12px; border-top: 1px solid var(--line); font-family: var(--serif); font-size: 12px; color: var(--ink-soft); }
  .vellum-next { color: var(--vermilion); font-weight: 600; letter-spacing: 0.14em; }

  .mount-frame {
    flex: 1; min-height: 0; margin: 10px 0 14px; padding: 8px; background: #fbf9f4;
    border: 1px solid rgba(52, 62, 70, 0.16); box-shadow: 0 14px 32px rgba(36, 42, 48, 0.1);
    display: flex; align-items: center; justify-content: center; cursor: zoom-in; overflow: hidden;
  }
  .mount-frame img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; }
  body.fit-contain .mount-frame { flex: 0 1 auto; align-self: center; width: fit-content; max-width: 100%; max-height: calc(100% - 62px); padding: 10px; }
  body.fit-contain .mount-frame img { width: auto; height: auto; max-width: 100%; max-height: 500px; object-fit: contain; }

  .sheet-caption { display: flex; justify-content: space-between; align-items: baseline; font-family: var(--serif); font-size: 12px; color: var(--ink-soft); }
  .poem-page { flex: 1; display: flex; flex-direction: row-reverse; align-items: center; justify-content: center; gap: 28px; padding: 16px 12px; }
  .poem-title-col { writing-mode: vertical-rl; font-family: var(--serif); display: flex; align-items: flex-start; gap: 12px; }
  .poem-num { font-size: 12px; letter-spacing: 0.24em; color: var(--vermilion); }
  .poem-title { font-size: 24px; font-weight: 700; letter-spacing: 0.22em; color: var(--ink); }
  .poem-body-col { writing-mode: vertical-rl; font-family: var(--serif); font-size: 15px; line-height: 2.2; letter-spacing: 0.14em; color: var(--ink-soft); max-height: 360px; padding-right: 18px; border-right: 1px solid var(--line); }
  .poem-meta-col { writing-mode: vertical-rl; font-family: var(--serif); font-size: 12px; letter-spacing: 0.18em; color: var(--ink-soft); display: flex; align-items: center; gap: 14px; }
  .red-seal { writing-mode: horizontal-tb; width: 30px; height: 30px; border: 1.5px solid var(--vermilion); color: var(--vermilion); font-family: var(--serif); font-size: 11px; font-weight: 700; display: grid; place-items: center; line-height: 1.05; border-radius: 2px; }

  .bottombar {
    position: fixed; left: 0; right: 0; bottom: 0; min-height: 58px; z-index: 30;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    padding: 8px 12px max(8px, env(safe-area-inset-bottom));
    background: rgba(247, 244, 236, 0.9); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    border-top: 1px solid rgba(52, 62, 70, 0.14);
  }
  .pager-jump { display: inline-flex; align-items: center; gap: 6px; font-family: var(--serif); font-size: 12.5px; color: var(--ink); }
  .pager-input { width: 48px; padding: 3px 5px; text-align: center; border-radius: 6px; border: 1px solid rgba(52, 62, 70, 0.26); background: #fff; color: var(--ink); font-family: var(--serif); font-size: 12.5px; outline: none; }
  .pager-label { font-size: 11.5px; color: var(--ink-soft); min-width: 66px; text-align: center; }

  .zoom-mask { position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 60; background: rgba(24, 28, 32, 0.94); display: none; align-items: center; justify-content: center; padding: 16px; }
  .zoom-mask.open { display: flex; }
  .zoom-mask img { max-width: 100%; max-height: 100%; object-fit: contain; cursor: zoom-out; }

  .mobile-poem-card { display: none; }

  @media (max-width: 780px) {
    .topbar { padding: 0 12px; gap: 6px; }
    .brand h1 { font-size: 13.5px; }
    .brand span { display: none; }
    .stage { padding: 8px; }
    .book-shell { width: 100% !important; height: 100%; }
    .thread-spine { width: 30px; flex: 0 0 30px; }
    .xuan-cover-body { padding: 16px 14px 16px 16px; }
    .xuan-cover-art { top: 16px; right: 12px; bottom: 62px; left: 16px; }
    .xuan-cover-foot { font-size: 11px; flex-wrap: wrap; gap: 6px; }
    .spread {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
    }
    .banxin, .sheet--desktop-only { display: none !important; }
    .sheet {
      flex: 0 0 auto; height: auto; padding: 12px 14px 18px;
      justify-content: flex-start; gap: 10px; overflow: visible;
    }
    .mount-frame { flex: 0 0 auto; height: clamp(230px, 44vh, 380px); margin: 2px auto 4px; padding: 8px; width: 100%; }
    body.fit-contain .mount-frame { width: fit-content; max-width: 100%; height: auto; max-height: none; }
    body.fit-contain .mount-frame img { max-width: 100%; max-height: 52vh; }
    .mobile-poem-card { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; padding: 12px 14px; border-top: 1px solid var(--line); background: rgba(255, 253, 248, 0.72); border-radius: 4px; }
    .mobile-poem-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-family: var(--serif); }
    .mobile-poem-title { font-size: 16px; font-weight: 700; letter-spacing: 0.1em; color: var(--ink); }
    .mobile-poem-note { font-family: var(--serif); font-size: 13px; line-height: 1.85; color: var(--ink-soft); letter-spacing: 0.06em; }
    .mobile-poem-meta { display: flex; align-items: center; justify-content: space-between; font-family: var(--serif); font-size: 11.5px; color: var(--ink-soft); }
    .vellum-vertical { writing-mode: horizontal-tb; flex-direction: column; gap: 14px; text-align: center; }
    .vv-text { max-height: none; line-height: 1.95; }
    .pager-label { display: none; }
    .bottombar { gap: 4px; padding: 6px 8px max(6px, env(safe-area-inset-bottom)); }
    .btn { padding: 5px 8px; font-size: 11px; flex-shrink: 0; }
    .pager-input { width: 38px; }
  }
  @media (max-width: 390px) {
    .btn { padding: 4px 6px; font-size: 10.5px; }
    .pager-input { width: 34px; }
  }
</style>
</head>
<body data-style="celestial" class="fit-contain">
  <header class="topbar">
    <div class="brand">
      <h1>${ao(e.bookTitle)}</h1>
      <span>中式线装宣纸诗画集</span>
    </div>
    <div class="actions">
      <button class="btn" id="btnFitMode" title="在完整原比例贴身画框与满幅裁切间切换">画幅：原比例</button>
      <button class="btn" id="btnImmersive">沉浸</button>
    </div>
  </header>
  <button class="exit-immersive" id="btnExitImmersive">退出沉浸</button>

  <main class="stage" id="stage"></main>

  <footer class="bottombar">
    <button class="btn btn-sm" id="btnFirst">⏮ 封面</button>
    <button class="btn" id="btnPrev">‹ 上页</button>
    <div class="pager-jump">
      <span class="pager-label" id="pagerLabel">线装封面</span>
      <input class="pager-input" id="pagerInput" type="number" inputmode="numeric" min="1" value="1" />
      <span id="pagerTotal">/ 1</span>
    </div>
    <button class="btn" id="btnNext">下页 ›</button>
    <button class="btn btn-sm" id="btnLast">末页 ⏭</button>
  </footer>
  <div class="zoom-mask" id="zoomMask"><img id="zoomImg" alt="zoom" /></div>

<script>
(function () {
  'use strict';
  var CN_NUM = ['壹','贰','叁','肆','伍','陆','柒','捌','玖','拾','拾壹','拾贰','拾叁','拾肆','拾伍','拾陆','拾柒','拾捌','拾玖','贰拾'];
  var BOOK = ${a};

  var cursor = 0;
  var stage = document.getElementById('stage');
  var pagerLabel = document.getElementById('pagerLabel');
  var pagerInput = document.getElementById('pagerInput');
  var pagerTotal = document.getElementById('pagerTotal');
  var btnFirst = document.getElementById('btnFirst');
  var btnPrev = document.getElementById('btnPrev');
  var btnNext = document.getElementById('btnNext');
  var btnLast = document.getElementById('btnLast');
  var zoomMask = document.getElementById('zoomMask');
  var zoomImg = document.getElementById('zoomImg');

  function totalViews() { return BOOK.pages.length + 2; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function goTo(i) { cursor = Math.min(totalViews() - 1, Math.max(0, i)); render(); }
  function openZoom(src) { zoomImg.src = src; zoomMask.classList.add('open'); }
  zoomMask.addEventListener('click', function () { zoomMask.classList.remove('open'); });

  var THREAD_SVG = '<svg viewBox="0 0 44 680" preserveAspectRatio="none">' +
    '<rect x="0" y="0" width="44" height="24" fill="rgba(242,236,224,0.16)"/>' +
    '<rect x="0" y="656" width="44" height="24" fill="rgba(242,236,224,0.16)"/>' +
    '<line x1="12" y1="24" x2="12" y2="656" stroke="rgba(242,236,224,0.74)" stroke-width="1.6"/>' +
    '<g stroke="rgba(242,236,224,0.9)" stroke-width="2" fill="none">' +
    '<line x1="12" y1="90" x2="44" y2="90"/><circle cx="12" cy="90" r="2.6" fill="#1e272d"/>' +
    '<line x1="12" y1="260" x2="44" y2="260"/><circle cx="12" cy="260" r="2.6" fill="#1e272d"/>' +
    '<line x1="12" y1="420" x2="44" y2="420"/><circle cx="12" cy="420" r="2.6" fill="#1e272d"/>' +
    '<line x1="12" y1="590" x2="44" y2="590"/><circle cx="12" cy="590" r="2.6" fill="#1e272d"/>' +
    '<line x1="12" y1="24" x2="44" y2="24"/><line x1="12" y1="656" x2="44" y2="656"/>' +
    '</g></svg>';

  function render() {
    var tv = totalViews();
    pagerInput.max = String(tv);
    pagerTotal.textContent = '/ ' + tv;
    pagerInput.value = String(cursor + 1);
    btnFirst.disabled = btnPrev.disabled = cursor <= 0;
    btnNext.disabled = btnLast.disabled = cursor >= tv - 1;

    if (cursor === 0) {
      pagerLabel.textContent = '线装封面';
      stage.innerHTML =
        '<div class="book-shell is-cover"><div class="xuan-cover" id="openCover">' +
        '<div class="xuan-cover-body">' +
        '<div class="xuan-cover-art"><img src="' + BOOK.coverDataUrl + '" alt="cover" /></div>' +
        '<div class="tiquan"><span class="tiquan-title">' + esc(BOOK.bookTitle) + '</span><span class="tiquan-sub">' + esc(BOOK.character) + ' · 线装别册</span></div>' +
        '<div class="cover-seal">珍<br/>藏</div>' +
        '<div class="xuan-cover-foot"><span>' + esc(BOOK.dateRangeStr) + ' · 已相伴 ' + BOOK.companionDays + ' 日</span><span>向后翻页 →</span></div>' +
        '</div><div class="thread-spine">' + THREAD_SVG + '</div></div></div>';
      var oc = document.getElementById('openCover');
      if (oc) oc.addEventListener('click', function () { goTo(1); });
      return;
    }

    if (cursor === 1) {
      pagerLabel.textContent = '宣纸扉页';
      var first = BOOK.pages[0];
      stage.innerHTML =
        '<div class="book-shell"><div class="xuan-paper"><div class="spread">' +
        '<div class="sheet"><div class="xuan-vellum" id="vellum">' +
        '<div class="vellum-vertical">' +
        '<div class="vv-title">' + esc(BOOK.character) + '</div>' +
        '<div class="vv-text">' + esc(BOOK.preface) + '</div>' +
        '<div class="vv-stamp">已相伴 ' + BOOK.companionDays + ' 日</div>' +
        '</div>' +
        '<div class="vellum-foot"><span>' + esc(BOOK.dateRangeStr) + ' · 共 ' + BOOK.pages.length + ' 幅</span><span class="vellum-next">向后翻页 →</span></div>' +
        '</div></div>' +
        '<div class="banxin"><span class="fishtail"></span><span>' + esc(BOOK.bookTitle) + ' · 序</span><span class="fishtail" style="transform:rotate(180deg)"></span></div>' +
        '<div class="sheet sheet--desktop-only">' +
        '<div class="sheet-caption"><span>序画 · 卷首</span><span>' + esc(first.date) + '</span></div>' +
        '<div class="mount-frame" id="firstPlate"><img src="' + first.dataUrl + '" alt="" /></div>' +
        '<div class="sheet-caption"><span>' + esc(first.title) + '</span><span>' + esc(first.categoryLabel) + '</span></div>' +
        '</div></div></div></div>';
      var vl = document.getElementById('vellum');
      if (vl) vl.addEventListener('click', function () { goTo(2); });
      var fp = document.getElementById('firstPlate');
      if (fp) fp.addEventListener('click', function () { openZoom(first.dataUrl); });
      return;
    }

    var p = BOOK.pages[cursor - 2];
    var idx = cursor - 1;
    var cnNo = CN_NUM[idx - 1] || String(idx);
    var noteStr = p.note || '清风入卷，将此刻细细拓印于宣纸之上。';
    pagerLabel.textContent = '第 ' + idx + '/' + BOOK.pages.length + ' 幅';

    stage.innerHTML =
      '<div class="book-shell"><div class="xuan-paper"><div class="spread">' +
      '<div class="sheet">' +
      '<div class="sheet-caption"><span>' + esc(p.categoryLabel) + '</span><span>第 ' + cnNo + ' 页</span></div>' +
      '<div class="mount-frame" id="mainPlate"><img src="' + p.dataUrl + '" alt="" /></div>' +
      '<div class="sheet-caption"><span>' + esc(p.title) + '</span><span>' + esc(p.date) + '</span></div>' +
      '<div class="mobile-poem-card">' +
        '<div class="mobile-poem-head"><span class="mobile-poem-title">' + esc(p.title) + '</span><span class="poem-num">卷之' + cnNo + '</span></div>' +
        '<div class="mobile-poem-note">「' + esc(noteStr) + '」</div>' +
        '<div class="mobile-poem-meta"><span>' + esc(p.cast || BOOK.character) + ' · ' + esc(p.date) + '</span><span class="red-seal" style="width:24px;height:24px;font-size:9.5px;">特<br/>典</span></div>' +
      '</div>' +
      '</div>' +
      '<div class="banxin"><span class="fishtail"></span><span>' + esc(BOOK.bookTitle) + ' · ' + cnNo + '</span><span class="fishtail" style="transform:rotate(180deg)"></span></div>' +
      '<div class="sheet sheet--desktop-only">' +
      '<div class="sheet-caption"><span>' + esc(BOOK.character) + '</span><span>已相伴 ' + BOOK.companionDays + ' 日</span></div>' +
      '<div class="poem-page">' +
      '<div class="poem-title-col"><span class="poem-num">卷之' + cnNo + ' · ' + esc(p.categoryLabel) + '</span><h2 class="poem-title">' + esc(p.title) + '</h2></div>' +
      '<div class="poem-body-col">「' + esc(noteStr) + '」</div>' +
      '<div class="poem-meta-col"><span>' + esc(p.date) + '</span><span>' + esc(p.cast || BOOK.character) + '</span><div class="red-seal">特<br/>典</div></div>' +
      '</div>' +
      '<div class="sheet-caption"><span>' + esc(BOOK.dateRangeStr) + '</span><span>中式宣纸线装诗画集</span></div>' +
      '</div></div></div></div>';
    var mp = document.getElementById('mainPlate');
    if (mp) mp.addEventListener('click', function () { openZoom(p.dataUrl); });
  }

  btnFirst.addEventListener('click', function () { goTo(0); });
  btnPrev.addEventListener('click', function () { goTo(cursor - 1); });
  btnNext.addEventListener('click', function () { goTo(cursor + 1); });
  btnLast.addEventListener('click', function () { goTo(totalViews() - 1); });
  pagerInput.addEventListener('change', function () { var n = parseInt(pagerInput.value, 10); if (!isNaN(n)) goTo(n - 1); else pagerInput.value = String(cursor + 1); });
  document.getElementById('btnFitMode').addEventListener('click', function (e) {
    var on = document.body.classList.toggle('fit-contain');
    e.currentTarget.textContent = on ? '画幅：原比例' : '画幅：满幅';
  });
  document.getElementById('btnImmersive').addEventListener('click', function () { document.body.classList.add('immersive'); });
  document.getElementById('btnExitImmersive').addEventListener('click', function () { document.body.classList.remove('immersive'); });
  window.addEventListener('keydown', function (e) {
    if (e.target === pagerInput) return;
    if (e.key === 'ArrowRight') goTo(cursor + 1);
    if (e.key === 'ArrowLeft') goTo(cursor - 1);
    if (e.key === 'Home') goTo(0);
    if (e.key === 'End') goTo(totalViews() - 1);
    if (e.key === 'Escape') { zoomMask.classList.remove('open'); document.body.classList.remove('immersive'); }
  });
  var sx = 0, sy = 0;
  stage.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (!e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) goTo(cursor + 1); else goTo(cursor - 1); }
  }, { passive: true });
  render();
})();
<\/script>
</body>
</html>`;
}
function no(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Dp(e) {
  const t = `把每一次心跳加速与灯火明灭，都压制成高反差银盐与冷光波段。这不是规整的纪念相册，而是一册持续显影的当代特刊——记录从初次对话至今共 ${e.companionDays} 天，所有未被时间稀释的锋芒与偏爱。`, s = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(s).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${no(e.bookTitle)} — 先锋前卫现代艺术志</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@300;400;500;700;900&family=Noto+Serif+SC:wght@400;600;700&display=swap');

  :root {
    --bg-void: #06070c;
    --paper-dark: #0e1017;
    --ink-light: #f4f6fb;
    --ink-muted: #8f98ad;
    --ink-dark: #0c0e14;
    --electric: #3d6bff;
    --cyan: #00e5ff;
    --acid: #d8ff2e;
    --hairline-dark: rgba(255, 255, 255, 0.12);
    --hairline-light: rgba(12, 14, 20, 0.14);
    --holo: linear-gradient(110deg, #3d6bff 0%, #00e5ff 28%, #d8ff2e 55%, #ff3d9a 80%, #3d6bff 100%);
    --chrome: linear-gradient(135deg, #ffffff 0%, #a5b0c7 30%, #f8fbff 54%, #69748b 78%, #ffffff 100%);
    --font-display: 'Syne', 'Space Grotesk', 'Noto Sans SC', sans-serif;
    --font-sans: 'Space Grotesk', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-serif: 'Noto Serif SC', Georgia, serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

  html, body {
    width: 100%; height: 100%; height: 100vh; height: 100dvh;
    overflow: hidden; background: var(--bg-void); color: var(--ink-light);
    font-family: var(--font-sans); -webkit-font-smoothing: antialiased;
  }

  .stage-backdrop {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 0; pointer-events: none;
    background:
      radial-gradient(60% 55% at 18% 15%, rgba(61, 107, 255, 0.22), transparent 70%),
      radial-gradient(50% 50% at 86% 82%, rgba(216, 255, 46, 0.10), transparent 68%),
      radial-gradient(45% 45% at 78% 18%, rgba(255, 61, 154, 0.12), transparent 65%),
      linear-gradient(180deg, #06070c 0%, #090b12 100%);
  }

  .stage-grid {
    position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 0; pointer-events: none;
    background-image: linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(circle at 50% 50%, black 35%, transparent 92%);
    -webkit-mask-image: radial-gradient(circle at 50% 50%, black 35%, transparent 92%);
  }

  .app-shell {
    position: relative; z-index: 1; width: 100%; height: 100%;
    display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    padding: 14px 20px max(16px, env(safe-area-inset-bottom)); gap: 12px;
  }

  .top-hud {
    width: 100%; max-width: 1120px; display: flex; align-items: center; justify-content: space-between; gap: 12px;
    font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.12em; color: var(--ink-muted); text-transform: uppercase;
    transition: opacity 0.22s ease;
  }
  body.immersive .top-hud { opacity: 0; pointer-events: none; height: 0; overflow: hidden; margin: -6px 0; }
  .hud-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
  .hud-pulse { width: 8px; height: 8px; border-radius: 50%; background: var(--acid); box-shadow: 0 0 12px var(--acid); flex-shrink: 0; }
  .hud-title { color: var(--ink-light); font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .hud-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

  .hud-btn {
    appearance: none; border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(20, 23, 34, 0.72);
    color: var(--ink-light); font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.08em;
    padding: 6px 12px; border-radius: 999px; cursor: pointer;
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    transition: border-color 0.2s, background 0.2s, color 0.2s, transform 0.15s;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .hud-btn:hover { border-color: var(--acid); color: var(--acid); background: rgba(216, 255, 46, 0.08); }
  .hud-btn:active { transform: scale(0.97); }

  .exit-immersive {
    position: fixed; top: 14px; right: 16px; z-index: 40; display: none;
    border: 1px solid var(--acid); background: rgba(12, 14, 22, 0.88); color: var(--acid);
    font-family: var(--font-mono); font-size: 11px; padding: 6px 14px; border-radius: 999px; cursor: pointer;
  }
  body.immersive .exit-immersive { display: inline-flex; }

  .book-stage { position: relative; flex: 1; width: 100%; max-width: 1120px; min-height: 0; display: flex; align-items: center; justify-content: center; }

  .zine-frame {
    position: relative; width: 100%; height: 100%; max-height: 700px; border-radius: 18px; overflow: hidden;
    background: var(--paper-dark); border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 34px 90px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.04) inset, 0 0 60px rgba(61, 107, 255, 0.14);
  }
  .zine-frame::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: var(--holo); background-size: 220% 100%; animation: holoFlow 8s linear infinite; z-index: 25; pointer-events: none;
  }
  @keyframes holoFlow { 0% { background-position: 0% 50%; } 100% { background-position: 220% 50%; } }
  .zine-frame.is-turning-next { animation: turnNext 0.36s cubic-bezier(0.22, 1, 0.36, 1); }
  .zine-frame.is-turning-prev { animation: turnPrev 0.36s cubic-bezier(0.22, 1, 0.36, 1); }
  @keyframes turnNext { 0% { opacity: 0.35; transform: translateX(22px) scale(0.992); } 100% { opacity: 1; transform: translateX(0) scale(1); } }
  @keyframes turnPrev { 0% { opacity: 0.35; transform: translateX(-22px) scale(0.992); } 100% { opacity: 1; transform: translateX(0) scale(1); } }

  .page-viewport { width: 100%; height: 100%; position: relative; }

  /* 封面 */
  .cover-page { position: relative; width: 100%; height: 100%; background: #07080d; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; }
  .cover-hero-img { position: absolute; top: 0; right: 0; bottom: 0; left: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 20%; filter: contrast(1.06) saturate(1.06); transform: scale(1.02); transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1); }
  .cover-page:hover .cover-hero-img { transform: scale(1.055); }
  .cover-vignette { position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: linear-gradient(180deg, rgba(6, 7, 12, 0.72) 0%, rgba(6, 7, 12, 0.16) 36%, rgba(6, 7, 12, 0.34) 62%, rgba(6, 7, 12, 0.94) 100%), radial-gradient(65% 60% at 85% 12%, rgba(61, 107, 255, 0.28), transparent 65%); pointer-events: none; }
  .cover-prism { position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: linear-gradient(125deg, transparent 34%, rgba(0, 229, 255, 0.08) 46%, rgba(216, 255, 46, 0.08) 52%, rgba(255, 61, 154, 0.07) 58%, transparent 70%); pointer-events: none; mix-blend-mode: screen; }

  .cover-top { position: relative; z-index: 3; padding: 26px 32px 0; display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
  .cover-masthead { display: flex; flex-direction: column; gap: 8px; }
  .cover-issue-line { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em; color: rgba(244, 246, 251, 0.85); text-transform: uppercase; }
  .acid-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px; background: var(--acid); color: #090b10; font-family: var(--font-mono); font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
  .cover-zine-wordmark { font-family: var(--font-display); font-size: clamp(26px, 4.2vw, 52px); font-weight: 800; line-height: 0.92; letter-spacing: -0.04em; background: var(--chrome); -webkit-background-clip: text; background-clip: text; color: transparent; text-transform: uppercase; }

  .orbit-seal { position: relative; width: 96px; height: 96px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .orbit-seal svg { width: 100%; height: 100%; animation: slowSpin 22s linear infinite; }
  .orbit-center-num { position: absolute; font-family: var(--font-display); font-size: 18px; font-weight: 800; color: var(--acid); letter-spacing: -0.03em; }
  @keyframes slowSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

  .cover-bottom { position: relative; z-index: 3; padding: 0 32px 26px; display: flex; flex-direction: column; gap: 18px; }
  .cover-subject-wrap { display: flex; flex-direction: column; gap: 8px; }
  .cover-en-ghost { font-family: var(--font-display); font-size: clamp(12px, 1.5vw, 15px); font-weight: 700; letter-spacing: 0.24em; color: rgba(255, 255, 255, 0.72); text-transform: uppercase; }
  .cover-cn-title { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
  .cover-cn-name { font-family: var(--font-sans); font-size: clamp(34px, 5.2vw, 66px); font-weight: 900; letter-spacing: 0.08em; line-height: 1.02; color: #ffffff; text-shadow: 0 10px 34px rgba(0, 0, 0, 0.55); word-break: break-word; }
  .cover-edition-tag { display: inline-flex; flex-direction: column; padding: 7px 12px; border-left: 3px solid var(--acid); background: rgba(12, 14, 22, 0.65); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
  .cover-edition-tag strong { font-size: 13px; font-weight: 700; letter-spacing: 0.14em; color: var(--ink-light); }
  .cover-edition-tag span { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.12em; color: var(--acid); margin-top: 2px; }

  .cover-footer-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 14px; border-top: 1px solid rgba(255, 255, 255, 0.2); }
  .barcode-block { display: flex; align-items: center; gap: 12px; }
  .barcode-svg { height: 30px; width: auto; opacity: 0.9; }
  .cover-meta-col { display: flex; flex-direction: column; gap: 3px; font-family: var(--font-mono); }
  .cover-meta-col .date-range { font-size: 12px; color: #ffffff; letter-spacing: 0.1em; font-weight: 600; }
  .cover-meta-col .days-note { font-size: 10px; color: rgba(244, 246, 251, 0.68); letter-spacing: 0.12em; }
  .cover-cta {
    display: inline-flex; align-items: center; gap: 10px; padding: 10px 18px; border-radius: 999px;
    background: rgba(255, 255, 255, 0.12); border: 1px solid rgba(255, 255, 255, 0.34); color: #ffffff;
    font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
  }
  .cover-page:hover .cover-cta { background: var(--acid); border-color: var(--acid); color: #090b10; transform: translateX(3px); }

  /* 扉页 */
  .colophon-page { position: relative; width: 100%; height: 100%; background: linear-gradient(135deg, #0b0d14 0%, #111524 52%, #0a0c12 100%); display: grid; grid-template-columns: 1.05fr 0.95fr; overflow: hidden; cursor: pointer; }
  .colophon-giant-bg { position: absolute; right: -24px; bottom: -48px; font-family: var(--font-display); font-size: clamp(180px, 28vw, 340px); font-weight: 800; line-height: 0.85; color: transparent; -webkit-text-stroke: 1.5px rgba(61, 107, 255, 0.24); letter-spacing: -0.06em; pointer-events: none; user-select: none; }
  .colophon-left { position: relative; z-index: 2; padding: 38px 36px 32px 42px; border-right: 1px solid var(--hairline-dark); display: flex; flex-direction: column; justify-content: space-between; gap: 20px; }
  .colophon-kicker { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.18em; color: var(--cyan); text-transform: uppercase; }
  .colophon-headline { font-family: var(--font-sans); font-size: clamp(24px, 3vw, 38px); font-weight: 900; line-height: 1.18; letter-spacing: 0.04em; color: #ffffff; margin-top: 10px; }
  .colophon-headline em { font-style: normal; background: linear-gradient(90deg, #ffffff 0%, #8fb0ff 60%, #d8ff2e 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .spec-table { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--hairline-dark); border-left: 1px solid var(--hairline-dark); }
  .spec-cell { padding: 13px 14px; border-right: 1px solid var(--hairline-dark); border-bottom: 1px solid var(--hairline-dark); background: rgba(255, 255, 255, 0.02); }
  .spec-label { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.14em; color: var(--ink-muted); text-transform: uppercase; margin-bottom: 5px; }
  .spec-val { font-family: var(--font-mono); font-size: 13.5px; font-weight: 600; color: #ffffff; letter-spacing: 0.04em; }
  .spec-val.is-acid { color: var(--acid); }
  .colophon-right { position: relative; z-index: 2; padding: 38px 40px 32px 36px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; }
  .glass-manifesto { padding: 26px 26px 24px; border-radius: 14px; background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(255, 255, 255, 0.14); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35); display: flex; flex-direction: column; gap: 14px; }
  .manifesto-tag { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.2em; color: var(--acid); text-transform: uppercase; }
  .manifesto-body { font-family: var(--font-serif); font-size: 15px; line-height: 1.95; color: rgba(244, 246, 251, 0.88); letter-spacing: 0.03em; }
  .manifesto-sig { padding-top: 12px; border-top: 1px dashed rgba(255, 255, 255, 0.16); display: flex; justify-content: space-between; align-items: center; font-family: var(--font-mono); font-size: 11px; color: var(--ink-muted); }
  .colophon-next-bar { display: flex; align-items: center; justify-content: space-between; padding: 13px 18px; border-radius: 12px; background: linear-gradient(90deg, rgba(61, 107, 255, 0.24), rgba(216, 255, 46, 0.12)); border: 1px solid rgba(216, 255, 46, 0.42); color: #ffffff; font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.14em; transition: transform 0.2s, background 0.2s; }
  .colophon-page:hover .colophon-next-bar { transform: translateX(4px); background: linear-gradient(90deg, rgba(61, 107, 255, 0.38), rgba(216, 255, 46, 0.22)); }

  /* 版式 A */
  .spread-a { width: 100%; height: 100%; display: grid; grid-template-columns: 1.42fr 0.92fr; background: var(--paper-dark); }
  .spread-a-visual { position: relative; overflow: hidden; background: radial-gradient(circle at 50% 45%, #121626 0%, #05060a 100%); cursor: zoom-in; display: flex; align-items: center; justify-content: center; padding: 0; min-height: 0; }
  .spread-a-visual img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1); }
  .spread-a-visual:hover img { transform: scale(1.03); }
  body.fit-contain .spread-a-visual { padding: 18px; }
  body.fit-contain .spread-a-visual img { width: auto; height: auto; max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 4px; box-shadow: 0 18px 46px rgba(0, 0, 0, 0.65); }

  .viewfinder-tl, .viewfinder-br { position: absolute; width: 24px; height: 24px; pointer-events: none; z-index: 3; }
  .viewfinder-tl { top: 18px; left: 18px; border-top: 2px solid var(--acid); border-left: 2px solid var(--acid); }
  .viewfinder-br { bottom: 18px; right: 18px; border-bottom: 2px solid var(--acid); border-right: 2px solid var(--acid); }
  .plate-float-index { position: absolute; left: 20px; bottom: 14px; font-family: var(--font-display); font-size: clamp(54px, 7vw, 88px); font-weight: 800; line-height: 0.85; color: rgba(255, 255, 255, 0.92); mix-blend-mode: difference; pointer-events: none; letter-spacing: -0.05em; }
  .spread-a-panel { padding: 30px 30px 26px; border-left: 1px solid var(--hairline-dark); display: flex; flex-direction: column; justify-content: space-between; gap: 16px; background: radial-gradient(90% 50% at 100% 0%, rgba(61, 107, 255, 0.14), transparent 70%), var(--paper-dark); }
  .panel-top-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .cat-chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 4px; background: var(--electric); color: #ffffff; font-family: var(--font-mono); font-size: 10px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; }
  .mono-code { font-family: var(--font-mono); font-size: 11px; color: var(--ink-muted); letter-spacing: 0.12em; }
  .plate-title-dark { font-family: var(--font-sans); font-size: clamp(23px, 2.6vw, 32px); font-weight: 900; line-height: 1.2; letter-spacing: 0.03em; color: #ffffff; margin-top: 10px; }
  .plate-sub-en { font-family: var(--font-display); font-size: 12px; font-weight: 700; letter-spacing: 0.16em; color: var(--acid); text-transform: uppercase; margin-top: 6px; }
  .chrome-rule { width: 100%; height: 1px; background: linear-gradient(90deg, var(--acid), rgba(255, 255, 255, 0.18), transparent); margin: 14px 0; }
  .plate-note-dark { font-family: var(--font-serif); font-size: 14px; line-height: 1.9; color: rgba(244, 246, 251, 0.82); }
  .meta-matrix { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding-top: 14px; border-top: 1px solid var(--hairline-dark); font-family: var(--font-mono); font-size: 11px; }
  .meta-item span { display: block; font-size: 9px; letter-spacing: 0.14em; color: var(--ink-muted); text-transform: uppercase; margin-bottom: 3px; }
  .meta-item strong { color: #ffffff; font-weight: 600; }

  /* 版式 B：液态银白画廊 */
  .spread-b { width: 100%; height: 100%; display: grid; grid-template-columns: 0.92fr 1.38fr; background: linear-gradient(150deg, #f3f5fa 0%, #e4e9f2 100%); color: var(--ink-dark); position: relative; overflow: hidden; }
  .spread-b::after { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 6px; background: var(--electric); }
  .spread-b-panel { position: relative; padding: 32px 28px 28px 36px; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; border-right: 1px solid var(--hairline-light); }
  .outline-num-light { font-family: var(--font-display); font-size: clamp(64px, 8vw, 108px); font-weight: 800; line-height: 0.84; color: transparent; -webkit-text-stroke: 2px #0c0e14; letter-spacing: -0.06em; }
  .plate-title-light { font-family: var(--font-sans); font-size: clamp(22px, 2.5vw, 32px); font-weight: 900; line-height: 1.2; color: var(--ink-dark); letter-spacing: 0.02em; }
  .plate-en-blue { font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: 0.16em; color: var(--electric); text-transform: uppercase; margin-top: 6px; }
  .plate-note-light { font-family: var(--font-serif); font-size: 14px; line-height: 1.9; color: #2b3242; }
  .silver-ruler { display: flex; align-items: center; justify-content: space-between; padding: 9px 12px; background: #0c0e14; color: #ffffff; border-radius: 6px; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.1em; }
  .silver-ruler em { font-style: normal; color: var(--acid); }
  .spread-b-stage { padding: 26px 30px; display: flex; flex-direction: column; justify-content: center; align-items: center; position: relative; background-image: radial-gradient(rgba(12, 14, 20, 0.1) 1px, transparent 1px); background-size: 18px 18px; min-height: 0; }
  .silver-art-frame { position: relative; width: 100%; height: 100%; max-height: 590px; padding: 12px; border-radius: 12px; background: #0d1018; box-shadow: 0 24px 55px rgba(15, 22, 42, 0.28); cursor: zoom-in; display: flex; flex-direction: column; min-height: 0; }
  .silver-art-wrap { flex: 1; min-height: 0; width: 100%; background: #06080d; border-radius: 6px; display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 0; }
  .silver-art-wrap img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; border-radius: 6px; display: block; }
  body.fit-contain .silver-art-frame { width: fit-content; height: fit-content; max-width: 100%; max-height: 590px; }
  body.fit-contain .silver-art-wrap { flex: 0 1 auto; width: auto; padding: 4px; }
  body.fit-contain .silver-art-wrap img { width: auto; height: auto; max-width: 100%; max-height: 530px; object-fit: contain; border-radius: 4px; }
  .frame-caption-strip { padding: 9px 4px 1px; display: flex; justify-content: space-between; align-items: center; font-family: var(--font-mono); font-size: 10px; color: rgba(244, 246, 251, 0.72); letter-spacing: 0.12em; }

  /* 版式 C：酸性网格实验卡 */
  .spread-c { width: 100%; height: 100%; position: relative; background: linear-gradient(rgba(61, 107, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(61, 107, 255, 0.08) 1px, transparent 1px), #090b11; background-size: 28px 28px; padding: 26px 32px; display: grid; grid-template-columns: 1.25fr 1fr; gap: 26px; align-items: stretch; }
  .acid-card-visual { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid rgba(216, 255, 46, 0.38); background: radial-gradient(circle at 50% 45%, #121520 0%, #050609 100%); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55); cursor: zoom-in; display: flex; align-items: center; justify-content: center; padding: 0; min-height: 0; }
  .acid-card-visual img { width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block; }
  body.fit-contain .acid-card-visual { width: fit-content; height: fit-content; max-width: 100%; max-height: 100%; align-self: center; justify-self: center; padding: 8px; }
  body.fit-contain .acid-card-visual img { width: auto; height: auto; max-width: 100%; max-height: 590px; object-fit: contain; border-radius: 8px; }
  .acid-badge-corner { position: absolute; top: 14px; left: 14px; padding: 5px 11px; border-radius: 999px; background: rgba(9, 11, 17, 0.78); border: 1px solid rgba(216, 255, 46, 0.65); color: var(--acid); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.14em; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
  .acid-right-stack { display: flex; flex-direction: column; justify-content: space-between; gap: 16px; min-width: 0; }
  .acid-glass-box { padding: 22px 24px; border-radius: 14px; background: rgba(18, 22, 34, 0.78); border: 1px solid rgba(255, 255, 255, 0.14); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); display: flex; flex-direction: column; gap: 12px; }
  .swatch-row { display: flex; align-items: center; gap: 8px; padding: 12px 16px; border-radius: 12px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); }
  .swatch-dot { width: 24px; height: 24px; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.24); flex-shrink: 0; }
  .swatch-meta { margin-left: auto; font-family: var(--font-mono); font-size: 10px; color: var(--ink-muted); letter-spacing: 0.12em; text-align: right; }
  .zoom-hint-pill { position: absolute; right: 14px; bottom: 14px; padding: 5px 10px; border-radius: 999px; background: rgba(9, 11, 17, 0.72); border: 1px solid rgba(255, 255, 255, 0.22); color: rgba(255, 255, 255, 0.9); font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); pointer-events: none; }

  /* 底部悬浮胶囊 */
  .dock-bar { width: 100%; max-width: 1120px; display: flex; align-items: center; justify-content: center; }
  .dock-capsule { display: inline-flex; align-items: center; gap: 6px; padding: 7px 10px; border-radius: 999px; background: rgba(16, 19, 29, 0.84); border: 1px solid rgba(255, 255, 255, 0.15); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45); }
  .dock-btn { appearance: none; border: 1px solid transparent; background: rgba(255, 255, 255, 0.06); color: var(--ink-light); font-family: var(--font-mono); font-size: 12px; font-weight: 500; height: 34px; padding: 0 13px; border-radius: 999px; cursor: pointer; transition: background 0.18s, color 0.18s, border-color 0.18s; display: inline-flex; align-items: center; justify-content: center; white-space: nowrap; }
  .dock-btn:hover:not(:disabled) { background: rgba(61, 107, 255, 0.28); border-color: rgba(61, 107, 255, 0.65); color: #ffffff; }
  .dock-btn:disabled { opacity: 0.32; cursor: not-allowed; }
  .dock-jump { display: inline-flex; align-items: center; gap: 6px; padding: 0 10px; font-family: var(--font-mono); font-size: 12px; color: var(--ink-muted); }
  .dock-jump input { width: 44px; height: 30px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.2); background: rgba(6, 7, 12, 0.8); color: var(--acid); font-family: var(--font-mono); font-size: 12px; font-weight: 600; text-align: center; outline: none; }

  .lightbox { position: fixed; top: 0; right: 0; bottom: 0; left: 0; z-index: 99; background: rgba(5, 6, 11, 0.94); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); display: none; flex-direction: column; align-items: center; justify-content: center; padding: 20px; gap: 14px; }
  .lightbox.is-open { display: flex; }
  .lightbox img { max-width: 94vw; max-height: 82vh; object-fit: contain; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.16); box-shadow: 0 24px 80px rgba(0, 0, 0, 0.8); }
  .lightbox-meta { font-family: var(--font-mono); font-size: 12px; letter-spacing: 0.1em; color: rgba(244, 246, 251, 0.82); text-align: center; }
  .lightbox-close { position: absolute; top: 18px; right: 20px; width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.24); background: rgba(20, 23, 34, 0.85); color: #ffffff; font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; }

  @media (max-width: 820px) {
    .app-shell { padding: 8px 10px max(10px, env(safe-area-inset-bottom)); gap: 8px; }
    .top-hud { font-size: 10px; }
    .hud-btn { font-size: 10.5px; padding: 5px 10px; }
    .zine-frame { max-height: none; border-radius: 14px; }
    .cover-top { padding: 16px 16px 0; }
    .orbit-seal { width: 64px; height: 64px; }
    .orbit-center-num { font-size: 13px; }
    .cover-bottom { padding: 0 16px 16px; gap: 10px; }
    .cover-cn-name { font-size: clamp(30px, 8.8vw, 46px); }
    .cover-footer-bar { flex-direction: column; align-items: stretch; gap: 10px; }
    .cover-cta { justify-content: center; }

    .colophon-page {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch;
    }
    .colophon-left { flex: 0 0 auto; padding: 18px 16px 14px; border-right: none; border-bottom: 1px solid var(--hairline-dark); gap: 14px; }
    .colophon-right { flex: 0 0 auto; padding: 14px 16px 20px; gap: 14px; }
    .glass-manifesto { padding: 16px; }

    /* 全部改为自然纵向 flex 流式排版，彻底杜绝行高挤压与顶部裁切 */
    .spread-a, .spread-b, .spread-c {
      display: flex; flex-direction: column; justify-content: flex-start; align-items: stretch;
      overflow-y: auto; -webkit-overflow-scrolling: touch; gap: 0;
    }

    .spread-a-visual {
      flex: 0 0 auto; width: 100%; height: clamp(230px, 44vh, 380px); padding: 0;
    }
    body.fit-contain .spread-a-visual {
      height: auto; padding: 12px 12px 8px;
      display: flex; align-items: flex-start; justify-content: center;
    }
    body.fit-contain .spread-a-visual img { max-width: 100%; max-height: 52vh; }
    .spread-a-panel {
      flex: 0 0 auto; padding: 14px 16px 22px; border-left: none;
      border-top: 1px solid var(--hairline-dark);
    }

    /* 版式 B 用 order:-1 让画框稳居顶部不裁顶不留大空隙 */
    .spread-b-stage {
      order: -1; flex: 0 0 auto; width: 100%; padding: 12px 14px 10px;
      display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
    }
    .silver-art-frame {
      width: 100%; height: clamp(230px, 44vh, 380px); max-height: none;
    }
    body.fit-contain .silver-art-frame {
      width: fit-content; max-width: 100%; height: auto; max-height: none;
    }
    body.fit-contain .silver-art-wrap img { max-width: 100%; max-height: 48vh; }
    .spread-b-panel {
      order: 1; flex: 0 0 auto; padding: 14px 16px 22px 20px; border-right: none;
      border-top: 1px solid var(--hairline-light);
    }
    .outline-num-light { font-size: 46px; }

    .spread-c { padding: 12px 14px 20px; gap: 14px; }
    .acid-card-visual {
      flex: 0 0 auto; width: 100%; height: clamp(230px, 44vh, 380px);
    }
    body.fit-contain .acid-card-visual {
      width: fit-content; max-width: 100%; height: auto; max-height: none; margin: 0 auto;
    }
    body.fit-contain .acid-card-visual img { max-width: 100%; max-height: 52vh; }
    .acid-right-stack { flex: 0 0 auto; }
    .acid-glass-box { padding: 16px; }

    .dock-capsule { width: 100%; justify-content: space-between; padding: 5px 7px; gap: 4px; }
    .dock-btn { padding: 0 9px; font-size: 11px; height: 32px; flex-shrink: 0; }
    .dock-jump { padding: 0 3px; font-size: 11px; flex-shrink: 0; }
    .dock-jump input { width: 36px; height: 28px; }
  }
  @media (max-width: 390px) {
    .dock-btn { padding: 0 7px; font-size: 10.5px; }
    .dock-jump input { width: 32px; }
    .hud-title { max-width: 46vw; }
  }
</style>
</head>
<body data-style="cinema" class="fit-contain">
  <div class="stage-backdrop"></div>
  <div class="stage-grid"></div>

  <div class="app-shell">
    <header class="top-hud">
      <div class="hud-brand">
        <span class="hud-pulse"></span>
        <span class="hud-title">${no(e.bookTitle)} // AVANT-GARDE</span>
      </div>
      <div class="hud-actions">
        <button type="button" class="hud-btn" id="btnFitMode" title="在完整原比例贴身画框与满幅裁切间切换">画幅：原比例</button>
        <button type="button" class="hud-btn" id="btnImmersive">沉浸</button>
      </div>
    </header>
    <button type="button" class="exit-immersive" id="btnExitImmersive">退出沉浸</button>

    <main class="book-stage">
      <div class="zine-frame" id="zineFrame">
        <div class="page-viewport" id="pageViewport"></div>
      </div>
    </main>

    <nav class="dock-bar" aria-label="画集翻页导航">
      <div class="dock-capsule">
        <button type="button" class="dock-btn" id="btnFirst">首</button>
        <button type="button" class="dock-btn" id="btnPrev">← 上页</button>
        <div class="dock-jump">
          <input type="number" id="pageInput" inputmode="numeric" min="1" value="1" aria-label="跳转页码" />
          <span id="pageTotal">/ 1</span>
        </div>
        <button type="button" class="dock-btn" id="btnNext">下页 →</button>
        <button type="button" class="dock-btn" id="btnLast">尾</button>
      </div>
    </nav>
  </div>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true">
    <button type="button" class="lightbox-close" id="lightboxClose" aria-label="关闭放大预览">×</button>
    <img id="lightboxImg" src="" alt="" />
    <div class="lightbox-meta" id="lightboxMeta"></div>
  </div>

<script>
(function () {
  'use strict';
  var BOOK = ${a};
  var PALETTES = [
    ['#0c1020', '#3d6bff', '#d8ff2e', '#d6dde8'],
    ['#edf0f5', '#0e1118', '#3d6bff', '#92a1bd'],
    ['#0a0c12', '#d8ff2e', '#ff3d9a', '#00e5ff']
  ];

  function esc(str) {
    return String(str == null ? '' : str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }

  var state = { page: 0, totalPages: 2 + BOOK.pages.length };
  var zineFrame = document.getElementById('zineFrame');
  var pageViewport = document.getElementById('pageViewport');
  var btnFirst = document.getElementById('btnFirst');
  var btnPrev = document.getElementById('btnPrev');
  var btnNext = document.getElementById('btnNext');
  var btnLast = document.getElementById('btnLast');
  var pageInput = document.getElementById('pageInput');
  var pageTotal = document.getElementById('pageTotal');
  var btnFitMode = document.getElementById('btnFitMode');
  var btnImmersive = document.getElementById('btnImmersive');
  var btnExitImmersive = document.getElementById('btnExitImmersive');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxMeta = document.getElementById('lightboxMeta');
  var lightboxClose = document.getElementById('lightboxClose');

  function barcodeMarkup() {
    var bars = [3,1,2,1,4,1,1,2,3,1,2,2,1,3,1,1,4,2,1,2,3,1,1,2,3];
    var x = 0, rects = '';
    for (var i = 0; i < bars.length; i++) {
      var w = bars[i] * 2;
      if (i % 2 === 0) rects += '<rect x="' + x + '" y="0" width="' + w + '" height="30" fill="#ffffff"/>';
      x += w + 1;
    }
    return '<svg class="barcode-svg" viewBox="0 0 ' + x + ' 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + rects + '</svg>';
  }

  function orbitSealMarkup(days) {
    return '<div class="orbit-seal" aria-hidden="true"><svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><defs><path id="orbitTextPath" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"/></defs><circle cx="60" cy="60" r="56" fill="rgba(9,11,17,0.58)" stroke="rgba(255,255,255,0.28)" stroke-width="1"/><circle cx="60" cy="60" r="28" fill="none" stroke="#d8ff2e" stroke-width="1" stroke-dasharray="3 3"/><text fill="#f4f6fb" font-family="monospace" font-size="8.5" letter-spacing="3.2"><textPath href="#orbitTextPath">AVANT-GARDE ARCHIVE • SPECIAL ISSUE • </textPath></text></svg><span class="orbit-center-num">' + esc(days) + 'D</span></div>';
  }

  function renderCover() {
    return '<section class="cover-page" data-action="next">' +
      '<img class="cover-hero-img" src="' + BOOK.coverDataUrl + '" alt="' + esc(BOOK.character) + '"/>' +
      '<div class="cover-vignette"></div><div class="cover-prism"></div>' +
      '<div class="cover-top"><div class="cover-masthead"><div class="cover-issue-line"><span class="acid-pill">ISSUE 01</span><span>COLLECTED ' + esc(BOOK.pages.length) + ' PLATES</span></div><div class="cover-zine-wordmark">AVANT<br/>ARCHIVE</div></div>' + orbitSealMarkup(BOOK.companionDays) + '</div>' +
      '<div class="cover-bottom">' +
        '<div class="cover-subject-wrap"><div class="cover-en-ghost">SPECIAL MONOGRAPH // EDITION</div><div class="cover-cn-title"><h1 class="cover-cn-name">' + esc(BOOK.character) + '</h1><div class="cover-edition-tag"><strong>' + esc(BOOK.bookTitle) + '</strong><span>COMPANION · 已相伴 ' + esc(BOOK.companionDays) + ' 天</span></div></div></div>' +
        '<div class="cover-footer-bar"><div class="barcode-block">' + barcodeMarkup() + '<div class="cover-meta-col"><span class="date-range">' + esc(BOOK.dateRangeStr) + '</span><span class="days-note">FIRST CONTACT TO PRESENT · DIGITAL EDITION</span></div></div><div class="cover-cta">向后翻页 // ENTER →</div></div>' +
      '</div></section>';
  }

  function renderColophon() {
    return '<section class="colophon-page" data-action="next">' +
      '<div class="colophon-giant-bg">' + esc(BOOK.companionDays) + '</div>' +
      '<div class="colophon-left"><div><div class="colophon-kicker"><span>●</span><span>OPENING MANIFESTO // 扉页档案</span></div><h2 class="colophon-headline">与 <em>' + esc(BOOK.character) + '</em> 的<br/>第 ' + esc(BOOK.companionDays) + ' 天视觉切片</h2></div>' +
      '<div class="spec-table">' +
        '<div class="spec-cell"><div class="spec-label">SUBJECT / 档案主角</div><div class="spec-val">' + esc(BOOK.character) + '</div></div>' +
        '<div class="spec-cell"><div class="spec-label">DAYS / 相伴计时</div><div class="spec-val is-acid">' + esc(BOOK.companionDays) + ' DAYS</div></div>' +
        '<div class="spec-cell"><div class="spec-label">TIMELINE / 时间跨度</div><div class="spec-val">' + esc(BOOK.dateRangeStr) + '</div></div>' +
        '<div class="spec-cell"><div class="spec-label">PLATES / 收录画幅</div><div class="spec-val">' + esc(String(BOOK.pages.length).padStart(2, '0')) + ' WORKS</div></div>' +
      '</div></div>' +
      '<div class="colophon-right"><div class="glass-manifesto"><div class="manifesto-tag">// CURATOR NOTE · 卷首语</div><p class="manifesto-body">' + esc(BOOK.preface) + '</p><div class="manifesto-sig"><span>STAMP ALBUM ARTBOOK</span><span>EDITION · AVANT-GARDE</span></div></div><div class="colophon-next-bar"><span>向后翻页 · 进入正文画廊</span><span>NEXT →</span></div></div>' +
    '</section>';
  }

  function renderPlate(p, idx) {
    var mode = idx % 3;
    var num = String(p.index).padStart(2, '0');
    var noteStr = p.note || '在失焦与锐利交界处截取这一瞬，封存进高反差视觉档案。';
    if (mode === 0) {
      return '<section class="spread-a">' +
        '<div class="spread-a-visual" data-zoom="' + idx + '"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/><span class="viewfinder-tl"></span><span class="viewfinder-br"></span><span class="plate-float-index">' + esc(num) + '</span><span class="zoom-hint-pill">ZOOM ⤢</span></div>' +
        '<div class="spread-a-panel"><div><div class="panel-top-row"><span class="cat-chip">' + esc(p.categoryLabel) + '</span><span class="mono-code">NO.' + esc(num) + ' / ' + esc(String(BOOK.pages.length).padStart(2, '0')) + '</span></div><h2 class="plate-title-dark">' + esc(p.title) + '</h2><div class="plate-sub-en">' + esc(p.cast || BOOK.character) + '</div><div class="chrome-rule"></div><p class="plate-note-dark">' + esc(noteStr) + '</p></div>' +
        '<div class="meta-matrix"><div class="meta-item"><span>COLLECTED</span><strong>' + esc(p.date) + '</strong></div><div class="meta-item"><span>SUBJECT</span><strong>' + esc(BOOK.character) + '</strong></div><div class="meta-item"><span>EDITION</span><strong>AVANT-GARDE</strong></div><div class="meta-item"><span>SERIES</span><strong>' + esc(p.categoryLabel) + '</strong></div></div></div></section>';
    }
    if (mode === 1) {
      return '<section class="spread-b">' +
        '<div class="spread-b-panel"><div><div class="outline-num-light">' + esc(num) + '</div><h2 class="plate-title-light">' + esc(p.title) + '</h2><div class="plate-en-blue">' + esc(p.cast || BOOK.character) + '</div></div><p class="plate-note-light">' + esc(noteStr) + '</p><div class="silver-ruler"><span>' + esc(p.categoryLabel) + ' · ' + esc(p.date) + '</span><em>' + esc(BOOK.character) + '</em></div></div>' +
        '<div class="spread-b-stage"><div class="silver-art-frame" data-zoom="' + idx + '"><div class="silver-art-wrap"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/></div><div class="frame-caption-strip"><span>ARCHIVE PLATE // ' + esc(num) + '</span><span>TAP TO INSPECT ⤢</span></div></div></div></section>';
    }
    var pal = PALETTES[idx % PALETTES.length];
    var swatches = '';
    for (var s = 0; s < pal.length; s++) swatches += '<span class="swatch-dot" style="background:' + pal[s] + '"></span>';
    return '<section class="spread-c">' +
      '<div class="acid-card-visual" data-zoom="' + idx + '"><img src="' + p.dataUrl + '" alt="' + esc(p.title) + '"/><span class="acid-badge-corner">PLATE ' + esc(num) + ' // ' + esc(p.categoryLabel) + '</span><span class="zoom-hint-pill">ZOOM ⤢</span></div>' +
      '<div class="acid-right-stack"><div class="acid-glass-box"><div class="panel-top-row"><span class="acid-pill">EXPERIMENTAL</span><span class="mono-code">' + esc(p.date) + '</span></div><h2 class="plate-title-dark">' + esc(p.title) + '</h2><div class="plate-sub-en">' + esc(p.cast || BOOK.character) + '</div><p class="plate-note-dark">' + esc(noteStr) + '</p></div><div class="swatch-row">' + swatches + '<div class="swatch-meta">COLOR SPECTRUM<br/>' + esc(BOOK.dateRangeStr) + '</div></div></div></section>';
  }

  function render(direction) {
    state.totalPages = 2 + BOOK.pages.length;
    if (state.page < 0) state.page = 0;
    if (state.page >= state.totalPages) state.page = state.totalPages - 1;
    var html = state.page === 0 ? renderCover() : state.page === 1 ? renderColophon() : renderPlate(BOOK.pages[state.page - 2], state.page - 2);
    pageViewport.innerHTML = html;
    zineFrame.classList.remove('is-turning-next', 'is-turning-prev');
    void zineFrame.offsetWidth;
    if (direction === 'next') zineFrame.classList.add('is-turning-next');
    if (direction === 'prev') zineFrame.classList.add('is-turning-prev');
    pageInput.max = String(state.totalPages);
    pageInput.value = String(state.page + 1);
    pageTotal.textContent = '/ ' + state.totalPages;
    btnFirst.disabled = btnPrev.disabled = state.page === 0;
    btnNext.disabled = btnLast.disabled = state.page === state.totalPages - 1;
  }

  function goTo(t) {
    var c = Math.max(0, Math.min(state.totalPages - 1, t));
    if (c === state.page) return;
    var dir = c > state.page ? 'next' : 'prev';
    state.page = c;
    render(dir);
  }

  pageViewport.addEventListener('click', function (e) {
    var z = e.target.closest('[data-zoom]');
    if (z) {
      var idx = parseInt(z.getAttribute('data-zoom'), 10);
      var p = BOOK.pages[idx];
      if (p) {
        lightboxImg.src = p.dataUrl;
        lightboxMeta.textContent = 'NO.' + String(p.index).padStart(2, '0') + ' · ' + p.title + ' · ' + p.date;
        lightbox.classList.add('is-open');
      }
      return;
    }
    if (e.target.closest('[data-action="next"]')) goTo(state.page + 1);
  });

  btnFirst.addEventListener('click', function () { goTo(0); });
  btnPrev.addEventListener('click', function () { goTo(state.page - 1); });
  btnNext.addEventListener('click', function () { goTo(state.page + 1); });
  btnLast.addEventListener('click', function () { goTo(state.totalPages - 1); });
  pageInput.addEventListener('change', function () { var v = parseInt(pageInput.value, 10); if (!isNaN(v)) goTo(v - 1); else pageInput.value = String(state.page + 1); });
  btnFitMode.addEventListener('click', function () { var on = document.body.classList.toggle('fit-contain'); btnFitMode.textContent = on ? '画幅：原比例' : '画幅：满幅'; });
  btnImmersive.addEventListener('click', function () { document.body.classList.add('immersive'); });
  btnExitImmersive.addEventListener('click', function () { document.body.classList.remove('immersive'); });
  lightboxClose.addEventListener('click', function () { lightbox.classList.remove('is-open'); });
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.classList.remove('is-open'); });

  document.addEventListener('keydown', function (e) {
    if (lightbox.classList.contains('is-open')) { if (e.key === 'Escape') lightbox.classList.remove('is-open'); return; }
    if (document.activeElement === pageInput) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') goTo(state.page + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') goTo(state.page - 1);
    else if (e.key === 'Home') goTo(0);
    else if (e.key === 'End') goTo(state.totalPages - 1);
    else if (e.key === 'Escape') document.body.classList.remove('immersive');
  });

  var tx = 0, ty = 0;
  zineFrame.addEventListener('touchstart', function (e) { if (e.touches && e.touches.length) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; } }, { passive: true });
  zineFrame.addEventListener('touchend', function (e) {
    if (!e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) { if (dx < 0) goTo(state.page + 1); else goTo(state.page - 1); }
  }, { passive: true });

  render();
})();
<\/script>
</body>
</html>`;
}
function Ln(e) {
  if (!e) return "";
  const t = new Date(e);
  return `${t.getFullYear()}.${String(t.getMonth() + 1).padStart(2, "0")}.${String(t.getDate()).padStart(2, "0")}`;
}
function Bp(e, t = Date.now()) {
  const s = e.filter((E) => typeof E == "number" && Number.isFinite(E) && E > 9466848e5), a = s.length ? Math.min(...s) : t, n = Math.min(a, t), i = Ln(n), o = Ln(t), r = `${i} ～ ${o}`, l = new Date(n), d = new Date(t), f = Date.UTC(l.getFullYear(), l.getMonth(), l.getDate()), g = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()), b = Math.max(1, Math.floor((g - f) / 864e5) + 1);
  return { firstDateStr: i, todayDateStr: o, dateRangeStr: r, companionDays: b };
}
async function io(e) {
  const t = Xe(e);
  if (!t) return null;
  try {
    const s = await new Promise((d) => {
      const f = new Image();
      f.crossOrigin = "anonymous", f.onload = () => d(f), f.onerror = () => d(null), f.src = t;
    });
    if (!s) return null;
    const n = Math.min(1, 1800 / Math.max(s.width, s.height)), i = Math.max(1, Math.round(s.width * n)), o = Math.max(1, Math.round(s.height * n)), r = document.createElement("canvas");
    r.width = i, r.height = o;
    const l = r.getContext("2d");
    return l ? (l.imageSmoothingEnabled = !0, l.imageSmoothingQuality = "high", l.fillStyle = "#ffffff", l.fillRect(0, 0, i, o), l.drawImage(s, 0, 0, i, o), r.toDataURL("image/jpeg", 0.92)) : null;
  } catch {
    return null;
  }
}
function Rp(e) {
  const t = e.dateRangeStr.split(/[～~—-]/).map((a) => a.trim()).filter(Boolean), s = {
    character: e.character,
    bookTitle: e.bookTitle,
    preface: e.preface,
    style: e.style,
    startDate: e.startDate || t[0] || e.dateRangeStr,
    endDate: e.endDate || t[t.length - 1] || e.dateRangeStr,
    dateRangeStr: e.dateRangeStr,
    companionDays: e.companionDays,
    coverDataUrl: e.coverDataUrl,
    pages: e.pages
  };
  return e.style === "celestial" ? jp(s) : e.style === "cinema" ? Dp(s) : Np(s);
}
function Fp(e, t, s = Date.now()) {
  const n = typeof e == "number" && Number.isFinite(e) && e > 9466848e5 ? [e] : t;
  return Bp(n, s);
}
async function Up(e) {
  if (!e.entries.length) return !1;
  const t = e.entries.length + 1;
  let s = 0;
  e.onProgress?.(0, t);
  const a = await io(e.coverPath || e.entries[0].path) ?? "";
  s += 1, e.onProgress?.(s, t);
  const n = [];
  for (let d = 0; d < e.entries.length; d++) {
    const f = e.entries[d], g = await io(f.path);
    s += 1, e.onProgress?.(s, t), g && n.push({
      index: n.length + 1,
      title: f.title,
      categoryLabel: f.categoryLabel,
      note: f.note,
      cast: f.cast.join(" · "),
      date: Ln(f.unlockedAt),
      dataUrl: g
    });
  }
  if (!n.length) return !1;
  const i = Fp(
    e.startTimestamp,
    e.entries.map((d) => d.unlockedAt)
  ), o = Rp({
    character: e.character,
    bookTitle: e.bookTitle.trim() || `${e.character} · 特典画集`,
    preface: e.preface.trim(),
    style: e.style,
    startDate: i.firstDateStr,
    endDate: i.todayDateStr,
    dateRangeStr: i.dateRangeStr,
    companionDays: i.companionDays,
    coverDataUrl: a || n[0].dataUrl,
    pages: n
  }), r = new Blob([o], { type: "text/html;charset=utf-8" }), l = URL.createObjectURL(r);
  try {
    const d = document.createElement("a");
    d.href = l;
    const f = e.character.replace(/[\\/:*?"<>|]/g, "_");
    d.download = `${f}_盲盒特典画集_${i.todayDateStr.replace(/\./g, "")}.html`, document.body.appendChild(d), d.click(), d.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(l), 1800);
  }
  return !0;
}
const si = {
  "royal-post": {
    bgTop: "#143026",
    bgBottom: "#0c1d17",
    frame: "#d8b56c",
    paper: "#f6efe0",
    paperSoft: "#ede1c9",
    ink: "#2b2016",
    muted: "#7a6754",
    accent: "#9a6c2a",
    barTrack: "rgba(154,108,42,0.2)",
    cardBg: "#fffdf7",
    styleEn: "ROYAL POSTAGE",
    styleZh: "皇家邮政集邮录"
  },
  "star-journal": {
    bgTop: "#263254",
    bgBottom: "#1c2440",
    frame: "#d4c5f5",
    paper: "#f4f7fd",
    paperSoft: "#e8eef9",
    ink: "#252f49",
    muted: "#6c7898",
    accent: "#5b6fa8",
    barTrack: "rgba(91,111,168,0.2)",
    cardBg: "#ffffff",
    styleEn: "STARLIGHT JOURNAL",
    styleZh: "星砂月雾手账"
  },
  "obsidian-gold": {
    bgTop: "#101218",
    bgBottom: "#08090d",
    frame: "#e0bb71",
    paper: "#161820",
    paperSoft: "#11131a",
    ink: "#f3e8d2",
    muted: "#9b917d",
    accent: "#e0bb71",
    barTrack: "rgba(224,187,113,0.2)",
    cardBg: "#1e212b",
    styleEn: "ARCHIVE EDITION",
    styleZh: "黑金典藏图鉴"
  }
};
function Vp(e) {
  return si[e];
}
function Hr(e, t, s, a) {
  const n = si[e], i = (a || "").trim(), o = i ? `${n.styleEn} · ${i}` : `${n.styleEn} · ${n.styleZh}`, d = `集邮档案 · ${(s || "").trim() || (t || "全局特典图鉴")}`;
  return { kickerLine: o, mainTitleLine: d };
}
function Hp(e) {
  return new Promise((t) => {
    const s = new Image();
    s.crossOrigin = "anonymous", s.onload = () => t(s), s.onerror = () => t(null), s.src = e;
  });
}
function fa(e, t, s, a, n, i) {
  e.beginPath(), e.moveTo(t + i, s), e.arcTo(t + a, s, t + a, s + n, i), e.arcTo(t + a, s + n, t, s + n, i), e.arcTo(t, s + n, t, s, i), e.arcTo(t, s, t + a, s, i), e.closePath();
}
function Kp(e, t, s, a, n, i) {
  const o = t.width / t.height, r = n / i;
  let l = 0, d = 0, f = t.width, g = t.height;
  o > r ? (f = t.height * r, l = (t.width - f) / 2) : (g = t.width / r, d = (t.height - g) / 2), e.drawImage(t, l, d, f, g, s, a, n, i);
}
async function qp(e, t = 1) {
  const s = e.slotCount === 12 ? 4 : 3, a = e.slotCount === 6 ? 2 : 3, n = s === 4 ? 2240 : 1800, i = 80, o = 148, r = n - o * 2, l = s === 4 ? 32 : 40, d = 36, f = Math.floor((r - l * (s - 1)) / s), g = Math.round(f * 1.38), b = 768, E = b + a * g + (a - 1) * d + 210, C = si[e.theme], _ = document.createElement("canvas");
  _.width = Math.round(n * t), _.height = Math.round(E * t);
  const v = _.getContext("2d");
  if (!v) return null;
  v.imageSmoothingEnabled = !0, v.imageSmoothingQuality = "high", v.scale(t, t);
  const P = v.createLinearGradient(0, 0, n, E);
  if (P.addColorStop(0, C.bgTop), P.addColorStop(1, C.bgBottom), v.fillStyle = P, v.fillRect(0, 0, n, E), v.strokeStyle = C.frame, v.lineWidth = 3, v.strokeRect(36, 36, n - 72, E - 72), v.globalAlpha = 0.45, v.strokeRect(52, 52, n - 104, E - 104), v.globalAlpha = 1, fa(v, i, i, n - i * 2, E - i * 2, 26), v.fillStyle = C.paper, v.fill(), e.theme === "star-journal") {
    const ue = v.createRadialGradient(280, 220, 40, 280, 220, 680);
    ue.addColorStop(0, "rgba(156, 182, 245, 0.25)"), ue.addColorStop(1, "rgba(156, 182, 245, 0)"), v.fillStyle = ue, v.fillRect(i, i, n - i * 2, E - i * 2);
    const xe = v.createRadialGradient(n - 280, E - 300, 40, n - 280, E - 300, 740);
    xe.addColorStop(0, "rgba(208, 172, 224, 0.22)"), xe.addColorStop(1, "rgba(208, 172, 224, 0)"), v.fillStyle = xe, v.fillRect(i, i, n - i * 2, E - i * 2);
  }
  const { kickerLine: q, mainTitleLine: W } = Hr(
    e.theme,
    e.character,
    e.customTitle,
    e.customSubtitle
  ), te = /* @__PURE__ */ new Date(), B = `${te.getFullYear()}.${String(te.getMonth() + 1).padStart(2, "0")}.${String(te.getDate()).padStart(2, "0")}`;
  v.fillStyle = C.accent, v.font = '600 32px "Cormorant Garamond", "Noto Serif SC", serif', v.fillText(q.slice(0, 46), o, 178), v.fillStyle = C.ink, v.font = '700 66px "Noto Serif SC", "Songti SC", serif', v.fillText(W.slice(0, 24), o, 268), v.fillStyle = C.muted, v.font = '500 30px "Cormorant Garamond", "Noto Serif SC", serif', v.fillText(`RECORDED ON ${B}`, o, 326), v.strokeStyle = C.barTrack, v.lineWidth = 2.5, v.beginPath(), v.moveTo(o, 362), v.lineTo(n - o, 362), v.stroke();
  const K = e.stats.categories.filter((ue) => !ue.archived && ue.unlocked > 0).length, ae = e.stats.categories.filter((ue) => !ue.archived).length, Y = e.stats.totalPresets || 1, ie = e.character ? e.characterUnlockedSlots ?? e.pickedItems.length : e.stats.unlockedPresets, H = Math.min(100, Math.round(ie / Y * 1e3) / 10), fe = o + 152, L = 530, ce = 114;
  v.lineWidth = 20, v.strokeStyle = C.barTrack, v.beginPath(), v.arc(fe, L, ce, 0, Math.PI * 2), v.stroke(), v.strokeStyle = C.accent, v.lineCap = "round", v.beginPath(), v.arc(fe, L, ce, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * H / 100), v.stroke(), v.fillStyle = C.ink, v.textAlign = "center", v.font = '700 50px "Cormorant Garamond", serif', v.fillText(`${H}%`, fe, L + 12), v.fillStyle = C.muted, v.font = '500 24px "PingFang SC", sans-serif', v.fillText(e.character ? "角色占比" : "全图鉴进度", fe, L + 48), v.textAlign = "left";
  const ve = e.character ? [
    { label: "已解锁特典款式", val: `${e.characterUnlockedSlots ?? 0} 款` },
    { label: "该角色收录画片", val: `${e.characterTotalImages ?? 0} 张` },
    { label: "本机盲盒词库池", val: `${e.stats.totalPresets} 款` },
    { label: "本次甄选展示", val: `${Math.min(e.slotCount, e.pickedItems.length)} / ${e.slotCount} 幅` }
  ] : [
    { label: "全图鉴已解锁", val: `${e.stats.unlockedPresets} / ${e.stats.totalPresets}` },
    { label: "累计收录画片", val: `${e.stats.totalImages} 张` },
    { label: "参与解锁角色", val: `${e.stats.characterCount} 位` },
    { label: "已点亮分类", val: `${K} / ${ae}` }
  ], de = o + 340, se = n - o - de, ne = 28, oe = Math.floor((se - ne) / 2), Ee = 112;
  ve.forEach((ue, xe) => {
    const Pe = xe % 2, Me = Math.floor(xe / 2), $e = de + Pe * (oe + ne), we = 414 + Me * (Ee + 24);
    fa(v, $e, we, oe, Ee, 16), v.fillStyle = C.cardBg, v.fill(), v.strokeStyle = C.barTrack, v.lineWidth = 2, v.stroke(), v.fillStyle = C.muted, v.font = '500 24px "PingFang SC", sans-serif', v.fillText(ue.label, $e + 26, we + 42), v.fillStyle = C.ink, v.font = '700 40px "Noto Serif SC", serif', v.fillText(ue.val, $e + 26, we + 90);
  }), v.fillStyle = C.ink, v.font = '700 36px "Noto Serif SC", serif', v.fillText(`甄选特典邮票墙 · ${s}×${a}（${e.slotCount} 幅）`, o, 728);
  const _e = e.pickedItems.filter((ue) => !(e.privacyMask && ue.isNsfw)).slice(0, e.slotCount), Ie = await Promise.all(_e.map((ue) => Hp(Xe(ue.path)))), me = 16, Le = 104;
  for (let ue = 0; ue < e.slotCount; ue++) {
    const xe = ue % s, Pe = Math.floor(ue / s), Me = o + xe * (f + l), $e = b + Pe * (g + d);
    fa(v, Me, $e, f, g, 14), v.fillStyle = C.cardBg, v.fill(), v.strokeStyle = C.barTrack, v.lineWidth = 2, v.stroke();
    const we = _e[ue], Ne = Ie[ue];
    if (we && Ne) {
      v.save(), fa(v, Me + me, $e + me, f - me * 2, g - Le, 8), v.clip(), Kp(v, Ne, Me + me, $e + me, f - me * 2, g - Le), v.restore(), v.fillStyle = C.ink, v.font = '700 28px "Noto Serif SC", serif';
      const h = we.title.length > 11 ? `${we.title.slice(0, 11)}…` : we.title;
      v.fillText(h, Me + me + 4, $e + g - 46), v.fillStyle = C.muted, v.font = '500 21px "PingFang SC", sans-serif', v.fillText(we.character, Me + me + 4, $e + g - 16);
    } else
      v.strokeStyle = C.barTrack, v.setLineDash([10, 10]), v.strokeRect(Me + 24, $e + 24, f - 48, g - Le - 16), v.setLineDash([]), v.fillStyle = C.muted, v.textAlign = "center", v.font = '500 26px "Noto Serif SC", serif', v.fillText(we ? "图片暂不可用" : "虚位以待", Me + f / 2, $e + g / 2 - 18), v.textAlign = "left";
  }
  return v.fillStyle = C.muted, v.font = '500 28px "Cormorant Garamond", "Noto Serif SC", serif', v.fillText(`BONUS STAMP ALBUM · ${B}`, o, E - 118), _;
}
async function Gp(e) {
  const t = await qp(e, 1);
  if (!t) return !1;
  const s = await new Promise((o) => t.toBlob(o, "image/png"));
  if (!s) return !1;
  const a = URL.createObjectURL(s), n = /* @__PURE__ */ new Date(), i = `${n.getFullYear()}${String(n.getMonth() + 1).padStart(2, "0")}${String(n.getDate()).padStart(2, "0")}`;
  try {
    const o = document.createElement("a");
    o.href = a;
    const r = (e.character || "全局图鉴").replace(/[\\/:*?"<>|]/g, "_");
    o.download = `特典集邮海报_${r}_${e.slotCount}幅_${i}.png`, document.body.appendChild(o), o.click(), o.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(a), 1800);
  }
  return !0;
}
const Wp = { class: "bsa-stats bsa-scroll" }, Xp = { class: "bsa-stats-hero" }, Yp = { class: "bsa-stats-ring-wrap" }, Jp = {
  class: "bsa-stats-ring",
  viewBox: "0 0 132 132",
  "aria-hidden": "true"
}, Zp = ["stroke-dasharray", "stroke-dashoffset"], Qp = { class: "bsa-ring-center" }, eg = { class: "bsa-ring-pct" }, tg = { class: "bsa-stats-kpis" }, sg = { class: "bsa-kpi" }, ag = { class: "bsa-kpi-val" }, ng = { class: "bsa-kpi" }, ig = { class: "bsa-kpi-val" }, og = { class: "bsa-kpi" }, rg = { class: "bsa-kpi-val" }, lg = { class: "bsa-kpi" }, cg = { class: "bsa-kpi-val" }, dg = { class: "bsa-stats-panel bsa-studio-panel" }, ug = { class: "bsa-studio-head" }, fg = { class: "bsa-panel-title" }, pg = { class: "bsa-studio-grid" }, gg = { class: "bsa-preview-stage" }, hg = { class: "bsa-pl-outer-border" }, mg = { class: "bsa-pl-sheet" }, bg = { class: "bsa-pl-kicker" }, vg = { class: "bsa-pl-title" }, xg = { class: "bsa-pl-date" }, yg = { class: "bsa-pl-summary" }, kg = { class: "bsa-pl-ring-wrap" }, wg = {
  class: "bsa-pl-ring",
  viewBox: "0 0 40 40",
  "aria-hidden": "true"
}, Cg = ["stroke-dasharray", "stroke-dashoffset"], _g = { class: "bsa-pl-ring-num" }, Sg = { class: "bsa-pl-kpis" }, Tg = { class: "bsa-pl-wall-head" }, Ig = { class: "bsa-pl-thumb" }, Ag = ["src", "alt"], Eg = { class: "bsa-pl-cap" }, Mg = { class: "bsa-pl-char" }, $g = {
  key: 1,
  class: "bsa-pl-empty"
}, Og = { class: "bsa-pl-foot" }, Lg = { class: "bsa-studio-controls" }, Pg = { class: "bsa-form-row" }, zg = ["value"], Ng = { class: "bsa-form-row" }, jg = { class: "bsa-chip-row" }, Dg = { class: "bsa-form-row" }, Bg = { class: "bsa-chip-row" }, Rg = { class: "bsa-form-row" }, Fg = { class: "bsa-dual-inputs" }, Ug = { class: "bsa-studio-actions" }, Vg = ["disabled"], Hg = {
  key: 0,
  class: "bsa-picker-drawer"
}, Kg = { class: "bsa-picker-head" }, qg = { class: "bsa-picker-filters" }, Gg = ["value"], Wg = ["value"], Xg = {
  key: 0,
  class: "bsa-picker-grid bsa-scroll"
}, Yg = ["onClick"], Jg = ["src", "alt"], Zg = {
  key: 0,
  class: "bsa-pick-order"
}, Qg = { class: "bsa-pick-cap" }, eh = {
  key: 1,
  class: "bsa-empty-tip"
}, th = { class: "bsa-stats-panel bsa-artbook-panel" }, sh = { class: "bsa-studio-head" }, ah = { class: "bsa-panel-title" }, nh = {
  key: 0,
  class: "bsa-artbook-body"
}, ih = { class: "bsa-artbook-fields" }, oh = { class: "bsa-form-row" }, rh = ["value"], lh = { class: "bsa-form-row" }, ch = { class: "bsa-chip-row" }, dh = { class: "bsa-form-row" }, uh = { class: "bsa-dual-inputs" }, fh = ["placeholder"], ph = { class: "bsa-form-row" }, gh = { class: "bsa-form-label" }, hh = {
  key: 0,
  style: { opacity: "0.7" }
}, mh = {
  key: 1,
  style: { opacity: "0.78" }
}, bh = { class: "bsa-check-row" }, vh = { class: "bsa-studio-actions" }, xh = ["disabled"], yh = {
  key: 0,
  class: "bsa-picker-drawer"
}, kh = { class: "bsa-picker-head" }, wh = { class: "bsa-picker-quick-actions" }, Ch = { class: "bsa-picker-filters" }, _h = ["value"], Sh = {
  key: 0,
  class: "bsa-picker-grid bsa-scroll"
}, Th = ["onClick"], Ih = ["src", "alt"], Ah = ["onClick"], Eh = { class: "bsa-pick-cap" }, Mh = {
  key: 1,
  class: "bsa-empty-tip"
}, $h = {
  key: 1,
  class: "bsa-empty-tip"
}, Oh = { class: "bsa-stats-columns" }, Lh = { class: "bsa-stats-panel" }, Ph = { class: "bsa-panel-title" }, zh = {
  key: 0,
  class: "bsa-cat-bars bsa-scroll"
}, Nh = { class: "bsa-cat-head" }, jh = { class: "bsa-cat-name" }, Dh = {
  key: 0,
  class: "bsa-nsfw-pill"
}, Bh = { class: "bsa-cat-num" }, Rh = { class: "bsa-bar-track" }, Fh = {
  key: 0,
  class: "bsa-archived-foot"
}, Uh = {
  key: 1,
  class: "bsa-empty-tip"
}, Vh = { class: "bsa-stats-panel" }, Hh = { class: "bsa-panel-title" }, Kh = {
  key: 0,
  class: "bsa-char-rank bsa-scroll"
}, qh = ["onClick"], Gh = { class: "bsa-char-thumb" }, Wh = ["src", "alt"], Xh = { class: "bsa-char-info" }, Yh = { class: "bsa-char-name" }, Jh = { class: "bsa-char-sub" }, Zh = { class: "bsa-char-date" }, Qh = {
  key: 1,
  class: "bsa-empty-tip"
}, em = { class: "bsa-stats-panel bsa-backup-panel" }, tm = { class: "bsa-backup-row" }, sm = { class: "bsa-backup-text" }, am = { class: "bsa-panel-title" }, nm = { class: "bsa-backup-actions" }, im = /* @__PURE__ */ sa({
  __name: "StatsView",
  props: {
    stats: {},
    allGlobalItems: {},
    currentViewItems: {},
    theme: {},
    activeCharacter: {},
    privacyMask: { type: Boolean }
  },
  emits: ["select-character", "open-preset", "back-to-album"],
  setup(e, { emit: t }) {
    const s = e, a = t, n = J(() => s.stats.categories.filter((p) => !p.archived)), i = J(() => n.value.filter((p) => p.unlocked > 0).length), o = J(() => {
      const p = 2 * Math.PI * 54;
      return p - p * Math.min(100, s.stats.percent) / 100;
    }), r = /* @__PURE__ */ ee(s.activeCharacter || "__global__"), l = /* @__PURE__ */ ee(s.theme), d = /* @__PURE__ */ ee(9), f = /* @__PURE__ */ ee(""), g = /* @__PURE__ */ ee(""), b = /* @__PURE__ */ ee(!1), E = /* @__PURE__ */ ee("all"), C = /* @__PURE__ */ ee("all"), _ = /* @__PURE__ */ ee(""), v = /* @__PURE__ */ ee([]), P = /* @__PURE__ */ ee(!1);
    We(
      () => s.theme,
      (p) => {
        l.value = p;
      }
    ), We(
      () => s.activeCharacter,
      (p) => {
        p && (r.value = p);
      }
    );
    const q = J(() => {
      const p = r.value === "__global__" ? null : r.value, u = new Map((w.library?.presets ?? []).map((D) => [D.id, D])), x = [];
      for (const D of Object.values(w.data.slots)) {
        const U = u.get(D.presetId) ?? null, pe = U?.categoryLabel || D.originalCategoryLabel || "特典";
        for (const ye of D.images) {
          if (p && ye.character !== p) continue;
          const Fe = ds(ye, D, U);
          s.privacyMask && Fe || x.push({
            path: ye.path,
            title: D.originalTitle,
            character: ye.character,
            categoryLabel: pe,
            isNsfw: Fe
          });
        }
      }
      return x.reverse();
    }), W = J(() => {
      const p = /* @__PURE__ */ new Set();
      for (const u of q.value) p.add(u.character);
      return [...p].sort((u, x) => u.localeCompare(x, "zh-Hans-CN"));
    }), te = J(() => {
      const p = /* @__PURE__ */ new Set();
      for (const u of q.value)
        u.categoryLabel && p.add(u.categoryLabel);
      return [...p];
    }), B = J(() => {
      const p = _.value.trim().toLowerCase(), u = E.value, x = C.value;
      return q.value.filter((D) => !(u !== "all" && D.character !== u || x !== "all" && D.categoryLabel !== x || p && !`${D.title} ${D.character} ${D.categoryLabel ?? ""}`.toLowerCase().includes(p)));
    }), K = J(() => {
      const p = new Map(q.value.map((x) => [x.path, x])), u = v.value.map((x) => p.get(x)).filter((x) => !!x);
      return u.length > 0 ? u.slice(0, d.value) : q.value.slice(0, d.value);
    }), ae = J(() => r.value === "__global__" ? null : s.stats.characters.find((p) => p.name === r.value) ?? null);
    function Y(p) {
      const u = v.value.indexOf(p);
      if (u >= 0) {
        v.value.splice(u, 1);
        return;
      }
      if (v.value.length >= d.value) {
        toastr?.info?.(`当前版式最多展示 ${d.value} 幅，请先取消一张或切换更大版式`, "海报工坊");
        return;
      }
      v.value.push(p);
    }
    function ie() {
      v.value = [];
    }
    const H = J(() => {
      const p = r.value === "__global__" ? null : r.value, u = Vp(l.value), { kickerLine: x, mainTitleLine: D } = Hr(
        l.value,
        p,
        f.value,
        g.value
      ), U = /* @__PURE__ */ new Date(), pe = `${U.getFullYear()}.${String(U.getMonth() + 1).padStart(2, "0")}.${String(U.getDate()).padStart(2, "0")}`, ye = s.stats.totalPresets || 1, Fe = p ? ae.value?.unlockedSlots ?? K.value.length : s.stats.unlockedPresets, Ye = Math.min(100, Math.round(Fe / ye * 1e3) / 10), Je = 2 * Math.PI * 16, ia = Je - Je * Ye / 100, Ve = p ? [
        { label: "已解锁款式", val: `${ae.value?.unlockedSlots ?? 0} 款` },
        { label: "收录画片", val: `${ae.value?.totalImages ?? 0} 张` },
        { label: "盲盒词库池", val: `${s.stats.totalPresets} 款` },
        { label: "甄选展示", val: `${Math.min(d.value, K.value.length)}/${d.value}` }
      ] : [
        { label: "全图鉴解锁", val: `${s.stats.unlockedPresets}/${s.stats.totalPresets}` },
        { label: "累计画片", val: `${s.stats.totalImages} 张` },
        { label: "解锁角色", val: `${s.stats.characterCount} 位` },
        { label: "点亮分类", val: `${i.value}/${n.value.length}` }
      ], at = d.value === 12 ? 4 : 3, oa = d.value === 6 ? 2 : 3, ks = [];
      for (let Wa = 0; Wa < d.value; Wa++)
        ks.push(K.value[Wa] ?? null);
      return {
        pal: u,
        kickerLine: x,
        mainTitleLine: D,
        dateText: pe,
        percent: Ye,
        ringCircumference: Je,
        ringDashOffset: ia,
        scopeLabel: p ? "角色占比" : "全图鉴进度",
        kpis: Ve,
        cols: at,
        rows: oa,
        slots: ks
      };
    });
    We(r, () => {
      v.value = [], E.value = "all", C.value = "all", _.value = "";
    });
    async function fe() {
      if (!P.value) {
        P.value = !0;
        try {
          const p = r.value === "__global__" ? null : r.value;
          await Gp({
            theme: l.value,
            stats: s.stats,
            character: p,
            characterUnlockedSlots: ae.value?.unlockedSlots,
            characterTotalImages: ae.value?.totalImages,
            slotCount: d.value,
            pickedItems: K.value,
            customTitle: f.value,
            customSubtitle: g.value,
            privacyMask: s.privacyMask
          }) ? toastr?.success?.("高清集邮海报已导出保存", "特典集邮册") : toastr?.warning?.("海报导出失败，请稍后重试", "特典集邮册");
        } finally {
          P.value = !1;
        }
      }
    }
    const L = /* @__PURE__ */ ee(s.activeCharacter || s.stats.characters[0]?.name || ""), ce = /* @__PURE__ */ ee(
      s.theme === "star-journal" ? "celestial" : s.theme === "obsidian-gold" ? "cinema" : "monograph"
    ), ve = /* @__PURE__ */ ee(""), de = /* @__PURE__ */ ee(""), se = /* @__PURE__ */ ee(""), ne = /* @__PURE__ */ ee(""), oe = /* @__PURE__ */ ee(!1), Ee = /* @__PURE__ */ ee(!1), _e = /* @__PURE__ */ ee(/* @__PURE__ */ new Set()), Ie = /* @__PURE__ */ ee(""), me = /* @__PURE__ */ ee(!1), Le = /* @__PURE__ */ ee("all"), ue = /* @__PURE__ */ ee(""), xe = /* @__PURE__ */ ee(!1), Pe = /* @__PURE__ */ ee("");
    We(
      () => s.stats.characters,
      (p) => {
        if (!p.length) {
          L.value = "";
          return;
        }
        (!L.value || !p.some((u) => u.name === L.value)) && (L.value = p[0].name);
      },
      { immediate: !0 }
    );
    function Me(p) {
      if (!p) return "";
      const u = new Date(p), x = (D) => String(D).padStart(2, "0");
      return `${u.getFullYear()}-${x(u.getMonth() + 1)}-${x(u.getDate())}`;
    }
    async function $e(p) {
      if (!p) {
        se.value = "", ne.value = "";
        return;
      }
      oe.value = !0, ne.value = "";
      try {
        const u = we.value.map((D) => D.unlockedAt), x = await Pd(p, u);
        L.value === p && (se.value = Me(x.timestamp), ne.value = x.sourceLabel);
      } finally {
        L.value === p && (oe.value = !1);
      }
    }
    We(
      L,
      (p) => {
        _e.value = /* @__PURE__ */ new Set(), Ie.value = "", Le.value = "all", ue.value = "", $e(p);
      },
      { immediate: !0 }
    );
    const we = J(() => {
      if (!L.value) return [];
      const p = new Map((w.library?.presets ?? []).map((x) => [x.id, x])), u = [];
      for (const x of Object.values(w.data.slots)) {
        const D = p.get(x.presetId) ?? null;
        for (const U of x.images) {
          if (U.character !== L.value) continue;
          const pe = ds(U, x, D);
          pe && !Ee.value || u.push({
            title: x.originalTitle,
            categoryLabel: D?.categoryLabel || x.originalCategoryLabel || "特典",
            path: U.path,
            note: U.note,
            cast: U.cast,
            unlockedAt: U.unlockedAt,
            isNsfw: pe
          });
        }
      }
      return u.sort((x, D) => x.unlockedAt - D.unlockedAt), u;
    }), Ne = J(
      () => we.value.filter((p) => !_e.value.has(p.path))
    ), h = J(() => {
      const p = Ne.value;
      return p.length ? Ie.value && p.some((u) => u.path === Ie.value) ? Ie.value : p[0].path : "";
    }), y = J(() => {
      const p = /* @__PURE__ */ new Set();
      for (const u of we.value) p.add(u.categoryLabel);
      return [...p];
    }), I = J(() => {
      const p = ue.value.trim().toLowerCase(), u = Le.value;
      return we.value.filter((x) => !(u !== "all" && x.categoryLabel !== u || p && !`${x.title} ${x.categoryLabel} ${x.note}`.toLowerCase().includes(p)));
    });
    function z(p) {
      const u = new Set(_e.value);
      u.has(p) ? u.delete(p) : u.add(p), _e.value = u;
    }
    function k() {
      const p = new Set(_e.value);
      for (const u of I.value) p.delete(u.path);
      _e.value = p;
    }
    function m() {
      const p = new Set(_e.value);
      for (const u of I.value) p.add(u.path);
      _e.value = p;
    }
    const M = /* @__PURE__ */ ee(null);
    function j() {
      const p = au(), u = new Blob([p], { type: "application/json;charset=utf-8" }), x = URL.createObjectURL(u), D = /* @__PURE__ */ new Date(), U = `${D.getFullYear()}${String(D.getMonth() + 1).padStart(2, "0")}${String(D.getDate()).padStart(2, "0")}`;
      try {
        const pe = document.createElement("a");
        pe.href = x, pe.download = `特典集邮册索引备份_${U}.json`, document.body.appendChild(pe), pe.click(), pe.remove(), toastr?.success?.("已导出集邮册索引备份 JSON", "特典集邮册");
      } finally {
        setTimeout(() => URL.revokeObjectURL(x), 1800);
      }
    }
    function N() {
      M.value?.click();
    }
    async function O(p) {
      const u = p.target, x = u.files?.[0];
      if (u.value = "", !!x)
        try {
          const D = await x.text(), U = nu(D);
          U.ok ? toastr?.success?.(
            `备份导入成功！已合并保留 ${U.slotsCount} 款特典 · ${U.imagesCount} 张画片及封面/遮罩设置`,
            "特典集邮册"
          ) : toastr?.warning?.(U.error || "导入备份失败", "特典集邮册");
        } catch {
          toastr?.warning?.("读取备份文件失败，请确认文件未损坏", "特典集邮册");
        }
    }
    async function X() {
      if (!(xe.value || !L.value || !Ne.value.length)) {
        xe.value = !0, Pe.value = "准备中…";
        try {
          let p = null;
          if (se.value) {
            const [x, D, U] = se.value.split("-").map(Number);
            x && D && U && (p = new Date(x, D - 1, U).getTime());
          }
          await Up({
            character: L.value,
            bookTitle: ve.value.trim() || `${L.value} · 特典画集`,
            preface: de.value.trim(),
            style: ce.value,
            coverPath: h.value || Ne.value[0].path,
            entries: Ne.value,
            startTimestamp: p,
            onProgress: (x, D) => {
              Pe.value = `正在装帧画片 ${x} / ${D}…`;
            }
          }) ? toastr?.success?.(`「${L.value}」专属交互式精装画集 HTML 已导出！双击即可离线翻阅`, "特典集邮册") : toastr?.warning?.("画集导出失败，请检查所选图片是否可访问", "特典集邮册");
        } finally {
          xe.value = !1, Pe.value = "";
        }
      }
    }
    function S(p) {
      if (!p) return "";
      const u = new Date(p);
      return `${u.getFullYear()}.${String(u.getMonth() + 1).padStart(2, "0")}.${String(u.getDate()).padStart(2, "0")}`;
    }
    return (p, u) => (T(), A("section", Wp, [
      c("div", Xp, [
        c("div", Yp, [
          (T(), A("svg", Jp, [
            u[24] || (u[24] = c("circle", {
              class: "bsa-ring-bg",
              cx: "66",
              cy: "66",
              r: "54"
            }, null, -1)),
            c("circle", {
              class: "bsa-ring-fg",
              cx: "66",
              cy: "66",
              r: "54",
              "stroke-dasharray": 2 * Math.PI * 54,
              "stroke-dashoffset": o.value
            }, null, 8, Zp)
          ])),
          c("div", Qp, [
            c("strong", eg, $(e.stats.percent) + "%", 1),
            u[25] || (u[25] = c("span", { class: "bsa-ring-sub" }, "总图鉴进度", -1))
          ])
        ]),
        c("div", tg, [
          c("div", sg, [
            u[26] || (u[26] = c("span", { class: "bsa-kpi-label" }, "全图鉴已解锁", -1)),
            c("strong", ag, [
              je($(e.stats.unlockedPresets) + " ", 1),
              c("small", null, "/ " + $(e.stats.totalPresets), 1)
            ])
          ]),
          c("div", ng, [
            u[28] || (u[28] = c("span", { class: "bsa-kpi-label" }, "累计收录画片", -1)),
            c("strong", ig, [
              je($(e.stats.totalImages) + " ", 1),
              u[27] || (u[27] = c("small", null, "张", -1))
            ])
          ]),
          c("div", og, [
            u[30] || (u[30] = c("span", { class: "bsa-kpi-label" }, "触发过角色数", -1)),
            c("strong", rg, [
              je($(e.stats.characterCount) + " ", 1),
              u[29] || (u[29] = c("small", null, "位", -1))
            ])
          ]),
          c("div", lg, [
            u[31] || (u[31] = c("span", { class: "bsa-kpi-label" }, "已点亮分类", -1)),
            c("strong", cg, [
              je($(i.value) + " ", 1),
              c("small", null, "/ " + $(n.value.length), 1)
            ])
          ])
        ])
      ]),
      c("div", dg, [
        c("div", ug, [
          c("div", null, [
            c("h4", fg, [
              R(V, {
                name: "image",
                size: 15
              }),
              u[32] || (u[32] = c("span", null, "纪念海报工坊（实时预览 · 自由拣选展示图）", -1))
            ]),
            u[33] || (u[33] = c("p", { class: "bsa-studio-sub" }, "挑你最爱的特典拼成高清纪念海报，所见即所得。", -1))
          ])
        ]),
        c("div", pg, [
          c("div", gg, [
            c("div", {
              class: Q(["bsa-preview-frame bsa-poster-live", `is-${l.value}`]),
              style: Ut({
                "--p-bg-top": H.value.pal.bgTop,
                "--p-bg-bottom": H.value.pal.bgBottom,
                "--p-frame": H.value.pal.frame,
                "--p-paper": H.value.pal.paper,
                "--p-ink": H.value.pal.ink,
                "--p-muted": H.value.pal.muted,
                "--p-accent": H.value.pal.accent,
                "--p-track": H.value.pal.barTrack,
                "--p-card": H.value.pal.cardBg
              })
            }, [
              c("div", hg, [
                c("div", mg, [
                  c("div", bg, $(H.value.kickerLine), 1),
                  c("div", vg, $(H.value.mainTitleLine), 1),
                  c("div", xg, "RECORDED ON " + $(H.value.dateText), 1),
                  u[35] || (u[35] = c("div", { class: "bsa-pl-rule" }, null, -1)),
                  c("div", yg, [
                    c("div", kg, [
                      (T(), A("svg", wg, [
                        u[34] || (u[34] = c("circle", {
                          class: "bsa-pl-ring-bg",
                          cx: "20",
                          cy: "20",
                          r: "16"
                        }, null, -1)),
                        c("circle", {
                          class: "bsa-pl-ring-fg",
                          cx: "20",
                          cy: "20",
                          r: "16",
                          "stroke-dasharray": H.value.ringCircumference,
                          "stroke-dashoffset": H.value.ringDashOffset
                        }, null, 8, Cg)
                      ])),
                      c("div", _g, [
                        c("strong", null, $(H.value.percent) + "%", 1),
                        c("span", null, $(H.value.scopeLabel), 1)
                      ])
                    ]),
                    c("div", Sg, [
                      (T(!0), A(re, null, ze(H.value.kpis, (x) => (T(), A("div", {
                        key: x.label,
                        class: "bsa-pl-kpi"
                      }, [
                        c("span", null, $(x.label), 1),
                        c("strong", null, $(x.val), 1)
                      ]))), 128))
                    ])
                  ]),
                  c("div", Tg, " 甄选特典邮票墙 · " + $(H.value.cols) + "×" + $(H.value.rows) + "（" + $(d.value) + " 幅） ", 1),
                  c("div", {
                    class: "bsa-pl-grid",
                    style: Ut({ gridTemplateColumns: `repeat(${H.value.cols}, minmax(0, 1fr))` })
                  }, [
                    (T(!0), A(re, null, ze(H.value.slots, (x, D) => (T(), A("div", {
                      key: x ? `${x.path}-${D}` : `empty-${D}`,
                      class: "bsa-pl-card"
                    }, [
                      x ? (T(), A(re, { key: 0 }, [
                        c("div", Ig, [
                          c("img", {
                            src: F(Xe)(x.path),
                            alt: x.title,
                            loading: "lazy",
                            decoding: "async"
                          }, null, 8, Ag)
                        ]),
                        c("div", Eg, $(x.title), 1),
                        c("div", Mg, $(x.character), 1)
                      ], 64)) : (T(), A("div", $g, "虚位以待"))
                    ]))), 128))
                  ], 4),
                  c("div", Og, "BONUS STAMP ALBUM · " + $(H.value.dateText), 1)
                ])
              ])
            ], 6),
            u[36] || (u[36] = c("p", { class: "bsa-preview-hint" }, "预览为轻量缩略视图 · 导出时按超清原图品质合成 PNG", -1))
          ]),
          c("div", Lg, [
            c("div", Pg, [
              u[38] || (u[38] = c("label", { class: "bsa-form-label" }, "内容范围", -1)),
              De(c("select", {
                "onUpdate:modelValue": u[0] || (u[0] = (x) => r.value = x),
                class: "bsa-input"
              }, [
                u[37] || (u[37] = c("option", { value: "__global__" }, "全局盲盒总图鉴", -1)),
                (T(!0), A(re, null, ze(e.stats.characters, (x) => (T(), A("option", {
                  key: x.name,
                  value: x.name
                }, " 角色专属：" + $(x.name) + "（" + $(x.totalImages) + " 张） ", 9, zg))), 128))
              ], 512), [
                [Ts, r.value]
              ])
            ]),
            c("div", Ng, [
              u[39] || (u[39] = c("label", { class: "bsa-form-label" }, "海报装帧", -1)),
              c("div", jg, [
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": l.value === "royal-post" }]),
                  onClick: u[1] || (u[1] = (x) => l.value = "royal-post")
                }, " 皇家邮政 ", 2),
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": l.value === "star-journal" }]),
                  onClick: u[2] || (u[2] = (x) => l.value = "star-journal")
                }, " 星砂手账 ", 2),
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": l.value === "obsidian-gold" }]),
                  onClick: u[3] || (u[3] = (x) => l.value = "obsidian-gold")
                }, " 黑金典藏 ", 2)
              ])
            ]),
            c("div", Dg, [
              u[40] || (u[40] = c("label", { class: "bsa-form-label" }, "展示数量", -1)),
              c("div", Bg, [
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": d.value === 6 }]),
                  onClick: u[4] || (u[4] = (x) => d.value = 6)
                }, " 6 幅（3×2） ", 2),
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": d.value === 9 }]),
                  onClick: u[5] || (u[5] = (x) => d.value = 9)
                }, " 9 幅（3×3） ", 2),
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": d.value === 12 }]),
                  onClick: u[6] || (u[6] = (x) => d.value = 12)
                }, " 12 幅（4×3） ", 2)
              ])
            ]),
            c("div", Rg, [
              u[41] || (u[41] = c("label", { class: "bsa-form-label" }, "主标题与款式副标题（日期自动保留）", -1)),
              c("div", Fg, [
                De(c("input", {
                  "onUpdate:modelValue": u[7] || (u[7] = (x) => f.value = x),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "主标题（显示为「集邮档案 · 你的内容」）"
                }, null, 512), [
                  [Dt, f.value]
                ]),
                De(c("input", {
                  "onUpdate:modelValue": u[8] || (u[8] = (x) => g.value = x),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "副标题（留空用款式名，填写则保留英文名）"
                }, null, 512), [
                  [Dt, g.value]
                ])
              ])
            ]),
            c("div", Ug, [
              c("button", {
                type: "button",
                class: "bsa-export-btn",
                onClick: u[9] || (u[9] = (x) => b.value = !b.value)
              }, [
                R(V, {
                  name: "sparkles",
                  size: 14
                }),
                c("span", null, $(b.value ? "收起挑图面板" : `拣选展示图（已选 ${v.value.length || "自动"}/${d.value}）`), 1)
              ]),
              c("button", {
                type: "button",
                class: "bsa-export-btn bsa-export-btn--primary",
                disabled: P.value,
                onClick: fe
              }, [
                R(V, {
                  name: "download",
                  size: 15
                }),
                c("span", null, $(P.value ? "导出高清中…" : "保存高清 PNG 海报"), 1)
              ], 8, Vg)
            ])
          ])
        ]),
        b.value ? (T(), A("div", Hg, [
          c("div", Kg, [
            c("span", null, "点选想要登上纪念海报的特典（按点选顺序排版，不选则默认展示最新 " + $(d.value) + " 幅）", 1),
            v.value.length ? (T(), A("button", {
              key: 0,
              type: "button",
              class: "bsa-link-btn",
              onClick: ie
            }, " 重置自动精选 ")) : G("", !0)
          ]),
          c("div", qg, [
            r.value === "__global__" && W.value.length > 1 ? De((T(), A("select", {
              key: 0,
              "onUpdate:modelValue": u[10] || (u[10] = (x) => E.value = x),
              class: "bsa-input bsa-picker-select",
              "aria-label": "按角色筛选挑图"
            }, [
              u[42] || (u[42] = c("option", { value: "all" }, "全部角色", -1)),
              (T(!0), A(re, null, ze(W.value, (x) => (T(), A("option", {
                key: x,
                value: x
              }, $(x), 9, Gg))), 128))
            ], 512)), [
              [Ts, E.value]
            ]) : G("", !0),
            te.value.length > 1 ? De((T(), A("select", {
              key: 1,
              "onUpdate:modelValue": u[11] || (u[11] = (x) => C.value = x),
              class: "bsa-input bsa-picker-select",
              "aria-label": "按分类筛选挑图"
            }, [
              u[43] || (u[43] = c("option", { value: "all" }, "全部分类", -1)),
              (T(!0), A(re, null, ze(te.value, (x) => (T(), A("option", {
                key: x,
                value: x
              }, $(x), 9, Wg))), 128))
            ], 512)), [
              [Ts, C.value]
            ]) : G("", !0),
            De(c("input", {
              "onUpdate:modelValue": u[12] || (u[12] = (x) => _.value = x),
              type: "search",
              class: "bsa-input bsa-picker-search",
              placeholder: "搜索特典名称、角色或分类…"
            }, null, 512), [
              [Dt, _.value]
            ])
          ]),
          B.value.length ? (T(), A("div", Xg, [
            (T(!0), A(re, null, ze(B.value, (x) => (T(), A("button", {
              key: x.path,
              type: "button",
              class: Q(["bsa-pick-tile", { "is-picked": v.value.includes(x.path) }]),
              onClick: (D) => Y(x.path)
            }, [
              c("img", {
                src: F(Xe)(x.path),
                alt: x.title,
                loading: "lazy"
              }, null, 8, Jg),
              v.value.includes(x.path) ? (T(), A("span", Zg, $(v.value.indexOf(x.path) + 1), 1)) : G("", !0),
              c("span", Qg, $(x.title), 1)
            ], 10, Yg))), 128))
          ])) : (T(), A("p", eh, "当前筛选条件下暂无可展示的特典图。"))
        ])) : G("", !0)
      ]),
      c("div", th, [
        c("div", sh, [
          c("div", null, [
            c("h4", ah, [
              R(V, {
                name: "book-open",
                size: 15
              }),
              u[44] || (u[44] = c("span", null, "按角色导出盲盒精装画集（单文件交互翻页 HTML）", -1))
            ]),
            u[45] || (u[45] = c("p", { class: "bsa-studio-sub" }, " 含硬壳封面、可掀开的半透明硫酸纸扉页、对开盲盒展页与题记；手机电脑离线双击直接翻阅，平时零占酒馆内存。 ", -1))
          ])
        ]),
        e.stats.characters.length ? (T(), A("div", nh, [
          c("div", ih, [
            c("div", oh, [
              u[46] || (u[46] = c("label", { class: "bsa-form-label" }, "选择角色", -1)),
              De(c("select", {
                "onUpdate:modelValue": u[13] || (u[13] = (x) => L.value = x),
                class: "bsa-input"
              }, [
                (T(!0), A(re, null, ze(e.stats.characters, (x) => (T(), A("option", {
                  key: x.name,
                  value: x.name
                }, $(x.name) + "（已解锁 " + $(x.unlockedSlots) + " 款 · " + $(x.totalImages) + " 张） ", 9, rh))), 128))
              ], 512), [
                [Ts, L.value]
              ])
            ]),
            c("div", lh, [
              u[47] || (u[47] = c("label", { class: "bsa-form-label" }, "画集装帧风", -1)),
              c("div", ch, [
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": ce.value === "monograph" }]),
                  onClick: u[14] || (u[14] = (x) => ce.value = "monograph")
                }, " 欧式巴洛克金雕 ", 2),
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": ce.value === "celestial" }]),
                  onClick: u[15] || (u[15] = (x) => ce.value = "celestial")
                }, " 中式线装宣纸 ", 2),
                c("button", {
                  type: "button",
                  class: Q(["bsa-opt-chip", { "is-active": ce.value === "cinema" }]),
                  onClick: u[16] || (u[16] = (x) => ce.value = "cinema")
                }, " 先锋前卫现代 ", 2)
              ])
            ]),
            c("div", dh, [
              u[48] || (u[48] = c("label", { class: "bsa-form-label" }, "画集书名与扉页寄语", -1)),
              c("div", uh, [
                De(c("input", {
                  "onUpdate:modelValue": u[17] || (u[17] = (x) => ve.value = x),
                  type: "text",
                  class: "bsa-input",
                  placeholder: `${L.value} · 特典画集`
                }, null, 8, fh), [
                  [Dt, ve.value]
                ]),
                De(c("input", {
                  "onUpdate:modelValue": u[18] || (u[18] = (x) => de.value = x),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "自定义扉页寄语（留空将自动按装帧风匹配专属序文）"
                }, null, 512), [
                  [Dt, de.value]
                ])
              ])
            ]),
            c("div", ph, [
              c("label", gh, [
                u[49] || (u[49] = je(" 相识起始日期（优先最早聊天，可手动微调） ", -1)),
                oe.value ? (T(), A("small", hh, "· 探测中…")) : ne.value ? (T(), A("small", mh, "· " + $(ne.value), 1)) : G("", !0)
              ]),
              De(c("input", {
                "onUpdate:modelValue": u[19] || (u[19] = (x) => se.value = x),
                type: "date",
                class: "bsa-input"
              }, null, 512), [
                [Dt, se.value]
              ])
            ]),
            c("label", bh, [
              De(c("input", {
                "onUpdate:modelValue": u[20] || (u[20] = (x) => Ee.value = x),
                type: "checkbox"
              }, null, 512), [
                [bd, Ee.value]
              ]),
              u[50] || (u[50] = c("span", null, "包含私密限定画片（默认跳过以防误分享）", -1))
            ])
          ]),
          c("div", vh, [
            c("button", {
              type: "button",
              class: "bsa-export-btn",
              onClick: u[21] || (u[21] = (x) => me.value = !me.value)
            }, [
              R(V, {
                name: "image",
                size: 14
              }),
              c("span", null, $(me.value ? "收起画片编排" : `挑选画片与封面（已入选 ${Ne.value.length}/${we.value.length} 幅）`), 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-export-btn bsa-export-btn--primary",
              disabled: xe.value || !Ne.value.length,
              onClick: X
            }, [
              R(V, {
                name: "book-open",
                size: 15
              }),
              c("span", null, $(xe.value ? Pe.value : `导出「${L.value}」精装画集 HTML`), 1)
            ], 8, xh)
          ]),
          me.value ? (T(), A("div", yh, [
            c("div", kh, [
              u[52] || (u[52] = c("span", null, "点击画片可勾选/取消编入画集；点右上角皇冠可指定为精装硬壳封面", -1)),
              c("div", wh, [
                c("button", {
                  type: "button",
                  class: "bsa-link-btn",
                  onClick: k
                }, $(Le.value !== "all" || ue.value.trim() ? "全选当前" : "全选"), 1),
                u[51] || (u[51] = c("span", {
                  class: "bsa-picker-sep",
                  "aria-hidden": "true"
                }, "·", -1)),
                c("button", {
                  type: "button",
                  class: "bsa-link-btn",
                  onClick: m
                }, $(Le.value !== "all" || ue.value.trim() ? "清空当前" : "清空重挑"), 1)
              ])
            ]),
            c("div", Ch, [
              y.value.length > 1 ? De((T(), A("select", {
                key: 0,
                "onUpdate:modelValue": u[22] || (u[22] = (x) => Le.value = x),
                class: "bsa-input bsa-picker-select",
                "aria-label": "按分类筛选画集画片"
              }, [
                u[53] || (u[53] = c("option", { value: "all" }, "全部分类", -1)),
                (T(!0), A(re, null, ze(y.value, (x) => (T(), A("option", {
                  key: x,
                  value: x
                }, $(x), 9, _h))), 128))
              ], 512)), [
                [Ts, Le.value]
              ]) : G("", !0),
              De(c("input", {
                "onUpdate:modelValue": u[23] || (u[23] = (x) => ue.value = x),
                type: "search",
                class: "bsa-input bsa-picker-search",
                placeholder: "搜索特典名称、分类或题记…"
              }, null, 512), [
                [Dt, ue.value]
              ])
            ]),
            I.value.length ? (T(), A("div", Sh, [
              (T(!0), A(re, null, ze(I.value, (x) => (T(), A("div", {
                key: x.path,
                class: Q(["bsa-pick-tile", { "is-picked": !_e.value.has(x.path) }]),
                onClick: (D) => z(x.path)
              }, [
                c("img", {
                  src: F(Xe)(x.path),
                  alt: x.title,
                  loading: "lazy"
                }, null, 8, Ih),
                c("button", {
                  type: "button",
                  class: Q(["bsa-cover-crown", { "is-cover": h.value === x.path }]),
                  title: "设为画集封面",
                  onClick: ct((D) => Ie.value = x.path, ["stop"])
                }, [
                  R(V, {
                    name: "crown",
                    size: 11
                  })
                ], 10, Ah),
                c("span", Eh, $(x.title), 1)
              ], 10, Th))), 128))
            ])) : (T(), A("p", Mh, "当前筛选下没有可编入画集的画片。"))
          ])) : G("", !0)
        ])) : (T(), A("p", $h, "还没有收集到任何角色的特典盲盒，先去开盒或扫描旧盲盒吧～"))
      ]),
      c("div", Oh, [
        c("div", Lh, [
          c("h4", Ph, [
            R(V, {
              name: "book",
              size: 15
            }),
            u[54] || (u[54] = c("span", null, "各分类解锁进度", -1))
          ]),
          n.value.length ? (T(), A("div", zh, [
            (T(!0), A(re, null, ze(n.value, (x) => (T(), A("div", {
              key: x.id,
              class: "bsa-cat-row"
            }, [
              c("div", Nh, [
                c("span", jh, [
                  je($(x.name) + " ", 1),
                  x.isNsfw ? (T(), A("small", Dh, "私密")) : G("", !0)
                ]),
                c("span", Bh, $(x.unlocked) + " / " + $(x.total) + "（" + $(x.percent) + "%）", 1)
              ]),
              c("div", Rh, [
                c("div", {
                  class: "bsa-bar-fill",
                  style: Ut({ width: `${Math.min(100, x.percent)}%` })
                }, null, 4)
              ])
            ]))), 128)),
            e.stats.archivedUnlocked > 0 ? (T(), A("p", Fh, " 另保留 " + $(e.stats.archivedUnlocked) + " 款已从词库移除的历史解锁特典。 ", 1)) : G("", !0)
          ])) : (T(), A("p", Uh, "尚未读取到本机盲盒词库分类。"))
        ]),
        c("div", Vh, [
          c("h4", Hh, [
            R(V, {
              name: "users",
              size: 15
            }),
            u[55] || (u[55] = c("span", null, "已触发角色名录（点选直达角色册）", -1))
          ]),
          e.stats.characters.length ? (T(), A("div", Kh, [
            (T(!0), A(re, null, ze(e.stats.characters, (x) => (T(), A("button", {
              key: x.name,
              type: "button",
              class: "bsa-char-row",
              onClick: (D) => a("select-character", x.name)
            }, [
              c("div", Gh, [
                x.coverPath ? (T(), A("img", {
                  key: 0,
                  src: F(Xe)(x.coverPath),
                  alt: x.name,
                  class: Q({ "is-blurred": e.privacyMask && x.coverIsNsfw }),
                  loading: "lazy"
                }, null, 10, Wh)) : (T(), Ds(V, {
                  key: 1,
                  name: "user",
                  size: 16
                }))
              ]),
              c("div", Xh, [
                c("span", Yh, $(x.name), 1),
                c("span", Jh, "已解锁 " + $(x.unlockedSlots) + " 款 · 共 " + $(x.totalImages) + " 张", 1)
              ]),
              c("span", Zh, $(S(x.lastUnlockedAt)), 1)
            ], 8, qh))), 128))
          ])) : (T(), A("p", Qh, "还没有收集到任何角色的特典盲盒。"))
        ])
      ]),
      c("div", em, [
        c("div", tm, [
          c("div", sm, [
            c("h4", am, [
              R(V, {
                name: "book",
                size: 15
              }),
              u[56] || (u[56] = c("span", null, "集邮册索引备份", -1))
            ]),
            u[57] || (u[57] = c("p", { class: "bsa-backup-sub" }, " 与「扫描旧盲盒」不同，索引备份会完整保留自选图鉴/角色封面、手动私密遮罩、改名原名与删除记录，换设备 1 秒还原。 ", -1))
          ]),
          c("div", nm, [
            c("button", {
              type: "button",
              class: "bsa-export-btn",
              onClick: j
            }, [
              R(V, {
                name: "download",
                size: 14
              }),
              u[58] || (u[58] = c("span", null, "导出备份 JSON", -1))
            ]),
            c("button", {
              type: "button",
              class: "bsa-export-btn",
              onClick: N
            }, [
              R(V, {
                name: "upload",
                size: 14
              }),
              u[59] || (u[59] = c("span", null, "导入合并", -1))
            ]),
            c("input", {
              ref_key: "backupFileInput",
              ref: M,
              type: "file",
              accept: ".json,application/json",
              style: { display: "none" },
              onChange: O
            }, null, 544)
          ])
        ])
      ])
    ]));
  }
}), om = /* @__PURE__ */ na(im, [["__scopeId", "data-v-12a9d877"]]), rm = { class: "bsa-toast-thumb" }, lm = ["src", "alt"], cm = { class: "bsa-toast-info" }, dm = { class: "bsa-toast-kicker" }, um = { class: "bsa-toast-title" }, fm = { class: "bsa-toast-sub" }, pm = { class: "bsa-topbar" }, gm = { class: "bsa-topbar-main" }, hm = { class: "bsa-brand" }, mm = { class: "bsa-brand-emblem" }, bm = { class: "bsa-brand-titles" }, vm = { class: "bsa-brand-row" }, xm = { class: "bsa-brand-edition" }, ym = { class: "bsa-brand-progress" }, km = { class: "bsa-top-tools" }, wm = ["title"], Cm = { class: "bsa-hide-sm" }, _m = { class: "bsa-hide-sm" }, Sm = {
  key: 0,
  class: "bsa-theme-menu"
}, Tm = { class: "bsa-theme-menu-head" }, Im = { key: 0 }, Am = { class: "bsa-theme-options" }, Em = ["onClick"], Mm = { class: "bsa-theme-opt-text" }, $m = ["onClick"], Om = {
  class: "bsa-seg-tabs",
  role: "tablist"
}, Lm = ["aria-selected"], Pm = ["aria-selected"], zm = {
  key: 2,
  class: "bsa-compat-banner"
}, Nm = {
  key: 3,
  class: "bsa-scan-bar"
}, jm = { class: "bsa-book-body" }, Dm = {
  key: 0,
  class: "bsa-binder-rings",
  "aria-hidden": "true"
}, Bm = { class: "bsa-book-page" }, Rm = { class: "bsa-tab-pane" }, Fm = { class: "bsa-controls" }, Um = { class: "bsa-controls-top" }, Vm = { class: "bsa-view-switcher" }, Hm = ["value"], Km = ["value"], qm = { class: "bsa-search-line" }, Gm = { class: "bsa-search-box" }, Wm = ["title"], Xm = { class: "bsa-current-char-text" }, Ym = { class: "bsa-cat-section" }, Jm = ["aria-expanded"], Zm = ["onClick"], Qm = { class: "bsa-controls-bottom" }, eb = { class: "bsa-status-group" }, tb = ["aria-expanded"], sb = {
  key: 0,
  class: "bsa-sort-menu",
  role: "listbox",
  "aria-label": "排序方式"
}, ab = ["aria-selected", "onClick"], nb = { class: "bsa-sort-opt-text" }, ib = { class: "bsa-right-tools" }, ob = ["title"], rb = {
  key: 1,
  class: "bsa-empty-stage"
}, lb = { class: "bsa-empty-badge" }, cb = { key: 0 }, db = { key: 1 }, ub = { class: "bsa-pager" }, fb = ["disabled"], pb = { class: "bsa-page-indicator" }, gb = { class: "bsa-page-jump" }, hb = ["max", "value"], mb = { class: "bsa-page-total" }, bb = ["disabled"], vb = /* @__PURE__ */ sa({
  __name: "App",
  setup(e) {
    const t = [
      { id: "royal-post", label: "皇家邮政", badge: "烫金邮册" },
      { id: "star-journal", label: "星砂手账", badge: "活页剪贴" },
      { id: "obsidian-gold", label: "黑金典藏", badge: "幻彩卡册" }
    ], s = [
      { id: "asc", label: "正序", desc: "按词库原顺序" },
      { id: "desc", label: "倒序", desc: "按词库逆序" },
      { id: "newest", label: "最新", desc: "最近入册优先" },
      { id: "oldest", label: "最早", desc: "最早入册优先" }
    ], a = /* @__PURE__ */ ee("all"), n = /* @__PURE__ */ ee("all"), i = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(!1), r = /* @__PURE__ */ ee("next"), l = /* @__PURE__ */ ee(""), d = /* @__PURE__ */ ee(1), f = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(!1), b = /* @__PURE__ */ ee(!1), E = /* @__PURE__ */ ee(typeof window < "u" ? window.innerWidth <= 720 : !1), C = /* @__PURE__ */ ee(!1), _ = /* @__PURE__ */ ee(null);
    let v = null, P = 0, q = 0;
    function W() {
      E.value = window.innerWidth <= 720;
    }
    function te(S) {
      if (!(!w.modalOpen || S.defaultPrevented) && S.key === "Escape") {
        if (f.value) return;
        b.value ? b.value = !1 : g.value ? g.value = !1 : o.value ? o.value = !1 : Zt();
      }
    }
    function B() {
      b.value = !1, g.value = !1;
    }
    Ra(() => {
      window.addEventListener("resize", W, { passive: !0 }), window.addEventListener("keydown", te);
    }), Fa(() => {
      window.removeEventListener("resize", W), window.removeEventListener("keydown", te), v?.abort();
    });
    const K = J(() => Kd(w.activeCharacter)), ae = J(
      () => !!(w.activeCharacter && w.prefs.characterThemes[w.activeCharacter])
    ), Y = J(() => cu(w.library, w.data)), ie = J(
      () => Wi(w.library, w.data, null, !0)
    ), H = J(
      () => Wi(
        w.library,
        w.data,
        w.activeCharacter,
        w.prefs.showLockedInCharacterView
      )
    ), fe = J(() => {
      const S = /* @__PURE__ */ new Map();
      for (const D of H.value) {
        const U = S.get(D.categoryId);
        U ? U.count += 1 : S.set(D.categoryId, { label: D.archived ? "典藏旧印" : D.categoryLabel, count: 1 });
      }
      const p = [
        { id: "all", label: "全部分类", count: H.value.length }
      ], u = w.library?.categories ?? [], x = /* @__PURE__ */ new Set();
      for (const D of u) {
        const U = S.get(D.id);
        U && (p.push({ id: D.id, label: D.name, count: U.count }), x.add(D.id));
      }
      for (const [D, U] of S.entries())
        x.has(D) || p.push({ id: D, label: U.label, count: U.count });
      return p;
    }), L = J(() => w.prefs.sortMode), ce = J(
      () => s.find((S) => S.id === L.value)?.label ?? "正序"
    );
    function ve(S) {
      Hd(S), b.value = !1;
    }
    const de = J(() => {
      const S = l.value.trim().toLowerCase(), p = n.value, u = a.value, x = w.prefs.privacyMask, D = H.value.filter((U) => !(p !== "all" && U.categoryId !== p || u === "unlocked" && !U.unlocked || u === "locked" && U.unlocked || S && ![
        U.displayTitle,
        U.currentLibraryTitle ?? "",
        U.categoryLabel,
        ...w.activeCharacter ? [w.activeCharacter] : U.triggeredCharacters.map((ye) => ye.name),
        ...U.visibleImages.map((ye) => ye.artistName ?? ""),
        ...x && U.isNsfw ? [] : [U.libraryPrompt]
      ].join(" ").toLowerCase().includes(S)));
      return ru(D, L.value);
    }), se = J(() => w.prefs.layoutMode), ne = J(() => se.value === "grid24" ? 24 : E.value ? 9 : 12), oe = J(() => Math.max(1, Math.ceil(de.value.length / ne.value)));
    We(
      [a, n, l, L, () => w.activeCharacter, ne, se],
      () => {
        d.value = 1;
      }
    ), We(oe, (S) => {
      d.value > S && (d.value = S);
    });
    const Ee = J(() => {
      const S = (d.value - 1) * ne.value;
      return de.value.slice(S, S + ne.value);
    }), _e = J(() => f.value ? de.value.findIndex((S) => S.presetId === f.value) : -1), Ie = J(() => _e.value > 0), me = J(
      () => _e.value >= 0 && _e.value < de.value.length - 1
    );
    function Le(S) {
      const p = _e.value;
      if (p < 0) return;
      const u = de.value[p + S];
      if (!u) return;
      f.value = u.presetId;
      const x = Math.floor((p + S) / ne.value) + 1;
      x !== d.value && (r.value = S > 0 ? "next" : "prev", d.value = x);
    }
    const ue = J(() => f.value ? H.value.find((S) => S.presetId === f.value) ?? ie.value.find((S) => S.presetId === f.value) ?? null : null);
    We(
      () => [w.modalOpen, w.focusPresetId],
      ([S, p]) => {
        if (!S) {
          o.value = !1;
          return;
        }
        S && p && (f.value = p, w.focusPresetId = null);
      }
    );
    const xe = J(() => w.currentChatCharacter), Pe = J(() => {
      const S = Y.value.characters.map((p) => p.name);
      return xe.value && !S.includes(xe.value) ? [xe.value, ...S] : S;
    });
    function Me() {
      n.value = "all", i.value = !i.value;
    }
    function $e(S) {
      n.value = S, i.value = !1;
    }
    const we = J(() => {
      if (w.activeCharacter) {
        const S = H.value.filter((u) => u.unlocked).length, p = H.value.reduce((u, x) => u + x.visibleImages.length, 0);
        return `已收集 ${S} 款 · 共 ${p} 张`;
      }
      return `全图鉴 ${Y.value.unlockedPresets} / ${Y.value.totalPresets} 款（${Y.value.percent}%）`;
    });
    function Ne(S) {
      w.activeCharacter = S, w.activeTab = "album", n.value = "all", a.value = "all";
    }
    function h() {
      w.prefs.privacyMask = !w.prefs.privacyMask, bs();
    }
    function y() {
      w.prefs.showLockedInCharacterView = !w.prefs.showLockedInCharacterView, bs();
    }
    function I(S, p) {
      qd(S, p ? w.activeCharacter : null), g.value = !1;
    }
    function z() {
      w.activeCharacter && Gd(w.activeCharacter);
    }
    async function k() {
      if (C.value) {
        v?.abort();
        return;
      }
      C.value = !0, v = new AbortController();
      try {
        const S = await ku((p) => {
          _.value = p;
        }, v.signal);
        S.phase === "cancelled" ? toastr?.info?.(`已停止扫描，本次已补录 ${S.newlyAddedCount} 张历史特典`, "特典集邮册") : S.newlyAddedCount > 0 ? toastr?.success?.(`扫描完成！共发现 ${S.discoveredCount} 张特典，新补录 ${S.newlyAddedCount} 张入册`, "特典集邮册") : toastr?.info?.("扫描完成，历史特典均已全部收录在册", "特典集邮册");
      } finally {
        C.value = !1, v = null;
      }
    }
    function m() {
      d.value > 1 && (r.value = "prev", d.value -= 1);
    }
    function M() {
      d.value < oe.value && (r.value = "next", d.value += 1);
    }
    function j(S) {
      const p = S.target, u = Number.parseInt(p.value, 10);
      if (Number.isFinite(u)) {
        const x = Math.min(oe.value, Math.max(1, u));
        r.value = x >= d.value ? "next" : "prev", d.value = x;
      }
      p.value = String(d.value);
    }
    function N(S) {
      S.touches.length === 1 && (P = S.touches[0].clientX, q = S.touches[0].clientY);
    }
    function O(S) {
      if (S.changedTouches.length !== 1) return;
      const p = S.changedTouches[0].clientX - P, u = S.changedTouches[0].clientY - q;
      Math.abs(p) > 58 && Math.abs(p) > Math.abs(u) * 1.45 && (p < 0 ? M() : m());
    }
    function X() {
      const S = w.toast;
      S && (un(), ti({ presetId: S.presetId, tab: "album" }));
    }
    return (S, p) => (T(), A("div", {
      class: Q(["bsa-root", `bsa-theme--${K.value}`])
    }, [
      R(Si, { name: "bsa-toast-slide" }, {
        default: yn(() => [
          F(w).toast && !F(w).modalOpen ? (T(), A("div", {
            key: 0,
            class: "bsa-unlock-toast",
            role: "status",
            onClick: X
          }, [
            c("div", rm, [
              c("img", {
                src: F(Xe)(F(w).toast.path),
                alt: F(w).toast.title,
                class: Q({ "is-blurred": F(w).prefs.privacyMask && F(w).toast.isNsfw })
              }, null, 10, lm)
            ]),
            c("div", cm, [
              c("span", dm, [
                R(V, {
                  name: "sparkles",
                  size: 12
                }),
                je(" " + $(F(w).toast.isNewSlot ? "新特典解锁入册" : "特典已收入集邮册"), 1)
              ]),
              c("strong", um, $(F(w).prefs.privacyMask && F(w).toast.isNsfw ? "私密限定特典" : F(w).toast.title), 1),
              c("small", fm, $(F(w).toast.character) + " · 点此翻阅集邮册", 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-toast-close",
              title: "关闭提示",
              onClick: p[0] || (p[0] = ct(
                //@ts-ignore
                (...u) => F(un) && F(un)(...u),
                ["stop"]
              ))
            }, [
              R(V, {
                name: "close",
                size: 13
              })
            ])
          ])) : G("", !0)
        ]),
        _: 1
      }),
      R(Si, { name: "bsa-fade" }, {
        default: yn(() => [
          F(w).modalOpen ? (T(), A("div", {
            key: 0,
            class: "bsa-overlay",
            onClick: p[24] || (p[24] = ct(
              //@ts-ignore
              (...u) => F(Zt) && F(Zt)(...u),
              ["self"]
            ))
          }, [
            c("div", {
              class: Q(["bsa-book-shell", { "is-immersive": o.value && F(w).activeTab === "album" }]),
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "特典集邮册",
              onClick: B
            }, [
              o.value && F(w).activeTab === "album" ? (T(), A("button", {
                key: 0,
                type: "button",
                class: "bsa-immersive-exit",
                title: "退出全屏阅读",
                onClick: p[1] || (p[1] = (u) => o.value = !1)
              }, [
                R(V, {
                  name: "minimize",
                  size: 14
                }),
                p[25] || (p[25] = c("span", null, "退出全屏", -1))
              ])) : G("", !0),
              K.value === "royal-post" ? (T(), A(re, { key: 1 }, [
                p[26] || (p[26] = c("span", {
                  class: "bsa-corner bsa-corner--tl",
                  "aria-hidden": "true"
                }, null, -1)),
                p[27] || (p[27] = c("span", {
                  class: "bsa-corner bsa-corner--tr",
                  "aria-hidden": "true"
                }, null, -1)),
                p[28] || (p[28] = c("span", {
                  class: "bsa-corner bsa-corner--bl",
                  "aria-hidden": "true"
                }, null, -1)),
                p[29] || (p[29] = c("span", {
                  class: "bsa-corner bsa-corner--br",
                  "aria-hidden": "true"
                }, null, -1))
              ], 64)) : G("", !0),
              De(c("header", pm, [
                c("div", gm, [
                  c("div", hm, [
                    c("div", mm, [
                      R(V, {
                        name: "stamp",
                        size: 18
                      })
                    ]),
                    c("div", bm, [
                      c("div", vm, [
                        p[30] || (p[30] = c("h2", { class: "bsa-brand-name" }, "特典集邮册", -1)),
                        c("span", xm, $(K.value === "royal-post" ? "ROYAL POSTAGE" : K.value === "star-journal" ? "STARLIGHT JOURNAL" : "ARCHIVE EDITION"), 1)
                      ]),
                      c("div", ym, $(we.value), 1)
                    ])
                  ]),
                  c("div", km, [
                    c("button", {
                      type: "button",
                      class: Q(["bsa-icon-pill", { "is-on": F(w).prefs.privacyMask }]),
                      title: F(w).prefs.privacyMask ? "私密遮罩已开启（自动按分类和NSFW词条遮挡）" : "私密遮罩已关闭",
                      onClick: h
                    }, [
                      R(V, {
                        name: F(w).prefs.privacyMask ? "lock" : "unlock",
                        size: 14
                      }, null, 8, ["name"]),
                      c("span", Cm, $(F(w).prefs.privacyMask ? "私密遮罩" : "遮罩已关"), 1)
                    ], 10, wm),
                    c("button", {
                      type: "button",
                      class: Q(["bsa-icon-pill", { "is-scanning": C.value }]),
                      title: "扫描当前聊天与本机历史盲盒侧写，补录旧盲盒",
                      onClick: k
                    }, [
                      R(V, {
                        name: "scan",
                        size: 14
                      }),
                      c("span", _m, $(C.value ? "停止扫描" : "扫描旧盲盒"), 1)
                    ], 2),
                    c("div", {
                      class: "bsa-theme-popover-wrap",
                      onClick: p[3] || (p[3] = ct(() => {
                      }, ["stop"]))
                    }, [
                      c("button", {
                        type: "button",
                        class: "bsa-icon-pill",
                        title: "切换集邮册装帧风格",
                        onClick: p[2] || (p[2] = (u) => {
                          b.value = !1, g.value = !g.value;
                        })
                      }, [
                        R(V, {
                          name: "palette",
                          size: 14
                        }),
                        p[31] || (p[31] = c("span", { class: "bsa-hide-sm" }, "装帧风格", -1))
                      ]),
                      g.value ? (T(), A("div", Sm, [
                        c("div", Tm, [
                          p[32] || (p[32] = c("span", null, "选择集邮册风格", -1)),
                          F(w).activeCharacter ? (T(), A("small", Im, "可为「" + $(F(w).activeCharacter) + "」单独绑定", 1)) : G("", !0)
                        ]),
                        c("div", Am, [
                          (T(), A(re, null, ze(t, (u) => c("div", {
                            key: u.id,
                            class: Q(["bsa-theme-opt", { "is-active": K.value === u.id }])
                          }, [
                            c("button", {
                              type: "button",
                              class: "bsa-theme-opt-main",
                              onClick: (x) => I(u.id, !1)
                            }, [
                              c("span", {
                                class: Q(["bsa-theme-swatch", `bsa-swatch--${u.id}`])
                              }, null, 2),
                              c("span", Mm, [
                                c("strong", null, $(u.label), 1),
                                c("small", null, $(u.badge), 1)
                              ])
                            ], 8, Em),
                            F(w).activeCharacter ? (T(), A("button", {
                              key: 0,
                              type: "button",
                              class: "bsa-theme-bind-btn",
                              onClick: (x) => I(u.id, !0)
                            }, " 仅绑此角色 ", 8, $m)) : G("", !0)
                          ], 2)), 64))
                        ]),
                        ae.value ? (T(), A("button", {
                          key: 0,
                          type: "button",
                          class: "bsa-theme-reset-btn",
                          onClick: z
                        }, " 恢复跟随全局装帧风格 ")) : G("", !0)
                      ])) : G("", !0)
                    ]),
                    c("button", {
                      type: "button",
                      class: "bsa-close-btn",
                      title: "关闭集邮册",
                      onClick: p[4] || (p[4] = //@ts-ignore
                      (...u) => F(Zt) && F(Zt)(...u))
                    }, [
                      R(V, {
                        name: "close",
                        size: 17
                      })
                    ])
                  ])
                ]),
                c("div", Om, [
                  c("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": F(w).activeTab === "album",
                    class: Q(["bsa-seg-btn", { "is-active": F(w).activeTab === "album" }]),
                    onClick: p[5] || (p[5] = (u) => F(w).activeTab = "album")
                  }, [
                    R(V, {
                      name: "book",
                      size: 14
                    }),
                    p[33] || (p[33] = c("span", null, "集邮册", -1))
                  ], 10, Lm),
                  c("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": F(w).activeTab === "stats",
                    class: Q(["bsa-seg-btn", { "is-active": F(w).activeTab === "stats" }]),
                    onClick: p[6] || (p[6] = (u) => F(w).activeTab = "stats")
                  }, [
                    R(V, {
                      name: "chart",
                      size: 14
                    }),
                    p[34] || (p[34] = c("span", null, "进度统计与其他", -1))
                  ], 10, Pm)
                ])
              ], 512), [
                [on, !o.value || F(w).activeTab !== "album"]
              ]),
              F(w).bridgeConnected ? G("", !0) : (T(), A("div", zm, [
                R(V, {
                  name: "sparkles",
                  size: 14
                }),
                p[35] || (p[35] = c("span", null, " 当前未检测到冬雪版 v0.0.9+ 联动接口（旧版或原版不触发自动联动）。你仍可翻看已保存的本地记录，升级冬雪版至 v0.0.9+ 后将自动同步本机盲盒词库与自动入册。 ", -1))
              ])),
              C.value && _.value ? (T(), A("div", Nm, [
                c("span", null, [
                  _.value.phase === "chat" ? (T(), A(re, { key: 0 }, [
                    je("正在快速扫描当前聊天记录…")
                  ], 64)) : _.value.phase === "folders" ? (T(), A(re, { key: 1 }, [
                    je(" 正在读取角色图库目录 " + $(_.value.scannedFolders) + " / " + $(_.value.totalFolders) + "… ", 1)
                  ], 64)) : (T(), A(re, { key: 2 }, [
                    je(" 正在解析侧写元数据 " + $(_.value.scannedFiles) + " / " + $(_.value.totalFiles) + " · 已新补录 " + $(_.value.newlyAddedCount) + " 张 ", 1)
                  ], 64))
                ]),
                c("button", {
                  type: "button",
                  class: "bsa-scan-cancel",
                  onClick: k
                }, "停止")
              ])) : G("", !0),
              c("div", jm, [
                K.value === "star-journal" ? (T(), A("div", Dm, [
                  (T(), A(re, null, ze(6, (u) => c("span", {
                    key: u,
                    class: "bsa-ring-unit"
                  }, [...p[36] || (p[36] = [
                    c("i", { class: "bsa-ring-hole" }, null, -1),
                    c("i", { class: "bsa-ring-wire" }, null, -1)
                  ])])), 64))
                ])) : G("", !0),
                c("div", Bm, [
                  De(c("div", Rm, [
                    De(c("div", Fm, [
                      c("div", Um, [
                        c("div", Vm, [
                          c("button", {
                            type: "button",
                            class: Q(["bsa-pill-btn", { "is-active": !F(w).activeCharacter }]),
                            onClick: p[7] || (p[7] = (u) => Ne(null))
                          }, [
                            R(V, {
                              name: "book",
                              size: 13
                            }),
                            p[37] || (p[37] = c("span", null, "全局总图鉴", -1))
                          ], 2),
                          c("div", {
                            class: Q(["bsa-char-select-wrap", { "is-selected": !!F(w).activeCharacter }])
                          }, [
                            R(V, {
                              name: "user",
                              size: 13,
                              class: "bsa-char-select-ico"
                            }),
                            c("select", {
                              class: "bsa-char-select",
                              value: F(w).activeCharacter ?? "",
                              "aria-label": "按角色查看集邮册",
                              onChange: p[8] || (p[8] = (u) => Ne(u.target.value || null))
                            }, [
                              p[38] || (p[38] = c("option", { value: "" }, "按角色查看", -1)),
                              (T(!0), A(re, null, ze(Pe.value, (u) => (T(), A("option", {
                                key: u,
                                value: u
                              }, $(u), 9, Km))), 128))
                            ], 40, Hm),
                            R(V, {
                              name: "chevron-down",
                              size: 12,
                              class: "bsa-char-select-arrow"
                            })
                          ], 2)
                        ]),
                        c("div", qm, [
                          c("div", Gm, [
                            R(V, {
                              name: "search",
                              size: 13,
                              class: "bsa-search-ico"
                            }),
                            De(c("input", {
                              "onUpdate:modelValue": p[9] || (p[9] = (u) => l.value = u),
                              type: "search",
                              class: "bsa-search-input",
                              placeholder: "搜索盲盒名、分类、角色或画师串…"
                            }, null, 512), [
                              [Dt, l.value]
                            ])
                          ]),
                          xe.value ? (T(), A("button", {
                            key: 0,
                            type: "button",
                            class: Q(["bsa-current-char-btn", { "is-active": F(w).activeCharacter === xe.value }]),
                            title: `快速查看当前聊天角色「${xe.value}」的集邮册`,
                            onClick: p[10] || (p[10] = (u) => Ne(
                              F(w).activeCharacter === xe.value ? null : xe.value
                            ))
                          }, [
                            p[39] || (p[39] = c("span", {
                              class: "bsa-live-dot",
                              "aria-hidden": "true"
                            }, null, -1)),
                            c("span", Xm, $(xe.value), 1)
                          ], 10, Wm)) : G("", !0)
                        ])
                      ]),
                      c("div", Ym, [
                        c("div", {
                          class: Q(["bsa-cat-tabs bsa-scroll", { "is-expanded": i.value }])
                        }, [
                          c("button", {
                            type: "button",
                            class: Q(["bsa-cat-tab bsa-cat-tab--all", { "is-active": n.value === "all", "is-open": i.value }]),
                            "aria-expanded": i.value,
                            onClick: Me
                          }, [
                            p[40] || (p[40] = c("span", null, "全部分类", -1)),
                            c("small", null, $(H.value.length), 1),
                            R(V, {
                              name: "chevron-down",
                              size: 12,
                              class: Q(["bsa-cat-chevron", { "is-rotated": i.value }])
                            }, null, 8, ["class"])
                          ], 10, Jm),
                          (T(!0), A(re, null, ze(fe.value.slice(1), (u) => (T(), A("button", {
                            key: u.id,
                            type: "button",
                            class: Q(["bsa-cat-tab", { "is-active": n.value === u.id }]),
                            onClick: (x) => $e(u.id)
                          }, [
                            c("span", null, $(u.label), 1),
                            c("small", null, $(u.count), 1)
                          ], 10, Zm))), 128))
                        ], 2)
                      ]),
                      c("div", Qm, [
                        c("div", eb, [
                          !F(w).activeCharacter || F(w).prefs.showLockedInCharacterView ? (T(), A(re, { key: 0 }, [
                            c("button", {
                              type: "button",
                              class: Q(["bsa-mini-tab", { "is-active": a.value === "all" }]),
                              onClick: p[11] || (p[11] = (u) => a.value = "all")
                            }, " 全部 ", 2),
                            c("button", {
                              type: "button",
                              class: Q(["bsa-mini-tab", { "is-active": a.value === "unlocked" }]),
                              onClick: p[12] || (p[12] = (u) => a.value = "unlocked")
                            }, " 已解锁 ", 2),
                            c("button", {
                              type: "button",
                              class: Q(["bsa-mini-tab", { "is-active": a.value === "locked" }]),
                              onClick: p[13] || (p[13] = (u) => a.value = "locked")
                            }, " 未解锁 ", 2)
                          ], 64)) : G("", !0),
                          F(w).activeCharacter ? (T(), A("button", {
                            key: 1,
                            type: "button",
                            class: Q(["bsa-mini-tab", { "is-active": F(w).prefs.showLockedInCharacterView }]),
                            title: "在角色册中显示未解锁空槽",
                            onClick: y
                          }, $(F(w).prefs.showLockedInCharacterView ? "已含空槽" : "仅看已解锁"), 3)) : G("", !0),
                          c("div", {
                            class: "bsa-sort-popover-wrap",
                            onClick: p[15] || (p[15] = ct(() => {
                            }, ["stop"]))
                          }, [
                            c("button", {
                              type: "button",
                              class: Q(["bsa-sort-trigger", { "is-active": L.value !== "asc" || b.value }]),
                              "aria-expanded": b.value,
                              "aria-haspopup": "listbox",
                              title: "切换特典排序方式（正序 / 倒序 / 最新 / 最早）",
                              onClick: p[14] || (p[14] = (u) => {
                                g.value = !1, b.value = !b.value;
                              })
                            }, [
                              R(V, {
                                name: "sort",
                                size: 12
                              }),
                              c("span", null, $(ce.value), 1),
                              R(V, {
                                name: "chevron-down",
                                size: 11,
                                class: Q(["bsa-sort-arrow", { "is-rotated": b.value }])
                              }, null, 8, ["class"])
                            ], 10, tb),
                            b.value ? (T(), A("div", sb, [
                              (T(), A(re, null, ze(s, (u) => c("button", {
                                key: u.id,
                                type: "button",
                                role: "option",
                                "aria-selected": L.value === u.id,
                                class: Q(["bsa-sort-opt", { "is-active": L.value === u.id }]),
                                onClick: (x) => ve(u.id)
                              }, [
                                c("span", nb, [
                                  c("strong", null, $(u.label), 1),
                                  c("small", null, $(u.desc), 1)
                                ]),
                                L.value === u.id ? (T(), Ds(V, {
                                  key: 0,
                                  name: "check",
                                  size: 13
                                })) : G("", !0)
                              ], 10, ab)), 64))
                            ])) : G("", !0)
                          ])
                        ]),
                        c("div", ib, [
                          c("button", {
                            type: "button",
                            class: Q(["bsa-layout-btn", { "is-dense": se.value === "grid24" }]),
                            title: se.value === "grid24" ? "当前 24 图库模式，点击切回 9 宫格" : "当前 9 宫格模式，点击切到 24 图库模式",
                            onClick: p[16] || (p[16] = //@ts-ignore
                            (...u) => F(Ki) && F(Ki)(...u))
                          }, [
                            R(V, {
                              name: se.value === "grid24" ? "grid24" : "grid9",
                              size: 13
                            }, null, 8, ["name"]),
                            c("span", null, $(se.value === "grid24" ? "24图库" : "9宫格"), 1)
                          ], 10, ob),
                          c("button", {
                            type: "button",
                            class: "bsa-fullscreen-btn",
                            title: "全屏只看集邮页（隐藏上方操作面板）",
                            onClick: p[17] || (p[17] = (u) => o.value = !0)
                          }, [
                            R(V, {
                              name: "maximize",
                              size: 14
                            })
                          ])
                        ])
                      ])
                    ], 512), [
                      [on, !o.value]
                    ]),
                    c("main", {
                      class: "bsa-page-stage bsa-scroll",
                      onTouchstartPassive: N,
                      onTouchendPassive: O
                    }, [
                      Ee.value.length ? (T(), A("div", {
                        key: 0,
                        class: Q(["bsa-stamp-grid", `bsa-stamp-grid--${se.value}`])
                      }, [
                        (T(!0), A(re, null, ze(Ee.value, (u, x) => (T(), Ds(Wu, {
                          key: `${u.presetId}-${F(w).activeCharacter ?? "all"}`,
                          item: u,
                          index: (d.value - 1) * ne.value + x,
                          theme: K.value,
                          "layout-mode": se.value,
                          "privacy-mask": F(w).prefs.privacyMask,
                          "active-character": F(w).activeCharacter,
                          onOpen: p[18] || (p[18] = (D) => f.value = D.presetId)
                        }, null, 8, ["item", "index", "theme", "layout-mode", "privacy-mask", "active-character"]))), 128))
                      ], 2)) : (T(), A("div", rb, [
                        c("div", lb, [
                          R(V, {
                            name: "stamp",
                            size: 30
                          })
                        ]),
                        F(w).activeCharacter ? (T(), A("h4", cb, "「" + $(F(w).activeCharacter) + "」还没有收录到符合条件的特典", 1)) : (T(), A("h4", db, "当前筛选下没有匹配的特典盲盒")),
                        c("p", null, [
                          l.value || n.value !== "all" || a.value !== "all" ? (T(), A(re, { key: 0 }, [
                            je(" 试试清空搜索词或切回「全部分类」。 ")
                          ], 64)) : (T(), A(re, { key: 1 }, [
                            je(" 在聊天里开启画集特典盲盒会自动收入此册；也可以点上方「扫描旧盲盒」一键补录以前抽到的特典～ ")
                          ], 64))
                        ])
                      ]))
                    ], 32),
                    c("footer", ub, [
                      c("button", {
                        type: "button",
                        class: "bsa-page-btn",
                        disabled: d.value <= 1,
                        onClick: m
                      }, [
                        R(V, {
                          name: "chevron-left",
                          size: 16
                        }),
                        p[41] || (p[41] = c("span", null, "上一页", -1))
                      ], 8, fb),
                      c("div", pb, [
                        c("label", gb, [
                          p[42] || (p[42] = c("span", null, "第", -1)),
                          c("input", {
                            class: "bsa-page-input",
                            type: "number",
                            inputmode: "numeric",
                            min: "1",
                            max: oe.value,
                            value: d.value,
                            "aria-label": "跳转到指定页码",
                            onChange: j
                          }, null, 40, hb),
                          c("span", null, "/ " + $(oe.value) + " 页", 1)
                        ]),
                        c("span", mb, "共 " + $(de.value.length) + " 款", 1)
                      ]),
                      c("button", {
                        type: "button",
                        class: "bsa-page-btn",
                        disabled: d.value >= oe.value,
                        onClick: M
                      }, [
                        p[43] || (p[43] = c("span", null, "下一页", -1)),
                        R(V, {
                          name: "chevron-right",
                          size: 16
                        })
                      ], 8, bb)
                    ])
                  ], 512), [
                    [on, F(w).activeTab === "album"]
                  ]),
                  F(w).activeTab === "stats" ? (T(), Ds(om, {
                    key: 0,
                    stats: Y.value,
                    "all-global-items": ie.value,
                    "current-view-items": H.value,
                    theme: K.value,
                    "active-character": F(w).activeCharacter,
                    "privacy-mask": F(w).prefs.privacyMask,
                    onSelectCharacter: Ne,
                    onOpenPreset: p[19] || (p[19] = (u) => {
                      F(w).activeTab = "album", f.value = u;
                    }),
                    onBackToAlbum: p[20] || (p[20] = (u) => F(w).activeTab = "album")
                  }, null, 8, ["stats", "all-global-items", "current-view-items", "theme", "active-character", "privacy-mask"])) : G("", !0)
                ])
              ])
            ], 2),
            R(zp, {
              item: ue.value,
              theme: K.value,
              "active-character": F(w).activeCharacter,
              "has-prev-slot": Ie.value,
              "has-next-slot": me.value,
              onClose: p[21] || (p[21] = (u) => f.value = null),
              onSelectCharacter: Ne,
              onDrawn: F(Zt),
              onSentToStudio: F(Zt),
              onPrevSlot: p[22] || (p[22] = (u) => Le(-1)),
              onNextSlot: p[23] || (p[23] = (u) => Le(1))
            }, null, 8, ["item", "theme", "active-character", "has-prev-slot", "has-next-slot", "onDrawn", "onSentToStudio"])
          ])) : G("", !0)
        ]),
        _: 1
      })
    ], 2));
  }
}), xb = /* @__PURE__ */ na(vb, [["__scopeId", "data-v-03297ebb"]]), oo = "bsa-extensions-menu-item";
function yb() {
  const e = () => {
    const s = document.getElementById("extensionsMenu");
    if (!s) return !1;
    if (document.getElementById(oo)) return !0;
    const a = document.createElement("div");
    a.id = oo, a.className = "list-group-item flex-container flexGap5 interactable", a.tabIndex = 0, a.title = "打开特典集邮册", a.innerHTML = '<i class="fa-solid fa-stamp" aria-hidden="true"></i><span>特典集邮册</span>';
    const n = () => {
      ti({ tab: "album" }), document.getElementById("extensionsMenuButton") && s.style.display !== "none" && (s.style.display = "none");
    };
    return a.addEventListener("click", n), a.addEventListener("keydown", (i) => {
      (i.key === "Enter" || i.key === " ") && (i.preventDefault(), n());
    }), s.appendChild(a), !0;
  };
  if (e()) return;
  const t = new MutationObserver(() => {
    e() && t.disconnect();
  });
  t.observe(document.body, { childList: !0, subtree: !0 }), setTimeout(() => t.disconnect(), 3e4);
}
const ro = "bsa-app-host", kb = {
  "font-family": "'PingFang SC','HarmonyOS Sans SC','Microsoft YaHei',system-ui,sans-serif",
  "font-size": "14px",
  "font-weight": "400",
  "line-height": "1.5",
  "letter-spacing": "normal",
  "text-align": "left",
  "text-transform": "none",
  "text-shadow": "none",
  color: "#2b2118",
  direction: "ltr"
};
function wb() {
  const e = "./index.css", t = new URL(
    /* @vite-ignore */
    e,
    import.meta.url
  );
  return t.searchParams.set("ver", "0.0.3"), t.href;
}
function Cb() {
  let e = document.getElementById(ro);
  e || (e = document.createElement("div"), e.id = ro, document.body.appendChild(e)), e.style.setProperty("display", "contents", "important");
  for (const [i, o] of Object.entries(kb))
    e.style.setProperty(i, o, "important");
  const t = e.shadowRoot ?? e.attachShadow({ mode: "open" });
  t.textContent = "";
  const s = document.createElement("link");
  s.rel = "stylesheet", s.href = wb(), t.appendChild(s);
  const a = document.createElement("div");
  t.appendChild(a);
  const n = Sd(xb);
  n.mount(a), window.addEventListener(
    "pagehide",
    () => {
      kt(), n.unmount();
    },
    { once: !0 }
  );
}
async function Kr(e = 0) {
  if (!!globalThis.SillyTavern?.getContext) {
    try {
      await Jd();
    } catch (s) {
      console.warn("[特典集邮册] 读取历史索引失败，使用空集邮册启动", s);
    }
    Qi(), console.log("[特典集邮册] 已就绪 v0.0.3");
    return;
  }
  if (e > 40) {
    Qi();
    return;
  }
  setTimeout(() => {
    Kr(e + 1);
  }, 500);
}
function lo() {
  Cb(), yb(), Kr();
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", lo, { once: !0 }) : lo();
//# sourceMappingURL=index.js.map
