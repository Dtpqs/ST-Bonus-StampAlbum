// @__NO_SIDE_EFFECTS__
function os(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ye = {}, Xt = [], mt = () => {
}, ji = () => !1, ha = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ba = (e) => e.startsWith("onUpdate:"), Se = Object.assign, rs = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, mr = Object.prototype.hasOwnProperty, ge = (e, t) => mr.call(e, t), G = Array.isArray, Bt = (e) => un(e) === "[object Map]", At = (e) => un(e) === "[object Set]", Ms = (e) => un(e) === "[object Date]", se = (e) => typeof e == "function", Ce = (e) => typeof e == "string", vt = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", Di = (e) => (me(e) || se(e)) && se(e.then) && se(e.catch), Ri = Object.prototype.toString, un = (e) => Ri.call(e), vr = (e) => un(e).slice(8, -1), Fi = (e) => un(e) === "[object Object]", ls = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, xn = /* @__PURE__ */ os(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), xr = 1e4, ma = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((a) => {
    const s = t[a];
    return s !== void 0 ? s : (++n > xr && (t = /* @__PURE__ */ Object.create(null), n = 1), t[a] = e(a));
  });
}, yr = /-\w/g, it = /* @__PURE__ */ ma((e) => e.replace(yr, (t) => t.slice(1).toUpperCase())), kr = /\B([A-Z])/g, Ut = /* @__PURE__ */ ma(
  (e) => e.replace(kr, "-$1").toLowerCase()
), Ui = /* @__PURE__ */ ma((e) => e.charAt(0).toUpperCase() + e.slice(1)), Aa = /* @__PURE__ */ ma((e) => e ? `on${Ui(e)}` : ""), gt = (e, t) => !Object.is(e, t), Xn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Vi = (e, t, n, a = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: a,
    value: n
  });
}, Bn = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, wr = (e) => {
  const t = Ce(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let Os;
const va = () => Os || (Os = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function jt(e) {
  if (G(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const a = e[n], s = Ce(a) ? Tr(a) : jt(a);
      if (s)
        for (const i in s)
          t[i] = s[i];
    }
    return t;
  } else if (Ce(e) || me(e))
    return e;
}
const Cr = /;(?![^(]*\))/g, _r = /:([^]+)/, Sr = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Tr(e) {
  const t = {};
  return e.replace(Sr, (n) => n.startsWith("/*") ? "" : n).split(Cr).forEach((n) => {
    if (n) {
      const a = n.split(_r);
      a.length > 1 && (t[a[0].trim()] = a[1].trim());
    }
  }), t;
}
function Y(e) {
  let t = "";
  if (Ce(e))
    t = e;
  else if (G(e))
    for (let n = 0; n < e.length; n++) {
      const a = Y(e[n]);
      a && (t += a + " ");
    }
  else if (me(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Ir = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Er = /* @__PURE__ */ os(Ir);
function Hi(e) {
  return !!e || e === "";
}
function Ar(e, t, n) {
  if (e.length !== t.length) return !1;
  let a = !0;
  for (let s = 0; a && s < e.length; s++)
    a = Mt(e[s], t[s], n);
  return a;
}
function $s(e, t, n) {
  if (e.size !== t.size) return !1;
  const a = Array.from(t), s = new Uint8Array(a.length);
  for (const i of e) {
    let o = -1;
    for (let r = 0; r < a.length; r++)
      if (!s[r] && Mt(i, a[r], n)) {
        o = r;
        break;
      }
    if (o < 0) return !1;
    s[o] = 1;
  }
  return !0;
}
function Mr(e, t, n) {
  let a = Bt(e), s = Bt(t);
  if (a || s || (a = At(e), s = At(t), a || s))
    return a && s ? $s(e, t, n) : !1;
  const i = Object.keys(e).length, o = Object.keys(t).length;
  if (i !== o)
    return !1;
  for (const r in e) {
    const l = ge(e, r), p = ge(t, r);
    if (l && !p || !l && p || !Mt(e[r], t[r], n))
      return !1;
  }
  return Ps(e) === Ps(t);
}
function Ls(e, t, n, a) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, i] = n;
  if (s.has(e) || i.has(t))
    return s.get(e) === t && i.get(t) === e;
  s.set(e, t), i.set(t, e);
  const o = a(e, t, n);
  return s.delete(e), i.delete(t), o;
}
function Mt(e, t, n) {
  if (e === t) return !0;
  let a = Ms(e), s = Ms(t);
  return a || s ? a && s ? e.getTime() === t.getTime() : !1 : (a = vt(e), s = vt(t), a || s ? e === t : (a = G(e), s = G(t), a || s ? a && s ? Ls(e, t, n, Ar) : !1 : (a = me(e), s = me(t), a || s ? !a || !s ? !1 : Ls(e, t, n, Mr) : String(e) === String(t))));
}
function cs(e, t) {
  return e.findIndex((n) => Mt(n, t));
}
function Ps(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? un(e) : String(e);
}
const Ki = (e) => !!(e && e.__v_isRef === !0), I = (e) => Ce(e) ? e : e == null ? "" : G(e) || me(e) && (e.toString === Ri || !se(e.toString)) ? Ki(e) ? I(e.value) : JSON.stringify(e, qi, 2) : String(e), qi = (e, t) => Ki(t) ? qi(e, t.value) : Bt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [a, s], i) => (n[Ma(a, i) + " =>"] = s, n),
    {}
  )
} : At(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ma(n))
} : vt(t) ? Ma(t) : me(t) && !G(t) && !Fi(t) ? String(t) : t, Ma = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    vt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Te;
class Gi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Te && (Te.active ? (this.parent = Te, this.index = (Te.scopes || (Te.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const a = this.scopes.slice();
        for (t = 0, n = a.length; t < n; t++)
          a[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const a = this.effects.slice();
      for (t = 0, n = a.length; t < n; t++)
        a[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Te;
      try {
        return Te = this, t();
      } finally {
        Te = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Te, Te = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Te === this)
        Te = this.prevScope;
      else {
        let t = Te;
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
      let n, a;
      for (n = 0, a = this.effects.length; n < a; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, a = this.cleanups.length; n < a; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, a = s.length; n < a; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Wi() {
  return Te;
}
function Or(e, t = !1) {
  Te && (Te.active ? Te.cleanups.push(e) : e());
}
let ke;
const Oa = /* @__PURE__ */ new WeakSet();
class Xi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Te && (Te.active ? Te.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Oa.has(this) && (Oa.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ji(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, zs(this), Zi(this);
    const t = ke, n = ot;
    ke = this, ot = !0;
    try {
      return this.fn();
    } finally {
      Qi(this), ke = t, ot = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ps(t);
      this.deps = this.depsTail = void 0, zs(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Oa.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ha(this) && this.run();
  }
  get dirty() {
    return Ha(this);
  }
}
let Yi = 0, yn, kn;
function Ji(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = kn, kn = e;
    return;
  }
  e.next = yn, yn = e;
}
function ds() {
  Yi++;
}
function us() {
  if (--Yi > 0)
    return;
  if (kn) {
    let t = kn;
    for (kn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; yn; ) {
    let t = yn;
    for (yn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (a) {
          e || (e = a);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Zi(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Qi(e) {
  let t, n = e.depsTail, a = n;
  for (; a; ) {
    const s = a.prevDep;
    a.version === -1 ? (a === n && (n = s), ps(a), $r(a)) : t = a, a.dep.activeLink = a.prevActiveLink, a.prevActiveLink = void 0, a = s;
  }
  e.deps = t, e.depsTail = n;
}
function Ha(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (eo(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function eo(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Tn) || (e.globalVersion = Tn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ha(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ke, a = ot;
  ke = e, ot = !0;
  try {
    Zi(e);
    const s = e.fn(e._value);
    (t.version === 0 || gt(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    ke = n, ot = a, Qi(e), e.flags &= -3;
  }
}
function ps(e, t = !1) {
  const { dep: n, prevSub: a, nextSub: s } = e;
  if (a && (a.nextSub = s, e.prevSub = void 0), s && (s.prevSub = a, e.nextSub = void 0), n.subs === e && (n.subs = a, !a && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      ps(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function $r(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let ot = !0;
const to = [];
function xt() {
  to.push(ot), ot = !1;
}
function yt() {
  const e = to.pop();
  ot = e === void 0 ? !0 : e;
}
function zs(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = ke;
    ke = void 0;
    try {
      t();
    } finally {
      ke = n;
    }
  }
}
let Tn = 0;
class Lr {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class fs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ke || !ot || ke === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ke)
      n = this.activeLink = new Lr(ke, this), ke.deps ? (n.prevDep = ke.depsTail, ke.depsTail.nextDep = n, ke.depsTail = n) : ke.deps = ke.depsTail = n, no(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const a = n.nextDep;
      a.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = a), n.prevDep = ke.depsTail, n.nextDep = void 0, ke.depsTail.nextDep = n, ke.depsTail = n, ke.deps === n && (ke.deps = a);
    }
    return n;
  }
  trigger(t) {
    this.version++, Tn++, this.notify(t);
  }
  notify(t) {
    ds();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      us();
    }
  }
}
function no(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let a = t.deps; a; a = a.nextDep)
        no(a);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ka = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ Symbol(
  ""
), qa = /* @__PURE__ */ Symbol(
  ""
), cn = /* @__PURE__ */ Symbol(
  ""
);
function Pe(e, t, n) {
  if (ot && ke) {
    let a = Ka.get(e);
    a || Ka.set(e, a = /* @__PURE__ */ new Map());
    let s = a.get(n);
    s || (a.set(n, s = new fs()), s.map = a, s.key = n), s.track();
  }
}
function It(e, t, n, a, s, i) {
  const o = Ka.get(e);
  if (!o) {
    Tn++;
    return;
  }
  const r = (l) => {
    l && l.trigger();
  };
  if (ds(), t === "clear")
    o.forEach(r);
  else {
    const l = G(e), p = l && ls(n);
    if (l && n === "length") {
      const f = Number(a);
      o.forEach((m, x) => {
        (x === "length" || x === cn || !vt(x) && x >= f) && r(m);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), p && r(o.get(cn)), t) {
        case "add":
          l ? p && r(o.get("length")) : (r(o.get(Jt)), Bt(e) && r(o.get(qa)));
          break;
        case "delete":
          l || (r(o.get(Jt)), Bt(e) && r(o.get(qa)));
          break;
        case "set":
          Bt(e) && r(o.get(Jt));
          break;
      }
  }
  us();
}
function sn(e) {
  const t = /* @__PURE__ */ fe(e);
  return t === e || (Pe(t, "iterate", cn), /* @__PURE__ */ Je(e)) ? t : /* @__PURE__ */ rt(e) ? /* @__PURE__ */ Et(e) ? t.map((n) => Rt(Ze(n))) : t.map(Rt) : t.map(Ze);
}
function xa(e) {
  return Pe(e = /* @__PURE__ */ fe(e), "iterate", cn), e;
}
const Pr = (e) => Rt(Ze(e));
function St(e) {
  return /* @__PURE__ */ rt(e) ? /* @__PURE__ */ Et(e) ? Pr : Rt : Ze;
}
const zr = {
  __proto__: null,
  [Symbol.iterator]() {
    return $a(this, Symbol.iterator, St(this));
  },
  concat(...e) {
    return sn(this).concat(
      ...e.map((t) => G(t) ? sn(t) : t)
    );
  },
  entries() {
    const e = St(this);
    return $a(this, "entries", (t) => (t[1] = e(t[1]), t));
  },
  every(e, t) {
    return wt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return wt(
      this,
      "filter",
      e,
      t,
      (n) => n.map(St(this)),
      arguments
    );
  },
  find(e, t) {
    return wt(
      this,
      "find",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => St(this)(n),
      arguments
    );
  },
  findIndex(e, t) {
    return wt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return wt(
      this,
      "findLast",
      e,
      t,
      // only the found item is wrapped, so read the flags only then
      (n) => St(this)(n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return wt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return wt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return La(this, "includes", e);
  },
  indexOf(...e) {
    return La(this, "indexOf", e);
  },
  join(e) {
    return sn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return La(this, "lastIndexOf", e);
  },
  map(e, t) {
    return wt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return pn(this, "pop");
  },
  push(...e) {
    return pn(this, "push", e);
  },
  reduce(e, ...t) {
    return Bs(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Bs(this, "reduceRight", e, t);
  },
  shift() {
    return pn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return wt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return pn(this, "splice", e);
  },
  toReversed() {
    return sn(this).toReversed();
  },
  toSorted(e) {
    return sn(this).toSorted(e);
  },
  toSpliced(...e) {
    return sn(this).toSpliced(...e);
  },
  unshift(...e) {
    return pn(this, "unshift", e);
  },
  values() {
    return $a(this, "values", St(this));
  }
};
function $a(e, t, n) {
  const a = xa(e), s = a[t], i = s.call(a);
  if (a !== e && !/* @__PURE__ */ Je(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => Ns(i.next(), n), s !== ao[t] && Object.defineProperties(o, {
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
    i._next = i.next, i.next = () => Ns(i._next(), n);
  }
  return i;
}
function Ns(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const ao = Array.prototype;
function wt(e, t, n, a, s, i) {
  const o = xa(e), r = o !== e && !/* @__PURE__ */ Je(e), l = o[t];
  if (l !== ao[t]) {
    const m = l.apply(e, i);
    return r ? Ze(m) : m;
  }
  let p = n;
  if (o !== e)
    if (r) {
      const m = St(e);
      p = function(x, M) {
        return n.call(this, m(x), M, e);
      };
    } else n.length > 2 && (p = function(m, x) {
      return n.call(this, m, x, e);
    });
  const f = l.call(o, p, a);
  return r && s ? s(f) : f;
}
function Bs(e, t, n, a) {
  const s = xa(e), i = s !== e && !/* @__PURE__ */ Je(e);
  let o = n, r = !1;
  if (s !== e)
    if (i) {
      const p = St(e);
      r = a.length === 0, o = function(f, m, x) {
        return r && (r = !1, f = p(f)), n.call(this, f, p(m), x, e);
      };
    } else n.length > 3 && (o = function(p, f, m) {
      return n.call(this, p, f, m, e);
    });
  const l = s[t](o, ...a);
  return r ? St(e)(l) : l;
}
function La(e, t, n) {
  const a = /* @__PURE__ */ fe(e);
  Pe(a, "iterate", cn);
  const s = a[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ bs(n[0]) ? (n[0] = /* @__PURE__ */ fe(n[0]), a[t](...n)) : s;
}
function pn(e, t, n = []) {
  xt(), ds();
  const a = (/* @__PURE__ */ fe(e))[t].apply(e, n);
  return us(), yt(), a;
}
const Nr = /* @__PURE__ */ os("__proto__,__v_isRef,__isVue"), so = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(vt)
);
function Br(e) {
  vt(e) || (e = String(e));
  const t = /* @__PURE__ */ fe(this);
  return Pe(t, "has", e), t.hasOwnProperty(e);
}
class io {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, a) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return a === (s ? i ? Gr : co : i ? lo : ro).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(a) ? t : void 0;
    const o = G(t);
    if (!s) {
      let l;
      if (o && (l = zr[n]))
        return l;
      if (n === "hasOwnProperty")
        return Br;
    }
    const r = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ Ne(t) ? t : a
    );
    if ((vt(n) ? so.has(n) : Nr(n)) || (s || Pe(t, "get", n), i))
      return r;
    if (/* @__PURE__ */ Ne(r)) {
      const l = o && ls(n) ? r : r.value;
      return s && me(l) ? /* @__PURE__ */ Wa(l) : l;
    }
    return me(r) ? s ? /* @__PURE__ */ Wa(r) : /* @__PURE__ */ ya(r) : r;
  }
}
class oo extends io {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, a, s) {
    let i = t[n];
    const o = G(t) && ls(n);
    if (!this._isShallow) {
      const p = /* @__PURE__ */ rt(i);
      if (!/* @__PURE__ */ Je(a) && !/* @__PURE__ */ rt(a) && (i = /* @__PURE__ */ fe(i), a = /* @__PURE__ */ fe(a)), !o && /* @__PURE__ */ Ne(i) && !/* @__PURE__ */ Ne(a))
        return p || (i.value = a), !0;
    }
    const r = o ? Number(n) < t.length : ge(t, n), l = Reflect.set(
      t,
      n,
      a,
      /* @__PURE__ */ Ne(t) ? t : s
    );
    return t === /* @__PURE__ */ fe(s) && l && (r ? gt(a, i) && It(t, "set", n, a) : It(t, "add", n, a)), l;
  }
  deleteProperty(t, n) {
    const a = ge(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && a && It(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const a = Reflect.has(t, n);
    return (!vt(n) || !so.has(n)) && Pe(t, "has", n), a;
  }
  ownKeys(t) {
    return Pe(
      t,
      "iterate",
      G(t) ? "length" : Jt
    ), Reflect.ownKeys(t);
  }
}
class jr extends io {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Dr = /* @__PURE__ */ new oo(), Rr = /* @__PURE__ */ new jr(), Fr = /* @__PURE__ */ new oo(!0);
const Ga = (e) => e, Un = (e) => Reflect.getPrototypeOf(e);
function Ur(e, t, n) {
  return function(...a) {
    const s = this.__v_raw, i = /* @__PURE__ */ fe(s), o = Bt(i), r = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, p = s[e](...a), f = n ? Ga : t ? Rt : Ze;
    return !t && Pe(
      i,
      "iterate",
      l ? qa : Jt
    ), Se(
      // inheriting all iterator properties
      Object.create(p),
      {
        // iterator protocol
        next() {
          const { value: m, done: x } = p.next();
          return x ? { value: m, done: x } : {
            value: r ? [f(m[0]), f(m[1])] : f(m),
            done: x
          };
        }
      }
    );
  };
}
function Vn(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Vr(e, t) {
  const n = {
    get(s) {
      const i = this.__v_raw, o = /* @__PURE__ */ fe(i), r = /* @__PURE__ */ fe(s);
      e || (gt(s, r) && Pe(o, "get", s), Pe(o, "get", r));
      const { has: l } = Un(o), p = t ? Ga : e ? Rt : Ze;
      if (l.call(o, s))
        return p(i.get(s));
      if (l.call(o, r))
        return p(i.get(r));
      i !== o && i.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && Pe(/* @__PURE__ */ fe(s), "iterate", Jt), s.size;
    },
    has(s) {
      const i = this.__v_raw, o = /* @__PURE__ */ fe(i), r = /* @__PURE__ */ fe(s);
      return e || (gt(s, r) && Pe(o, "has", s), Pe(o, "has", r)), s === r ? i.has(s) : i.has(s) || i.has(r);
    },
    forEach(s, i) {
      const o = this, r = o.__v_raw, l = /* @__PURE__ */ fe(r), p = t ? Ga : e ? Rt : Ze;
      return !e && Pe(l, "iterate", Jt), r.forEach((f, m) => s.call(i, p(f), p(m), o));
    }
  };
  return Se(
    n,
    e ? {
      add: Vn("add"),
      set: Vn("set"),
      delete: Vn("delete"),
      clear: Vn("clear")
    } : {
      add(s) {
        const i = /* @__PURE__ */ fe(this), o = Un(i), r = /* @__PURE__ */ fe(s), l = !t && !/* @__PURE__ */ Je(s) && !/* @__PURE__ */ rt(s) ? r : s;
        return o.has.call(i, l) || gt(s, l) && o.has.call(i, s) || gt(r, l) && o.has.call(i, r) || (i.add(l), It(i, "add", l, l)), this;
      },
      set(s, i) {
        !t && !/* @__PURE__ */ Je(i) && !/* @__PURE__ */ rt(i) && (i = /* @__PURE__ */ fe(i));
        const o = /* @__PURE__ */ fe(this), { has: r, get: l } = Un(o);
        let p = r.call(o, s);
        p || (s = /* @__PURE__ */ fe(s), p = r.call(o, s));
        const f = l.call(o, s);
        return o.set(s, i), p ? gt(i, f) && It(o, "set", s, i) : It(o, "add", s, i), this;
      },
      delete(s) {
        const i = /* @__PURE__ */ fe(this), { has: o, get: r } = Un(i);
        let l = o.call(i, s);
        l || (s = /* @__PURE__ */ fe(s), l = o.call(i, s)), r && r.call(i, s);
        const p = i.delete(s);
        return l && It(i, "delete", s, void 0), p;
      },
      clear() {
        const s = /* @__PURE__ */ fe(this), i = s.size !== 0, o = s.clear();
        return i && It(
          s,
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
  ].forEach((s) => {
    n[s] = Ur(s, e, t);
  }), n;
}
function gs(e, t) {
  const n = Vr(e, t);
  return (a, s, i) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? a : Reflect.get(
    ge(n, s) && s in a ? n : a,
    s,
    i
  );
}
const Hr = {
  get: /* @__PURE__ */ gs(!1, !1)
}, Kr = {
  get: /* @__PURE__ */ gs(!1, !0)
}, qr = {
  get: /* @__PURE__ */ gs(!0, !1)
};
const ro = /* @__PURE__ */ new WeakMap(), lo = /* @__PURE__ */ new WeakMap(), co = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ new WeakMap();
function Wr(e) {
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
function ya(e) {
  return /* @__PURE__ */ rt(e) ? e : hs(
    e,
    !1,
    Dr,
    Hr,
    ro
  );
}
// @__NO_SIDE_EFFECTS__
function Xr(e) {
  return hs(
    e,
    !1,
    Fr,
    Kr,
    lo
  );
}
// @__NO_SIDE_EFFECTS__
function Wa(e) {
  return hs(
    e,
    !0,
    Rr,
    qr,
    co
  );
}
function hs(e, t, n, a, s) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = s.get(e);
  if (i)
    return i;
  const o = Wr(vr(e));
  if (o === 0)
    return e;
  const r = new Proxy(
    e,
    o === 2 ? a : n
  );
  return s.set(e, r), r;
}
// @__NO_SIDE_EFFECTS__
function Et(e) {
  return /* @__PURE__ */ rt(e) ? /* @__PURE__ */ Et(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function rt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Je(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function bs(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function fe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ fe(t) : e;
}
function Yr(e) {
  return !ge(e, "__v_skip") && Object.isExtensible(e) && Vi(e, "__v_skip", !0), e;
}
const Ze = (e) => me(e) ? /* @__PURE__ */ ya(e) : e, Rt = (e) => me(e) ? /* @__PURE__ */ Wa(e) : e;
// @__NO_SIDE_EFFECTS__
function Ne(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function te(e) {
  return Jr(e, !1);
}
function Jr(e, t) {
  return /* @__PURE__ */ Ne(e) ? e : new Zr(e, t);
}
class Zr {
  constructor(t, n) {
    this.dep = new fs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ fe(t), this._value = n ? t : Ze(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, a = this.__v_isShallow || /* @__PURE__ */ Je(t) || /* @__PURE__ */ rt(t);
    t = a ? t : /* @__PURE__ */ fe(t), gt(t, n) && (this._rawValue = t, this._value = a ? t : Ze(t), this.dep.trigger());
  }
}
function N(e) {
  return /* @__PURE__ */ Ne(e) ? e.value : e;
}
const Qr = {
  get: (e, t, n) => t === "__v_raw" ? e : N(Reflect.get(e, t, n)),
  set: (e, t, n, a) => {
    const s = e[t];
    return /* @__PURE__ */ Ne(s) && !/* @__PURE__ */ Ne(n) ? (s.value = n, !0) : Reflect.set(e, t, n, a);
  }
};
function uo(e) {
  return /* @__PURE__ */ Et(e) ? e : new Proxy(e, Qr);
}
class el {
  constructor(t, n, a) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new fs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Tn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = a;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ke !== this)
      return Ji(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return eo(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function tl(e, t, n = !1) {
  let a, s;
  return se(e) ? a = e : (a = e.get, s = e.set), new el(a, s, n);
}
const Hn = {}, ea = /* @__PURE__ */ new WeakMap();
let Gt;
function nl(e, t = !1, n = Gt) {
  if (n) {
    let a = ea.get(n);
    a || ea.set(n, a = []), a.push(e);
  }
}
function al(e, t, n = ye) {
  const { immediate: a, deep: s, once: i, scheduler: o, augmentJob: r, call: l, onStop: p } = n, f = (H) => s ? H : /* @__PURE__ */ Je(H) || s === !1 || s === 0 ? ut(H, 1) : ut(H);
  let m, x, M, E, C = !1, h = !1;
  if (/* @__PURE__ */ Ne(e) ? (x = () => e.value, C = /* @__PURE__ */ Je(e)) : /* @__PURE__ */ Et(e) ? (x = () => f(e), C = !0) : G(e) ? (h = !0, C = e.some((H) => /* @__PURE__ */ Et(H) || /* @__PURE__ */ Je(H)), x = () => e.map((H) => {
    if (/* @__PURE__ */ Ne(H))
      return H.value;
    if (/* @__PURE__ */ Et(H))
      return f(H);
    if (se(H))
      return l ? l(H, 2) : H();
  })) : se(e) ? t ? x = l ? () => l(e, 2) : e : x = () => {
    if (M) {
      xt();
      try {
        M();
      } finally {
        yt();
      }
    }
    const H = Gt;
    Gt = m;
    try {
      return l ? l(e, 3, [E]) : e(E);
    } finally {
      Gt = H;
    }
  } : x = mt, t && s) {
    const H = x, Z = s === !0 ? 1 / 0 : s;
    x = () => ut(H(), h ? Z + 1 : Z);
  }
  const j = Wi(), F = () => {
    m.stop(), j && j.active && rs(j.effects, m);
  };
  let D = !1;
  if (i && t) {
    const H = t;
    t = (...Z) => {
      D = !0;
      try {
        return H(...Z);
      } finally {
        F();
      }
    };
  }
  let ne = h ? new Array(e.length).fill(Hn) : Hn;
  const re = (H) => {
    if (!(D || !(m.flags & 1) || !m.dirty && !H))
      if (t) {
        const Z = m.run();
        if (H || s || C || (h ? Z.some((K, q) => gt(K, ne[q])) : gt(Z, ne))) {
          const K = Gt;
          xt();
          try {
            M && M(), Gt = m;
            const q = [
              Z,
              // pass undefined as the old value when it's changed for the first time
              ne === Hn ? void 0 : h && ne[0] === Hn ? [] : ne,
              E
            ];
            ne = Z, l ? l(t, 3, q) : (
              // @ts-expect-error
              t(...q)
            );
          } finally {
            Gt = K, yt();
          }
        }
      } else
        m.run();
  };
  return r && r(re), m = new Xi(x), m.scheduler = o ? () => o(re, !1) : re, E = (H) => nl(H, !1, m), M = m.onStop = () => {
    const H = ea.get(m);
    if (H) {
      if (l)
        l(H, 4);
      else
        for (const Z of H) Z();
      ea.delete(m);
    }
  }, p && (m.onStop = () => {
    M(), p();
  }), t ? a ? re(!0) : ne = m.run() : o ? o(re.bind(null, !0), !0) : m.run(), F.pause = m.pause.bind(m), F.resume = m.resume.bind(m), F.stop = F, F;
}
function ut(e, t = 1 / 0, n) {
  if (t <= 0 || !me(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ Ne(e))
    ut(e.value, t, n);
  else if (G(e))
    if (/* @__PURE__ */ Et(e) && !/* @__PURE__ */ rt(e) && !/* @__PURE__ */ Je(e)) {
      const a = /* @__PURE__ */ fe(e);
      Pe(a, "iterate", cn);
      for (let s = 0; s < a.length; s++) {
        const i = a[s];
        ut(/* @__PURE__ */ Ne(i) ? i : Ze(i), t, n);
      }
    } else
      for (let a = 0; a < e.length; a++)
        ut(e[a], t, n);
  else if (At(e) || Bt(e))
    e.forEach((a) => {
      ut(a, t, n);
    });
  else if (Fi(e)) {
    for (const s in e)
      ut(e[s], t, n);
    const a = /* @__PURE__ */ fe(e);
    for (const s of Object.getOwnPropertySymbols(a))
      Object.prototype.propertyIsEnumerable.call(a, s) && ut(e[s], t, n);
  }
  return e;
}
function jn(e, t, n, a) {
  try {
    return a ? e(...a) : e();
  } catch (s) {
    ka(s, t, n);
  }
}
function at(e, t, n, a) {
  if (se(e)) {
    const s = jn(e, t, n, a);
    return s && Di(s) && s.catch((i) => {
      ka(i, t, n, void 0, !0);
    }), s;
  }
  if (G(e)) {
    const s = [];
    for (let i = 0; i < e.length; i++)
      s.push(at(e[i], t, n, a));
    return s;
  }
}
function ka(e, t, n, a = !0, s = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || ye;
  if (t) {
    let l = t.parent;
    const p = t.proxy, f = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const m = l.ec;
      if (m && !l.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || l.scope.active)) {
        for (let x = 0; x < m.length; x++)
          if (m[x](e, p, f) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      xt(), jn(o, null, 10, [
        e,
        p,
        f
      ]), yt();
      return;
    }
  }
  sl(e, n, i, a, r);
}
function sl(e, t, n, a = !0, s = !1) {
  if (s)
    throw e;
  console.error(e);
}
const Fe = [];
let st = -1;
const pt = [];
let Pt = null, rn = 0;
const po = /* @__PURE__ */ Promise.resolve();
let ta = null;
function fo(e) {
  const t = ta || po;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function il(e) {
  let t = st + 1, n = Fe.length;
  for (; t < n; ) {
    const a = t + n >>> 1, s = Fe[a], i = In(s);
    i < e || i === e && s.flags & 2 ? t = a + 1 : n = a;
  }
  return t;
}
function wa(e) {
  if (!(e.flags & 1)) {
    const t = In(e), n = Fe[Fe.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= In(n) ? Fe.push(e) : Fe.splice(il(t), 0, e), e.flags |= 1, go();
  }
}
function go() {
  ta || (ta = po.then(mo));
}
function ol(e) {
  if (!G(e))
    Pt && e.id === -1 ? Pt.splice(rn + 1, 0, e) : e.flags & 1 || (pt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      pt.push(e[t]);
  go();
}
function ho(e, t, n, a = st + 1) {
  for (; a < Fe.length; a++) {
    const s = Fe[a];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t))
        continue;
      Fe.splice(a, 1), a = e ? a - 1 : st, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function bo(e, t, n = 0) {
  if (pt.length) {
    let a = pt, s = 0;
    if (t) {
      a = [];
      for (let o = 0; o < pt.length; o++) {
        const r = pt[o];
        (r.i !== void 0 ? !r.i || r.i.uid < n : t.has(r)) ? pt[s++] = r : a.push(r);
      }
    }
    const i = [...new Set(a)].sort((o, r) => In(o) - In(r));
    if (pt.length = s, Pt) {
      for (let o = 0; o < i.length; o++)
        Pt.push(i[o]);
      return;
    }
    for (Pt = i, rn = 0; rn < Pt.length; rn++) {
      const o = Pt[rn];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Pt = null, rn = 0;
  }
}
let Pa = !1;
function rl(e, t) {
  if (Pa) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(pt);
  e(), Pa = !0;
  try {
    ho(void 0, t), bo(void 0, n, t);
  } finally {
    Pa = !1;
  }
}
const In = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function mo(e) {
  try {
    for (st = 0; st < Fe.length; st++) {
      const t = Fe[st];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), jn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; st < Fe.length; st++) {
      const t = Fe[st];
      t && (t.flags &= -2);
    }
    st = -1, Fe.length = 0, bo(), ta = null, (Fe.length || pt.length) && mo();
  }
}
let nt = null, vo = null;
function na(e) {
  const t = nt;
  return nt = e, vo = e && e.type.__scopeId || null, t;
}
function Xa(e, t = nt, n) {
  if (!t || e._n)
    return e;
  const a = (...s) => {
    a._d && oa(-1);
    const i = na(t), o = Qt.length;
    let r;
    try {
      r = e(...s);
    } finally {
      for (let l = Qt.length; l > o; l--) Ho();
      na(i), a._d && oa(1);
    }
    return r;
  };
  return a._n = !0, a._c = !0, a._d = !0, a;
}
function Le(e, t) {
  if (nt === null)
    return e;
  const n = Ia(nt), a = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [i, o, r, l = ye] = t[s];
    i && (se(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && ut(o), a.push({
      dir: i,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: r,
      modifiers: l
    }));
  }
  return e;
}
function Vt(e, t, n, a) {
  let s = e;
  if (a === "beforeMount")
    e._mount = e;
  else if (a === "beforeUpdate") {
    const r = t && t._mount;
    r && (r._latest = e, e._mount = r);
  } else if (a === "mounted") {
    const r = e._latest;
    e._mount = e._latest = void 0, r && (s = r, r._mount = void 0);
  }
  const i = s.dirs, o = t && t.dirs;
  for (let r = 0; r < i.length; r++) {
    let l = i[r];
    o ? l.oldValue = o[r].value : a === "mounted" && l.oldValue !== void 0 && (l = Se({}, l, { oldValue: void 0 }));
    let p = l.dir[a];
    p && (xt(), at(p, n, 8, [
      e.el,
      l,
      s,
      t
    ]), yt());
  }
}
function ll(e, t) {
  if (Ue) {
    let n = Ue.provides;
    const a = Ue.parent && Ue.parent.provides;
    a === n && (n = Ue.provides = Object.create(a)), n[e] = t;
  }
}
function Yn(e, t, n = !1) {
  const a = Wo();
  if (a || ln) {
    let s = ln ? ln._context.provides : a ? a.parent == null || a.ce ? a.vnode.appContext && a.vnode.appContext.provides : a.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && se(t) ? t.call(a && a.proxy) : t;
  }
}
const cl = /* @__PURE__ */ Symbol.for("v-scx"), dl = () => Yn(cl);
function Xe(e, t, n) {
  return xo(e, t, n);
}
function xo(e, t, n = ye) {
  const { immediate: a, deep: s, flush: i, once: o } = n, r = Se({}, n), l = t && a || !t && i !== "post";
  let p;
  if (Ln) {
    if (i === "sync") {
      const E = dl();
      p = E.__watcherHandles || (E.__watcherHandles = []);
    } else if (!l) {
      const E = () => {
      };
      return E.stop = mt, E.resume = mt, E.pause = mt, E;
    }
  }
  let f = Ue, m;
  if (f && Wi() !== f.scope)
    if (f.scope.active) {
      const E = f.scope.run(() => new Gi());
      E.run(
        () => Or(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              f = null, m && (m.i = null);
            })
          )
        )
      ), r.onStop = () => E.stop();
    } else
      f = null;
  r.call = (E, C, h) => at(E, f, C, h);
  let x = !1;
  i === "post" ? r.scheduler = (E) => {
    E.i = f, Re(E, f && f.suspense);
  } : i !== "sync" && (x = !0, r.scheduler = (E, C) => {
    C ? E() : wa(E);
  }), r.augmentJob = (E) => {
    m = E, t && (E.flags |= 4), x && (E.flags |= 2, f && (E.id = f.uid, E.i = f));
  };
  const M = al(e, t, r);
  return Ln && (p ? p.push(M) : l && M()), M;
}
function ul(e, t, n) {
  const a = this.proxy, s = Ce(e) ? e.includes(".") ? yo(a, e) : () => a[e] : e.bind(a, a);
  let i;
  se(t) ? i = t : (i = t.handler, n = t);
  const o = Rn(this), r = xo(s, i.bind(a), n);
  return o(), r;
}
function yo(e, t) {
  const n = t.split(".");
  return () => {
    let a = e;
    for (let s = 0; s < n.length && a; s++)
      a = a[n[s]];
    return a;
  };
}
const pl = /* @__PURE__ */ Symbol("_vte"), Ca = (e) => e.__isTeleport, We = /* @__PURE__ */ Symbol("_leaveCb"), fn = /* @__PURE__ */ Symbol("_enterCb");
function fl() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return ms(() => {
    e.isMounted = !0;
  }), vs(() => {
    e.isUnmounting = !0;
  }), e;
}
const Qe = [Function, Array], ko = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Qe,
  onEnter: Qe,
  onAfterEnter: Qe,
  onEnterCancelled: Qe,
  // leave
  onBeforeLeave: Qe,
  onLeave: Qe,
  onAfterLeave: Qe,
  onLeaveCancelled: Qe,
  // appear
  onBeforeAppear: Qe,
  onAppear: Qe,
  onAfterAppear: Qe,
  onAppearCancelled: Qe
}, gl = {
  name: "BaseTransition",
  props: ko,
  setup(e, { slots: t }) {
    const n = Wo(), a = fl();
    return () => {
      const s = t.default && _o(t.default(), !0), i = s && s.length ? wo(s) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? X() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ fe(e), { mode: r } = o;
      if (a.isLeaving)
        return za(i);
      const l = aa(i);
      if (!l)
        return za(i);
      const p = Ya(
        l,
        o,
        a,
        n
      );
      l.type !== je && Zt(l, p);
      let f = n.subTree && aa(n.subTree);
      if (f && f.type !== je && !Wt(f, l) && En(n.subTree)) {
        let m = Ya(
          f,
          o,
          a,
          n
        );
        if (Zt(f, m), r === "out-in" && l.type !== je)
          return a.isLeaving = !0, m.afterLeave = () => {
            if (a.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const x = () => {
                  n.job.flags & 8 || n.update();
                };
                x.i = n, wa(x);
              } else
                n.update();
            delete m.afterLeave, f = void 0;
          }, za(i);
        r === "in-out" && l.type !== je ? m.delayLeave = (x, M, E) => {
          const C = Co(
            a,
            f
          );
          C[String(f.key)] = f, x[We] = () => {
            M(), x[We] = void 0, delete p.delayedLeave, delete m.delayLeave, f = void 0;
          }, p.delayedLeave = () => {
            E(), delete p.delayedLeave, delete m.delayLeave, f = void 0;
          };
        } : f = void 0;
      } else f && (f = void 0);
      return i;
    };
  }
};
function wo(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== je) {
        t = n;
        break;
      }
  }
  return t;
}
const hl = gl;
function Co(e, t) {
  const { leavingVNodes: n } = e;
  let a = n.get(t.type);
  return a || (a = /* @__PURE__ */ Object.create(null), n.set(t.type, a)), a;
}
function Ya(e, t, n, a) {
  const {
    appear: s,
    mode: i,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: l,
    onAfterEnter: p,
    onEnterCancelled: f,
    onBeforeLeave: m,
    onLeave: x,
    onAfterLeave: M,
    onLeaveCancelled: E,
    onBeforeAppear: C,
    onAppear: h,
    onAfterAppear: j,
    onAppearCancelled: F
  } = t, D = String(e.key), ne = Co(n, e), re = (K, q) => {
    K && at(
      K,
      a,
      9,
      q
    );
  }, H = (K, q) => {
    const R = q[1];
    re(K, q), G(K) ? K.every((oe) => oe.length <= 1) && R() : K.length <= 1 && R();
  }, Z = {
    mode: i,
    persisted: o,
    beforeEnter(K) {
      let q = r;
      if (!n.isMounted)
        if (s)
          q = C || r;
        else
          return;
      K[We] && K[We](
        !0
        /* cancelled */
      );
      const R = ne[D];
      if (R && Wt(e, R)) {
        let oe = R.el[We];
        if (!oe) {
          const O = En(R);
          oe = O && O.el[We];
        }
        oe && oe();
      }
      re(q, [K]);
    },
    enter(K) {
      if (K[We]) {
        Z.delayedLeave && Z.delayedLeave();
        return;
      }
      let q = l, R = p, oe = f;
      if (!n.isMounted)
        if (s)
          q = h || l, R = j || p, oe = F || f;
        else
          return;
      let O = !1;
      K[fn] = (ve) => {
        O || (O = !0, ve ? re(oe, [K]) : re(R, [K]), Z.delayedLeave && Z.delayedLeave(), K[fn] = void 0);
      };
      const ae = K[fn].bind(null, !1);
      q ? H(q, [K, ae]) : ae();
    },
    leave(K, q) {
      const R = String(e.key);
      if (K[fn] && K[fn](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return q();
      re(m, [K]);
      let oe = !1;
      K[We] = (ae) => {
        oe || (oe = !0, q(), ae ? re(E, [K]) : re(M, [K]), K[We] = void 0, ne[R] === e && delete ne[R]);
      };
      const O = K[We].bind(null, !1);
      ne[R] = e, x ? H(x, [K, O]) : O();
    },
    clone(K) {
      const q = Ya(K, t, n, a);
      return q.afterLeave = () => {
        Z.afterLeave && Z.afterLeave();
      }, q.delayLeave = (R, oe, O) => {
        Z.delayLeave ? Z.delayLeave(R, oe, O) : O();
      }, q.delayedLeave = () => {
        Z.delayedLeave && Z.delayedLeave();
      }, q;
    }
  };
  return Z;
}
function za(e) {
  if (_a(e))
    return e = Ft(e), e.children = null, e;
}
function aa(e) {
  if (!_a(e))
    return Ca(e.type) && e.children ? wo(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && se(n.default))
      return n.default();
  }
}
function Zt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Zt(
      Ca(n.type) && aa(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const a = n.isHydrating ? n.pendingBranch : n.activeBranch;
      a && Zt(a, t.clone(a));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === ie && G(e.children)) {
    const n = Oo(e.children, !1);
    n && Zt(n, t);
  }
}
function _o(e, t = !1, n) {
  let a = [], s = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === ie ? (o.patchFlag & 128 && s++, a = a.concat(
      _o(o.children, t, r)
    )) : (t || o.type !== je) && a.push(r != null ? Ft(o, { key: r }) : o);
  }
  if (s > 1)
    for (let i = 0; i < a.length; i++)
      a[i].patchFlag = -2;
  return a;
}
function En(e) {
  if (e.component)
    return En(e.component.subTree);
  if (e.type === ie) {
    const t = G(e.children) && Oo(e.children, !1);
    return t ? En(t) : void 0;
  }
  if (e.type !== je)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Dn(e, t) {
  return se(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Se({ name: e.name }, t, { setup: e })
  ) : e;
}
function So(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function js(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const sa = /* @__PURE__ */ new WeakMap();
function wn(e, t, n, a, s = !1) {
  if (G(e)) {
    e.forEach(
      (C, h) => wn(
        C,
        t && (G(t) ? t[h] : t),
        n,
        a,
        s
      )
    );
    return;
  }
  if (Cn(a) && !s) {
    a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && wn(e, t, n, a.component.subTree);
    return;
  }
  const i = a.shapeFlag & 4 ? Ia(a.component) : a.el, o = s ? null : i, { i: r, r: l } = e, p = t && t.r, f = r.refs === ye ? r.refs = {} : r.refs, m = r.setupState, x = /* @__PURE__ */ fe(m), M = m === ye ? ji : (C) => js(f, C) ? !1 : ge(x, C), E = (C, h) => !(h && js(f, h));
  if (p != null && p !== l) {
    if (Ds(t), Ce(p))
      f[p] = null, M(p) && (m[p] = null);
    else if (/* @__PURE__ */ Ne(p)) {
      const C = t;
      E(p, C.k) && (p.value = null), C.k && (f[C.k] = null);
    }
  }
  if (se(l))
    jn(l, r, 12, [o, f]);
  else {
    const C = Ce(l), h = /* @__PURE__ */ Ne(l);
    if (C || h) {
      const j = () => {
        if (e.f) {
          const F = C ? M(l) ? m[l] : f[l] : E() || !e.k ? l.value : f[e.k];
          if (s)
            G(F) && rs(F, i);
          else if (G(F))
            F.includes(i) || F.push(i);
          else if (C)
            f[l] = [i], M(l) && (m[l] = f[l]);
          else {
            const D = [i];
            E(l, e.k) && (l.value = D), e.k && (f[e.k] = D);
          }
        } else C ? (f[l] = o, M(l) && (m[l] = o)) : h && (E(l, e.k) && (l.value = o), e.k && (f[e.k] = o));
      };
      if (o) {
        const F = () => {
          j(), sa.delete(e);
        };
        F.id = -1, sa.set(e, F), Re(F, n);
      } else
        Ds(e), j();
    }
  }
}
function Ds(e) {
  const t = sa.get(e);
  t && (t.flags |= 8, sa.delete(e));
}
va().requestIdleCallback;
va().cancelIdleCallback;
const Cn = (e) => !!e.type.__asyncLoader, _a = (e) => e.type.__isKeepAlive;
function bl(e, t) {
  To(e, "a", t);
}
function ml(e, t) {
  To(e, "da", t);
}
function To(e, t, n = Ue) {
  const a = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (An(t, a, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      _a(s.parent.vnode) && vl(a, t, n, s), s = s.parent;
  }
}
function vl(e, t, n, a) {
  const s = An(
    t,
    e,
    a,
    !0
    /* prepend */
  ), i = An(
    "um",
    () => rs(a[t], s),
    n
  );
  i.flags = 16;
}
function An(e, t, n = Ue, a = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      xt();
      const r = Rn(n), l = at(t, n, e, o);
      return r(), yt(), l;
    });
    return a ? s.unshift(i) : s.push(i), i;
  }
}
const Ot = (e) => (t, n = Ue) => {
  (!Ln || e === "sp") && An(e, (...a) => t(...a), n);
}, xl = Ot("bm"), ms = Ot("m"), yl = Ot(
  "bu"
), kl = Ot("u"), vs = Ot(
  "bum"
), wl = Ot("um"), Cl = Ot(
  "sp"
), _l = Ot("rtg"), Sl = Ot("rtc");
function Tl(e, t = Ue) {
  An("ec", e, t);
}
const Il = /* @__PURE__ */ Symbol.for("v-ndc");
function Ae(e, t, n, a) {
  let s;
  const i = n, o = G(e);
  if (o || Ce(e)) {
    const r = o && /* @__PURE__ */ Et(e);
    let l = !1, p = !1;
    r && (l = !/* @__PURE__ */ Je(e), p = /* @__PURE__ */ rt(e), e = xa(e)), s = new Array(e.length);
    for (let f = 0, m = e.length; f < m; f++)
      s[f] = t(
        l ? p ? Rt(Ze(e[f])) : Ze(e[f]) : e[f],
        f,
        void 0,
        i
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      s = [];
    else {
      s = new Array(e);
      for (let r = 0; r < e; r++)
        s[r] = t(r + 1, r, void 0, i);
    }
  else if (me(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (r, l) => t(r, l, void 0, i)
      );
    else {
      const r = Object.keys(e);
      s = new Array(r.length);
      for (let l = 0, p = r.length; l < p; l++) {
        const f = r[l];
        s[l] = t(e[f], f, l, i);
      }
    }
  else
    s = [];
  return s;
}
const Ja = (e) => e ? Xo(e) ? Ia(e) : Ja(e.parent) : null, _n = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Se(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Ja(e.parent),
    $root: (e) => Ja(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Eo(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      wa(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = fo.bind(e.proxy)),
    $watch: (e) => ul.bind(e)
  })
), Na = (e, t) => e !== ye && !e.__isScriptSetup && ge(e, t), El = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: a, data: s, props: i, accessCache: o, type: r, appContext: l } = e;
    if (t[0] !== "$") {
      const x = o[t];
      if (x !== void 0)
        switch (x) {
          case 1:
            return a[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (Na(a, t))
          return o[t] = 1, a[t];
        if (s !== ye && ge(s, t))
          return o[t] = 2, s[t];
        if (ge(i, t))
          return o[t] = 3, i[t];
        if (n !== ye && ge(n, t))
          return o[t] = 4, n[t];
        Za && (o[t] = 0);
      }
    }
    const p = _n[t];
    let f, m;
    if (p)
      return t === "$attrs" && Pe(e.attrs, "get", ""), p(e);
    if (
      // css module (injected by vue-loader)
      (f = r.__cssModules) && (f = f[t])
    )
      return f;
    if (n !== ye && ge(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      m = l.config.globalProperties, ge(m, t)
    )
      return m[t];
  },
  set({ _: e }, t, n) {
    const { data: a, setupState: s, ctx: i } = e;
    return Na(s, t) ? (s[t] = n, !0) : a !== ye && ge(a, t) ? (a[t] = n, !0) : ge(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: a, appContext: s, props: i, type: o }
  }, r) {
    let l;
    return !!(n[r] || e !== ye && r[0] !== "$" && ge(e, r) || Na(t, r) || ge(i, r) || ge(a, r) || ge(_n, r) || ge(s.config.globalProperties, r) || (l = o.__cssModules) && l[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ge(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Rs(e) {
  return G(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Za = !0;
function Al(e) {
  const t = Eo(e), n = e.proxy, a = e.ctx;
  Za = !1, t.beforeCreate && Fs(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: i,
    methods: o,
    watch: r,
    provide: l,
    inject: p,
    // lifecycle
    created: f,
    beforeMount: m,
    mounted: x,
    beforeUpdate: M,
    updated: E,
    activated: C,
    deactivated: h,
    beforeDestroy: j,
    beforeUnmount: F,
    destroyed: D,
    unmounted: ne,
    render: re,
    renderTracked: H,
    renderTriggered: Z,
    errorCaptured: K,
    serverPrefetch: q,
    // public API
    expose: R,
    inheritAttrs: oe,
    // assets
    components: O,
    directives: ae,
    filters: ve
  } = t;
  if (p && Ml(p, a, null), o)
    for (const le in o) {
      const ce = o[le];
      se(ce) && (a[le] = ce.bind(n));
    }
  if (s) {
    const le = s.call(n, n);
    me(le) && (e.data = /* @__PURE__ */ ya(le));
  }
  if (Za = !0, i)
    for (const le in i) {
      const ce = i[le], V = se(ce) ? ce.bind(n, n) : se(ce.get) ? ce.get.bind(n, n) : mt, L = !se(ce) && se(ce.set) ? ce.set.bind(n) : mt, Q = J({
        get: V,
        set: L
      });
      Object.defineProperty(a, le, {
        enumerable: !0,
        configurable: !0,
        get: () => Q.value,
        set: (he) => Q.value = he
      });
    }
  if (r)
    for (const le in r)
      Io(r[le], a, n, le);
  if (l) {
    const le = se(l) ? l.call(n) : l;
    Reflect.ownKeys(le).forEach((ce) => {
      ll(ce, le[ce]);
    });
  }
  f && Fs(f, e, "c");
  function pe(le, ce) {
    G(ce) ? ce.forEach((V) => le(V.bind(n))) : ce && le(ce.bind(n));
  }
  if (pe(xl, m), pe(ms, x), pe(yl, M), pe(kl, E), pe(bl, C), pe(ml, h), pe(Tl, K), pe(Sl, H), pe(_l, Z), pe(vs, F), pe(wl, ne), pe(Cl, q), G(R))
    if (R.length) {
      const le = e.exposed || (e.exposed = {});
      R.forEach((ce) => {
        Object.defineProperty(le, ce, {
          get: () => n[ce],
          set: (V) => n[ce] = V,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  re && e.render === mt && (e.render = re), oe != null && (e.inheritAttrs = oe), O && (e.components = O), ae && (e.directives = ae), q && So(e);
}
function Ml(e, t, n = mt) {
  G(e) && (e = Qa(e));
  for (const a in e) {
    const s = e[a];
    let i;
    me(s) ? "default" in s ? i = Yn(
      s.from || a,
      s.default,
      !0
    ) : i = Yn(s.from || a) : i = Yn(s), /* @__PURE__ */ Ne(i) ? Object.defineProperty(t, a, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[a] = i;
  }
}
function Fs(e, t, n) {
  at(
    G(e) ? e.map((a) => a.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Io(e, t, n, a) {
  let s = a.includes(".") ? yo(n, a) : () => n[a];
  if (Ce(e)) {
    const i = t[e];
    se(i) && Xe(s, i);
  } else if (se(e))
    Xe(s, e.bind(n));
  else if (me(e))
    if (G(e))
      e.forEach((i) => Io(i, t, n, a));
    else {
      const i = se(e.handler) ? e.handler.bind(n) : t[e.handler];
      se(i) && Xe(s, i, e);
    }
}
function Eo(e) {
  const t = e.type, { mixins: n, extends: a } = t, {
    mixins: s,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let l;
  return r ? l = r : !s.length && !n && !a ? l = t : (l = {}, s.length && s.forEach(
    (p) => ia(l, p, o, !0)
  ), ia(l, t, o)), me(t) && i.set(t, l), l;
}
function ia(e, t, n, a = !1) {
  const { mixins: s, extends: i } = t;
  i && ia(e, i, n, !0), s && s.forEach(
    (o) => ia(e, o, n, !0)
  );
  for (const o in t)
    if (!(a && o === "expose")) {
      const r = Ol[o] || n && n[o];
      e[o] = r ? r(e[o], t[o]) : t[o];
    }
  return e;
}
const Ol = {
  data: Us,
  props: Vs,
  emits: Vs,
  // objects
  methods: mn,
  computed: mn,
  // lifecycle
  beforeCreate: De,
  created: De,
  beforeMount: De,
  mounted: De,
  beforeUpdate: De,
  updated: De,
  beforeDestroy: De,
  beforeUnmount: De,
  destroyed: De,
  unmounted: De,
  activated: De,
  deactivated: De,
  errorCaptured: De,
  serverPrefetch: De,
  // assets
  components: mn,
  directives: mn,
  // watch
  watch: Ll,
  // provide / inject
  provide: Us,
  inject: $l
};
function Us(e, t) {
  return t ? e ? function() {
    return Se(
      se(e) ? e.call(this, this) : e,
      se(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function $l(e, t) {
  return mn(Qa(e), Qa(t));
}
function Qa(e) {
  if (G(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function De(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function mn(e, t) {
  return e ? Se(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Vs(e, t) {
  return e ? G(e) && G(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Se(
    /* @__PURE__ */ Object.create(null),
    Rs(e),
    Rs(t ?? {})
  ) : t;
}
function Ll(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Se(/* @__PURE__ */ Object.create(null), e);
  for (const a in t)
    n[a] = De(e[a], t[a]);
  return n;
}
function Ao() {
  return {
    app: null,
    config: {
      isNativeTag: ji,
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
let Pl = 0;
function zl(e, t) {
  return function(a, s = null) {
    se(a) || (a = Se({}, a)), s != null && !me(s) && (s = null);
    const i = Ao(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let l = !1;
    const p = i.app = {
      _uid: Pl++,
      _component: a,
      _props: s,
      _container: null,
      _context: i,
      _instance: null,
      version: gc,
      get config() {
        return i.config;
      },
      set config(f) {
      },
      use(f, ...m) {
        return o.has(f) || (f && se(f.install) ? (o.add(f), f.install(p, ...m)) : se(f) && (o.add(f), f(p, ...m))), p;
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), p;
      },
      component(f, m) {
        return m ? (i.components[f] = m, p) : i.components[f];
      },
      directive(f, m) {
        return m ? (i.directives[f] = m, p) : i.directives[f];
      },
      mount(f, m, x) {
        if (!l) {
          const M = p._ceVNode || B(a, s);
          return M.appContext = i, x === !0 ? x = "svg" : x === !1 && (x = void 0), e(M, f, x), l = !0, p._container = f, f.__vue_app__ = p, Ia(M.component);
        }
      },
      onUnmount(f) {
        r.push(f);
      },
      unmount() {
        l && (at(
          r,
          p._instance,
          16
        ), e(null, p._container), delete p._container.__vue_app__);
      },
      provide(f, m) {
        return i.provides[f] = m, p;
      },
      runWithContext(f) {
        const m = ln;
        ln = p;
        try {
          return f();
        } finally {
          ln = m;
        }
      }
    };
    return p;
  };
}
let ln = null;
const Nl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${it(t)}Modifiers`] || e[`${Ut(t)}Modifiers`];
function Bl(e, t, ...n) {
  if (e.isUnmounted) return;
  const a = e.vnode.props || ye;
  let s = n;
  const i = t.startsWith("update:"), o = i && Nl(a, t.slice(7));
  o && (o.trim && (s = n.map((f) => Ce(f) ? f.trim() : f)), o.number && (s = s.map(Bn)));
  let r, l = a[r = Aa(t)] || // also try camelCase event handler (#2249)
  a[r = Aa(it(t))];
  !l && i && (l = a[r = Aa(Ut(t))]), l && at(
    l,
    e,
    6,
    s
  );
  const p = a[r + "Once"];
  if (p) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, at(
      p,
      e,
      6,
      s
    );
  }
}
const jl = /* @__PURE__ */ new WeakMap();
function Mo(e, t, n = !1) {
  const a = n ? jl : t.emitsCache, s = a.get(e);
  if (s !== void 0)
    return s;
  const i = e.emits;
  let o = {}, r = !1;
  if (!se(e)) {
    const l = (p) => {
      const f = Mo(p, t, !0);
      f && (r = !0, Se(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !i && !r ? (me(e) && a.set(e, null), null) : (G(i) ? i.forEach((l) => o[l] = null) : Se(o, i), me(e) && a.set(e, o), o);
}
function Sa(e, t) {
  return !e || !ha(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ge(e, t[0].toLowerCase() + t.slice(1)) || ge(e, Ut(t)) || ge(e, t));
}
function Hs(e) {
  const {
    type: t,
    vnode: n,
    proxy: a,
    withProxy: s,
    propsOptions: [i],
    slots: o,
    attrs: r,
    emit: l,
    render: p,
    renderCache: f,
    props: m,
    data: x,
    setupState: M,
    ctx: E,
    inheritAttrs: C
  } = e, h = na(e);
  let j, F;
  try {
    if (n.shapeFlag & 4) {
      const ne = s || a, re = ne;
      j = ft(
        p.call(
          re,
          ne,
          f,
          m,
          M,
          x,
          E
        )
      ), F = r;
    } else {
      const ne = t;
      j = ft(
        ne.length > 1 ? ne(
          m,
          { attrs: r, slots: o, emit: l }
        ) : ne(
          m,
          null
        )
      ), F = t.props ? r : Dl(r);
    }
  } catch (ne) {
    Qt.length = 0, ka(ne, e, 1), j = B(je);
  }
  let D = j;
  if (F && C !== !1) {
    const ne = Object.keys(F), { shapeFlag: re } = D;
    ne.length && re & 7 && (i && ne.some(ba) && (F = Rl(
      F,
      i
    )), D = Ft(D, F, !1, !0));
  }
  if (n.dirs && (D = Ft(D, null, !1, !0), D.dirs = D.dirs ? D.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const ne = Ca(D.type) && aa(D) || D;
    Zt(ne, n.transition);
  }
  return j = D, na(h), j;
}
function Oo(e, t = !0) {
  let n;
  for (let a = 0; a < e.length; a++) {
    const s = e[a];
    if (On(s)) {
      if (s.type !== je || s.children === "v-if") {
        if (n)
          return;
        n = s;
      }
    } else
      return;
  }
  return n;
}
const Dl = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || ha(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Rl = (e, t) => {
  const n = {};
  for (const a in e)
    (!ba(a) || !(a.slice(9) in t)) && (n[a] = e[a]);
  return n;
};
function Fl(e, t, n) {
  const { props: a, children: s, component: i } = e, { props: o, children: r, patchFlag: l } = t, p = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return a ? Ks(a, o, p) : !!o;
    if (l & 8) {
      const f = t.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        const x = f[m];
        if ($o(o, a, x) && !Sa(p, x))
          return !0;
      }
    }
  } else
    return (s || r) && (!r || !r.$stable) ? !0 : a === o ? !1 : a ? o ? Ks(a, o, p) : !0 : !!o;
  return !1;
}
function Ks(e, t, n) {
  const a = Object.keys(t);
  if (a.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < a.length; s++) {
    const i = a[s];
    if (!ge(e, i) || $o(t, e, i) && !Sa(n, i))
      return !0;
  }
  return !1;
}
function $o(e, t, n) {
  const a = e[n], s = t[n];
  return n === "style" && me(a) && me(s) ? !Mt(a, s) : a !== s;
}
function Ul({ vnode: e, parent: t, suspense: n }, a) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = a, e = s), s === e)
      (e = t.vnode).el = a, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = a);
}
const Lo = {}, Po = () => Object.create(Lo), zo = (e) => Object.getPrototypeOf(e) === Lo;
function Vl(e, t, n, a = !1) {
  const s = {}, i = Po();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), No(e, t, s, i);
  for (const o in e.propsOptions[0])
    o in s || (s[o] = void 0);
  n ? e.props = a ? s : /* @__PURE__ */ Xr(s) : e.type.props ? e.props = s : e.props = i, e.attrs = i;
}
function Hl(e, t, n, a) {
  const {
    props: s,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ fe(s), [l] = e.propsOptions;
  let p = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (a || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let m = 0; m < f.length; m++) {
        let x = f[m];
        if (Sa(e.emitsOptions, x))
          continue;
        const M = t[x];
        if (l)
          if (ge(i, x))
            M !== i[x] && (i[x] = M, p = !0);
          else {
            const E = it(x);
            s[E] = es(
              l,
              r,
              E,
              M,
              e,
              !1
            );
          }
        else
          M !== i[x] && (i[x] = M, p = !0);
      }
    }
  } else {
    No(e, t, s, i) && (p = !0);
    let f;
    for (const m in r)
      (!t || // for camelCase
      !ge(t, m) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Ut(m)) === m || !ge(t, f))) && (l ? n && // for camelCase
      (n[m] !== void 0 || // for kebab-case
      n[f] !== void 0) && (s[m] = es(
        l,
        r,
        m,
        void 0,
        e,
        !0
      )) : delete s[m]);
    if (i !== r)
      for (const m in i)
        (!t || !ge(t, m)) && (delete i[m], p = !0);
  }
  p && It(e.attrs, "set", "");
}
function No(e, t, n, a) {
  const [s, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let l in t) {
      if (xn(l))
        continue;
      const p = t[l];
      let f;
      s && ge(s, f = it(l)) ? !i || !i.includes(f) ? n[f] = p : (r || (r = {}))[f] = p : Sa(e.emitsOptions, l) || (!(l in a) || p !== a[l]) && (a[l] = p, o = !0);
    }
  if (i) {
    const l = /* @__PURE__ */ fe(n), p = r || ye;
    for (let f = 0; f < i.length; f++) {
      const m = i[f];
      n[m] = es(
        s,
        l,
        m,
        p[m],
        e,
        !ge(p, m)
      );
    }
  }
  return o;
}
function es(e, t, n, a, s, i) {
  const o = e[n];
  if (o != null) {
    const r = ge(o, "default");
    if (r && a === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && se(l)) {
        const { propsDefaults: p } = s;
        if (n in p)
          a = p[n];
        else {
          const f = Rn(s);
          a = p[n] = l.call(
            null,
            t
          ), f();
        }
      } else
        a = l;
      s.ce && s.ce._setProp(n, a);
    }
    o[
      0
      /* shouldCast */
    ] && (i && !r ? a = !1 : o[
      1
      /* shouldCastTrue */
    ] && (a === "" || a === Ut(n)) && (a = !0));
  }
  return a;
}
const Kl = /* @__PURE__ */ new WeakMap();
function Bo(e, t, n = !1) {
  const a = n ? Kl : t.propsCache, s = a.get(e);
  if (s)
    return s;
  const i = e.props, o = {}, r = [];
  let l = !1;
  if (!se(e)) {
    const f = (m) => {
      l = !0;
      const [x, M] = Bo(m, t, !0);
      Se(o, x), M && r.push(...M);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!i && !l)
    return me(e) && a.set(e, Xt), Xt;
  if (G(i))
    for (let f = 0; f < i.length; f++) {
      const m = it(i[f]);
      qs(m) && (o[m] = ye);
    }
  else if (i)
    for (const f in i) {
      const m = it(f);
      if (qs(m)) {
        const x = i[f], M = o[m] = G(x) || se(x) ? { type: x } : Se({}, x), E = M.type;
        let C = !1, h = !0;
        if (G(E))
          for (let j = 0; j < E.length; ++j) {
            const F = E[j], D = se(F) && F.name;
            if (D === "Boolean") {
              C = !0;
              break;
            } else D === "String" && (h = !1);
          }
        else
          C = se(E) && E.name === "Boolean";
        M[
          0
          /* shouldCast */
        ] = C, M[
          1
          /* shouldCastTrue */
        ] = h, (C || ge(M, "default")) && r.push(m);
      }
    }
  const p = [o, r];
  return me(e) && a.set(e, p), p;
}
function qs(e) {
  return e[0] !== "$" && !xn(e);
}
const xs = (e) => e === "_" || e === "_ctx" || e === "$stable", ys = (e) => G(e) ? e.map(ft) : [ft(e)], ql = (e, t, n) => {
  if (t._n)
    return t;
  const a = Xa((...s) => ys(t(...s)), n);
  return a._c = !1, a;
}, jo = (e, t, n) => {
  const a = e._ctx;
  for (const s in e) {
    if (xs(s)) continue;
    const i = e[s];
    if (se(i))
      t[s] = ql(s, i, a);
    else if (i != null) {
      const o = ys(i);
      t[s] = () => o;
    }
  }
}, Do = (e, t) => {
  const n = ys(t);
  e.slots.default = () => n;
}, Ro = (e, t, n) => {
  for (const a in t)
    (n || !xs(a)) && (e[a] = t[a]);
}, Gl = (e, t, n) => {
  const a = e.slots = Po();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Ro(a, t, n), n && Vi(a, "_", s, !0)) : jo(t, a);
  } else t && Do(e, t);
}, Wl = (e, t, n) => {
  const { vnode: a, slots: s } = e;
  let i = !0, o = ye;
  if (a.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : Ro(s, t, n) : (i = !t.$stable, jo(t, s)), o = t;
  } else t && (Do(e, t), o = { default: 1 });
  if (i)
    for (const r in s)
      !xs(r) && o[r] == null && delete s[r];
}, Re = ec;
function Xl(e) {
  return Yl(e);
}
function Yl(e, t) {
  const n = va();
  n.__VUE__ = !0;
  const {
    insert: a,
    remove: s,
    patchProp: i,
    createElement: o,
    createText: r,
    createComment: l,
    setText: p,
    setElementText: f,
    parentNode: m,
    nextSibling: x,
    setScopeId: M = mt,
    insertStaticContent: E
  } = e, C = (g, v, _, $ = null, A = null, b = null, d = void 0, u = null, w = !!v.dynamicChildren) => {
    if (g === v)
      return;
    g && !Wt(g, v) && ($ = Ie(g), he(g, A, b, !0), g = null), v.patchFlag === -2 && (w = !1, v.dynamicChildren = null), v.dynamicChildren && g && g.dynamicChildren && g.dynamicChildren.hasOnce && (v.dynamicChildren === Xt && (v.dynamicChildren = []), v.dynamicChildren.hasOnce = !0);
    const { type: k, ref: z, shapeFlag: P } = v;
    switch (k) {
      case Ta:
        h(g, v, _, $);
        break;
      case je:
        j(g, v, _, $);
        break;
      case Jn:
        g == null && F(v, _, $, d);
        break;
      case ie:
        O(
          g,
          v,
          _,
          $,
          A,
          b,
          d,
          u,
          w
        );
        break;
      default:
        P & 1 ? re(
          g,
          v,
          _,
          $,
          A,
          b,
          d,
          u,
          w
        ) : P & 6 ? ae(
          g,
          v,
          _,
          $,
          A,
          b,
          d,
          u,
          w
        ) : (P & 64 || P & 128) && k.process(
          g,
          v,
          _,
          $,
          A,
          b,
          d,
          u,
          w,
          we
        );
    }
    z != null && A ? wn(z, g && g.ref, b, v || g, !v) : z == null && g && g.ref != null && wn(g.ref, null, b, g, !0);
  }, h = (g, v, _, $) => {
    if (g == null)
      a(
        v.el = r(v.children),
        _,
        $
      );
    else {
      const A = v.el = g.el;
      v.children !== g.children && p(A, v.children);
    }
  }, j = (g, v, _, $) => {
    g == null ? a(
      v.el = l(v.children || ""),
      _,
      $
    ) : v.el = g.el;
  }, F = (g, v, _, $) => {
    [g.el, g.anchor] = E(
      g.children,
      v,
      _,
      $,
      g.el,
      g.anchor
    );
  }, D = ({ el: g, anchor: v }, _, $) => {
    let A;
    for (; g && g !== v; )
      A = x(g), a(g, _, $), g = A;
    a(v, _, $);
  }, ne = ({ el: g, anchor: v }) => {
    let _;
    for (; g && g !== v; )
      _ = x(g), s(g), g = _;
    s(v);
  }, re = (g, v, _, $, A, b, d, u, w) => {
    if (v.type === "svg" ? d = "svg" : v.type === "math" && (d = "mathml"), g == null)
      H(
        v,
        _,
        $,
        A,
        b,
        d,
        u,
        w
      );
    else {
      const k = g.el && g.el._isVueCE ? g.el : null;
      try {
        k && k._beginPatch(), q(
          g,
          v,
          A,
          b,
          d,
          u,
          w
        );
      } finally {
        k && k._endPatch();
      }
    }
  }, H = (g, v, _, $, A, b, d, u) => {
    let w, k;
    const { props: z, shapeFlag: P, transition: U, dirs: ee } = g;
    if (w = g.el = o(
      g.type,
      b,
      z && z.is,
      z
    ), P & 8 ? f(w, g.children) : P & 16 && K(
      g.children,
      w,
      null,
      $,
      A,
      Ba(g, b),
      d,
      u
    ), ee && Vt(g, null, $, "created"), Z(w, g, g.scopeId, d, $), z) {
      for (const xe in z)
        xe !== "value" && !xn(xe) && i(w, xe, null, z[xe], b, $);
      "value" in z && i(w, "value", null, z.value, b), (k = z.onVnodeBeforeMount) && dt(k, $, g);
    }
    ee && Vt(g, null, $, "beforeMount");
    const de = Jl(A, U);
    de ? U.beforeEnter(w) : U && !U.persisted && (w[Ql] = !0), a(w, v, _), ((k = z && z.onVnodeMounted) || de || ee) && Re(() => {
      k && dt(k, $, g), de && U.enter(w), ee && Vt(g, null, $, "mounted");
    }, A);
  }, Z = (g, v, _, $, A) => {
    if (_ && M(g, _), $)
      for (let b = 0; b < $.length; b++)
        M(g, $[b]);
    if (A) {
      let b = A.subTree;
      if (v === b || Vo(b.type) && (b.ssContent === v || b.ssFallback === v)) {
        const d = A.vnode;
        Z(
          g,
          d,
          d.scopeId,
          d.slotScopeIds,
          A.parent
        );
      }
    }
  }, K = (g, v, _, $, A, b, d, u, w = 0) => {
    for (let k = w; k < g.length; k++) {
      const z = g[k] = u ? Tt(g[k]) : ft(g[k]);
      C(
        null,
        z,
        v,
        _,
        $,
        A,
        b,
        d,
        u
      );
    }
  }, q = (g, v, _, $, A, b, d) => {
    const u = v.el = g.el;
    let { patchFlag: w, dynamicChildren: k, dirs: z } = v;
    w |= g.patchFlag & 16;
    const P = g.props || ye, U = v.props || ye;
    let ee;
    if (_ && Ht(_, !1), (ee = U.onVnodeBeforeUpdate) && dt(ee, _, v, g), z && Vt(v, g, _, "beforeUpdate"), _ && Ht(_, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    k && (!g.dynamicChildren || g.dynamicChildren.length !== k.length) && (w = 0, d = !1, k = null), (P.innerHTML && U.innerHTML == null || P.textContent && U.textContent == null) && f(u, ""), k ? R(
      g.dynamicChildren,
      k,
      u,
      _,
      $,
      Ba(v, A),
      b
    ) : d || ce(
      g,
      v,
      u,
      null,
      _,
      $,
      Ba(v, A),
      b,
      !1
    ), w > 0) {
      if (w & 16)
        oe(u, P, U, _, A);
      else if (w & 2 && P.class !== U.class && i(u, "class", null, U.class, A), w & 4 && i(u, "style", P.style, U.style, A), w & 8) {
        const de = v.dynamicProps;
        for (let xe = 0; xe < de.length; xe++) {
          const be = de[xe], _e = P[be], Ee = U[be];
          (Ee !== _e || be === "value") && i(u, be, _e, Ee, A, _);
        }
      }
      w & 1 && g.children !== v.children && f(u, v.children);
    } else !d && k == null && oe(u, P, U, _, A);
    ((ee = U.onVnodeUpdated) || z) && Re(() => {
      ee && dt(ee, _, v, g), z && Vt(v, g, _, "updated");
    }, $);
  }, R = (g, v, _, $, A, b, d) => {
    for (let u = 0; u < v.length; u++) {
      const w = g[u], k = v[u], z = w.el || Sn(w), P = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        z && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (w.type === ie || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Wt(w, k) || // - In the case of a component, it could contain anything.
        w.shapeFlag & 198) ? m(z) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          _
        )
      );
      C(
        w,
        k,
        P,
        null,
        $,
        A,
        b,
        d,
        !0
      );
    }
  }, oe = (g, v, _, $, A) => {
    if (v !== _) {
      if (v !== ye)
        for (const b in v)
          !xn(b) && !(b in _) && i(
            g,
            b,
            v[b],
            null,
            A,
            $
          );
      for (const b in _) {
        if (xn(b)) continue;
        const d = _[b], u = v[b];
        d !== u && b !== "value" && i(g, b, u, d, A, $);
      }
      "value" in _ && i(g, "value", v.value, _.value, A);
    }
  }, O = (g, v, _, $, A, b, d, u, w) => {
    const k = v.el = g ? g.el : r(""), z = v.anchor = g ? g.anchor : r("");
    let { patchFlag: P, dynamicChildren: U, slotScopeIds: ee } = v;
    ee && (u = u ? u.concat(ee) : ee), g == null ? (a(k, _, $), a(z, _, $), K(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      v.children || [],
      _,
      z,
      A,
      b,
      d,
      u,
      w
    )) : P > 0 && P & 64 && U && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    g.dynamicChildren && g.dynamicChildren.length === U.length ? (R(
      g.dynamicChildren,
      U,
      _,
      A,
      b,
      d,
      u
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (v.key != null || A && v === A.subTree) && Fo(
      g,
      v,
      !0
      /* shallow */
    )) : ce(
      g,
      v,
      _,
      z,
      A,
      b,
      d,
      u,
      w
    );
  }, ae = (g, v, _, $, A, b, d, u, w) => {
    v.slotScopeIds = u, g == null ? v.shapeFlag & 512 ? A.ctx.activate(
      v,
      _,
      $,
      d,
      w
    ) : ve(
      v,
      _,
      $,
      A,
      b,
      d,
      w
    ) : Me(g, v, w);
  }, ve = (g, v, _, $, A, b, d) => {
    const u = g.component = rc(
      g,
      $,
      A
    );
    if (_a(g) && (u.ctx.renderer = we), lc(u, !1, d), u.asyncDep) {
      if (A && A.registerDep(
        u,
        pe,
        d,
        b
      ), !g.el) {
        const w = u.subTree = B(je);
        j(null, w, v, _), g.placeholder = w.el;
      }
    } else
      pe(
        u,
        g,
        v,
        _,
        A,
        b,
        d
      );
  }, Me = (g, v, _) => {
    const $ = v.component = g.component;
    if (Fl(g, v, _))
      if ($.asyncDep && !$.asyncResolved) {
        v.el = g.el, v.placeholder = g.placeholder, le($, v, _);
        return;
      } else
        $.next = v, $.update();
    else
      v.el = g.el, v.placeholder = g.placeholder, $.vnode = v;
  }, pe = (g, v, _, $, A, b, d) => {
    const u = () => {
      if (g.isMounted) {
        let { next: P, bu: U, u: ee, parent: de, vnode: xe } = g;
        {
          const Ke = Uo(g);
          if (Ke) {
            P && (P.el = xe.el, le(g, P, d)), Ke.asyncDep.then(() => {
              const kt = () => {
                g.job.flags & 8 || (A && A.pendingBranch ? Re(kt, A) : k());
              };
              kt.flags = 48, Re(kt, A);
            });
            return;
          }
        }
        let be = P, _e;
        Ht(g, !1), P ? (P.el = xe.el, le(g, P, d)) : P = xe, U && Xn(U), (_e = P.props && P.props.onVnodeBeforeUpdate) && dt(_e, de, P, xe), Ht(g, !0);
        const Ee = Hs(g), He = g.subTree;
        g.subTree = Ee, C(
          He,
          Ee,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          m(
            He.el || Sn(He)
          ),
          // anchor may have changed if it's in a fragment
          Ie(He),
          g,
          A,
          b
        ), P.el = Ee.el, be === null && Ul(g, Ee.el), ee && Re(ee, A), (_e = P.props && P.props.onVnodeUpdated) && Re(
          () => dt(_e, de, P, xe),
          A
        );
      } else {
        let P;
        const { el: U, props: ee } = v, { bm: de, m: xe, parent: be, root: _e, type: Ee } = g, He = Cn(v);
        Ht(g, !1), de && Xn(de), !He && (P = ee && ee.onVnodeBeforeMount) && dt(P, be, v), Ht(g, !0);
        {
          _e.ce && _e.ce._hasShadowRoot() && _e.ce._injectChildStyle(
            Ee,
            g.parent ? g.parent.type : void 0
          );
          const Ke = g.subTree = Hs(g);
          C(
            null,
            Ke,
            _,
            $,
            g,
            A,
            b
          ), v.el = Ke.el;
        }
        if (xe && Re(xe, A), !He && (P = ee && ee.onVnodeMounted)) {
          const Ke = v;
          Re(
            () => dt(P, be, Ke),
            A
          );
        }
        (v.shapeFlag & 256 || be && Cn(be.vnode) && be.vnode.shapeFlag & 256) && g.a && Re(g.a, A), g.isMounted = !0, v = _ = $ = null;
      }
    };
    g.scope.on();
    const w = g.effect = new Xi(u);
    g.scope.off();
    const k = g.update = w.run.bind(w), z = g.job = w.runIfDirty.bind(w);
    z.i = g, z.id = g.uid, w.scheduler = () => wa(z), Ht(g, !0), k();
  }, le = (g, v, _) => {
    v.component = g;
    const $ = g.vnode.props;
    g.vnode = v, g.next = null, Hl(g, v.props, $, _), Wl(g, v.children, _), xt(), ho(g), yt();
  }, ce = (g, v, _, $, A, b, d, u, w = !1) => {
    const k = g && g.children, z = g ? g.shapeFlag : 0, P = v.children, { patchFlag: U, shapeFlag: ee } = v;
    if (U > 0) {
      if (U & 128) {
        L(
          k,
          P,
          _,
          $,
          A,
          b,
          d,
          u,
          w
        );
        return;
      } else if (U & 256) {
        V(
          k,
          P,
          _,
          $,
          A,
          b,
          d,
          u,
          w
        );
        return;
      }
    }
    ee & 8 ? (z & 16 && Be(k, A, b), P !== k && f(_, P)) : z & 16 ? ee & 16 ? L(
      k,
      P,
      _,
      $,
      A,
      b,
      d,
      u,
      w
    ) : Be(k, A, b, !0) : (z & 8 && f(_, ""), ee & 16 && K(
      P,
      _,
      $,
      A,
      b,
      d,
      u,
      w
    ));
  }, V = (g, v, _, $, A, b, d, u, w) => {
    g = g || Xt, v = v || Xt;
    const k = g.length, z = v.length, P = Math.min(k, z);
    let U;
    for (U = 0; U < P; U++) {
      const ee = v[U] = w ? Tt(v[U]) : ft(v[U]);
      C(
        g[U],
        ee,
        _,
        null,
        A,
        b,
        d,
        u,
        w
      );
    }
    k > z ? Be(
      g,
      A,
      b,
      !0,
      !1,
      P
    ) : K(
      v,
      _,
      $,
      A,
      b,
      d,
      u,
      w,
      P
    );
  }, L = (g, v, _, $, A, b, d, u, w) => {
    let k = 0;
    const z = v.length;
    let P = g.length - 1, U = z - 1;
    for (; k <= P && k <= U; ) {
      const ee = g[k], de = v[k] = w ? Tt(v[k]) : ft(v[k]);
      if (Wt(ee, de))
        C(
          ee,
          de,
          _,
          null,
          A,
          b,
          d,
          u,
          w
        );
      else
        break;
      k++;
    }
    for (; k <= P && k <= U; ) {
      const ee = g[P], de = v[U] = w ? Tt(v[U]) : ft(v[U]);
      if (Wt(ee, de))
        C(
          ee,
          de,
          _,
          null,
          A,
          b,
          d,
          u,
          w
        );
      else
        break;
      P--, U--;
    }
    if (k > P) {
      if (k <= U) {
        const ee = U + 1, de = ee < z ? v[ee].el : $;
        for (; k <= U; )
          C(
            null,
            v[k] = w ? Tt(v[k]) : ft(v[k]),
            _,
            de,
            A,
            b,
            d,
            u,
            w
          ), k++;
      }
    } else if (k > U)
      for (; k <= P; )
        he(g[k], A, b, !0), k++;
    else {
      const ee = k, de = k, xe = /* @__PURE__ */ new Map();
      for (k = de; k <= U; k++) {
        const Ge = v[k] = w ? Tt(v[k]) : ft(v[k]);
        Ge.key != null && xe.set(Ge.key, k);
      }
      let be, _e = 0;
      const Ee = U - de + 1;
      let He = !1, Ke = 0;
      const kt = new Array(Ee);
      for (k = 0; k < Ee; k++) kt[k] = 0;
      for (k = ee; k <= P; k++) {
        const Ge = g[k];
        if (_e >= Ee) {
          he(Ge, A, b, !0);
          continue;
        }
        let ct;
        if (Ge.key != null)
          ct = xe.get(Ge.key);
        else
          for (be = de; be <= U; be++)
            if (kt[be - de] === 0 && Wt(Ge, v[be])) {
              ct = be;
              break;
            }
        ct === void 0 ? he(Ge, A, b, !0) : (kt[ct - de] = k + 1, ct >= Ke ? Ke = ct : He = !0, C(
          Ge,
          v[ct],
          _,
          null,
          A,
          b,
          d,
          u,
          w
        ), _e++);
      }
      const Is = He ? Zl(kt) : Xt;
      for (be = Is.length - 1, k = Ee - 1; k >= 0; k--) {
        const Ge = de + k, ct = v[Ge], Es = v[Ge + 1], As = Ge + 1 < z ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Es.el || Sn(Es)
        ) : $;
        kt[k] === 0 ? C(
          null,
          ct,
          _,
          As,
          A,
          b,
          d,
          u,
          w
        ) : He && (be < 0 || k !== Is[be] ? Q(ct, _, As, 2) : be--);
      }
    }
  }, Q = (g, v, _, $, A = null) => {
    const { el: b, type: d, transition: u, children: w, shapeFlag: k } = g;
    if (k & 6) {
      Q(g.component.subTree, v, _, $);
      return;
    }
    if (k & 128) {
      g.suspense.move(v, _, $);
      return;
    }
    if (k & 64) {
      d.move(g, v, _, we);
      return;
    }
    if (d === ie) {
      a(b, v, _);
      for (let P = 0; P < w.length; P++)
        Q(w[P], v, _, $);
      a(g.anchor, v, _);
      return;
    }
    if (d === Jn) {
      D(g, v, _);
      return;
    }
    if ($ !== 2 && k & 1 && u)
      if ($ === 0)
        u.persisted && !b[We] ? a(b, v, _) : (u.beforeEnter(b), a(b, v, _), Re(() => u.enter(b), A));
      else {
        const { leave: P, delayLeave: U, afterLeave: ee } = u, de = () => {
          g.ctx.isUnmounted ? s(b) : a(b, v, _);
        }, xe = () => {
          const be = b._isLeaving || !!b[We];
          b._isLeaving && b[We](
            !0
            /* cancelled */
          ), u.persisted && !be ? de() : P(b, () => {
            de(), ee && ee();
          });
        };
        U ? U(b, de, xe) : xe();
      }
    else
      a(b, v, _);
  }, he = (g, v, _, $ = !1, A = !1) => {
    const {
      type: b,
      props: d,
      ref: u,
      children: w,
      dynamicChildren: k,
      shapeFlag: z,
      patchFlag: P,
      dirs: U,
      cacheIndex: ee,
      memo: de
    } = g;
    if ((P === -2 || k && k.hasOnce) && (A = !1), u != null && (xt(), wn(u, null, _, g, !0), yt()), ee != null && (!g.ctx || g.ctx === v) && (v.renderCache[ee] = void 0), z & 256 && v.ctx.deactivate(g))
      return;
    const xe = z & 1 && U, be = !Cn(g);
    let _e;
    if (be && (_e = d && d.onVnodeBeforeUnmount) && dt(_e, v, g), z & 6)
      Oe(g.component, _, $);
    else {
      if (z & 128) {
        g.suspense.unmount(_, $);
        return;
      }
      xe && Vt(g, null, v, "beforeUnmount"), z & 64 ? g.type.remove(
        g,
        v,
        _,
        we,
        $
      ) : k && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !k.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (b !== ie || P > 0 && P & 64) ? Be(
        k,
        v,
        _,
        !1,
        !0
      ) : (b === ie && P & 384 || !A && z & 16) && Be(w, v, _), $ && Ve(g);
    }
    const Ee = de != null && ee == null;
    (be && (_e = d && d.onVnodeUnmounted) || xe || Ee) && Re(() => {
      _e && dt(_e, v, g), xe && Vt(g, null, v, "unmounted"), Ee && (g.el = null);
    }, _);
  }, Ve = (g) => {
    const { type: v, el: _, anchor: $, transition: A } = g, b = v === ie;
    if (b && !A) {
      ue(_, $);
      return;
    }
    if (v === Jn) {
      ne(g), A && !A.persisted && A.afterLeave && A.afterLeave();
      return;
    }
    const d = b ? En(g) : g, u = () => {
      b ? m(_) && ue(_, $) : s(_), A && !A.persisted && A.afterLeave && A.afterLeave();
    };
    if (d && d.shapeFlag & 1 && A && !A.persisted) {
      const { leave: w, delayLeave: k } = A, z = d.el, P = () => w(z, u);
      k ? k(z, u, P) : P();
    } else
      u();
  }, ue = (g, v) => {
    let _;
    for (; g !== v; )
      _ = x(g), s(g), g = _;
    s(v);
  }, Oe = (g, v, _) => {
    const { bum: $, scope: A, job: b, subTree: d, um: u, m: w, a: k } = g;
    Gs(w), Gs(k), $ && Xn($), A.stop(), b ? (b.flags |= 8, he(d, g, v, _)) : d && (d.transition = g.vnode.transition, he(d, g, v, _)), u && Re(u, v);
    const z = () => {
      g.isUnmounted = !0;
    };
    z.flags = 16, Re(z, v);
  }, Be = (g, v, _, $ = !1, A = !1, b = 0) => {
    for (let d = b; d < g.length; d++)
      he(g[d], v, _, $, A);
  }, Ie = (g) => {
    if (g.shapeFlag & 6)
      return Ie(g.component.subTree);
    if (g.shapeFlag & 128)
      return g.suspense.next();
    const v = x(g.anchor || g.el), _ = v && v[pl];
    return _ ? x(_) : v;
  }, $e = (g, v, _) => {
    const $ = g && v._vnode ? void 0 : g && g.component ? g.component.uid : oc();
    rl(() => {
      g == null ? v._vnode && he(v._vnode, null, null, !0) : C(
        v._vnode || null,
        g,
        v,
        null,
        null,
        null,
        _
      ), v._vnode = g;
    }, $);
  }, we = {
    p: C,
    um: he,
    m: Q,
    r: Ve,
    mt: ve,
    mc: K,
    pc: ce,
    pbc: R,
    n: Ie,
    o: e
  };
  return {
    render: $e,
    hydrate: void 0,
    createApp: zl($e)
  };
}
function Ba({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ht({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Jl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Fo(e, t, n = !1) {
  const a = e.children, s = t.children;
  if (G(a) && G(s))
    for (let i = 0; i < a.length; i++) {
      const o = a[i];
      let r = s[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = s[i] = Tt(s[i]), r.el = o.el), !n && r.patchFlag !== -2 && Fo(o, r)), r.type === Ta && (r.patchFlag === -1 && (r = s[i] = Tt(r)), r.el = o.el), r.type === je && !r.el && (r.el = o.el);
    }
}
function Zl(e) {
  const t = e.slice(), n = [0];
  let a, s, i, o, r;
  const l = e.length;
  for (a = 0; a < l; a++) {
    const p = e[a];
    if (p !== 0) {
      if (s = n[n.length - 1], e[s] < p) {
        t[a] = s, n.push(a);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        r = i + o >> 1, e[n[r]] < p ? i = r + 1 : o = r;
      p < e[n[i]] && (i > 0 && (t[a] = n[i - 1]), n[i] = a);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function Uo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Uo(t);
}
function Gs(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Sn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Sn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Sn(n.activeBranch) : null;
}
const Vo = (e) => e.__isSuspense, Ql = /* @__PURE__ */ Symbol("_deferredEnter");
function ec(e, t) {
  t && t.pendingBranch ? G(e) ? t.effects.push(...e) : t.effects.push(e) : ol(e);
}
const ie = /* @__PURE__ */ Symbol.for("v-fgt"), Ta = /* @__PURE__ */ Symbol.for("v-txt"), je = /* @__PURE__ */ Symbol.for("v-cmt"), Jn = /* @__PURE__ */ Symbol.for("v-stc"), Qt = [];
let Ye = null;
function S(e = !1) {
  Qt.push(Ye = e ? null : []);
}
function Ho() {
  Qt.pop(), Ye = Qt[Qt.length - 1] || null;
}
let Mn = 1;
function oa(e, t = !1) {
  Mn += e, e < 0 && Ye && t && (Ye.hasOnce = !0);
}
function Ko(e) {
  return e.dynamicChildren = Mn > 0 ? Ye || Xt : null, Ho(), Mn > 0 && Ye && Ye.push(e), e;
}
function T(e, t, n, a, s, i) {
  return Ko(
    c(
      e,
      t,
      n,
      a,
      s,
      i,
      !0
    )
  );
}
function ra(e, t, n, a, s) {
  return Ko(
    B(
      e,
      t,
      n,
      a,
      s,
      !0
    )
  );
}
function On(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Wt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const qo = ({ key: e }) => e ?? null, Zn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ce(e) || /* @__PURE__ */ Ne(e) || se(e) ? { i: nt, r: e, k: t, f: !!n } : e : null);
function c(e, t = null, n = null, a = 0, s = null, i = e === ie ? 0 : 1, o = !1, r = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && qo(t),
    ref: t && Zn(t),
    scopeId: vo,
    slotScopeIds: null,
    children: n,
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
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: nt
  };
  return r ? (la(l, n), i & 128 && e.normalize(l)) : n && (l.shapeFlag |= Ce(n) ? 8 : 16), Mn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ye && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ye.push(l), l;
}
const B = tc;
function tc(e, t = null, n = null, a = 0, s = null, i = !1) {
  if ((!e || e === Il) && (e = je), On(e)) {
    const r = Ft(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && la(r, n), Mn > 0 && !i && Ye && (r.shapeFlag & 6 ? Ye[Ye.indexOf(e)] = r : Ye.push(r)), r.patchFlag = -2, r;
  }
  if (pc(e) && (e = e.__vccOpts), t) {
    t = nc(t);
    let { class: r, style: l } = t;
    r && !Ce(r) && (t.class = Y(r)), me(l) && (/* @__PURE__ */ bs(l) && !G(l) && (l = Se({}, l)), t.style = jt(l));
  }
  const o = Ce(e) ? 1 : Vo(e) ? 128 : Ca(e) ? 64 : me(e) ? 4 : se(e) ? 2 : 0;
  return c(
    e,
    t,
    n,
    a,
    s,
    o,
    i,
    !0
  );
}
function nc(e) {
  return e ? /* @__PURE__ */ bs(e) ? Se({}, e) : zo(e) ? Se({}, e[Jo] || e) : e : null;
}
function Ft(e, t, n = !1, a = !1) {
  const { props: s, ref: i, patchFlag: o, children: r, transition: l } = e, p = t ? sc(s || {}, t) : s, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: p,
    key: p && qo(p),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? G(i) ? i.concat(Zn(t)) : [i, Zn(t)] : Zn(t)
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
    patchFlag: t && e.type !== ie ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Ft(e.ssContent),
    ssFallback: e.ssFallback && Ft(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && a && Zt(
    f,
    l.clone(f)
  ), f;
}
function ze(e = " ", t = 0) {
  return B(Ta, null, e, t);
}
function ac(e, t) {
  const n = B(Jn, null, e);
  return n.staticCount = t, n;
}
function X(e = "", t = !1) {
  return t ? (S(), ra(je, null, e)) : B(je, null, e);
}
function ft(e) {
  return e == null || typeof e == "boolean" ? B(je) : G(e) ? B(
    ie,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : On(e) ? Tt(e) : B(Ta, null, String(e));
}
function Tt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ft(e);
}
function la(e, t) {
  let n = 0;
  const { shapeFlag: a } = e;
  if (t == null)
    t = null;
  else if (G(t))
    n = 16;
  else if (typeof t == "object")
    if (a & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), la(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !zo(t) ? t._ctx = nt : s === 3 && nt && (nt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (se(t)) {
    if (a & 65) {
      la(e, { default: t });
      return;
    }
    t = { default: t, _ctx: nt }, n = 32;
  } else
    t = String(t), a & 64 ? (n = 16, t = [ze(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function sc(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const a = e[n];
    for (const s in a)
      if (s === "class")
        t.class !== a.class && (t.class = Y([t.class, a.class]));
      else if (s === "style")
        t.style = jt([t.style, a.style]);
      else if (ha(s)) {
        const i = t[s], o = a[s];
        o && i !== o && !(G(i) && i.includes(o)) ? t[s] = i ? [].concat(i, o) : o : o == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ba(s) && (t[s] = o);
      } else s !== "" && (t[s] = a[s]);
  }
  return t;
}
function dt(e, t, n, a = null) {
  at(e, t, 7, [
    n,
    a
  ]);
}
const ic = /* @__PURE__ */ Ao();
let Go = 0;
function oc() {
  return Go;
}
function rc(e, t, n) {
  const a = e.type, s = (t ? t.appContext : e.appContext) || ic, i = {
    uid: Go++,
    vnode: e,
    type: a,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Gi(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Bo(a, s),
    emitsOptions: Mo(a, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: ye,
    // inheritAttrs
    inheritAttrs: a.inheritAttrs,
    // state
    ctx: ye,
    data: ye,
    props: ye,
    attrs: ye,
    slots: ye,
    refs: ye,
    setupState: ye,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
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
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Bl.bind(null, i), e.ce && e.ce(i), i;
}
let Ue = null;
const Wo = () => Ue || nt;
let ca, $n;
{
  const e = va(), t = (n, a) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(a), (i) => {
      s.length > 1 ? s.forEach((o) => o(i)) : s[0](i);
    };
  };
  ca = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ue = n
  ), $n = t(
    "__VUE_SSR_SETTERS__",
    (n) => Ln = n
  );
}
const Rn = (e) => {
  const t = Ue;
  return ca(e), e.scope.on(), () => {
    e.scope.off(), ca(t);
  };
}, Ws = () => {
  Ue && Ue.scope.off(), ca(null);
};
function Xo(e) {
  return e.vnode.shapeFlag & 4;
}
let Ln = !1;
function lc(e, t = !1, n = !1) {
  t && $n(t);
  const { props: a, children: s } = e.vnode, i = Xo(e);
  Vl(e, a, i, t), Gl(e, s, n || t);
  const o = i ? cc(e, t) : void 0;
  return t && $n(!1), o;
}
function cc(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, El);
  const { setup: a } = n;
  if (a) {
    xt();
    const s = e.setupContext = a.length > 1 ? uc(e) : null, i = Rn(e), o = jn(
      a,
      e,
      0,
      [
        e.props,
        s
      ]
    ), r = Di(o);
    if (yt(), i(), (r || e.sp) && !Cn(e) && So(e), r) {
      if (o.then(Ws, Ws), t)
        return o.then((l) => {
          $n(!0);
          try {
            Xs(e, l, t);
          } finally {
            $n(!1);
          }
        }).catch((l) => {
          ka(l, e, 0, void 0, !0), e.ssrRender = (p, f) => f("<!---->");
        });
      e.asyncDep = o;
    } else
      Xs(e, o);
  } else
    Yo(e);
}
function Xs(e, t, n) {
  se(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = uo(t)), Yo(e);
}
function Yo(e, t, n) {
  const a = e.type;
  e.render || (e.render = a.render || mt);
  {
    const s = Rn(e);
    xt();
    try {
      Al(e);
    } finally {
      yt(), s();
    }
  }
}
const Jo = /* @__PURE__ */ Symbol(), dc = {
  get(e, t) {
    return Pe(e, "get", ""), t === Jo ? e : e[t];
  }
};
function uc(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, dc),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ia(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(uo(Yr(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in _n)
        return _n[n](e);
    },
    has(t, n) {
      return n in t || n in _n;
    }
  })) : e.proxy;
}
function pc(e) {
  return se(e) && "__vccOpts" in e;
}
const J = (e, t) => /* @__PURE__ */ tl(e, t, Ln);
function fc(e, t, n) {
  try {
    oa(-1);
    const a = arguments.length;
    return a === 2 ? me(t) && !G(t) ? On(t) ? B(e, null, [t]) : B(e, t) : B(e, null, t) : (a > 3 ? n = Array.prototype.slice.call(arguments, 2) : a === 3 && On(n) && (n = [n]), B(e, t, n));
  } finally {
    oa(1);
  }
}
const gc = "3.5.47";
let ts;
const Ys = typeof window < "u" && window.trustedTypes;
if (Ys)
  try {
    ts = /* @__PURE__ */ Ys.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Zo = ts ? (e) => ts.createHTML(e) : (e) => e, hc = "http://www.w3.org/2000/svg", bc = "http://www.w3.org/1998/Math/MathML", _t = typeof document < "u" ? document : null, Js = _t && /* @__PURE__ */ _t.createElement("template"), mc = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, a) => {
    const s = t === "svg" ? _t.createElementNS(hc, e) : t === "mathml" ? _t.createElementNS(bc, e) : n ? _t.createElement(e, { is: n }) : _t.createElement(e);
    return e === "select" && a && a.multiple != null && s.setAttribute("multiple", a.multiple), s;
  },
  createText: (e) => _t.createTextNode(e),
  createComment: (e) => _t.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => _t.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, a, s, i) {
    const o = n ? n.previousSibling : t.lastChild;
    if (s && (s === i || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === i || !(s = s.nextSibling)); )
        ;
    else {
      Js.innerHTML = Zo(
        a === "svg" ? `<svg>${e}</svg>` : a === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Js.content;
      if (a === "svg" || a === "mathml") {
        const l = r.firstChild;
        for (; l.firstChild; )
          r.appendChild(l.firstChild);
        r.removeChild(l);
      }
      t.insertBefore(r, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, $t = "transition", gn = "animation", Pn = /* @__PURE__ */ Symbol("_vtc"), Qo = {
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
}, vc = /* @__PURE__ */ Se(
  {},
  ko,
  Qo
), xc = (e) => (e.displayName = "Transition", e.props = vc, e), Zs = /* @__PURE__ */ xc(
  (e, { slots: t }) => fc(hl, yc(e), t)
), Kt = (e, t = []) => {
  G(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Qs = (e) => e ? G(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function yc(e) {
  const t = {};
  for (const O in e)
    O in Qo || (t[O] = e[O]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: a,
    duration: s,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: o = `${n}-enter-active`,
    enterToClass: r = `${n}-enter-to`,
    appearFromClass: l = i,
    appearActiveClass: p = o,
    appearToClass: f = r,
    leaveFromClass: m = `${n}-leave-from`,
    leaveActiveClass: x = `${n}-leave-active`,
    leaveToClass: M = `${n}-leave-to`
  } = e, E = kc(s), C = E && E[0], h = E && E[1], {
    onBeforeEnter: j,
    onEnter: F,
    onEnterCancelled: D,
    onLeave: ne,
    onLeaveCancelled: re,
    onBeforeAppear: H = j,
    onAppear: Z = F,
    onAppearCancelled: K = D
  } = t, q = (O, ae, ve, Me) => {
    O._enterResolve = void 0, O._enterCancelled = Me, qt(O, ae ? f : r), qt(O, ae ? p : o), ve && ve();
  }, R = (O, ae) => {
    O._leaveResolve = void 0, O._isLeaving = !1, qt(O, m), qt(O, M), qt(O, x), ae && ae();
  }, oe = (O) => (ae, ve) => {
    const Me = O ? Z : F, pe = () => {
      ae._enterResolve === pe && q(ae, O, ve);
    };
    ae._enterResolve = pe, Kt(Me, [ae, pe]), ei(() => {
      qt(ae, O ? l : i), ae._enterResolve === pe && (Ct(ae, O ? f : r), Qs(Me) || ti(ae, a, C, pe));
    });
  };
  return Se(t, {
    onBeforeEnter(O) {
      Kt(j, [O]), Ct(O, i), Ct(O, o);
    },
    onBeforeAppear(O) {
      Kt(H, [O]), Ct(O, l), Ct(O, p);
    },
    onEnter: oe(!1),
    onAppear: oe(!0),
    onLeave(O, ae) {
      O._isLeaving = !0;
      const ve = () => {
        O._leaveResolve === ve && R(O, ae);
      };
      O._leaveResolve = ve, Ct(O, m), O._enterCancelled ? (Ct(O, x), si(O)) : (si(O), Ct(O, x)), ei(() => {
        O._leaveResolve === ve && (qt(O, m), Ct(O, M), Qs(ne) || ti(O, a, h, ve));
      }), Kt(ne, [O, ve]);
    },
    onEnterCancelled(O) {
      q(O, !1, void 0, !0), Kt(D, [O]);
    },
    onAppearCancelled(O) {
      q(O, !0, void 0, !0), Kt(K, [O]);
    },
    onLeaveCancelled(O) {
      R(O), Kt(re, [O]);
    }
  });
}
function kc(e) {
  if (e == null)
    return null;
  if (me(e))
    return [ja(e.enter), ja(e.leave)];
  {
    const t = ja(e);
    return [t, t];
  }
}
function ja(e) {
  return wr(e);
}
function Ct(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Pn] || (e[Pn] = /* @__PURE__ */ new Set())).add(t);
}
function qt(e, t) {
  t.split(/\s+/).forEach((a) => a && e.classList.remove(a));
  const n = e[Pn];
  n && (n.delete(t), n.size || (e[Pn] = void 0));
}
function ei(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let wc = 0;
function ti(e, t, n, a) {
  const s = e._endId = ++wc, i = () => {
    s === e._endId && a();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: l } = Cc(e, t);
  if (!o)
    return a();
  const p = o + "end";
  let f = 0;
  const m = () => {
    e.removeEventListener(p, x), i();
  }, x = (M) => {
    M.target === e && ++f >= l && m();
  };
  setTimeout(() => {
    f < l && m();
  }, r + 1), e.addEventListener(p, x);
}
function Cc(e, t) {
  const n = window.getComputedStyle(e), a = (E) => (n[E] || "").split(", "), s = a(`${$t}Delay`), i = a(`${$t}Duration`), o = ni(s, i), r = a(`${gn}Delay`), l = a(`${gn}Duration`), p = ni(r, l);
  let f = null, m = 0, x = 0;
  t === $t ? o > 0 && (f = $t, m = o, x = i.length) : t === gn ? p > 0 && (f = gn, m = p, x = l.length) : (m = Math.max(o, p), f = m > 0 ? o > p ? $t : gn : null, x = f ? f === $t ? i.length : l.length : 0);
  const M = f === $t && /\b(?:transform|all)(?:,|$)/.test(
    a(`${$t}Property`).toString()
  );
  return {
    type: f,
    timeout: m,
    propCount: x,
    hasTransform: M
  };
}
function ni(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, a) => ai(n) + ai(e[a])));
}
function ai(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function si(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function _c(e, t, n) {
  const a = e[Pn];
  a && (t = (t ? [t, ...a] : [...a]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const da = /* @__PURE__ */ Symbol("_vod"), er = /* @__PURE__ */ Symbol("_vsh"), Da = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[da] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : hn(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: a }) {
    !t != !n && (a ? t ? (a.beforeEnter(e), hn(e, !0), a.enter(e)) : a.leave(e, () => {
      hn(e, !1);
    }) : hn(e, t));
  },
  beforeUnmount(e, { value: t }) {
    hn(e, t);
  }
};
function hn(e, t) {
  e.style.display = t ? e[da] : "none", e[er] = !t;
}
const Sc = /* @__PURE__ */ Symbol(""), Tc = /(?:^|;)\s*display\s*:/;
function Ic(e, t, n) {
  const a = e.style, s = Ce(n);
  let i = !1;
  if (n && !s) {
    if (t)
      if (Ce(t))
        for (const o of t.split(";")) {
          const r = o.slice(0, o.indexOf(":")).trim();
          n[r] == null && vn(a, r, "");
        }
      else
        for (const o in t)
          n[o] == null && vn(a, o, "");
    for (const o in n) {
      o === "display" && (i = !0);
      const r = n[o];
      r != null ? Ac(
        e,
        o,
        !Ce(t) && t ? t[o] : void 0,
        r
      ) || vn(a, o, r) : vn(a, o, "");
    }
  } else if (s) {
    if (t !== n) {
      const o = a[Sc];
      o && (n += ";" + o), a.cssText = n, i = Tc.test(n);
    }
  } else t && e.removeAttribute("style");
  da in e && ((!s || t !== n) && (e[da] = i ? a.display : ""), e[er] && (a.display = "none"));
}
const Kn = /\s*!important$/;
function vn(e, t, n) {
  if (G(n))
    n.forEach((a) => vn(e, t, a));
  else if (n == null && (n = ""), t.startsWith("--"))
    Kn.test(n) ? e.setProperty(t, n.replace(Kn, ""), "important") : e.setProperty(t, n);
  else {
    const a = Ec(e, t);
    Kn.test(n) ? e.setProperty(
      Ut(a),
      n.replace(Kn, ""),
      "important"
    ) : e[a] = n;
  }
}
const ii = ["Webkit", "Moz", "ms"], Ra = {};
function Ec(e, t) {
  const n = Ra[t];
  if (n)
    return n;
  let a = it(t);
  if (a !== "filter" && a in e)
    return Ra[t] = a;
  a = Ui(a);
  for (let s = 0; s < ii.length; s++) {
    const i = ii[s] + a;
    if (i in e)
      return Ra[t] = i;
  }
  return t;
}
function Ac(e, t, n, a) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ce(a) && n === a;
}
const oi = "http://www.w3.org/1999/xlink";
function ri(e, t, n, a, s, i = Er(t)) {
  a && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(oi, t.slice(6, t.length)) : e.setAttributeNS(oi, t, n) : n == null || i && !Hi(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : vt(n) ? String(n) : n
  );
}
function li(e, t, n, a, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Zo(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const r = i === "OPTION" ? e.getAttribute("value") || "" : e.value, l = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (r !== l || !("_value" in e)) && (e.value = l), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const r = typeof e[t];
    r === "boolean" ? n = Hi(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(s || t);
}
function zt(e, t, n, a) {
  e.addEventListener(t, n, a);
}
function Mc(e, t, n, a) {
  e.removeEventListener(t, n, a);
}
const ci = /* @__PURE__ */ Symbol("_vei");
function Oc(e, t, n, a, s = null) {
  const i = e[ci] || (e[ci] = {}), o = i[t];
  if (a && o)
    o.value = a;
  else {
    const [r, l] = Pc(t);
    if (a) {
      const p = i[t] = Bc(
        a,
        s
      );
      zt(e, r, p, l);
    } else o && (Mc(e, r, o, l), i[t] = void 0);
  }
}
const $c = /(Once|Passive|Capture)$/, Lc = /^on:?(?:Once|Passive|Capture)$/;
function Pc(e) {
  let t, n;
  for (; (n = e.match($c)) && !Lc.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ut(e.slice(2)), t];
}
let Fa = 0;
const zc = /* @__PURE__ */ Promise.resolve(), Nc = () => Fa || (zc.then(() => Fa = 0), Fa = Date.now());
function Bc(e, t) {
  const n = (a) => {
    if (!a._vts)
      a._vts = Date.now();
    else if (a._vts <= n.attached)
      return;
    const s = n.value;
    if (G(s)) {
      const i = a.stopImmediatePropagation;
      a.stopImmediatePropagation = () => {
        i.call(a), a._stopped = !0;
      };
      const o = s.slice(), r = [a];
      for (let l = 0; l < o.length && !a._stopped; l++) {
        const p = o[l];
        p && at(
          p,
          t,
          5,
          r
        );
      }
    } else
      at(
        s,
        t,
        5,
        [a]
      );
  };
  return n.value = e, n.attached = Nc(), n;
}
const di = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, jc = (e, t, n, a, s, i) => {
  const o = s === "svg";
  t === "class" ? _c(e, a, o) : t === "style" ? Ic(e, n, a) : ha(t) ? ba(t) || Oc(e, t, n, a, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Dc(e, t, a, o)) ? (li(e, t, a), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && ri(e, t, a, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Rc(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ce(a))) ? li(e, it(t), a, i, t) : (t === "true-value" ? e._trueValue = a : t === "false-value" && (e._falseValue = a), ri(e, t, a, o));
};
function Dc(e, t, n, a) {
  if (a)
    return !!(t === "innerHTML" || t === "textContent" || t in e && di(t) && se(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return di(t) && Ce(n) ? !1 : t in e;
}
function Rc(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const a = it(t);
  return Array.isArray(n) ? n.some((s) => it(s) === a) : Object.keys(n).some((s) => it(s) === a);
}
const dn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return G(t) ? (n) => Xn(t, n) : t;
};
function Fc(e) {
  e.target.composing = !0;
}
function ui(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ht = /* @__PURE__ */ Symbol("_assign"), qn = /* @__PURE__ */ Symbol("_initialValue");
function Ua(e, t, n) {
  return t && (e = e.trim()), n && (e = Bn(e)), e;
}
const Lt = {
  created(e, { modifiers: { lazy: t, trim: n, number: a } }, s) {
    e.parentNode && (e.type === "text" ? e[qn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[qn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ht] = dn(s);
    const i = a || s.props && s.props.type === "number";
    zt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[ht](Ua(e.value, n, i));
    }), (n || i) && zt(e, "change", () => {
      e.value = Ua(e.value, n, i);
    }), t || (zt(e, "compositionstart", Fc), zt(e, "compositionend", ui), zt(e, "change", ui));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: a } }) {
    const s = t ?? "", i = e[qn];
    delete e[qn], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[ht](Ua(e.value, n, a)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: a, trim: s, number: i } }, o) {
    if (e[ht] = dn(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? Bn(e.value) : e.value, l = t ?? "";
    if (r === l)
      return;
    const p = e.getRootNode();
    (p instanceof Document || p instanceof ShadowRoot) && p.activeElement === e && e.type !== "range" && (a && t === n || s && e.value.trim() === l) || (e.value = l);
  }
}, Uc = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[ht] = dn(n), zt(e, "change", () => {
      const a = e._modelValue, s = zn(e), i = e.checked, o = e[ht];
      if (G(a)) {
        const r = cs(a, s), l = r !== -1;
        if (i && !l)
          o(a.concat(s));
        else if (!i && l) {
          const p = [...a];
          p.splice(r, 1), o(p);
        }
      } else if (At(a)) {
        const r = new Set(a);
        i ? r.add(s) : r.delete(s), o(r);
      } else
        o(tr(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: pi,
  beforeUpdate(e, t, n) {
    e[ht] = dn(n), pi(e, t, n);
  }
};
function pi(e, { value: t, oldValue: n }, a) {
  e._modelValue = t;
  let s;
  if (G(t))
    s = cs(t, a.props.value) > -1;
  else if (At(t))
    s = t.has(a.props.value);
  else {
    if (t === n) return;
    s = Mt(t, tr(e, !0));
  }
  e.checked !== s && (e.checked = s);
}
const bn = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, a) {
    e._modelValue = t, zt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (l) => l.selected).map(
        (l) => n ? Bn(zn(l)) : zn(l)
      ), i = e.multiple, o = i ? At(e._modelValue) ? new Set(s) : s : s[0], r = e._pendingValue = [
        i,
        i ? G(o) ? s.slice() : s : o
      ];
      try {
        e[ht](o);
      } finally {
        fo(() => {
          e._pendingValue === r && (e._pendingValue = void 0);
        });
      }
    }), e[ht] = dn(a);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    fi(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[ht] = dn(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const a = e._pendingValue;
    e._pendingValue = void 0, (!a || a[0] !== e.multiple || !Vc(t, a[1], a[0])) && fi(e, t, n);
  }
};
function Vc(e, t, n) {
  if (!n || G(e)) return Mt(e, t);
  if (At(e)) {
    if (e.size !== t.length) return !1;
    for (const a of t)
      if (!e.has(a)) return !1;
    return !0;
  }
  return !1;
}
function fi(e, t, n = !1) {
  const a = e.multiple, s = G(t);
  if (!(a && !s && !At(t))) {
    for (let i = 0, o = e.options.length; i < o; i++) {
      const r = e.options[i], l = zn(r);
      if (a)
        if (s) {
          const p = typeof l;
          p === "string" || p === "number" ? r.selected = t.some((f) => String(f) === String(l)) : r.selected = cs(t, l) > -1;
        } else
          r.selected = t.has(l) || n && typeof l == "string" && t.has(Bn(l));
      else if (Mt(zn(r), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !a && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function zn(e) {
  return "_value" in e ? e._value : e.value;
}
function tr(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const Hc = ["ctrl", "shift", "alt", "meta"], Kc = {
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
  exact: (e, t) => Hc.some((n) => e[`${n}Key`] && !t.includes(n))
}, Nt = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), a = t.join(".");
  return n[a] || (n[a] = ((s, ...i) => {
    for (let o = 0; o < t.length; o++) {
      const r = Kc[t[o]];
      if (r && r(s, t)) return;
    }
    return e(s, ...i);
  }));
}, qc = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Gc = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), a = t.join("."), s = n[a];
  if (s) return s;
  const i = t.some((o) => o === "left" || o === "right");
  return n[a] = ((o) => {
    if (!("key" in o))
      return i ? e(o) : void 0;
    const r = Ut(o.key);
    if (t.some(
      (l) => l === r || qc[l] === r
    ))
      return e(o);
  });
}, Wc = /* @__PURE__ */ Se({ patchProp: jc }, mc);
let gi;
function Xc() {
  return gi || (gi = Xl(Wc));
}
const Yc = ((...e) => {
  const t = Xc().createApp(...e), { mount: n } = t;
  return t.mount = (a) => {
    const s = Zc(a);
    if (!s) return;
    const i = t._component;
    !se(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const o = n(s, !1, Jc(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), o;
  }, t;
});
function Jc(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Zc(e) {
  return Ce(e) ? document.querySelector(e) : e;
}
const Qc = ["innerHTML"], ed = /* @__PURE__ */ Dn({
  __name: "BsaIcon",
  props: {
    name: {},
    size: {}
  },
  setup(e) {
    const t = e, n = {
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
      copy: '<rect x="8" y="8" width="11" height="12" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v10A1.5 1.5 0 0 0 5.5 17H8"/>',
      sparkles: '<path d="M12 3.5c.6 3.6 1.7 4.7 5.3 5.3-3.6.6-4.7 1.7-5.3 5.3-.6-3.6-1.7-4.7-5.3-5.3 3.6-.6 4.7-1.7 5.3-5.3z"/><path d="M18.5 14c.3 1.5.7 1.9 2.2 2.2-1.5.3-1.9.7-2.2 2.2-.3-1.5-.7-1.9-2.2-2.2 1.5-.3 1.9-.7 2.2-2.2z"/>',
      trash: '<path d="M4.5 6.5h15M9.5 6.5v-2h5v2M6.8 6.5l.8 13h8.8l.8-13"/>',
      gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/><path d="M12 8.5v12"/><path d="M12 8.5H8.5a2 2 0 1 1 0-4C10.8 4.5 12 8.5 12 8.5z"/><path d="M12 8.5h3.5a2 2 0 1 0 0-4C13.2 4.5 12 8.5 12 8.5z"/>',
      check: '<path d="M5 12.5 10 17.5 19 7"/>',
      image: '<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17.5 10 12l4 4 3-3 3.5 3.5"/>'
    }, a = J(() => n[t.name] ?? ""), s = J(() => t.size ? typeof t.size == "number" ? `${t.size}px` : t.size : "1em");
    return (i, o) => (S(), T("svg", {
      class: "bsa-icon",
      style: jt({ width: s.value, height: s.value }),
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "1.75",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
      innerHTML: a.value
    }, null, 12, Qc));
  }
}), Fn = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [a, s] of t)
    n[a] = s;
  return n;
}, W = /* @__PURE__ */ Fn(ed, [["__scopeId", "data-v-31a53d0d"]]), hi = /* @__PURE__ */ new Set(["sillytavern system", "system", "assistant"]);
function nr() {
  const e = an();
  if (!e || !(!!((e.getCurrentChatId?.() ?? e.chatId ?? "") || "") || e.characterId !== void 0 && e.characterId !== null && String(e.characterId) !== "" || !!e.groupId)) return "";
  const a = typeof e.name2 == "string" ? e.name2.trim() : "";
  if (a && !hi.has(a.toLowerCase()))
    return a;
  if (Array.isArray(e.chat))
    for (let s = e.chat.length - 1; s >= 0; s--) {
      const i = e.chat[s];
      if (!i || i.is_user || i.is_system) continue;
      const o = typeof i.name == "string" ? i.name.trim() : "";
      if (o && !hi.has(o.toLowerCase())) return o;
    }
  return "";
}
function an() {
  try {
    return globalThis.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function lt(e) {
  if (!e || typeof e != "string") return "";
  let t = e.trim();
  t = t.replace(/^https?:\/\/[^/]+/i, ""), t = t.replace(/[?#].*$/, "");
  try {
    t = decodeURIComponent(t);
  } catch {
  }
  return t = t.replace(/^\/+/, ""), t;
}
function tt(e) {
  const t = lt(e);
  return t ? "/" + t.split("/").filter(Boolean).map((n) => encodeURIComponent(n)).join("/") : "";
}
function td(e) {
  const t = new TextEncoder().encode(e);
  let n = "";
  const a = 32768;
  for (let s = 0; s < t.length; s += a)
    n += String.fromCharCode(...t.subarray(s, s + a));
  return btoa(n);
}
async function nd(e, t) {
  const n = an();
  if (!n?.getRequestHeaders) return !1;
  try {
    const a = JSON.stringify(t);
    return (await fetch("/api/files/upload", {
      method: "POST",
      headers: n.getRequestHeaders(),
      body: JSON.stringify({
        name: e,
        data: td(a)
      })
    })).ok;
  } catch (a) {
    return console.warn("[特典集邮册] 保存独立数据文件失败", a), !1;
  }
}
async function ad(e, t = 6e3) {
  const n = new AbortController(), a = setTimeout(() => n.abort(), t);
  try {
    const s = await fetch(`/user/files/${encodeURIComponent(e)}?t=${Date.now()}`, {
      cache: "no-store",
      signal: n.signal
    });
    return s.ok ? await s.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(a);
  }
}
async function ua(e, t) {
  const n = an();
  if (!n?.getRequestHeaders) throw new Error("SillyTavern 上下文不可用");
  const a = await fetch(e, {
    method: "POST",
    headers: n.getRequestHeaders(),
    body: JSON.stringify(t)
  });
  if (!a.ok) throw new Error(`ST 接口失败 (${a.status})`);
  return await a.json();
}
async function ar() {
  const e = await ua("/api/images/folders", {});
  return Array.isArray(e) ? e.filter((t) => typeof t == "string") : [];
}
async function sr(e, t = "desc") {
  const n = await ua("/api/images/list", {
    folder: e,
    sortField: "date",
    sortOrder: t
  });
  return Array.isArray(n) ? n.filter((a) => typeof a == "string") : [];
}
function et(e) {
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
  const n = t.match(/(\d{4})[./年-](\d{1,2})[./月-](\d{1,2})/);
  if (n) {
    const o = Number(n[1]), r = Number(n[2]), l = Number(n[3]);
    if (o >= 2e3 && o <= 2100 && r >= 1 && r <= 12 && l >= 1 && l <= 31) {
      const p = new Date(o, r - 1, l).getTime();
      if (Number.isFinite(p) && p > 9466848e5) return p;
    }
  }
  const a = t.match(/(?:^|[^\d])(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:[^\d]|$)/);
  if (a) {
    const o = new Date(Number(a[1]), Number(a[2]) - 1, Number(a[3])).getTime();
    if (Number.isFinite(o) && o > 9466848e5) return o;
  }
  const s = t.replace(/\b(\d{1,2})(st|nd|rd|th)\b/gi, "$1").replace(/@(\d{1,2})h\s*(\d{1,2})m(?:\s*(\d{1,2})s)?(?:\s*\d+ms)?/i, " $1:$2:$3").replace(/(\d)(am|pm)\b/i, "$1 $2"), i = Date.parse(s);
  return Number.isFinite(i) && i > 9466848e5 && i < 41024448e5 ? i : null;
}
function sd(e, t) {
  if (!Array.isArray(e?.characters) || !t) return [];
  const n = t.trim().toLowerCase(), a = [], s = [];
  for (const i of e.characters) {
    if (!i) continue;
    const o = (i.name || "").trim().toLowerCase(), r = (i.data?.name || "").trim().toLowerCase(), l = (i.avatar || "").replace(/\.png$/i, "").trim().toLowerCase();
    o === n || r === n || l === n ? a.push(i) : (o && (o.startsWith(n) || n.startsWith(o)) || l && (l.startsWith(n) || n.startsWith(l))) && s.push(i);
  }
  return a.length ? a : s;
}
async function id(e, t = []) {
  const n = e.trim();
  if (!n) return { timestamp: null, sourceLabel: "" };
  const a = [], s = an(), i = nr(), o = i && i.toLowerCase() === n.toLowerCase();
  if (o) {
    const x = et(s?.chatMetadata?.create_date);
    x && a.push(x);
  }
  if (Array.isArray(s?.chat))
    for (let x = 0; x < Math.min(s.chat.length, o ? 12 : 40); x++) {
      const M = s.chat[x];
      if (!M || !o && (M.name || "").trim().toLowerCase() !== n.toLowerCase()) continue;
      const E = et(M.send_date);
      if (E) {
        a.push(E);
        break;
      }
    }
  const r = sd(s, n), l = /* @__PURE__ */ new Set();
  for (const x of r)
    x.avatar && l.add(x.avatar);
  l.size || l.add(`${n}.png`);
  for (const x of l)
    try {
      const M = await ua("/api/characters/chats", {
        avatar_url: x,
        simple: !0
      });
      if (!Array.isArray(M) || !M.length) continue;
      let E = !1;
      for (const C of M) {
        const h = typeof C == "string" ? C : C && typeof C == "object" ? String(C.file_name ?? C.file_id ?? "") : "", j = et(h);
        j ? a.push(j) : h && (E = !0);
      }
      if (E)
        try {
          const C = await ua("/api/characters/chats", {
            avatar_url: x,
            metadata: !0
          });
          if (Array.isArray(C))
            for (const h of C) {
              if (!h || typeof h != "object") continue;
              const j = h, F = [
                et(j.chat_metadata?.create_date),
                et(j.file_name),
                et(j.file_id),
                et(j.last_mes)
              ].filter((D) => D !== null);
              F.length && a.push(Math.min(...F));
            }
        } catch {
        }
    } catch {
    }
  if (a.length > 0)
    return { timestamp: Math.min(...a), sourceLabel: "已自动读取最早聊天记录日期" };
  const p = [];
  for (const x of r) {
    const M = [
      et(x.date_added),
      et(x.create_date),
      et(x.data?.create_date),
      et(x.date_last_chat)
    ];
    for (const E of M)
      E && p.push(E);
  }
  if (p.length > 0)
    return { timestamp: Math.min(...p), sourceLabel: "已读取角色卡入库日期（未查到带日期历史聊天）" };
  const f = [];
  try {
    const x = await ar(), M = `柏宝绘_${n}`;
    if (x.includes(M)) {
      const C = (await sr(M, "asc")).find((h) => /^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(h));
      if (C) {
        const h = ir(C);
        if (h) {
          const j = await fetch(h);
          if (j.ok) {
            const F = await j.json(), D = et(F?.createdAt);
            D && f.push(D);
          }
        }
      }
    }
  } catch {
  }
  if (f.length > 0)
    return { timestamp: Math.min(...f), sourceLabel: "已读取该角色首张生图日期" };
  const m = t.filter(
    (x) => typeof x == "number" && Number.isFinite(x) && x > 9466848e5
  );
  return m.length ? { timestamp: Math.min(...m), sourceLabel: "未查到更早聊天记录，暂按首张特典日（可手动修改）" } : { timestamp: null, sourceLabel: "未探测到日期，请手动选择" };
}
function ir(e) {
  const t = e.split("/").pop() ?? "";
  return /^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(t) ? `/user/files/${t.replace(/\.[^./]*$/, "")}.json` : "";
}
const od = { class: "bsa-stamp-frame" }, rd = { class: "bsa-stamp-top" }, ld = { class: "bsa-stamp-serial" }, cd = { class: "bsa-stamp-badges" }, dd = {
  key: 0,
  class: "bsa-badge bsa-badge--archived"
}, ud = {
  key: 1,
  class: "bsa-badge bsa-badge--count"
}, pd = {
  key: 2,
  class: "bsa-badge bsa-badge--nsfw"
}, fd = { class: "bsa-stamp-media" }, gd = ["src", "alt"], hd = {
  key: 0,
  class: "bsa-foil-sheen",
  "aria-hidden": "true"
}, bd = {
  key: 1,
  class: "bsa-privacy-veil"
}, md = { class: "bsa-seal-emblem" }, vd = { class: "bsa-veil-title" }, xd = {
  key: 3,
  class: "bsa-postmark-svg",
  viewBox: "0 0 88 88",
  "aria-hidden": "true"
}, yd = {
  x: "44",
  y: "47",
  "text-anchor": "middle",
  "font-size": "9.5",
  "font-weight": "700",
  fill: "currentColor"
}, kd = {
  key: 1,
  class: "bsa-stamp-broken"
}, wd = {
  key: 2,
  class: "bsa-stamp-empty"
}, Cd = {
  class: "bsa-empty-ornament",
  "aria-hidden": "true"
}, _d = { class: "bsa-empty-label" }, Sd = { class: "bsa-empty-cat" }, Td = { class: "bsa-stamp-foot" }, Id = ["title"], Ed = { class: "bsa-stamp-meta" }, Ad = { class: "bsa-stamp-sub" }, Md = {
  key: 0,
  class: "bsa-stamp-date"
}, Od = /* @__PURE__ */ Dn({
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
    const n = e, a = t, s = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(!1);
    Xe(
      () => [n.item.presetId, n.item.coverPath, n.privacyMask],
      () => {
        s.value = !1, i.value = !1;
      }
    );
    const o = J(() => n.item.coverPath ? tt(n.item.coverPath) : ""), r = J(() => n.privacyMask && n.item.isNsfw && !i.value), l = J(() => n.item.visibleImages.length), p = J(() => `NO.${String(n.index + 1).padStart(3, "0")}`), f = J(() => {
      const C = n.item.lastUnlockedAt || n.item.firstUnlockedAt;
      if (!C) return "POST";
      const h = new Date(C), j = h.getFullYear(), F = String(h.getMonth() + 1).padStart(2, "0"), D = String(h.getDate()).padStart(2, "0");
      return `${j}.${F}.${D}`;
    }), m = J(() => {
      if (!n.item.unlocked) return n.item.categoryLabel;
      if (n.activeCharacter)
        return l.value > 1 ? `${n.activeCharacter} · ${l.value} 张` : n.activeCharacter;
      const C = n.item.triggeredCharacters;
      return C.length ? C.length === 1 ? C[0].name : `${C[0].name} 等 ${C.length} 位` : n.item.categoryLabel;
    }), x = J(() => `bsa-tape--${n.index % 4 + 1}`), M = J(() => {
      if (n.theme !== "star-journal") return {};
      const C = [-1.15, 0.95, -0.7, 1.2, -0.9, 0.75];
      return { "--bsa-tilt": `${C[n.index % C.length]}deg` };
    });
    function E(C) {
      C.stopPropagation(), i.value = !i.value;
    }
    return (C, h) => (S(), T("article", {
      class: Y(["bsa-stamp", [
        `bsa-stamp--${e.theme}`,
        `bsa-stamp--${e.layoutMode}`,
        e.item.unlocked ? "is-unlocked" : "is-locked",
        { "is-masked": r.value, "is-archived": e.item.archived }
      ]]),
      style: jt(M.value),
      role: "button",
      tabindex: "0",
      onClick: h[1] || (h[1] = (j) => a("open", e.item)),
      onKeydown: h[2] || (h[2] = Gc(Nt((j) => a("open", e.item), ["prevent"]), ["enter"]))
    }, [
      e.theme === "star-journal" ? (S(), T("div", {
        key: 0,
        class: Y(["bsa-washi-tape", x.value]),
        "aria-hidden": "true"
      }, null, 2)) : X("", !0),
      c("div", od, [
        c("div", rd, [
          c("span", ld, I(p.value), 1),
          c("div", cd, [
            e.item.archived ? (S(), T("span", dd, "绝版")) : X("", !0),
            e.item.unlocked && l.value > 1 ? (S(), T("span", ud, "×" + I(l.value), 1)) : X("", !0),
            e.item.isNsfw && !e.privacyMask ? (S(), T("span", pd, "私密")) : X("", !0)
          ])
        ]),
        c("div", fd, [
          e.item.unlocked && o.value && !s.value ? (S(), T(ie, { key: 0 }, [
            c("img", {
              class: Y(["bsa-stamp-img", { "is-blurred": r.value }]),
              src: o.value,
              alt: r.value ? "私密特典已遮罩" : e.item.displayTitle,
              loading: "lazy",
              decoding: "async",
              onError: h[0] || (h[0] = (j) => s.value = !0)
            }, null, 42, gd),
            e.theme === "obsidian-gold" && !r.value ? (S(), T("div", hd)) : X("", !0),
            r.value ? (S(), T("div", bd, [
              c("div", md, [
                B(W, {
                  name: "lock",
                  size: 18
                })
              ]),
              c("span", vd, I(e.theme === "royal-post" ? "火漆封缄" : e.theme === "star-journal" ? "硫酸纸遮罩" : "私密典藏"), 1),
              c("button", {
                type: "button",
                class: "bsa-peek-btn",
                title: "临时掀开预览",
                onClick: E
              }, [
                B(W, {
                  name: "eye",
                  size: 13
                }),
                h[3] || (h[3] = c("span", null, "掀开预览", -1))
              ])
            ])) : e.privacyMask && e.item.isNsfw && i.value ? (S(), T("button", {
              key: 2,
              type: "button",
              class: "bsa-remask-btn",
              title: "重新盖上私密遮罩",
              onClick: E
            }, [
              B(W, {
                name: "eye-off",
                size: 13
              })
            ])) : X("", !0),
            e.theme === "royal-post" && !r.value ? (S(), T("svg", xd, [
              h[4] || (h[4] = ac('<circle cx="44" cy="44" r="39" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2" data-v-80d540bb></circle><circle cx="44" cy="44" r="31" fill="none" stroke="currentColor" stroke-width="1.2" data-v-80d540bb></circle><line x1="14" y1="36" x2="74" y2="36" stroke="currentColor" stroke-width="1" data-v-80d540bb></line><line x1="14" y1="52" x2="74" y2="52" stroke="currentColor" stroke-width="1" data-v-80d540bb></line><text x="44" y="27" text-anchor="middle" font-size="8" letter-spacing="1.6" fill="currentColor" data-v-80d540bb>POSTAGE</text>', 5)),
              c("text", yd, I(f.value), 1),
              h[5] || (h[5] = c("text", {
                x: "44",
                y: "65",
                "text-anchor": "middle",
                "font-size": "7.5",
                "letter-spacing": "1.4",
                fill: "currentColor"
              }, "COLLECTED", -1))
            ])) : X("", !0)
          ], 64)) : e.item.unlocked && s.value ? (S(), T("div", kd, [
            B(W, {
              name: "image",
              size: 24
            }),
            h[6] || (h[6] = c("span", { class: "bsa-broken-title" }, "原图链路失效", -1)),
            h[7] || (h[7] = c("span", { class: "bsa-broken-sub" }, "点击切换同款或整理", -1))
          ])) : (S(), T("div", wd, [
            c("div", Cd, [
              B(W, {
                name: e.item.isNsfw && e.privacyMask ? "lock" : "stamp",
                size: 24
              }, null, 8, ["name"])
            ]),
            c("span", _d, I(e.item.isNsfw && e.privacyMask ? "私密待寄达" : "待寄达 · UNCOLLECTED"), 1),
            c("span", Sd, I(e.item.categoryLabel), 1)
          ]))
        ]),
        c("div", Td, [
          c("div", {
            class: "bsa-stamp-title",
            title: r.value && !e.item.unlocked ? "私密特典" : e.item.displayTitle
          }, I(!e.item.unlocked && r.value ? "私密限定 · 未解锁" : e.item.displayTitle), 9, Id),
          c("div", Ed, [
            c("span", Ad, I(m.value), 1),
            e.item.unlocked ? (S(), T("span", Md, I(f.value), 1)) : X("", !0)
          ])
        ])
      ])
    ], 38));
  }
}), $d = /* @__PURE__ */ Fn(Od, [["__scopeId", "data-v-80d540bb"]]), Ld = /\b(nsfw|r18|r-18|explicit|questionable|nude|completely\s+nude|naked|topless|bottomless|nipples?|areolae?|pussy|vagina|vaginal|penis|cock|testicles?|scrotum|cum|ejaculation|semen|fellatio|blowjob|paizuri|titfuck|handjob|footjob|sex|having\s+sex|intercourse|penetration|cowgirl\s+position|doggy\s+style|missionary|gangbang|threesome|orgasm|ahegao|bdsm|bondage|shibari|lactation|breast\s+grab|grope|groping|uncensored|censored|mosaic\s+censoring|bar\s+censor|erection|cameltoe|spread\s+pussy|spread\s+legs\s+nude|lingerie|micro\s+bikini|pasties|see-through\s+nipples?|camel\s+toe|sex\s+toy|vibrator|dildo|masturbation|fingering|cunnilingus|anilingus|anal|butt\s+plug|spitroast|imminent\s+rape|tentacle\s+sex|after\s+sex|post-sex|sweaty\s+sex|love\s+hotel\s+bed\s+nude)\b/i, Pd = /(私密限定|色情|情色|裸体|全裸|半裸|露点|乳头|乳晕|性爱|做爱|交合|高潮|潮吹|阿黑颜|束缚调教|绳艺调教|口交|乳交|足交|手交|自慰|情趣内衣|情趣睡衣|成人限定|里番|禁断床笫|床事|欢爱|事后温存|浴后裸|无码|肉欲|色气满满|18禁|R18)/i;
function Dt(e) {
  return !e || typeof e != "string" ? !1 : Ld.test(e) || Pd.test(e);
}
function Ea(e) {
  return e.isNsfw || e.category === "nsfw" ? !0 : Dt(e.name) || Dt(e.prompt);
}
function tn(e, t, n) {
  return typeof e.manualNsfw == "boolean" ? e.manualNsfw : n && Ea(n) || t && (t.isNsfwSnapshot || t.originalCategory === "nsfw" || Dt(t.originalTitle)) ? !0 : Dt(e.prompt) || Dt(e.note);
}
function bi(e, t, n) {
  return e ? tn(e, t, n) : n ? Ea(n) : t ? !!(t.isNsfwSnapshot || t.originalCategory === "nsfw" || Dt(t.originalTitle)) : !1;
}
const or = "bonus_stamp_album_v1.json", rr = "bonus_stamp_album", lr = "bsa_stamp_album_cache_v1";
function cr() {
  return {
    theme: "royal-post",
    layoutMode: "grid9",
    privacyMask: !0,
    showUnlockToast: !0,
    showLockedInCharacterView: !1,
    characterThemes: {}
  };
}
function ks() {
  return {
    v: 1,
    updatedAt: 0,
    slots: {}
  };
}
const y = /* @__PURE__ */ ya({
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
  data: ks(),
  prefs: cr(),
  toast: null
});
let Gn = null, Yt = null, zd = 0, ws = null, dr = null;
function ur(e) {
  ws = e;
}
function pr(e) {
  dr = e;
}
function en() {
  const e = nr();
  return y.currentChatCharacter = e, e;
}
function Cs(e) {
  let t = 3735928559, n = 1103547991;
  for (let a = 0; a < e.length; a++) {
    const s = e.charCodeAt(a);
    t = Math.imul(t ^ s, 2654435761), n = Math.imul(n ^ s, 1597334677);
  }
  return t = Math.imul(t ^ t >>> 16, 2246822507) ^ Math.imul(n ^ n >>> 13, 3266489909), n = Math.imul(n ^ n >>> 16, 2246822507) ^ Math.imul(t ^ t >>> 13, 3266489909), (4294967296 * (2097151 & n) + (t >>> 0)).toString(16).padStart(14, "0");
}
function Nd(e) {
  const t = typeof e.presetId == "string" ? e.presetId.trim() : "";
  if (t) return t;
  const n = (e.title || "").trim() || "untitled";
  return `legacy_${Cs(n.toLowerCase())}`;
}
function mi(e) {
  return e === "royal-post" || e === "star-journal" || e === "obsidian-gold";
}
function Bd(e) {
  return e === "grid9" || e === "grid24";
}
function jd() {
  const t = an()?.extensionSettings?.[rr], n = cr();
  if (t && typeof t == "object" && (mi(t.theme) && (n.theme = t.theme), Bd(t.layoutMode) && (n.layoutMode = t.layoutMode), typeof t.privacyMask == "boolean" && (n.privacyMask = t.privacyMask), typeof t.showUnlockToast == "boolean" && (n.showUnlockToast = t.showUnlockToast), typeof t.showLockedInCharacterView == "boolean" && (n.showLockedInCharacterView = t.showLockedInCharacterView), t.characterThemes && typeof t.characterThemes == "object"))
    for (const [a, s] of Object.entries(t.characterThemes))
      a.trim() && mi(s) && (n.characterThemes[a.trim()] = s);
  y.prefs = n;
}
function Nn() {
  const e = an();
  e?.extensionSettings && (e.extensionSettings[rr] = {
    theme: y.prefs.theme,
    layoutMode: y.prefs.layoutMode,
    privacyMask: y.prefs.privacyMask,
    showUnlockToast: y.prefs.showUnlockToast,
    showLockedInCharacterView: y.prefs.showLockedInCharacterView,
    characterThemes: { ...y.prefs.characterThemes }
  }, e.saveSettingsDebounced?.());
}
function vi() {
  return y.prefs.layoutMode = y.prefs.layoutMode === "grid24" ? "grid9" : "grid24", Nn(), y.prefs.layoutMode;
}
function Dd(e) {
  return e && y.prefs.characterThemes[e] ? y.prefs.characterThemes[e] : y.prefs.theme;
}
function Rd(e, t) {
  t ? y.prefs.characterThemes[t] = e : y.prefs.theme = e, Nn();
}
function Fd(e) {
  delete y.prefs.characterThemes[e], Nn();
}
function Ud(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = lt(typeof t.path == "string" ? t.path : "");
  return n ? {
    id: typeof t.id == "string" && t.id ? t.id : `img_${Cs(n)}`,
    path: n,
    character: typeof t.character == "string" && t.character.trim() ? t.character.trim() : "未命名角色",
    cast: Array.isArray(t.cast) ? t.cast.filter((a) => typeof a == "string" && !!a.trim()) : [],
    note: typeof t.note == "string" ? t.note : "",
    prompt: typeof t.prompt == "string" ? t.prompt : "",
    seed: typeof t.seed == "number" && Number.isFinite(t.seed) ? t.seed : null,
    floor: typeof t.floor == "number" && Number.isInteger(t.floor) ? t.floor : null,
    chatId: typeof t.chatId == "string" ? t.chatId : null,
    unlockedAt: typeof t.unlockedAt == "number" && Number.isFinite(t.unlockedAt) ? t.unlockedAt : 0,
    ...typeof t.manualNsfw == "boolean" ? { manualNsfw: t.manualNsfw } : {}
  } : null;
}
function pa(e) {
  if (!e || typeof e != "object") return ks();
  const t = e, n = {};
  if (t.slots && typeof t.slots == "object")
    for (const [a, s] of Object.entries(t.slots)) {
      if (!a || !s || typeof s != "object") continue;
      const i = s, o = /* @__PURE__ */ new Set(), r = [];
      if (Array.isArray(i.images))
        for (const m of i.images) {
          const x = Ud(m);
          !x || o.has(x.path) || (o.add(x.path), r.push(x));
        }
      if (!r.length) continue;
      r.sort((m, x) => m.unlockedAt - x.unlockedAt);
      const l = {};
      if (i.characterCovers && typeof i.characterCovers == "object")
        for (const [m, x] of Object.entries(i.characterCovers)) {
          const M = lt(typeof x == "string" ? x : "");
          m && M && o.has(M) && (l[m] = M);
        }
      const p = lt(typeof i.globalCoverPath == "string" ? i.globalCoverPath : ""), f = p && o.has(p) ? p : r[r.length - 1].path;
      n[a] = {
        presetId: typeof i.presetId == "string" && i.presetId ? i.presetId : a,
        originalTitle: typeof i.originalTitle == "string" && i.originalTitle.trim() ? i.originalTitle.trim() : a,
        originalCategory: typeof i.originalCategory == "string" && i.originalCategory ? i.originalCategory : "editorial",
        originalCategoryLabel: typeof i.originalCategoryLabel == "string" && i.originalCategoryLabel.trim() ? i.originalCategoryLabel.trim() : "画报媒介",
        firstUnlockedAt: typeof i.firstUnlockedAt == "number" && i.firstUnlockedAt > 0 ? i.firstUnlockedAt : r[0].unlockedAt,
        lastUnlockedAt: typeof i.lastUnlockedAt == "number" && i.lastUnlockedAt > 0 ? i.lastUnlockedAt : r[r.length - 1].unlockedAt,
        globalCoverPath: f,
        characterCovers: l,
        isNsfwSnapshot: !!i.isNsfwSnapshot,
        images: r
      };
    }
  return {
    v: 1,
    updatedAt: typeof t.updatedAt == "number" && Number.isFinite(t.updatedAt) ? t.updatedAt : 0,
    slots: n
  };
}
function xi(e, t) {
  const n = pa(e), a = pa(t);
  for (const [s, i] of Object.entries(a.slots)) {
    const o = n.slots[s];
    if (!o) {
      n.slots[s] = i;
      continue;
    }
    const r = new Set(o.images.map((l) => l.path));
    for (const l of i.images)
      r.has(l.path) || (o.images.push(l), r.add(l.path));
    o.images.sort((l, p) => l.unlockedAt - p.unlockedAt), o.firstUnlockedAt = Math.min(o.firstUnlockedAt || 1 / 0, i.firstUnlockedAt || 1 / 0), Number.isFinite(o.firstUnlockedAt) || (o.firstUnlockedAt = 0), o.lastUnlockedAt = Math.max(o.lastUnlockedAt, i.lastUnlockedAt);
    for (const [l, p] of Object.entries(i.characterCovers))
      !o.characterCovers[l] && r.has(p) && (o.characterCovers[l] = p);
  }
  return n.updatedAt = Math.max(n.updatedAt, a.updatedAt), n;
}
function Vd() {
  try {
    if (typeof localStorage > "u") return null;
    const e = localStorage.getItem(lr);
    return e ? pa(JSON.parse(e)) : null;
  } catch {
    return null;
  }
}
function _s(e) {
  try {
    if (typeof localStorage > "u") return;
    localStorage.setItem(lr, JSON.stringify(e));
  } catch {
  }
}
async function Hd() {
  jd();
  const e = Vd(), t = await ad(or), n = t ? pa(t) : null;
  n && e ? y.data = n.updatedAt >= e.updatedAt ? xi(n, e) : xi(e, n) : n ? y.data = n : e ? y.data = e : y.data = ks(), _s(y.data), y.hydrated = !0, ws?.();
}
function nn() {
  y.data.updatedAt = Date.now(), _s(y.data), ws?.(), Gn && clearTimeout(Gn), Gn = setTimeout(() => {
    Gn = null, Qn();
  }, 500);
}
async function Qn() {
  y.saving = !0;
  try {
    return _s(y.data), await nd(or, y.data);
  } finally {
    y.saving = !1;
  }
}
function fa(e, t = {}) {
  const n = lt(e.path), a = Nd(e.bonus), s = e.character.trim() || "未命名角色", i = (e.bonus.title || "").trim() || a;
  if (!n)
    return { added: !1, isNewSlot: !1, slotKey: a, title: i, character: s, path: "" };
  let o = y.data.slots[a];
  const r = !o, l = y.library?.presets.find((m) => m.id === a), p = !!(e.categoryIsNsfw || e.bonus.category === "nsfw" || l && Ea(l) || Dt(i) || Dt(e.prompt));
  if (!o) {
    const m = (e.bonus.categoryLabel || "").trim() || l?.categoryLabel || Yd(e.bonus.category);
    o = {
      presetId: a,
      originalTitle: i,
      originalCategory: e.bonus.category || "editorial",
      originalCategoryLabel: m,
      firstUnlockedAt: e.unlockedAt || Date.now(),
      lastUnlockedAt: e.unlockedAt || Date.now(),
      globalCoverPath: n,
      characterCovers: { [s]: n },
      isNsfwSnapshot: p,
      images: []
    }, y.data.slots[a] = o;
  }
  if (o.images.some((m) => m.path === n))
    return { added: !1, isNewSlot: !1, slotKey: a, title: o.originalTitle, character: s, path: n };
  const f = {
    id: `img_${Cs(n)}`,
    path: n,
    character: s,
    cast: Array.isArray(e.bonus.cast) ? [...e.bonus.cast] : [],
    note: e.bonus.note || "",
    prompt: e.prompt || "",
    seed: e.seed ?? null,
    floor: e.floor ?? null,
    chatId: e.chatId ?? null,
    unlockedAt: e.unlockedAt || Date.now()
  };
  return o.images.push(f), o.images.sort((m, x) => m.unlockedAt - x.unlockedAt), f.unlockedAt > 0 && (o.firstUnlockedAt = o.firstUnlockedAt ? Math.min(o.firstUnlockedAt, f.unlockedAt) : f.unlockedAt, o.lastUnlockedAt = Math.max(o.lastUnlockedAt, f.unlockedAt)), o.globalCoverPath || (o.globalCoverPath = n), o.characterCovers[s] || (o.characterCovers[s] = n), p && (o.isNsfwSnapshot = !0), t.persist !== !1 && nn(), t.notifyToast && y.prefs.showUnlockToast && Kd({
    presetId: a,
    title: o.originalTitle,
    character: s,
    path: n,
    isNewSlot: r,
    isNsfw: tn(f, o, l ?? null)
  }), { added: !0, isNewSlot: r, slotKey: a, title: o.originalTitle, character: s, path: n };
}
function Kd(e) {
  Yt && clearTimeout(Yt), y.toast = { ...e, id: ++zd }, Yt = setTimeout(() => {
    y.toast = null, Yt = null;
  }, 5200);
}
function Va() {
  Yt && clearTimeout(Yt), Yt = null, y.toast = null;
}
function qd(e, t) {
  const n = y.data.slots[e], a = lt(t);
  return !n || !n.images.some((s) => s.path === a) ? !1 : (n.globalCoverPath = a, nn(), !0);
}
function Gd(e, t, n) {
  const a = y.data.slots[e], s = lt(n);
  return !a || !t.trim() || !a.images.some((i) => i.path === s && i.character === t) ? !1 : (a.characterCovers[t] = s, nn(), !0);
}
function Wd(e, t, n) {
  const a = y.data.slots[e], s = lt(t), i = a?.images.find((o) => o.path === s);
  return i ? (n === void 0 ? delete i.manualNsfw : i.manualNsfw = n, nn(), !0) : !1;
}
function Xd(e, t) {
  const n = y.data.slots[e], a = lt(t);
  if (!n) return !1;
  const s = n.images.findIndex((o) => o.path === a);
  if (s < 0) return !1;
  const i = n.images[s];
  if (n.images.splice(s, 1), n.images.length === 0)
    return delete y.data.slots[e], nn(), !0;
  if (n.globalCoverPath === a && (n.globalCoverPath = n.images[n.images.length - 1].path), n.characterCovers[i.character] === a) {
    const o = [...n.images].reverse().find((r) => r.character === i.character);
    o ? n.characterCovers[i.character] = o.path : delete n.characterCovers[i.character];
  }
  return n.firstUnlockedAt = n.images[0].unlockedAt, n.lastUnlockedAt = n.images[n.images.length - 1].unlockedAt, nn(), !0;
}
function Yd(e) {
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
function yi(e, t) {
  if (!e.images.length) return null;
  if (t) {
    const a = e.images.filter((i) => i.character === t);
    if (!a.length) return null;
    const s = e.characterCovers[t];
    if (s) {
      const i = a.find((o) => o.path === s);
      if (i) return i;
    }
    return a[a.length - 1];
  }
  return e.images.find((a) => a.path === e.globalCoverPath) ?? e.images[e.images.length - 1];
}
function ki(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Map();
  for (const n of e.images)
    t.set(n.character, (t.get(n.character) ?? 0) + 1);
  return [...t.entries()].map(([n, a]) => ({ name: n, count: a })).sort((n, a) => a.count - n.count || n.name.localeCompare(a.name, "zh-Hans-CN"));
}
function wi(e, t, n, a = !1) {
  const s = e?.presets ?? [], i = /* @__PURE__ */ new Map();
  for (const l of s) i.set(l.id, l);
  const o = [], r = /* @__PURE__ */ new Set();
  for (const l of s) {
    r.add(l.id);
    const p = t.slots[l.id] ?? null, f = p ? n ? p.images.filter((C) => C.character === n) : p.images : [], m = f.length > 0;
    if (n && !m && !a) continue;
    const x = p ? yi(p, n) : null, M = p ? p.originalTitle : l.name, E = p && p.originalTitle !== l.name ? l.name : null;
    o.push({
      presetId: l.id,
      displayTitle: M,
      currentLibraryTitle: E,
      categoryId: l.category,
      categoryLabel: l.categoryLabel,
      unlocked: m,
      archived: !1,
      coverPath: x?.path ?? null,
      visibleImages: f,
      allImages: p?.images ?? [],
      triggeredCharacters: ki(p),
      isNsfw: bi(x, p, l),
      libraryPrompt: l.prompt,
      firstUnlockedAt: m ? n ? f[0].unlockedAt : p.firstUnlockedAt : null,
      lastUnlockedAt: m ? n ? f[f.length - 1].unlockedAt : p.lastUnlockedAt : null
    });
  }
  for (const l of Object.values(t.slots)) {
    if (r.has(l.presetId)) continue;
    const p = n ? l.images.filter((m) => m.character === n) : l.images;
    if (!p.length) continue;
    const f = yi(l, n);
    o.push({
      presetId: l.presetId,
      displayTitle: l.originalTitle,
      currentLibraryTitle: null,
      categoryId: "__archived__",
      categoryLabel: l.originalCategoryLabel || "典藏旧印",
      unlocked: !0,
      archived: !0,
      coverPath: f?.path ?? null,
      visibleImages: p,
      allImages: l.images,
      triggeredCharacters: ki(l),
      isNsfw: bi(f, l, null),
      libraryPrompt: "",
      firstUnlockedAt: n ? p[0].unlockedAt : l.firstUnlockedAt,
      lastUnlockedAt: n ? p[p.length - 1].unlockedAt : l.lastUnlockedAt
    });
  }
  return o;
}
function Jd(e, t) {
  const n = e?.presets ?? [], a = new Set(n.map((l) => l.id));
  let s = 0, i = 0;
  for (const l of Object.values(t.slots))
    i += l.images.length, a.has(l.presetId) && (s += 1);
  const o = n.length || Object.keys(t.slots).length;
  return { unlockedCount: n.length ? s : Object.keys(t.slots).length, totalCount: o, totalImages: i };
}
function Zd(e, t) {
  const n = e?.presets ?? [], a = e?.categories ?? [], s = new Map(n.map((C) => [C.id, C])), i = /* @__PURE__ */ new Map();
  for (const C of a)
    i.set(C.id, { name: C.name, total: 0, unlocked: 0, isNsfw: !!C.isNsfw });
  let o = 0;
  for (const C of n) {
    const h = i.get(C.category) ?? {
      name: C.categoryLabel,
      total: 0,
      unlocked: 0,
      isNsfw: Ea(C)
    };
    h.total += 1, t.slots[C.id]?.images.length && (h.unlocked += 1, o += 1), i.set(C.category, h);
  }
  let r = 0, l = 0;
  const p = /* @__PURE__ */ new Map(), f = [];
  for (const C of Object.values(t.slots)) {
    const h = s.get(C.presetId) ?? null;
    h || (r += 1), l += C.images.length;
    for (const j of C.images) {
      const F = tn(j, C, h);
      f.push({
        presetId: C.presetId,
        title: C.originalTitle,
        character: j.character,
        path: j.path,
        unlockedAt: j.unlockedAt,
        isNsfw: F
      });
      let D = p.get(j.character);
      D || (D = { slots: /* @__PURE__ */ new Set(), totalImages: 0, lastUnlockedAt: 0, coverPath: null, coverIsNsfw: !1 }, p.set(j.character, D)), D.slots.add(C.presetId), D.totalImages += 1, j.unlockedAt >= D.lastUnlockedAt && (D.lastUnlockedAt = j.unlockedAt, (!F || !D.coverPath) && (D.coverPath = j.path, D.coverIsNsfw = F));
    }
  }
  f.sort((C, h) => h.unlockedAt - C.unlockedAt);
  const m = [...i.entries()].filter(([, C]) => C.total > 0).map(([C, h]) => ({
    id: C,
    name: h.name,
    unlocked: h.unlocked,
    total: h.total,
    percent: h.total > 0 ? Math.round(h.unlocked / h.total * 1e3) / 10 : 0,
    isNsfw: h.isNsfw
  }));
  r > 0 && m.push({
    id: "__archived__",
    name: "典藏旧印（词库外）",
    unlocked: r,
    total: r,
    percent: 100,
    isNsfw: !1,
    archived: !0
  });
  const x = [...p.entries()].map(([C, h]) => ({
    name: C,
    unlockedSlots: h.slots.size,
    totalImages: h.totalImages,
    lastUnlockedAt: h.lastUnlockedAt,
    coverPath: h.coverPath,
    coverIsNsfw: h.coverIsNsfw
  })).sort((C, h) => h.unlockedSlots - C.unlockedSlots || h.totalImages - C.totalImages || C.name.localeCompare(h.name, "zh-Hans-CN")), M = n.length, E = M > 0 ? Math.round(o / M * 1e3) / 10 : 0;
  return {
    totalPresets: M,
    unlockedPresets: o,
    archivedUnlocked: r,
    totalUnlockedAll: o + r,
    totalImages: l,
    percent: E,
    characterCount: x.length,
    categories: m,
    characters: x,
    recentUnlocks: f.slice(0, 6)
  };
}
function Ss(e) {
  en(), dr?.(), y.activeTab = e?.tab ?? "album", y.activeCharacter = e?.character?.trim() ? e.character.trim() : null, y.focusPresetId = e?.presetId?.trim() ? e.presetId.trim() : null, y.modalOpen = !0;
}
function on() {
  y.modalOpen = !1, y.focusPresetId = null;
}
const Qd = "st-baibai-winter-snow-bonus:ready", eu = "st-baibai-winter-snow-bonus:generated";
let bt = null, ns = null, as = null, Ci = !1, _i = !1;
function ga() {
  const e = globalThis.STBaiBaiWinterSnowBonus;
  return !e || typeof e != "object" || e.edition !== "winter-snow" || typeof e.bridgeVersion != "number" || e.bridgeVersion < 1 || typeof e.registerAlbum != "function" || typeof e.getBonusLibrary != "function" ? null : e;
}
function Si() {
  return bt;
}
function fr(e) {
  if (!e || typeof e != "object" || (en(), e.autoCollect === !1)) return;
  fa(
    {
      path: e.path || e.rawPath,
      character: e.character,
      bonus: e.bonus,
      prompt: e.prompt,
      seed: e.seed,
      floor: e.floor,
      chatId: e.chatId,
      unlockedAt: e.createdAt || Date.now()
    },
    { persist: !0, notifyToast: !0 }
  ).added && bt?.notifyAlbumUpdated();
}
function ss() {
  const e = bt ?? ga();
  if (!e) return 0;
  try {
    const t = e.getBonusLibrary();
    if (t && t.autoCollect === !1) return 0;
    const n = e.getCurrentChatBonusEntries();
    let a = 0;
    for (const s of n)
      fa(
        {
          path: s.path || s.rawPath,
          character: s.character,
          bonus: s.bonus,
          prompt: s.prompt,
          seed: s.seed,
          floor: s.floor,
          chatId: s.chatId,
          unlockedAt: s.createdAt || Date.now()
        },
        { persist: !1, notifyToast: !1 }
      ).added && (a += 1);
    return a > 0 && nn(), e.notifyAlbumUpdated(), a;
  } catch (t) {
    return console.warn("[特典集邮册] 读取当前聊天存量盲盒失败", t), 0;
  }
}
function gr() {
  if (_i) return;
  const e = an(), t = e?.eventSource, n = e?.event_types;
  if (!t?.on || !n) return;
  _i = !0;
  const a = () => {
    en(), setTimeout(() => {
      en(), ss();
    }, 180);
  };
  n.CHAT_CHANGED && t.on(n.CHAT_CHANGED, a), n.CHARACTER_MESSAGE_RENDERED && t.on(n.CHARACTER_MESSAGE_RENDERED, () => en());
}
function Ti(e) {
  bt !== e && (tu(), bt = e, y.bridgeConnected = !0, y.bridgeVersion = e.pluginVersion || "", y.library = e.getBonusLibrary(), en(), as = e.subscribeLibraryChange((t) => {
    y.library = t, e.notifyAlbumUpdated();
  }), ns = e.registerAlbum({
    id: "st-bonus-stamp-album",
    name: "特典集邮册",
    version: "0.0.2",
    open: (t) => Ss(t),
    onBonusGenerated: fr,
    getBadgeSummary: () => Jd(y.library, y.data)
  }), ur(() => {
    bt?.notifyAlbumUpdated();
  }), pr(() => {
    const t = bt ?? ga();
    t && (y.library = t.getBonusLibrary(), ss());
  }), gr(), ss());
}
function tu() {
  ns?.(), ns = null, as?.(), as = null, bt = null, y.bridgeConnected = !1, y.bridgeVersion = "", ur(null), pr(null);
}
function Ii() {
  if (Ci) return;
  Ci = !0, en(), gr();
  const e = ga();
  e && Ti(e), typeof window < "u" && (window.addEventListener(Qd, () => {
    const t = ga();
    t && Ti(t);
  }), window.addEventListener(eu, (t) => {
    const n = t.detail;
    n && fr(n);
  }));
}
function nu(e) {
  return bt?.openBonusDraw ? bt.openBonusDraw({ presetId: e }) : !1;
}
const au = { class: "bsa-detail-head" }, su = { class: "bsa-detail-titles" }, iu = { class: "bsa-detail-name-row" }, ou = { class: "bsa-detail-title" }, ru = { class: "bsa-detail-cat" }, lu = {
  key: 0,
  class: "bsa-detail-tag"
}, cu = {
  key: 0,
  class: "bsa-detail-renamed"
}, du = { class: "bsa-detail-head-actions" }, uu = { class: "bsa-detail-body bsa-scroll" }, pu = {
  key: 0,
  class: "bsa-detail-front"
}, fu = ["src", "alt", "title"], gu = {
  key: 1,
  class: "bsa-detail-broken"
}, hu = {
  key: 2,
  class: "bsa-detail-veil"
}, bu = { class: "bsa-veil-seal" }, mu = {
  key: 0,
  class: "bsa-detail-note"
}, vu = { class: "bsa-detail-toolbar" }, xu = {
  key: 1,
  class: "bsa-strip-section"
}, yu = { class: "bsa-strip-label" }, ku = { class: "bsa-strip-list bsa-scroll" }, wu = ["onClick"], Cu = ["src", "alt"], _u = { class: "bsa-strip-char" }, Su = {
  key: 2,
  class: "bsa-chars-bar"
}, Tu = { class: "bsa-chars-label" }, Iu = { class: "bsa-chars-chips" }, Eu = ["onClick"], Au = {
  key: 1,
  class: "bsa-detail-back"
}, Mu = { class: "bsa-postcard" }, Ou = { class: "bsa-postcard-head" }, $u = { class: "bsa-postcard-stamp" }, Lu = { class: "bsa-postcard-grid" }, Pu = { class: "bsa-postcard-row" }, zu = { class: "bsa-v" }, Nu = {
  key: 0,
  class: "bsa-postcard-row"
}, Bu = { class: "bsa-v" }, ju = { class: "bsa-postcard-row" }, Du = { class: "bsa-v" }, Ru = {
  key: 1,
  class: "bsa-postcard-row"
}, Fu = { class: "bsa-v" }, Uu = { class: "bsa-postcard-row" }, Vu = { class: "bsa-v" }, Hu = {
  key: 2,
  class: "bsa-postcard-row"
}, Ku = { class: "bsa-v" }, qu = { class: "bsa-postcard-row" }, Gu = { class: "bsa-v bsa-v--mono" }, Wu = {
  key: 0,
  class: "bsa-postcard-note"
}, Xu = {
  key: 1,
  class: "bsa-postcard-prompt"
}, Yu = { class: "bsa-prompt-head" }, Ju = { class: "bsa-prompt-box bsa-scroll" }, Zu = {
  key: 1,
  class: "bsa-locked-detail"
}, Qu = { class: "bsa-locked-emblem" }, ep = { class: "bsa-locked-desc" }, tp = {
  key: 0,
  class: "bsa-locked-preview"
}, np = {
  key: 0,
  class: "bsa-detail-footnav"
}, ap = ["disabled"], sp = { class: "bsa-slot-nav-hint" }, ip = ["disabled"], op = { class: "bsa-lightbox-top" }, rp = { class: "bsa-lightbox-cap" }, lp = { class: "bsa-lightbox-actions" }, cp = ["src", "alt"], dp = /* @__PURE__ */ Dn({
  __name: "StampDetailModal",
  props: {
    item: {},
    theme: {},
    activeCharacter: {},
    hasPrevSlot: { type: Boolean },
    hasNextSlot: { type: Boolean }
  },
  emits: ["close", "select-character", "drawn", "prev-slot", "next-slot"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(""), o = /* @__PURE__ */ te(!1), r = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(!1), p = /* @__PURE__ */ te(!1), f = /* @__PURE__ */ te(!1), m = /* @__PURE__ */ te(!1), x = J(() => n.item ? n.item.visibleImages.length ? n.item.visibleImages : n.item.allImages : []);
    Xe(
      () => [n.item?.presetId, n.activeCharacter],
      () => {
        s.value = !1, o.value = !1, r.value = !1, p.value = !1, l.value = !1, f.value = !1, m.value = !1, n.item ? i.value = n.item.coverPath || x.value[x.value.length - 1]?.path || "" : i.value = "";
      },
      { immediate: !0 }
    );
    function M() {
      q.value || r.value || !h.value || (m.value = !1, f.value = !0);
    }
    function E() {
      f.value = !1, m.value = !1;
    }
    const C = J(() => {
      if (!x.value.length) return -1;
      const V = x.value.findIndex((L) => L.path === i.value);
      return V >= 0 ? V : x.value.length - 1;
    }), h = J(() => C.value < 0 ? null : x.value[C.value] ?? null);
    function j(V) {
      if (x.value.length <= 1) return;
      const L = (C.value + V + x.value.length) % x.value.length;
      O(x.value[L].path);
    }
    let F = 0, D = 0;
    function ne(V) {
      V.touches.length === 1 && (F = V.touches[0].clientX, D = V.touches[0].clientY);
    }
    function re(V) {
      if (V.changedTouches.length !== 1 || x.value.length <= 1) return;
      const L = V.changedTouches[0].clientX - F, Q = V.changedTouches[0].clientY - D;
      Math.abs(L) > 42 && Math.abs(L) > Math.abs(Q) * 1.35 && j(L < 0 ? 1 : -1);
    }
    const H = J(() => n.item ? y.data.slots[n.item.presetId] ?? null : null), Z = J(
      () => n.item ? y.library?.presets.find((V) => V.id === n.item.presetId) ?? null : null
    ), K = J(() => h.value ? tn(h.value, H.value, Z.value) : !!n.item?.isNsfw), q = J(() => y.prefs.privacyMask && K.value && !o.value), R = J(() => !H.value || !h.value ? !1 : H.value.globalCoverPath === h.value.path), oe = J(() => !n.activeCharacter || !H.value || !h.value ? !1 : H.value.characterCovers[n.activeCharacter] === h.value.path);
    function O(V) {
      i.value = V, r.value = !1, p.value = !1;
    }
    function ae(V) {
      !n.item || !h.value || (V === "character" && n.activeCharacter ? Gd(n.item.presetId, n.activeCharacter, h.value.path) && toastr?.success?.(`已设为「${n.activeCharacter}」专属册封面`, "特典集邮册") : qd(n.item.presetId, h.value.path) && toastr?.success?.("已设为总图鉴封面", "特典集邮册"));
    }
    function ve() {
      if (!n.item || !h.value) return;
      const V = !K.value;
      Wd(n.item.presetId, h.value.path, V), o.value = !V, toastr?.info?.(V ? "已为这张特典开启私密遮罩" : "已取消这张特典的私密遮罩", "特典集邮册");
    }
    function Me() {
      if (!n.item || !h.value) return;
      if (!p.value) {
        p.value = !0;
        return;
      }
      const V = n.item.presetId, L = h.value.path;
      Xd(V, L), p.value = !1;
      const Q = y.data.slots[V]?.images ?? [];
      Q.length ? i.value = Q[Q.length - 1].path : a("close"), toastr?.info?.("已从集邮册移出该条记录（不删原图文件）", "特典集邮册");
    }
    async function pe() {
      const V = h.value?.prompt || n.item?.libraryPrompt || "";
      if (V)
        try {
          await navigator.clipboard.writeText(V), l.value = !0, setTimeout(() => {
            l.value = !1;
          }, 1800);
        } catch {
          toastr?.warning?.("复制失败，请手动选中复制", "特典集邮册");
        }
    }
    function le() {
      if (!n.item) return;
      nu(n.item.presetId) ? (a("drawn"), a("close")) : toastr?.warning?.("请先进入一个角色聊天，再从集邮册补抽这一款盲盒", "特典集邮册");
    }
    function ce(V) {
      if (!V) return "未知时间";
      const L = new Date(V), Q = (he) => String(he).padStart(2, "0");
      return `${L.getFullYear()}-${Q(L.getMonth() + 1)}-${Q(L.getDate())} ${Q(L.getHours())}:${Q(L.getMinutes())}`;
    }
    return (V, L) => e.item ? (S(), T("div", {
      key: 0,
      class: "bsa-detail-mask",
      onClick: L[10] || (L[10] = Nt((Q) => a("close"), ["self"]))
    }, [
      c("div", {
        class: Y(["bsa-detail-sheet", `bsa-theme--${e.theme}`]),
        role: "dialog",
        "aria-modal": "true"
      }, [
        c("header", au, [
          c("div", su, [
            c("div", iu, [
              c("h3", ou, I(!e.item.unlocked && q.value ? "私密限定 · 未解锁" : e.item.displayTitle), 1),
              c("span", ru, I(e.item.categoryLabel), 1),
              e.item.archived ? (S(), T("span", lu, "典藏绝版")) : X("", !0)
            ]),
            e.item.currentLibraryTitle ? (S(), T("p", cu, " 原解锁名已保留 · 当前词库名：" + I(e.item.currentLibraryTitle), 1)) : X("", !0)
          ]),
          c("div", du, [
            e.item.unlocked ? (S(), T("button", {
              key: 0,
              type: "button",
              class: Y(["bsa-action-pill", { "is-active": s.value }]),
              onClick: L[0] || (L[0] = (Q) => s.value = !s.value)
            }, [
              B(W, {
                name: "flip",
                size: 14
              }),
              c("span", null, I(s.value ? "看正面画片" : "翻看邮票背面"), 1)
            ], 2)) : X("", !0),
            c("button", {
              type: "button",
              class: "bsa-close-circle",
              title: "关闭",
              onClick: L[1] || (L[1] = (Q) => a("close"))
            }, [
              B(W, {
                name: "close",
                size: 16
              })
            ])
          ])
        ]),
        c("div", uu, [
          e.item.unlocked && h.value ? (S(), T(ie, { key: 0 }, [
            s.value ? (S(), T("div", Au, [
              c("div", Mu, [
                c("div", Ou, [
                  L[15] || (L[15] = c("span", { class: "bsa-postcard-kicker" }, "POSTCARD ARCHIVE · 特典档案卡", -1)),
                  c("span", $u, I(ce(h.value.unlockedAt)), 1)
                ]),
                c("div", Lu, [
                  c("div", Pu, [
                    L[16] || (L[16] = c("span", { class: "bsa-k" }, "保留原名", -1)),
                    c("span", zu, I(e.item.displayTitle), 1)
                  ]),
                  e.item.currentLibraryTitle ? (S(), T("div", Nu, [
                    L[17] || (L[17] = c("span", { class: "bsa-k" }, "现词库名", -1)),
                    c("span", Bu, I(e.item.currentLibraryTitle), 1)
                  ])) : X("", !0),
                  c("div", ju, [
                    L[18] || (L[18] = c("span", { class: "bsa-k" }, "归属角色", -1)),
                    c("span", Du, I(h.value.character), 1)
                  ]),
                  h.value.cast.length ? (S(), T("div", Ru, [
                    L[19] || (L[19] = c("span", { class: "bsa-k" }, "画面参演", -1)),
                    c("span", Fu, I(h.value.cast.join(" · ")), 1)
                  ])) : X("", !0),
                  c("div", Uu, [
                    L[20] || (L[20] = c("span", { class: "bsa-k" }, "解锁进度", -1)),
                    c("span", Vu, "共 " + I(e.item.allImages.length) + " 张 · 涉及 " + I(e.item.triggeredCharacters.length) + " 位角色", 1)
                  ]),
                  h.value.seed !== null ? (S(), T("div", Hu, [
                    L[21] || (L[21] = c("span", { class: "bsa-k" }, "生成种子", -1)),
                    c("span", Ku, I(h.value.seed), 1)
                  ])) : X("", !0),
                  c("div", qu, [
                    L[22] || (L[22] = c("span", { class: "bsa-k" }, "图片链路", -1)),
                    c("span", Gu, I(h.value.path), 1)
                  ])
                ]),
                h.value.note ? (S(), T("div", Wu, [
                  L[23] || (L[23] = c("span", { class: "bsa-k" }, "特典题记", -1)),
                  c("p", null, "「" + I(h.value.note) + "」", 1)
                ])) : X("", !0),
                h.value.prompt ? (S(), T("div", Xu, [
                  c("div", Yu, [
                    L[24] || (L[24] = c("span", { class: "bsa-k" }, "生图提示词", -1)),
                    c("button", {
                      type: "button",
                      class: "bsa-copy-btn",
                      onClick: pe
                    }, [
                      B(W, {
                        name: l.value ? "check" : "copy",
                        size: 12
                      }, null, 8, ["name"]),
                      c("span", null, I(l.value ? "已复制" : "复制"), 1)
                    ])
                  ]),
                  c("pre", Ju, I(q.value ? "（私密遮罩开启中，请先在正面掀开查看）" : h.value.prompt), 1)
                ])) : X("", !0)
              ])
            ])) : (S(), T("div", pu, [
              c("div", {
                class: "bsa-detail-stage",
                onTouchstartPassive: ne,
                onTouchendPassive: re
              }, [
                r.value ? (S(), T("div", gu, [
                  B(W, {
                    name: "image",
                    size: 36
                  }),
                  L[11] || (L[11] = c("p", null, "原图路径已失效（可能已在图库删除或更换了设备）", -1)),
                  c("small", null, I(h.value.path), 1)
                ])) : (S(), T("img", {
                  key: 0,
                  class: Y(["bsa-detail-img", { "is-blurred": q.value, "is-clickable": !q.value }]),
                  src: N(tt)(h.value.path),
                  alt: e.item.displayTitle,
                  title: q.value ? "" : "点击放大查看原图",
                  onClick: M,
                  onError: L[2] || (L[2] = (Q) => r.value = !0)
                }, null, 42, fu)),
                q.value && !r.value ? (S(), T("div", hu, [
                  c("div", bu, [
                    B(W, {
                      name: "lock",
                      size: 22
                    })
                  ]),
                  L[13] || (L[13] = c("p", null, "已启用私密遮罩保护", -1)),
                  c("button", {
                    type: "button",
                    class: "bsa-veil-open-btn",
                    onClick: L[3] || (L[3] = (Q) => o.value = !0)
                  }, [
                    B(W, {
                      name: "eye",
                      size: 14
                    }),
                    L[12] || (L[12] = ze(" 临时掀开查看 ", -1))
                  ])
                ])) : X("", !0)
              ], 32),
              h.value.note && !q.value ? (S(), T("blockquote", mu, " 「" + I(h.value.note) + "」 ", 1)) : X("", !0),
              c("div", vu, [
                e.activeCharacter ? (S(), T("button", {
                  key: 0,
                  type: "button",
                  class: Y(["bsa-tool-btn", { "is-current": oe.value }]),
                  onClick: L[4] || (L[4] = (Q) => ae("character"))
                }, [
                  B(W, {
                    name: "crown",
                    size: 14
                  }),
                  c("span", null, I(oe.value ? "当前角色册封面" : `设为「${e.activeCharacter}」封面`), 1)
                ], 2)) : X("", !0),
                c("button", {
                  type: "button",
                  class: Y(["bsa-tool-btn", { "is-current": R.value }]),
                  onClick: L[5] || (L[5] = (Q) => ae("global"))
                }, [
                  B(W, {
                    name: "crown",
                    size: 14
                  }),
                  c("span", null, I(R.value ? "当前总图鉴封面" : "设为总图鉴封面"), 1)
                ], 2),
                c("button", {
                  type: "button",
                  class: "bsa-tool-btn",
                  onClick: ve
                }, [
                  B(W, {
                    name: K.value ? "unlock" : "lock",
                    size: 14
                  }, null, 8, ["name"]),
                  c("span", null, I(K.value ? "取消私密遮罩" : "标记私密遮罩"), 1)
                ]),
                c("button", {
                  type: "button",
                  class: "bsa-tool-btn bsa-tool-btn--danger",
                  onClick: Me
                }, [
                  B(W, {
                    name: "trash",
                    size: 14
                  }),
                  c("span", null, I(p.value ? "再点确认移出" : "移出记录"), 1)
                ])
              ]),
              x.value.length > 1 ? (S(), T("div", xu, [
                c("div", yu, " 同款已收录 " + I(x.value.length) + " 张（点选预览或更换封面） ", 1),
                c("div", ku, [
                  (S(!0), T(ie, null, Ae(x.value, (Q, he) => (S(), T("button", {
                    key: Q.path,
                    type: "button",
                    class: Y(["bsa-strip-thumb", { "is-selected": Q.path === h.value.path }]),
                    onClick: (Ve) => O(Q.path)
                  }, [
                    c("img", {
                      src: N(tt)(Q.path),
                      alt: `第 ${he + 1} 张`,
                      class: Y({
                        "is-blurred": N(y).prefs.privacyMask && N(tn)(Q, H.value, Z.value)
                      }),
                      loading: "lazy"
                    }, null, 10, Cu),
                    c("span", _u, I(Q.character), 1)
                  ], 10, wu))), 128))
                ])
              ])) : X("", !0),
              e.item.triggeredCharacters.length ? (S(), T("div", Su, [
                c("span", Tu, [
                  B(W, {
                    name: "users",
                    size: 13
                  }),
                  L[14] || (L[14] = ze(" 触发过此特典的角色： ", -1))
                ]),
                c("div", Iu, [
                  (S(!0), T(ie, null, Ae(e.item.triggeredCharacters, (Q) => (S(), T("button", {
                    key: Q.name,
                    type: "button",
                    class: Y(["bsa-char-chip", { "is-active": Q.name === e.activeCharacter }]),
                    onClick: (he) => {
                      a("select-character", Q.name), a("close");
                    }
                  }, [
                    c("span", null, I(Q.name), 1),
                    c("small", null, "×" + I(Q.count), 1)
                  ], 10, Eu))), 128))
                ])
              ])) : X("", !0)
            ]))
          ], 64)) : (S(), T("div", Zu, [
            c("div", Qu, [
              B(W, {
                name: q.value ? "lock" : "gift",
                size: 36
              }, null, 8, ["name"])
            ]),
            c("h4", null, I(q.value ? "私密限定 · 尚未解锁" : e.item.displayTitle), 1),
            c("p", ep, " 分类：" + I(e.item.categoryLabel) + " · 尚未在任何聊天中收集到这款特典盲盒。 ", 1),
            e.item.libraryPrompt && !q.value ? (S(), T("div", tp, [
              L[25] || (L[25] = c("span", { class: "bsa-k" }, "盲盒风格指引", -1)),
              c("p", null, I(e.item.libraryPrompt), 1)
            ])) : X("", !0),
            N(y).bridgeConnected ? (S(), T("button", {
              key: 1,
              type: "button",
              class: "bsa-draw-cta",
              onClick: le
            }, [
              B(W, {
                name: "sparkles",
                size: 15
              }),
              L[26] || (L[26] = c("span", null, "去当前楼层补抽这一款", -1))
            ])) : X("", !0)
          ]))
        ]),
        e.hasPrevSlot || e.hasNextSlot ? (S(), T("footer", np, [
          c("button", {
            type: "button",
            class: "bsa-slot-nav-btn",
            disabled: !e.hasPrevSlot,
            onClick: L[6] || (L[6] = (Q) => a("prev-slot"))
          }, [
            B(W, {
              name: "chevron-left",
              size: 15
            }),
            L[27] || (L[27] = c("span", null, "上一款特典", -1))
          ], 8, ap),
          c("span", sp, I(x.value.length > 1 ? `同款 ${C.value + 1}/${x.value.length} · 点击图片放大` : "点击图片可放大查看"), 1),
          c("button", {
            type: "button",
            class: "bsa-slot-nav-btn",
            disabled: !e.hasNextSlot,
            onClick: L[7] || (L[7] = (Q) => a("next-slot"))
          }, [
            L[28] || (L[28] = c("span", null, "下一款特典", -1)),
            B(W, {
              name: "chevron-right",
              size: 15
            })
          ], 8, ip)
        ])) : X("", !0)
      ], 2),
      f.value && h.value && !q.value ? (S(), T("div", {
        key: 0,
        class: "bsa-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "放大查看原图",
        onClick: Nt(E, ["self"])
      }, [
        c("div", op, [
          c("span", rp, [
            ze(I(e.item.displayTitle) + " ", 1),
            x.value.length > 1 ? (S(), T(ie, { key: 0 }, [
              ze(" · " + I(C.value + 1) + "/" + I(x.value.length), 1)
            ], 64)) : X("", !0)
          ]),
          c("div", lp, [
            c("button", {
              type: "button",
              class: "bsa-lightbox-btn",
              onClick: L[8] || (L[8] = (Q) => m.value = !m.value)
            }, [
              B(W, {
                name: m.value ? "minimize" : "maximize",
                size: 15
              }, null, 8, ["name"]),
              c("span", null, I(m.value ? "适应屏幕" : "放大原图"), 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-lightbox-close",
              title: "关闭灯箱",
              onClick: E
            }, [
              B(W, {
                name: "close",
                size: 18
              })
            ])
          ])
        ]),
        c("div", {
          class: "bsa-lightbox-canvas bsa-scroll",
          onClick: Nt(E, ["self"])
        }, [
          c("img", {
            src: N(tt)(h.value.path),
            alt: e.item.displayTitle,
            class: Y(["bsa-lightbox-img", { "is-zoomed": m.value }]),
            onClick: L[9] || (L[9] = Nt((Q) => m.value = !m.value, ["stop"]))
          }, null, 10, cp)
        ])
      ])) : X("", !0)
    ])) : X("", !0);
  }
}), up = /* @__PURE__ */ Fn(dp, [["__scopeId", "data-v-2fcf16d9"]]);
function Ei(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function pp(e) {
  const t = `帷幕尚未拉起之前，所有值得私藏的瞬间都该被妥善装裱、缄于火漆之下。从初遇的那场晚风算起，我们已在这座私人沙龙里共度了 ${e.companionDays} 天——这册编号档案从不对外展陈，只留待漫长的冬夜里，在壁炉与烛影间重温那些令心跳失衡的华美幕间。`, n = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(n).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${Ei(e.bookTitle)} — 欧式巴洛克金雕典藏本</title>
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
        <span class="brand-label">${Ei(e.bookTitle)} · BAROQUE FOLIO</span>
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
function Ai(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function fp(e) {
  const t = `初遇至今，寒来暑往，已相伴 ${e.companionDays} 日。拾取散落于日常与梦境间的几幅光影，宣纸线装成册，留待岁月长存。`, n = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(n).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${Ai(e.bookTitle)} — 中式线装宣纸诗画集</title>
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
      <h1>${Ai(e.bookTitle)}</h1>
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
function Mi(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function gp(e) {
  const t = `把每一次心跳加速与灯火明灭，都压制成高反差银盐与冷光波段。这不是规整的纪念相册，而是一册持续显影的当代特刊——记录从初次对话至今共 ${e.companionDays} 天，所有未被时间稀释的锋芒与偏爱。`, n = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(n).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${Mi(e.bookTitle)} — 先锋前卫现代艺术志</title>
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
        <span class="hud-title">${Mi(e.bookTitle)} // AVANT-GARDE</span>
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
function is(e) {
  if (!e) return "";
  const t = new Date(e);
  return `${t.getFullYear()}.${String(t.getMonth() + 1).padStart(2, "0")}.${String(t.getDate()).padStart(2, "0")}`;
}
function hp(e, t = Date.now()) {
  const n = e.filter((M) => typeof M == "number" && Number.isFinite(M) && M > 9466848e5), a = n.length ? Math.min(...n) : t, s = Math.min(a, t), i = is(s), o = is(t), r = `${i} ～ ${o}`, l = new Date(s), p = new Date(t), f = Date.UTC(l.getFullYear(), l.getMonth(), l.getDate()), m = Date.UTC(p.getFullYear(), p.getMonth(), p.getDate()), x = Math.max(1, Math.floor((m - f) / 864e5) + 1);
  return { firstDateStr: i, todayDateStr: o, dateRangeStr: r, companionDays: x };
}
async function Oi(e) {
  const t = tt(e);
  if (!t) return null;
  try {
    const n = await new Promise((p) => {
      const f = new Image();
      f.crossOrigin = "anonymous", f.onload = () => p(f), f.onerror = () => p(null), f.src = t;
    });
    if (!n) return null;
    const s = Math.min(1, 1800 / Math.max(n.width, n.height)), i = Math.max(1, Math.round(n.width * s)), o = Math.max(1, Math.round(n.height * s)), r = document.createElement("canvas");
    r.width = i, r.height = o;
    const l = r.getContext("2d");
    return l ? (l.imageSmoothingEnabled = !0, l.imageSmoothingQuality = "high", l.fillStyle = "#ffffff", l.fillRect(0, 0, i, o), l.drawImage(n, 0, 0, i, o), r.toDataURL("image/jpeg", 0.92)) : null;
  } catch {
    return null;
  }
}
function bp(e) {
  const t = e.dateRangeStr.split(/[～~—-]/).map((a) => a.trim()).filter(Boolean), n = {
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
  return e.style === "celestial" ? fp(n) : e.style === "cinema" ? gp(n) : pp(n);
}
function mp(e, t, n = Date.now()) {
  const s = typeof e == "number" && Number.isFinite(e) && e > 9466848e5 ? [e] : t;
  return hp(s, n);
}
async function vp(e) {
  if (!e.entries.length) return !1;
  const t = e.entries.length + 1;
  let n = 0;
  e.onProgress?.(0, t);
  const a = await Oi(e.coverPath || e.entries[0].path) ?? "";
  n += 1, e.onProgress?.(n, t);
  const s = [];
  for (let p = 0; p < e.entries.length; p++) {
    const f = e.entries[p], m = await Oi(f.path);
    n += 1, e.onProgress?.(n, t), m && s.push({
      index: s.length + 1,
      title: f.title,
      categoryLabel: f.categoryLabel,
      note: f.note,
      cast: f.cast.join(" · "),
      date: is(f.unlockedAt),
      dataUrl: m
    });
  }
  if (!s.length) return !1;
  const i = mp(
    e.startTimestamp,
    e.entries.map((p) => p.unlockedAt)
  ), o = bp({
    character: e.character,
    bookTitle: e.bookTitle.trim() || `${e.character} · 特典画集`,
    preface: e.preface.trim(),
    style: e.style,
    startDate: i.firstDateStr,
    endDate: i.todayDateStr,
    dateRangeStr: i.dateRangeStr,
    companionDays: i.companionDays,
    coverDataUrl: a || s[0].dataUrl,
    pages: s
  }), r = new Blob([o], { type: "text/html;charset=utf-8" }), l = URL.createObjectURL(r);
  try {
    const p = document.createElement("a");
    p.href = l;
    const f = e.character.replace(/[\\/:*?"<>|]/g, "_");
    p.download = `${f}_盲盒特典画集_${i.todayDateStr.replace(/\./g, "")}.html`, document.body.appendChild(p), p.click(), p.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(l), 1800);
  }
  return !0;
}
const Ts = {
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
function xp(e) {
  return Ts[e];
}
function hr(e, t, n, a) {
  const s = Ts[e], i = (a || "").trim(), o = i ? `${s.styleEn} · ${i}` : `${s.styleEn} · ${s.styleZh}`, p = `集邮档案 · ${(n || "").trim() || (t || "全局特典图鉴")}`;
  return { kickerLine: o, mainTitleLine: p };
}
function yp(e) {
  return new Promise((t) => {
    const n = new Image();
    n.crossOrigin = "anonymous", n.onload = () => t(n), n.onerror = () => t(null), n.src = e;
  });
}
function Wn(e, t, n, a, s, i) {
  e.beginPath(), e.moveTo(t + i, n), e.arcTo(t + a, n, t + a, n + s, i), e.arcTo(t + a, n + s, t, n + s, i), e.arcTo(t, n + s, t, n, i), e.arcTo(t, n, t + a, n, i), e.closePath();
}
function kp(e, t, n, a, s, i) {
  const o = t.width / t.height, r = s / i;
  let l = 0, p = 0, f = t.width, m = t.height;
  o > r ? (f = t.height * r, l = (t.width - f) / 2) : (m = t.width / r, p = (t.height - m) / 2), e.drawImage(t, l, p, f, m, n, a, s, i);
}
async function wp(e, t = 1) {
  const n = e.slotCount === 12 ? 4 : 3, a = e.slotCount === 6 ? 2 : 3, s = n === 4 ? 2240 : 1800, i = 80, o = 148, r = s - o * 2, l = n === 4 ? 32 : 40, p = 36, f = Math.floor((r - l * (n - 1)) / n), m = Math.round(f * 1.38), x = 768, M = x + a * m + (a - 1) * p + 210, E = Ts[e.theme], C = document.createElement("canvas");
  C.width = Math.round(s * t), C.height = Math.round(M * t);
  const h = C.getContext("2d");
  if (!h) return null;
  h.imageSmoothingEnabled = !0, h.imageSmoothingQuality = "high", h.scale(t, t);
  const j = h.createLinearGradient(0, 0, s, M);
  if (j.addColorStop(0, E.bgTop), j.addColorStop(1, E.bgBottom), h.fillStyle = j, h.fillRect(0, 0, s, M), h.strokeStyle = E.frame, h.lineWidth = 3, h.strokeRect(36, 36, s - 72, M - 72), h.globalAlpha = 0.45, h.strokeRect(52, 52, s - 104, M - 104), h.globalAlpha = 1, Wn(h, i, i, s - i * 2, M - i * 2, 26), h.fillStyle = E.paper, h.fill(), e.theme === "star-journal") {
    const ue = h.createRadialGradient(280, 220, 40, 280, 220, 680);
    ue.addColorStop(0, "rgba(156, 182, 245, 0.25)"), ue.addColorStop(1, "rgba(156, 182, 245, 0)"), h.fillStyle = ue, h.fillRect(i, i, s - i * 2, M - i * 2);
    const Oe = h.createRadialGradient(s - 280, M - 300, 40, s - 280, M - 300, 740);
    Oe.addColorStop(0, "rgba(208, 172, 224, 0.22)"), Oe.addColorStop(1, "rgba(208, 172, 224, 0)"), h.fillStyle = Oe, h.fillRect(i, i, s - i * 2, M - i * 2);
  }
  const { kickerLine: F, mainTitleLine: D } = hr(
    e.theme,
    e.character,
    e.customTitle,
    e.customSubtitle
  ), ne = /* @__PURE__ */ new Date(), re = `${ne.getFullYear()}.${String(ne.getMonth() + 1).padStart(2, "0")}.${String(ne.getDate()).padStart(2, "0")}`;
  h.fillStyle = E.accent, h.font = '600 32px "Cormorant Garamond", "Noto Serif SC", serif', h.fillText(F.slice(0, 46), o, 178), h.fillStyle = E.ink, h.font = '700 66px "Noto Serif SC", "Songti SC", serif', h.fillText(D.slice(0, 24), o, 268), h.fillStyle = E.muted, h.font = '500 30px "Cormorant Garamond", "Noto Serif SC", serif', h.fillText(`RECORDED ON ${re}`, o, 326), h.strokeStyle = E.barTrack, h.lineWidth = 2.5, h.beginPath(), h.moveTo(o, 362), h.lineTo(s - o, 362), h.stroke();
  const H = e.stats.categories.filter((ue) => !ue.archived && ue.unlocked > 0).length, Z = e.stats.categories.filter((ue) => !ue.archived).length, K = e.stats.totalPresets || 1, q = e.character ? e.characterUnlockedSlots ?? e.pickedItems.length : e.stats.unlockedPresets, R = Math.min(100, Math.round(q / K * 1e3) / 10), oe = o + 152, O = 530, ae = 114;
  h.lineWidth = 20, h.strokeStyle = E.barTrack, h.beginPath(), h.arc(oe, O, ae, 0, Math.PI * 2), h.stroke(), h.strokeStyle = E.accent, h.lineCap = "round", h.beginPath(), h.arc(oe, O, ae, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * R / 100), h.stroke(), h.fillStyle = E.ink, h.textAlign = "center", h.font = '700 50px "Cormorant Garamond", serif', h.fillText(`${R}%`, oe, O + 12), h.fillStyle = E.muted, h.font = '500 24px "PingFang SC", sans-serif', h.fillText(e.character ? "角色占比" : "全图鉴进度", oe, O + 48), h.textAlign = "left";
  const ve = e.character ? [
    { label: "已解锁特典款式", val: `${e.characterUnlockedSlots ?? 0} 款` },
    { label: "该角色收录画片", val: `${e.characterTotalImages ?? 0} 张` },
    { label: "本机盲盒词库池", val: `${e.stats.totalPresets} 款` },
    { label: "本次甄选展示", val: `${Math.min(e.slotCount, e.pickedItems.length)} / ${e.slotCount} 幅` }
  ] : [
    { label: "全图鉴已解锁", val: `${e.stats.unlockedPresets} / ${e.stats.totalPresets}` },
    { label: "累计收录画片", val: `${e.stats.totalImages} 张` },
    { label: "参与解锁角色", val: `${e.stats.characterCount} 位` },
    { label: "已点亮分类", val: `${H} / ${Z}` }
  ], Me = o + 340, pe = s - o - Me, le = 28, ce = Math.floor((pe - le) / 2), V = 112;
  ve.forEach((ue, Oe) => {
    const Be = Oe % 2, Ie = Math.floor(Oe / 2), $e = Me + Be * (ce + le), we = 414 + Ie * (V + 24);
    Wn(h, $e, we, ce, V, 16), h.fillStyle = E.cardBg, h.fill(), h.strokeStyle = E.barTrack, h.lineWidth = 2, h.stroke(), h.fillStyle = E.muted, h.font = '500 24px "PingFang SC", sans-serif', h.fillText(ue.label, $e + 26, we + 42), h.fillStyle = E.ink, h.font = '700 40px "Noto Serif SC", serif', h.fillText(ue.val, $e + 26, we + 90);
  }), h.fillStyle = E.ink, h.font = '700 36px "Noto Serif SC", serif', h.fillText(`甄选特典邮票墙 · ${n}×${a}（${e.slotCount} 幅）`, o, 728);
  const L = e.pickedItems.filter((ue) => !(e.privacyMask && ue.isNsfw)).slice(0, e.slotCount), Q = await Promise.all(L.map((ue) => yp(tt(ue.path)))), he = 16, Ve = 104;
  for (let ue = 0; ue < e.slotCount; ue++) {
    const Oe = ue % n, Be = Math.floor(ue / n), Ie = o + Oe * (f + l), $e = x + Be * (m + p);
    Wn(h, Ie, $e, f, m, 14), h.fillStyle = E.cardBg, h.fill(), h.strokeStyle = E.barTrack, h.lineWidth = 2, h.stroke();
    const we = L[ue], qe = Q[ue];
    if (we && qe) {
      h.save(), Wn(h, Ie + he, $e + he, f - he * 2, m - Ve, 8), h.clip(), kp(h, qe, Ie + he, $e + he, f - he * 2, m - Ve), h.restore(), h.fillStyle = E.ink, h.font = '700 28px "Noto Serif SC", serif';
      const g = we.title.length > 11 ? `${we.title.slice(0, 11)}…` : we.title;
      h.fillText(g, Ie + he + 4, $e + m - 46), h.fillStyle = E.muted, h.font = '500 21px "PingFang SC", sans-serif', h.fillText(we.character, Ie + he + 4, $e + m - 16);
    } else
      h.strokeStyle = E.barTrack, h.setLineDash([10, 10]), h.strokeRect(Ie + 24, $e + 24, f - 48, m - Ve - 16), h.setLineDash([]), h.fillStyle = E.muted, h.textAlign = "center", h.font = '500 26px "Noto Serif SC", serif', h.fillText(we ? "图片暂不可用" : "虚位以待", Ie + f / 2, $e + m / 2 - 18), h.textAlign = "left";
  }
  return h.fillStyle = E.muted, h.font = '500 28px "Cormorant Garamond", "Noto Serif SC", serif', h.fillText(`BONUS STAMP ALBUM · ${re}`, o, M - 118), C;
}
async function Cp(e) {
  const t = await wp(e, 1);
  if (!t) return !1;
  const n = await new Promise((o) => t.toBlob(o, "image/png"));
  if (!n) return !1;
  const a = URL.createObjectURL(n), s = /* @__PURE__ */ new Date(), i = `${s.getFullYear()}${String(s.getMonth() + 1).padStart(2, "0")}${String(s.getDate()).padStart(2, "0")}`;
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
const _p = { class: "bsa-stats bsa-scroll" }, Sp = { class: "bsa-stats-hero" }, Tp = { class: "bsa-stats-ring-wrap" }, Ip = {
  class: "bsa-stats-ring",
  viewBox: "0 0 132 132",
  "aria-hidden": "true"
}, Ep = ["stroke-dasharray", "stroke-dashoffset"], Ap = { class: "bsa-ring-center" }, Mp = { class: "bsa-ring-pct" }, Op = { class: "bsa-stats-kpis" }, $p = { class: "bsa-kpi" }, Lp = { class: "bsa-kpi-val" }, Pp = { class: "bsa-kpi" }, zp = { class: "bsa-kpi-val" }, Np = { class: "bsa-kpi" }, Bp = { class: "bsa-kpi-val" }, jp = { class: "bsa-kpi" }, Dp = { class: "bsa-kpi-val" }, Rp = { class: "bsa-stats-panel bsa-studio-panel" }, Fp = { class: "bsa-studio-head" }, Up = { class: "bsa-panel-title" }, Vp = { class: "bsa-studio-grid" }, Hp = { class: "bsa-preview-stage" }, Kp = { class: "bsa-pl-outer-border" }, qp = { class: "bsa-pl-sheet" }, Gp = { class: "bsa-pl-kicker" }, Wp = { class: "bsa-pl-title" }, Xp = { class: "bsa-pl-date" }, Yp = { class: "bsa-pl-summary" }, Jp = { class: "bsa-pl-ring-wrap" }, Zp = {
  class: "bsa-pl-ring",
  viewBox: "0 0 40 40",
  "aria-hidden": "true"
}, Qp = ["stroke-dasharray", "stroke-dashoffset"], ef = { class: "bsa-pl-ring-num" }, tf = { class: "bsa-pl-kpis" }, nf = { class: "bsa-pl-wall-head" }, af = { class: "bsa-pl-thumb" }, sf = ["src", "alt"], of = { class: "bsa-pl-cap" }, rf = { class: "bsa-pl-char" }, lf = {
  key: 1,
  class: "bsa-pl-empty"
}, cf = { class: "bsa-pl-foot" }, df = { class: "bsa-studio-controls" }, uf = { class: "bsa-form-row" }, pf = ["value"], ff = { class: "bsa-form-row" }, gf = { class: "bsa-chip-row" }, hf = { class: "bsa-form-row" }, bf = { class: "bsa-chip-row" }, mf = { class: "bsa-form-row" }, vf = { class: "bsa-dual-inputs" }, xf = { class: "bsa-studio-actions" }, yf = ["disabled"], kf = {
  key: 0,
  class: "bsa-picker-drawer"
}, wf = { class: "bsa-picker-head" }, Cf = { class: "bsa-picker-filters" }, _f = ["value"], Sf = ["value"], Tf = {
  key: 0,
  class: "bsa-picker-grid bsa-scroll"
}, If = ["onClick"], Ef = ["src", "alt"], Af = {
  key: 0,
  class: "bsa-pick-order"
}, Mf = { class: "bsa-pick-cap" }, Of = {
  key: 1,
  class: "bsa-empty-tip"
}, $f = { class: "bsa-stats-panel bsa-artbook-panel" }, Lf = { class: "bsa-studio-head" }, Pf = { class: "bsa-panel-title" }, zf = {
  key: 0,
  class: "bsa-artbook-body"
}, Nf = { class: "bsa-artbook-fields" }, Bf = { class: "bsa-form-row" }, jf = ["value"], Df = { class: "bsa-form-row" }, Rf = { class: "bsa-chip-row" }, Ff = { class: "bsa-form-row" }, Uf = { class: "bsa-dual-inputs" }, Vf = ["placeholder"], Hf = { class: "bsa-form-row" }, Kf = { class: "bsa-form-label" }, qf = {
  key: 0,
  style: { opacity: "0.7" }
}, Gf = {
  key: 1,
  style: { opacity: "0.78" }
}, Wf = { class: "bsa-check-row" }, Xf = { class: "bsa-studio-actions" }, Yf = ["disabled"], Jf = {
  key: 0,
  class: "bsa-picker-drawer"
}, Zf = { class: "bsa-picker-filters" }, Qf = ["value"], eg = {
  key: 0,
  class: "bsa-picker-grid bsa-scroll"
}, tg = ["onClick"], ng = ["src", "alt"], ag = ["onClick"], sg = { class: "bsa-pick-cap" }, ig = {
  key: 1,
  class: "bsa-empty-tip"
}, og = {
  key: 1,
  class: "bsa-empty-tip"
}, rg = { class: "bsa-stats-columns" }, lg = { class: "bsa-stats-panel" }, cg = { class: "bsa-panel-title" }, dg = {
  key: 0,
  class: "bsa-cat-bars bsa-scroll"
}, ug = { class: "bsa-cat-head" }, pg = { class: "bsa-cat-name" }, fg = {
  key: 0,
  class: "bsa-nsfw-pill"
}, gg = { class: "bsa-cat-num" }, hg = { class: "bsa-bar-track" }, bg = {
  key: 0,
  class: "bsa-archived-foot"
}, mg = {
  key: 1,
  class: "bsa-empty-tip"
}, vg = { class: "bsa-stats-panel" }, xg = { class: "bsa-panel-title" }, yg = {
  key: 0,
  class: "bsa-char-rank bsa-scroll"
}, kg = ["onClick"], wg = { class: "bsa-char-thumb" }, Cg = ["src", "alt"], _g = { class: "bsa-char-info" }, Sg = { class: "bsa-char-name" }, Tg = { class: "bsa-char-sub" }, Ig = { class: "bsa-char-date" }, Eg = {
  key: 1,
  class: "bsa-empty-tip"
}, Ag = {
  key: 0,
  class: "bsa-stats-panel"
}, Mg = { class: "bsa-panel-title" }, Og = { class: "bsa-recent-grid" }, $g = ["onClick"], Lg = { class: "bsa-recent-thumb" }, Pg = ["src", "alt"], zg = { class: "bsa-recent-meta" }, Ng = { class: "bsa-recent-title" }, Bg = /* @__PURE__ */ Dn({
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
    const n = e, a = t, s = J(() => n.stats.categories.filter((b) => !b.archived)), i = J(() => s.value.filter((b) => b.unlocked > 0).length), o = J(() => {
      const b = 2 * Math.PI * 54;
      return b - b * Math.min(100, n.stats.percent) / 100;
    }), r = /* @__PURE__ */ te(n.activeCharacter || "__global__"), l = /* @__PURE__ */ te(n.theme), p = /* @__PURE__ */ te(9), f = /* @__PURE__ */ te(""), m = /* @__PURE__ */ te(""), x = /* @__PURE__ */ te(!1), M = /* @__PURE__ */ te("all"), E = /* @__PURE__ */ te("all"), C = /* @__PURE__ */ te(""), h = /* @__PURE__ */ te([]), j = /* @__PURE__ */ te(!1);
    Xe(
      () => n.theme,
      (b) => {
        l.value = b;
      }
    ), Xe(
      () => n.activeCharacter,
      (b) => {
        b && (r.value = b);
      }
    );
    const F = J(() => {
      const b = r.value === "__global__" ? null : r.value, d = new Map((y.library?.presets ?? []).map((w) => [w.id, w])), u = [];
      for (const w of Object.values(y.data.slots)) {
        const k = d.get(w.presetId) ?? null, z = k?.categoryLabel || w.originalCategoryLabel || "特典";
        for (const P of w.images) {
          if (b && P.character !== b) continue;
          const U = tn(P, w, k);
          n.privacyMask && U || u.push({
            path: P.path,
            title: w.originalTitle,
            character: P.character,
            categoryLabel: z,
            isNsfw: U
          });
        }
      }
      return u.reverse();
    }), D = J(() => {
      const b = /* @__PURE__ */ new Set();
      for (const d of F.value) b.add(d.character);
      return [...b].sort((d, u) => d.localeCompare(u, "zh-Hans-CN"));
    }), ne = J(() => {
      const b = /* @__PURE__ */ new Set();
      for (const d of F.value)
        d.categoryLabel && b.add(d.categoryLabel);
      return [...b];
    }), re = J(() => {
      const b = C.value.trim().toLowerCase(), d = M.value, u = E.value;
      return F.value.filter((w) => !(d !== "all" && w.character !== d || u !== "all" && w.categoryLabel !== u || b && !`${w.title} ${w.character} ${w.categoryLabel ?? ""}`.toLowerCase().includes(b)));
    }), H = J(() => {
      const b = new Map(F.value.map((u) => [u.path, u])), d = h.value.map((u) => b.get(u)).filter((u) => !!u);
      return d.length > 0 ? d.slice(0, p.value) : F.value.slice(0, p.value);
    }), Z = J(() => r.value === "__global__" ? null : n.stats.characters.find((b) => b.name === r.value) ?? null);
    function K(b) {
      const d = h.value.indexOf(b);
      if (d >= 0) {
        h.value.splice(d, 1);
        return;
      }
      if (h.value.length >= p.value) {
        toastr?.info?.(`当前版式最多展示 ${p.value} 幅，请先取消一张或切换更大版式`, "海报工坊");
        return;
      }
      h.value.push(b);
    }
    function q() {
      h.value = [];
    }
    const R = J(() => {
      const b = r.value === "__global__" ? null : r.value, d = xp(l.value), { kickerLine: u, mainTitleLine: w } = hr(
        l.value,
        b,
        f.value,
        m.value
      ), k = /* @__PURE__ */ new Date(), z = `${k.getFullYear()}.${String(k.getMonth() + 1).padStart(2, "0")}.${String(k.getDate()).padStart(2, "0")}`, P = n.stats.totalPresets || 1, U = b ? Z.value?.unlockedSlots ?? H.value.length : n.stats.unlockedPresets, ee = Math.min(100, Math.round(U / P * 1e3) / 10), de = 2 * Math.PI * 16, xe = de - de * ee / 100, be = b ? [
        { label: "已解锁款式", val: `${Z.value?.unlockedSlots ?? 0} 款` },
        { label: "收录画片", val: `${Z.value?.totalImages ?? 0} 张` },
        { label: "盲盒词库池", val: `${n.stats.totalPresets} 款` },
        { label: "甄选展示", val: `${Math.min(p.value, H.value.length)}/${p.value}` }
      ] : [
        { label: "全图鉴解锁", val: `${n.stats.unlockedPresets}/${n.stats.totalPresets}` },
        { label: "累计画片", val: `${n.stats.totalImages} 张` },
        { label: "解锁角色", val: `${n.stats.characterCount} 位` },
        { label: "点亮分类", val: `${i.value}/${s.value.length}` }
      ], _e = p.value === 12 ? 4 : 3, Ee = p.value === 6 ? 2 : 3, He = [];
      for (let Ke = 0; Ke < p.value; Ke++)
        He.push(H.value[Ke] ?? null);
      return {
        pal: d,
        kickerLine: u,
        mainTitleLine: w,
        dateText: z,
        percent: ee,
        ringCircumference: de,
        ringDashOffset: xe,
        scopeLabel: b ? "角色占比" : "全图鉴进度",
        kpis: be,
        cols: _e,
        rows: Ee,
        slots: He
      };
    });
    Xe(r, () => {
      h.value = [], M.value = "all", E.value = "all", C.value = "";
    });
    async function oe() {
      if (!j.value) {
        j.value = !0;
        try {
          const b = r.value === "__global__" ? null : r.value;
          await Cp({
            theme: l.value,
            stats: n.stats,
            character: b,
            characterUnlockedSlots: Z.value?.unlockedSlots,
            characterTotalImages: Z.value?.totalImages,
            slotCount: p.value,
            pickedItems: H.value,
            customTitle: f.value,
            customSubtitle: m.value,
            privacyMask: n.privacyMask
          }) ? toastr?.success?.("高清集邮海报已导出保存", "特典集邮册") : toastr?.warning?.("海报导出失败，请稍后重试", "特典集邮册");
        } finally {
          j.value = !1;
        }
      }
    }
    const O = /* @__PURE__ */ te(n.activeCharacter || n.stats.characters[0]?.name || ""), ae = /* @__PURE__ */ te(
      n.theme === "star-journal" ? "celestial" : n.theme === "obsidian-gold" ? "cinema" : "monograph"
    ), ve = /* @__PURE__ */ te(""), Me = /* @__PURE__ */ te(""), pe = /* @__PURE__ */ te(""), le = /* @__PURE__ */ te(""), ce = /* @__PURE__ */ te(!1), V = /* @__PURE__ */ te(!1), L = /* @__PURE__ */ te(/* @__PURE__ */ new Set()), Q = /* @__PURE__ */ te(""), he = /* @__PURE__ */ te(!1), Ve = /* @__PURE__ */ te("all"), ue = /* @__PURE__ */ te(""), Oe = /* @__PURE__ */ te(!1), Be = /* @__PURE__ */ te("");
    Xe(
      () => n.stats.characters,
      (b) => {
        !O.value && b.length && (O.value = b[0].name);
      },
      { immediate: !0 }
    );
    function Ie(b) {
      if (!b) return "";
      const d = new Date(b), u = (w) => String(w).padStart(2, "0");
      return `${d.getFullYear()}-${u(d.getMonth() + 1)}-${u(d.getDate())}`;
    }
    async function $e(b) {
      if (!b) {
        pe.value = "", le.value = "";
        return;
      }
      ce.value = !0, le.value = "";
      try {
        const d = we.value.map((w) => w.unlockedAt), u = await id(b, d);
        O.value === b && (pe.value = Ie(u.timestamp), le.value = u.sourceLabel);
      } finally {
        O.value === b && (ce.value = !1);
      }
    }
    Xe(
      O,
      (b) => {
        L.value = /* @__PURE__ */ new Set(), Q.value = "", Ve.value = "all", ue.value = "", $e(b);
      },
      { immediate: !0 }
    );
    const we = J(() => {
      if (!O.value) return [];
      const b = new Map((y.library?.presets ?? []).map((u) => [u.id, u])), d = [];
      for (const u of Object.values(y.data.slots)) {
        const w = b.get(u.presetId) ?? null;
        for (const k of u.images) {
          if (k.character !== O.value) continue;
          const z = tn(k, u, w);
          z && !V.value || d.push({
            title: u.originalTitle,
            categoryLabel: w?.categoryLabel || u.originalCategoryLabel || "特典",
            path: k.path,
            note: k.note,
            cast: k.cast,
            unlockedAt: k.unlockedAt,
            isNsfw: z
          });
        }
      }
      return d.sort((u, w) => u.unlockedAt - w.unlockedAt), d;
    }), qe = J(
      () => we.value.filter((b) => !L.value.has(b.path))
    ), g = J(() => {
      const b = /* @__PURE__ */ new Set();
      for (const d of we.value) b.add(d.categoryLabel);
      return [...b];
    }), v = J(() => {
      const b = ue.value.trim().toLowerCase(), d = Ve.value;
      return we.value.filter((u) => !(d !== "all" && u.categoryLabel !== d || b && !`${u.title} ${u.categoryLabel} ${u.note}`.toLowerCase().includes(b)));
    });
    function _(b) {
      const d = new Set(L.value);
      d.has(b) ? d.delete(b) : d.add(b), L.value = d;
    }
    async function $() {
      if (!(Oe.value || !O.value || !qe.value.length)) {
        Oe.value = !0, Be.value = "准备中…";
        try {
          let b = null;
          if (pe.value) {
            const [u, w, k] = pe.value.split("-").map(Number);
            u && w && k && (b = new Date(u, w - 1, k).getTime());
          }
          await vp({
            character: O.value,
            bookTitle: ve.value.trim() || `${O.value} · 特典画集`,
            preface: Me.value.trim(),
            style: ae.value,
            coverPath: Q.value || qe.value[0].path,
            entries: qe.value,
            startTimestamp: b,
            onProgress: (u, w) => {
              Be.value = `正在装帧画片 ${u} / ${w}…`;
            }
          }) ? toastr?.success?.(`「${O.value}」专属交互式精装画集 HTML 已导出！双击即可离线翻阅`, "特典集邮册") : toastr?.warning?.("画集导出失败，请检查所选图片是否可访问", "特典集邮册");
        } finally {
          Oe.value = !1, Be.value = "";
        }
      }
    }
    function A(b) {
      if (!b) return "";
      const d = new Date(b);
      return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
    }
    return (b, d) => (S(), T("section", _p, [
      c("div", Sp, [
        c("div", Tp, [
          (S(), T("svg", Ip, [
            d[24] || (d[24] = c("circle", {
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
            }, null, 8, Ep)
          ])),
          c("div", Ap, [
            c("strong", Mp, I(e.stats.percent) + "%", 1),
            d[25] || (d[25] = c("span", { class: "bsa-ring-sub" }, "总图鉴进度", -1))
          ])
        ]),
        c("div", Op, [
          c("div", $p, [
            d[26] || (d[26] = c("span", { class: "bsa-kpi-label" }, "全图鉴已解锁", -1)),
            c("strong", Lp, [
              ze(I(e.stats.unlockedPresets) + " ", 1),
              c("small", null, "/ " + I(e.stats.totalPresets), 1)
            ])
          ]),
          c("div", Pp, [
            d[28] || (d[28] = c("span", { class: "bsa-kpi-label" }, "累计收录画片", -1)),
            c("strong", zp, [
              ze(I(e.stats.totalImages) + " ", 1),
              d[27] || (d[27] = c("small", null, "张", -1))
            ])
          ]),
          c("div", Np, [
            d[30] || (d[30] = c("span", { class: "bsa-kpi-label" }, "触发过角色数", -1)),
            c("strong", Bp, [
              ze(I(e.stats.characterCount) + " ", 1),
              d[29] || (d[29] = c("small", null, "位", -1))
            ])
          ]),
          c("div", jp, [
            d[31] || (d[31] = c("span", { class: "bsa-kpi-label" }, "已点亮分类", -1)),
            c("strong", Dp, [
              ze(I(i.value) + " ", 1),
              c("small", null, "/ " + I(s.value.length), 1)
            ])
          ])
        ])
      ]),
      c("div", Rp, [
        c("div", Fp, [
          c("div", null, [
            c("h4", Up, [
              B(W, {
                name: "image",
                size: 15
              }),
              d[32] || (d[32] = c("span", null, "纪念海报工坊（实时预览 · 自由拣选展示图）", -1))
            ]),
            d[33] || (d[33] = c("p", { class: "bsa-studio-sub" }, "挑你最爱的特典拼成高清纪念海报，所见即所得。", -1))
          ])
        ]),
        c("div", Vp, [
          c("div", Hp, [
            c("div", {
              class: Y(["bsa-preview-frame bsa-poster-live", `is-${l.value}`]),
              style: jt({
                "--p-bg-top": R.value.pal.bgTop,
                "--p-bg-bottom": R.value.pal.bgBottom,
                "--p-frame": R.value.pal.frame,
                "--p-paper": R.value.pal.paper,
                "--p-ink": R.value.pal.ink,
                "--p-muted": R.value.pal.muted,
                "--p-accent": R.value.pal.accent,
                "--p-track": R.value.pal.barTrack,
                "--p-card": R.value.pal.cardBg
              })
            }, [
              c("div", Kp, [
                c("div", qp, [
                  c("div", Gp, I(R.value.kickerLine), 1),
                  c("div", Wp, I(R.value.mainTitleLine), 1),
                  c("div", Xp, "RECORDED ON " + I(R.value.dateText), 1),
                  d[35] || (d[35] = c("div", { class: "bsa-pl-rule" }, null, -1)),
                  c("div", Yp, [
                    c("div", Jp, [
                      (S(), T("svg", Zp, [
                        d[34] || (d[34] = c("circle", {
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
                          "stroke-dasharray": R.value.ringCircumference,
                          "stroke-dashoffset": R.value.ringDashOffset
                        }, null, 8, Qp)
                      ])),
                      c("div", ef, [
                        c("strong", null, I(R.value.percent) + "%", 1),
                        c("span", null, I(R.value.scopeLabel), 1)
                      ])
                    ]),
                    c("div", tf, [
                      (S(!0), T(ie, null, Ae(R.value.kpis, (u) => (S(), T("div", {
                        key: u.label,
                        class: "bsa-pl-kpi"
                      }, [
                        c("span", null, I(u.label), 1),
                        c("strong", null, I(u.val), 1)
                      ]))), 128))
                    ])
                  ]),
                  c("div", nf, " 甄选特典邮票墙 · " + I(R.value.cols) + "×" + I(R.value.rows) + "（" + I(p.value) + " 幅） ", 1),
                  c("div", {
                    class: "bsa-pl-grid",
                    style: jt({ gridTemplateColumns: `repeat(${R.value.cols}, minmax(0, 1fr))` })
                  }, [
                    (S(!0), T(ie, null, Ae(R.value.slots, (u, w) => (S(), T("div", {
                      key: u ? `${u.path}-${w}` : `empty-${w}`,
                      class: "bsa-pl-card"
                    }, [
                      u ? (S(), T(ie, { key: 0 }, [
                        c("div", af, [
                          c("img", {
                            src: N(tt)(u.path),
                            alt: u.title,
                            loading: "lazy",
                            decoding: "async"
                          }, null, 8, sf)
                        ]),
                        c("div", of, I(u.title), 1),
                        c("div", rf, I(u.character), 1)
                      ], 64)) : (S(), T("div", lf, "虚位以待"))
                    ]))), 128))
                  ], 4),
                  c("div", cf, "BONUS STAMP ALBUM · " + I(R.value.dateText), 1)
                ])
              ])
            ], 6),
            d[36] || (d[36] = c("p", { class: "bsa-preview-hint" }, "预览为轻量缩略视图 · 导出时按超清原图品质合成 PNG", -1))
          ]),
          c("div", df, [
            c("div", uf, [
              d[38] || (d[38] = c("label", { class: "bsa-form-label" }, "内容范围", -1)),
              Le(c("select", {
                "onUpdate:modelValue": d[0] || (d[0] = (u) => r.value = u),
                class: "bsa-input"
              }, [
                d[37] || (d[37] = c("option", { value: "__global__" }, "全局盲盒总图鉴", -1)),
                (S(!0), T(ie, null, Ae(e.stats.characters, (u) => (S(), T("option", {
                  key: u.name,
                  value: u.name
                }, " 角色专属：" + I(u.name) + "（" + I(u.totalImages) + " 张） ", 9, pf))), 128))
              ], 512), [
                [bn, r.value]
              ])
            ]),
            c("div", ff, [
              d[39] || (d[39] = c("label", { class: "bsa-form-label" }, "海报装帧", -1)),
              c("div", gf, [
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": l.value === "royal-post" }]),
                  onClick: d[1] || (d[1] = (u) => l.value = "royal-post")
                }, " 皇家邮政 ", 2),
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": l.value === "star-journal" }]),
                  onClick: d[2] || (d[2] = (u) => l.value = "star-journal")
                }, " 星砂手账 ", 2),
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": l.value === "obsidian-gold" }]),
                  onClick: d[3] || (d[3] = (u) => l.value = "obsidian-gold")
                }, " 黑金典藏 ", 2)
              ])
            ]),
            c("div", hf, [
              d[40] || (d[40] = c("label", { class: "bsa-form-label" }, "展示数量", -1)),
              c("div", bf, [
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": p.value === 6 }]),
                  onClick: d[4] || (d[4] = (u) => p.value = 6)
                }, " 6 幅（3×2） ", 2),
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": p.value === 9 }]),
                  onClick: d[5] || (d[5] = (u) => p.value = 9)
                }, " 9 幅（3×3） ", 2),
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": p.value === 12 }]),
                  onClick: d[6] || (d[6] = (u) => p.value = 12)
                }, " 12 幅（4×3） ", 2)
              ])
            ]),
            c("div", mf, [
              d[41] || (d[41] = c("label", { class: "bsa-form-label" }, "主标题与款式副标题（日期自动保留）", -1)),
              c("div", vf, [
                Le(c("input", {
                  "onUpdate:modelValue": d[7] || (d[7] = (u) => f.value = u),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "主标题（显示为「集邮档案 · 你的内容」）"
                }, null, 512), [
                  [Lt, f.value]
                ]),
                Le(c("input", {
                  "onUpdate:modelValue": d[8] || (d[8] = (u) => m.value = u),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "副标题（留空用款式名，填写则保留英文名）"
                }, null, 512), [
                  [Lt, m.value]
                ])
              ])
            ]),
            c("div", xf, [
              c("button", {
                type: "button",
                class: "bsa-export-btn",
                onClick: d[9] || (d[9] = (u) => x.value = !x.value)
              }, [
                B(W, {
                  name: "sparkles",
                  size: 14
                }),
                c("span", null, I(x.value ? "收起挑图面板" : `拣选展示图（已选 ${h.value.length || "自动"}/${p.value}）`), 1)
              ]),
              c("button", {
                type: "button",
                class: "bsa-export-btn bsa-export-btn--primary",
                disabled: j.value,
                onClick: oe
              }, [
                B(W, {
                  name: "download",
                  size: 15
                }),
                c("span", null, I(j.value ? "导出高清中…" : "保存高清 PNG 海报"), 1)
              ], 8, yf)
            ])
          ])
        ]),
        x.value ? (S(), T("div", kf, [
          c("div", wf, [
            c("span", null, "点选想要登上纪念海报的特典（按点选顺序排版，不选则默认展示最新 " + I(p.value) + " 幅）", 1),
            h.value.length ? (S(), T("button", {
              key: 0,
              type: "button",
              class: "bsa-link-btn",
              onClick: q
            }, " 重置自动精选 ")) : X("", !0)
          ]),
          c("div", Cf, [
            r.value === "__global__" && D.value.length > 1 ? Le((S(), T("select", {
              key: 0,
              "onUpdate:modelValue": d[10] || (d[10] = (u) => M.value = u),
              class: "bsa-input bsa-picker-select",
              "aria-label": "按角色筛选挑图"
            }, [
              d[42] || (d[42] = c("option", { value: "all" }, "全部角色", -1)),
              (S(!0), T(ie, null, Ae(D.value, (u) => (S(), T("option", {
                key: u,
                value: u
              }, I(u), 9, _f))), 128))
            ], 512)), [
              [bn, M.value]
            ]) : X("", !0),
            ne.value.length > 1 ? Le((S(), T("select", {
              key: 1,
              "onUpdate:modelValue": d[11] || (d[11] = (u) => E.value = u),
              class: "bsa-input bsa-picker-select",
              "aria-label": "按分类筛选挑图"
            }, [
              d[43] || (d[43] = c("option", { value: "all" }, "全部分类", -1)),
              (S(!0), T(ie, null, Ae(ne.value, (u) => (S(), T("option", {
                key: u,
                value: u
              }, I(u), 9, Sf))), 128))
            ], 512)), [
              [bn, E.value]
            ]) : X("", !0),
            Le(c("input", {
              "onUpdate:modelValue": d[12] || (d[12] = (u) => C.value = u),
              type: "search",
              class: "bsa-input bsa-picker-search",
              placeholder: "搜索特典名称、角色或分类…"
            }, null, 512), [
              [Lt, C.value]
            ])
          ]),
          re.value.length ? (S(), T("div", Tf, [
            (S(!0), T(ie, null, Ae(re.value, (u) => (S(), T("button", {
              key: u.path,
              type: "button",
              class: Y(["bsa-pick-tile", { "is-picked": h.value.includes(u.path) }]),
              onClick: (w) => K(u.path)
            }, [
              c("img", {
                src: N(tt)(u.path),
                alt: u.title,
                loading: "lazy"
              }, null, 8, Ef),
              h.value.includes(u.path) ? (S(), T("span", Af, I(h.value.indexOf(u.path) + 1), 1)) : X("", !0),
              c("span", Mf, I(u.title), 1)
            ], 10, If))), 128))
          ])) : (S(), T("p", Of, "当前筛选条件下暂无可展示的特典图。"))
        ])) : X("", !0)
      ]),
      c("div", $f, [
        c("div", Lf, [
          c("div", null, [
            c("h4", Pf, [
              B(W, {
                name: "book-open",
                size: 15
              }),
              d[44] || (d[44] = c("span", null, "按角色导出盲盒精装画集（单文件交互翻页 HTML）", -1))
            ]),
            d[45] || (d[45] = c("p", { class: "bsa-studio-sub" }, " 含硬壳封面、可掀开的半透明硫酸纸扉页、对开盲盒展页与题记；手机电脑离线双击直接翻阅，平时零占酒馆内存。 ", -1))
          ])
        ]),
        e.stats.characters.length ? (S(), T("div", zf, [
          c("div", Nf, [
            c("div", Bf, [
              d[46] || (d[46] = c("label", { class: "bsa-form-label" }, "选择角色", -1)),
              Le(c("select", {
                "onUpdate:modelValue": d[13] || (d[13] = (u) => O.value = u),
                class: "bsa-input"
              }, [
                (S(!0), T(ie, null, Ae(e.stats.characters, (u) => (S(), T("option", {
                  key: u.name,
                  value: u.name
                }, I(u.name) + "（已解锁 " + I(u.unlockedSlots) + " 款 · " + I(u.totalImages) + " 张） ", 9, jf))), 128))
              ], 512), [
                [bn, O.value]
              ])
            ]),
            c("div", Df, [
              d[47] || (d[47] = c("label", { class: "bsa-form-label" }, "画集装帧风", -1)),
              c("div", Rf, [
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": ae.value === "monograph" }]),
                  onClick: d[14] || (d[14] = (u) => ae.value = "monograph")
                }, " 欧式巴洛克金雕 ", 2),
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": ae.value === "celestial" }]),
                  onClick: d[15] || (d[15] = (u) => ae.value = "celestial")
                }, " 中式线装宣纸 ", 2),
                c("button", {
                  type: "button",
                  class: Y(["bsa-opt-chip", { "is-active": ae.value === "cinema" }]),
                  onClick: d[16] || (d[16] = (u) => ae.value = "cinema")
                }, " 先锋前卫现代 ", 2)
              ])
            ]),
            c("div", Ff, [
              d[48] || (d[48] = c("label", { class: "bsa-form-label" }, "画集书名与扉页寄语", -1)),
              c("div", Uf, [
                Le(c("input", {
                  "onUpdate:modelValue": d[17] || (d[17] = (u) => ve.value = u),
                  type: "text",
                  class: "bsa-input",
                  placeholder: `${O.value} · 特典画集`
                }, null, 8, Vf), [
                  [Lt, ve.value]
                ]),
                Le(c("input", {
                  "onUpdate:modelValue": d[18] || (d[18] = (u) => Me.value = u),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "自定义扉页寄语（留空将自动按装帧风匹配专属序文）"
                }, null, 512), [
                  [Lt, Me.value]
                ])
              ])
            ]),
            c("div", Hf, [
              c("label", Kf, [
                d[49] || (d[49] = ze(" 相识起始日期（优先最早聊天，可手动微调） ", -1)),
                ce.value ? (S(), T("small", qf, "· 探测中…")) : le.value ? (S(), T("small", Gf, "· " + I(le.value), 1)) : X("", !0)
              ]),
              Le(c("input", {
                "onUpdate:modelValue": d[19] || (d[19] = (u) => pe.value = u),
                type: "date",
                class: "bsa-input"
              }, null, 512), [
                [Lt, pe.value]
              ])
            ]),
            c("label", Wf, [
              Le(c("input", {
                "onUpdate:modelValue": d[20] || (d[20] = (u) => V.value = u),
                type: "checkbox"
              }, null, 512), [
                [Uc, V.value]
              ]),
              d[50] || (d[50] = c("span", null, "包含私密限定画片（默认跳过以防误分享）", -1))
            ])
          ]),
          c("div", Xf, [
            c("button", {
              type: "button",
              class: "bsa-export-btn",
              onClick: d[21] || (d[21] = (u) => he.value = !he.value)
            }, [
              B(W, {
                name: "image",
                size: 14
              }),
              c("span", null, I(he.value ? "收起画片编排" : `挑选画片与封面（已入选 ${qe.value.length}/${we.value.length} 幅）`), 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-export-btn bsa-export-btn--primary",
              disabled: Oe.value || !qe.value.length,
              onClick: $
            }, [
              B(W, {
                name: "book-open",
                size: 15
              }),
              c("span", null, I(Oe.value ? Be.value : `导出「${O.value}」精装画集 HTML`), 1)
            ], 8, Yf)
          ]),
          he.value ? (S(), T("div", Jf, [
            d[52] || (d[52] = c("div", { class: "bsa-picker-head" }, [
              c("span", null, "点击画片可勾选/取消编入画集；点右上角皇冠可指定为精装硬壳封面")
            ], -1)),
            c("div", Zf, [
              g.value.length > 1 ? Le((S(), T("select", {
                key: 0,
                "onUpdate:modelValue": d[22] || (d[22] = (u) => Ve.value = u),
                class: "bsa-input bsa-picker-select",
                "aria-label": "按分类筛选画集画片"
              }, [
                d[51] || (d[51] = c("option", { value: "all" }, "全部分类", -1)),
                (S(!0), T(ie, null, Ae(g.value, (u) => (S(), T("option", {
                  key: u,
                  value: u
                }, I(u), 9, Qf))), 128))
              ], 512)), [
                [bn, Ve.value]
              ]) : X("", !0),
              Le(c("input", {
                "onUpdate:modelValue": d[23] || (d[23] = (u) => ue.value = u),
                type: "search",
                class: "bsa-input bsa-picker-search",
                placeholder: "搜索特典名称、分类或题记…"
              }, null, 512), [
                [Lt, ue.value]
              ])
            ]),
            v.value.length ? (S(), T("div", eg, [
              (S(!0), T(ie, null, Ae(v.value, (u) => (S(), T("div", {
                key: u.path,
                class: Y(["bsa-pick-tile", { "is-picked": !L.value.has(u.path) }]),
                onClick: (w) => _(u.path)
              }, [
                c("img", {
                  src: N(tt)(u.path),
                  alt: u.title,
                  loading: "lazy"
                }, null, 8, ng),
                c("button", {
                  type: "button",
                  class: Y(["bsa-cover-crown", { "is-cover": (Q.value || qe.value[0]?.path) === u.path }]),
                  title: "设为画集封面",
                  onClick: Nt((w) => Q.value = u.path, ["stop"])
                }, [
                  B(W, {
                    name: "crown",
                    size: 11
                  })
                ], 10, ag),
                c("span", sg, I(u.title), 1)
              ], 10, tg))), 128))
            ])) : (S(), T("p", ig, "当前筛选下没有可编入画集的画片。"))
          ])) : X("", !0)
        ])) : (S(), T("p", og, "还没有收集到任何角色的特典盲盒，先去开盒或扫描旧盲盒吧～"))
      ]),
      c("div", rg, [
        c("div", lg, [
          c("h4", cg, [
            B(W, {
              name: "book",
              size: 15
            }),
            d[53] || (d[53] = c("span", null, "各分类解锁进度", -1))
          ]),
          s.value.length ? (S(), T("div", dg, [
            (S(!0), T(ie, null, Ae(s.value, (u) => (S(), T("div", {
              key: u.id,
              class: "bsa-cat-row"
            }, [
              c("div", ug, [
                c("span", pg, [
                  ze(I(u.name) + " ", 1),
                  u.isNsfw ? (S(), T("small", fg, "私密")) : X("", !0)
                ]),
                c("span", gg, I(u.unlocked) + " / " + I(u.total) + "（" + I(u.percent) + "%）", 1)
              ]),
              c("div", hg, [
                c("div", {
                  class: "bsa-bar-fill",
                  style: jt({ width: `${Math.min(100, u.percent)}%` })
                }, null, 4)
              ])
            ]))), 128)),
            e.stats.archivedUnlocked > 0 ? (S(), T("p", bg, " 另保留 " + I(e.stats.archivedUnlocked) + " 款已从词库移除的历史解锁特典。 ", 1)) : X("", !0)
          ])) : (S(), T("p", mg, "尚未读取到本机盲盒词库分类。"))
        ]),
        c("div", vg, [
          c("h4", xg, [
            B(W, {
              name: "users",
              size: 15
            }),
            d[54] || (d[54] = c("span", null, "已触发角色名录（点选直达角色册）", -1))
          ]),
          e.stats.characters.length ? (S(), T("div", yg, [
            (S(!0), T(ie, null, Ae(e.stats.characters, (u) => (S(), T("button", {
              key: u.name,
              type: "button",
              class: "bsa-char-row",
              onClick: (w) => a("select-character", u.name)
            }, [
              c("div", wg, [
                u.coverPath ? (S(), T("img", {
                  key: 0,
                  src: N(tt)(u.coverPath),
                  alt: u.name,
                  class: Y({ "is-blurred": e.privacyMask && u.coverIsNsfw }),
                  loading: "lazy"
                }, null, 10, Cg)) : (S(), ra(W, {
                  key: 1,
                  name: "user",
                  size: 16
                }))
              ]),
              c("div", _g, [
                c("span", Sg, I(u.name), 1),
                c("span", Tg, "已解锁 " + I(u.unlockedSlots) + " 款 · 共 " + I(u.totalImages) + " 张", 1)
              ]),
              c("span", Ig, I(A(u.lastUnlockedAt)), 1)
            ], 8, kg))), 128))
          ])) : (S(), T("p", Eg, "还没有收集到任何角色的特典盲盒。"))
        ])
      ]),
      e.stats.recentUnlocks.length ? (S(), T("div", Ag, [
        c("h4", Mg, [
          B(W, {
            name: "sparkles",
            size: 15
          }),
          d[55] || (d[55] = c("span", null, "最近入册特典", -1))
        ]),
        c("div", Og, [
          (S(!0), T(ie, null, Ae(e.stats.recentUnlocks, (u) => (S(), T("button", {
            key: `${u.presetId}-${u.path}`,
            type: "button",
            class: "bsa-recent-card",
            onClick: (w) => a("open-preset", u.presetId)
          }, [
            c("div", Lg, [
              c("img", {
                src: N(tt)(u.path),
                alt: u.title,
                class: Y({ "is-blurred": e.privacyMask && u.isNsfw }),
                loading: "lazy"
              }, null, 10, Pg)
            ]),
            c("div", zg, [
              c("span", Ng, I(e.privacyMask && u.isNsfw ? "私密特典" : u.title), 1),
              c("small", null, I(u.character) + " · " + I(A(u.unlockedAt)), 1)
            ])
          ], 8, $g))), 128))
        ])
      ])) : X("", !0)
    ]));
  }
}), jg = /* @__PURE__ */ Fn(Bg, [["__scopeId", "data-v-c73851d4"]]), $i = "柏宝绘_", Dg = "柏宝绘_画师串", Li = 6, Rg = 3500;
function Fg(e) {
  if (!e || typeof e != "string") return null;
  const t = e.match(/<bonus>([\s\S]*?)<\/bonus>/i);
  if (!t) return null;
  try {
    const n = JSON.parse(t[1].trim());
    if (!n || typeof n != "object") return null;
    const a = typeof n.title == "string" ? n.title.replace(/\s+/g, " ").trim() : "";
    if (!a) return null;
    const s = typeof n.presetId == "string" ? n.presetId.trim() : "", i = typeof n.category == "string" && n.category.trim() ? n.category.trim() : "editorial", o = typeof n.categoryLabel == "string" ? n.categoryLabel.replace(/\s+/g, " ").trim() : "", r = typeof n.note == "string" ? n.note.replace(/\s+/g, " ").trim() : "", l = Array.isArray(n.cast) ? n.cast.filter((p) => typeof p == "string").map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean) : [];
    return {
      presetId: s,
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
async function Ug(e, t) {
  const n = ir(e);
  if (!n) return null;
  const a = new AbortController(), s = () => a.abort();
  t?.addEventListener("abort", s, { once: !0 });
  const i = setTimeout(() => a.abort(), Rg);
  try {
    const o = await fetch(n, { signal: a.signal });
    return o.ok ? await o.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(i), t?.removeEventListener("abort", s);
  }
}
async function Pi(e, t, n, a) {
  let s = 0;
  const i = Array.from({ length: Math.min(t, e.length) }, async () => {
    for (; s < e.length; ) {
      if (a?.aborted) return;
      const o = s++;
      await n(e[o]);
    }
  });
  await Promise.all(i);
}
async function Vg(e, t) {
  const n = {
    phase: "chat",
    scannedFolders: 0,
    totalFolders: 0,
    scannedFiles: 0,
    totalFiles: 0,
    discoveredCount: 0,
    newlyAddedCount: 0
  }, a = () => e?.({ ...n });
  a();
  const s = /* @__PURE__ */ new Set();
  for (const l of Object.values(y.data.slots))
    for (const p of l.images) s.add(p.path);
  const i = Si();
  if (i)
    try {
      const l = i.getCurrentChatBonusEntries();
      for (const p of l) {
        n.discoveredCount += 1;
        const f = lt(p.path || p.rawPath);
        if (s.has(f)) continue;
        fa(
          {
            path: f,
            character: p.character,
            bonus: p.bonus,
            prompt: p.prompt,
            seed: p.seed,
            floor: p.floor,
            chatId: p.chatId,
            unlockedAt: p.createdAt || Date.now()
          },
          { persist: !1, notifyToast: !1 }
        ).added && (s.add(f), n.newlyAddedCount += 1);
      }
    } catch (l) {
      console.warn("[特典集邮册] 扫描当前聊天失败", l);
    }
  if (t?.aborted)
    return n.phase = "cancelled", a(), n;
  n.phase = "folders", a();
  let o = [];
  try {
    o = (await ar()).filter(
      (l) => l.startsWith($i) && l !== Dg
    );
  } catch (l) {
    return console.warn("[特典集邮册] 读取图片目录列表失败", l), n.phase = "done", n.newlyAddedCount > 0 && await Qn(), a(), n;
  }
  n.totalFolders = o.length, a();
  const r = [];
  return await Pi(
    o,
    Li,
    async (l) => {
      try {
        const p = await sr(l), f = l.slice($i.length) || "未命名角色";
        for (const m of p) {
          if (!/^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(m)) continue;
          const x = lt(`user/images/${l}/${m}`);
          s.has(x) || r.push({ folder: l, character: f, file: m, normPath: x });
        }
      } catch {
      } finally {
        n.scannedFolders += 1, a();
      }
    },
    t
  ), t?.aborted ? (n.phase = "cancelled", n.newlyAddedCount > 0 && await Qn(), a(), n) : (n.phase = "sidecars", n.totalFiles = r.length, a(), await Pi(
    r,
    Li,
    async (l) => {
      try {
        const p = await Ug(l.normPath, t);
        if (p?.prompt) {
          const f = Fg(p.prompt);
          f && (n.discoveredCount += 1, fa(
            {
              path: l.normPath,
              character: p.character?.trim() || l.character,
              bonus: f,
              prompt: p.prompt,
              seed: typeof p.seed == "number" ? p.seed : null,
              floor: null,
              chatId: null,
              unlockedAt: typeof p.createdAt == "number" ? p.createdAt : Date.now()
            },
            { persist: !1, notifyToast: !1 }
          ).added && (s.add(l.normPath), n.newlyAddedCount += 1));
        }
      } finally {
        n.scannedFiles += 1, a();
      }
    },
    t
  ), n.phase = t?.aborted ? "cancelled" : "done", n.newlyAddedCount > 0 && (y.data.updatedAt = Date.now(), await Qn(), Si()?.notifyAlbumUpdated()), a(), n);
}
const Hg = { class: "bsa-toast-thumb" }, Kg = ["src", "alt"], qg = { class: "bsa-toast-info" }, Gg = { class: "bsa-toast-kicker" }, Wg = { class: "bsa-toast-title" }, Xg = { class: "bsa-toast-sub" }, Yg = { class: "bsa-topbar" }, Jg = { class: "bsa-topbar-main" }, Zg = { class: "bsa-brand" }, Qg = { class: "bsa-brand-emblem" }, eh = { class: "bsa-brand-titles" }, th = { class: "bsa-brand-row" }, nh = { class: "bsa-brand-edition" }, ah = { class: "bsa-brand-progress" }, sh = { class: "bsa-top-tools" }, ih = ["title"], oh = { class: "bsa-hide-sm" }, rh = { class: "bsa-hide-sm" }, lh = { class: "bsa-theme-popover-wrap" }, ch = {
  key: 0,
  class: "bsa-theme-menu"
}, dh = { class: "bsa-theme-menu-head" }, uh = { key: 0 }, ph = { class: "bsa-theme-options" }, fh = ["onClick"], gh = { class: "bsa-theme-opt-text" }, hh = ["onClick"], bh = {
  class: "bsa-seg-tabs",
  role: "tablist"
}, mh = ["aria-selected"], vh = ["aria-selected"], xh = {
  key: 2,
  class: "bsa-compat-banner"
}, yh = {
  key: 3,
  class: "bsa-scan-bar"
}, kh = { class: "bsa-book-body" }, wh = {
  key: 0,
  class: "bsa-binder-rings",
  "aria-hidden": "true"
}, Ch = { class: "bsa-book-page" }, _h = { class: "bsa-tab-pane" }, Sh = { class: "bsa-controls" }, Th = { class: "bsa-controls-top" }, Ih = { class: "bsa-view-switcher" }, Eh = ["value"], Ah = ["value"], Mh = { class: "bsa-search-line" }, Oh = { class: "bsa-search-box" }, $h = ["title"], Lh = { class: "bsa-current-char-text" }, Ph = { class: "bsa-cat-section" }, zh = ["aria-expanded"], Nh = ["onClick"], Bh = { class: "bsa-controls-bottom" }, jh = { class: "bsa-status-group" }, Dh = { class: "bsa-right-tools" }, Rh = ["title"], Fh = {
  key: 1,
  class: "bsa-empty-stage"
}, Uh = { class: "bsa-empty-badge" }, Vh = { key: 0 }, Hh = { key: 1 }, Kh = { class: "bsa-pager" }, qh = ["disabled"], Gh = { class: "bsa-page-indicator" }, Wh = { class: "bsa-page-jump" }, Xh = ["max", "value"], Yh = { class: "bsa-page-total" }, Jh = ["disabled"], Zh = /* @__PURE__ */ Dn({
  __name: "App",
  setup(e) {
    const t = [
      { id: "royal-post", label: "皇家邮政", badge: "烫金邮册" },
      { id: "star-journal", label: "星砂手账", badge: "活页剪贴" },
      { id: "obsidian-gold", label: "黑金典藏", badge: "幻彩卡册" }
    ], n = /* @__PURE__ */ te("all"), a = /* @__PURE__ */ te("all"), s = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te("next"), r = /* @__PURE__ */ te(""), l = /* @__PURE__ */ te(1), p = /* @__PURE__ */ te(null), f = /* @__PURE__ */ te(!1), m = /* @__PURE__ */ te(typeof window < "u" ? window.innerWidth <= 720 : !1), x = /* @__PURE__ */ te(!1), M = /* @__PURE__ */ te(null);
    let E = null, C = 0, h = 0;
    function j() {
      m.value = window.innerWidth <= 720;
    }
    function F(b) {
      y.modalOpen && b.key === "Escape" && (p.value ? p.value = null : f.value ? f.value = !1 : i.value ? i.value = !1 : on());
    }
    ms(() => {
      window.addEventListener("resize", j, { passive: !0 }), window.addEventListener("keydown", F);
    }), vs(() => {
      window.removeEventListener("resize", j), window.removeEventListener("keydown", F), E?.abort();
    });
    const D = J(() => Dd(y.activeCharacter)), ne = J(
      () => !!(y.activeCharacter && y.prefs.characterThemes[y.activeCharacter])
    ), re = J(() => Zd(y.library, y.data)), H = J(
      () => wi(y.library, y.data, null, !0)
    ), Z = J(
      () => wi(
        y.library,
        y.data,
        y.activeCharacter,
        y.prefs.showLockedInCharacterView
      )
    ), K = J(() => {
      const b = /* @__PURE__ */ new Map();
      for (const k of Z.value) {
        const z = b.get(k.categoryId);
        z ? z.count += 1 : b.set(k.categoryId, { label: k.archived ? "典藏旧印" : k.categoryLabel, count: 1 });
      }
      const d = [
        { id: "all", label: "全部分类", count: Z.value.length }
      ], u = y.library?.categories ?? [], w = /* @__PURE__ */ new Set();
      for (const k of u) {
        const z = b.get(k.id);
        z && (d.push({ id: k.id, label: k.name, count: z.count }), w.add(k.id));
      }
      for (const [k, z] of b.entries())
        w.has(k) || d.push({ id: k, label: z.label, count: z.count });
      return d;
    }), q = J(() => {
      const b = r.value.trim().toLowerCase(), d = a.value, u = n.value, w = y.prefs.privacyMask;
      return Z.value.filter((k) => !(d !== "all" && k.categoryId !== d || u === "unlocked" && !k.unlocked || u === "locked" && k.unlocked || b && ![
        k.displayTitle,
        k.currentLibraryTitle ?? "",
        k.categoryLabel,
        ...k.triggeredCharacters.map((P) => P.name),
        ...w && k.isNsfw ? [] : [k.libraryPrompt]
      ].join(" ").toLowerCase().includes(b)));
    }), R = J(() => y.prefs.layoutMode), oe = J(() => R.value === "grid24" ? 24 : m.value ? 9 : 12), O = J(() => Math.max(1, Math.ceil(q.value.length / oe.value)));
    Xe(
      [n, a, r, () => y.activeCharacter, oe, R],
      () => {
        l.value = 1;
      }
    ), Xe(O, (b) => {
      l.value > b && (l.value = b);
    });
    const ae = J(() => {
      const b = (l.value - 1) * oe.value;
      return q.value.slice(b, b + oe.value);
    }), ve = J(() => p.value ? q.value.findIndex((b) => b.presetId === p.value) : -1), Me = J(() => ve.value > 0), pe = J(
      () => ve.value >= 0 && ve.value < q.value.length - 1
    );
    function le(b) {
      const d = ve.value;
      if (d < 0) return;
      const u = q.value[d + b];
      if (!u) return;
      p.value = u.presetId;
      const w = Math.floor((d + b) / oe.value) + 1;
      w !== l.value && (o.value = b > 0 ? "next" : "prev", l.value = w);
    }
    const ce = J(() => p.value ? Z.value.find((b) => b.presetId === p.value) ?? H.value.find((b) => b.presetId === p.value) ?? null : null);
    Xe(
      () => [y.modalOpen, y.focusPresetId],
      ([b, d]) => {
        if (!b) {
          i.value = !1;
          return;
        }
        b && d && (p.value = d, y.focusPresetId = null);
      }
    );
    const V = J(() => y.currentChatCharacter), L = J(() => {
      const b = re.value.characters.map((d) => d.name);
      return V.value && !b.includes(V.value) ? [V.value, ...b] : b;
    });
    function Q() {
      a.value = "all", s.value = !s.value;
    }
    function he(b) {
      a.value = b, s.value = !1;
    }
    const Ve = J(() => {
      if (y.activeCharacter) {
        const b = Z.value.filter((u) => u.unlocked).length, d = Z.value.reduce((u, w) => u + w.visibleImages.length, 0);
        return `已收集 ${b} 款 · 共 ${d} 张`;
      }
      return `全图鉴 ${re.value.unlockedPresets} / ${re.value.totalPresets} 款（${re.value.percent}%）`;
    });
    function ue(b) {
      y.activeCharacter = b, y.activeTab = "album", a.value = "all", n.value = "all";
    }
    function Oe() {
      y.prefs.privacyMask = !y.prefs.privacyMask, Nn();
    }
    function Be() {
      y.prefs.showLockedInCharacterView = !y.prefs.showLockedInCharacterView, Nn();
    }
    function Ie(b, d) {
      Rd(b, d ? y.activeCharacter : null), f.value = !1;
    }
    function $e() {
      y.activeCharacter && Fd(y.activeCharacter);
    }
    async function we() {
      if (x.value) {
        E?.abort();
        return;
      }
      x.value = !0, E = new AbortController();
      try {
        const b = await Vg((d) => {
          M.value = d;
        }, E.signal);
        b.phase === "cancelled" ? toastr?.info?.(`已停止扫描，本次已补录 ${b.newlyAddedCount} 张历史特典`, "特典集邮册") : b.newlyAddedCount > 0 ? toastr?.success?.(`扫描完成！共发现 ${b.discoveredCount} 张特典，新补录 ${b.newlyAddedCount} 张入册`, "特典集邮册") : toastr?.info?.("扫描完成，历史特典均已全部收录在册", "特典集邮册");
      } finally {
        x.value = !1, E = null;
      }
    }
    function qe() {
      l.value > 1 && (o.value = "prev", l.value -= 1);
    }
    function g() {
      l.value < O.value && (o.value = "next", l.value += 1);
    }
    function v(b) {
      const d = b.target, u = Number.parseInt(d.value, 10);
      if (Number.isFinite(u)) {
        const w = Math.min(O.value, Math.max(1, u));
        o.value = w >= l.value ? "next" : "prev", l.value = w;
      }
      d.value = String(l.value);
    }
    function _(b) {
      b.touches.length === 1 && (C = b.touches[0].clientX, h = b.touches[0].clientY);
    }
    function $(b) {
      if (b.changedTouches.length !== 1) return;
      const d = b.changedTouches[0].clientX - C, u = b.changedTouches[0].clientY - h;
      Math.abs(d) > 58 && Math.abs(d) > Math.abs(u) * 1.45 && (d < 0 ? g() : qe());
    }
    function A() {
      const b = y.toast;
      b && (Va(), Ss({ presetId: b.presetId, tab: "album" }));
    }
    return (b, d) => (S(), T("div", {
      class: Y(["bsa-root", `bsa-theme--${D.value}`])
    }, [
      B(Zs, { name: "bsa-toast-slide" }, {
        default: Xa(() => [
          N(y).toast && !N(y).modalOpen ? (S(), T("div", {
            key: 0,
            class: "bsa-unlock-toast",
            role: "status",
            onClick: A
          }, [
            c("div", Hg, [
              c("img", {
                src: N(tt)(N(y).toast.path),
                alt: N(y).toast.title,
                class: Y({ "is-blurred": N(y).prefs.privacyMask && N(y).toast.isNsfw })
              }, null, 10, Kg)
            ]),
            c("div", qg, [
              c("span", Gg, [
                B(W, {
                  name: "sparkles",
                  size: 12
                }),
                ze(" " + I(N(y).toast.isNewSlot ? "新特典解锁入册" : "特典已收入集邮册"), 1)
              ]),
              c("strong", Wg, I(N(y).prefs.privacyMask && N(y).toast.isNsfw ? "私密限定特典" : N(y).toast.title), 1),
              c("small", Xg, I(N(y).toast.character) + " · 点此翻阅集邮册", 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-toast-close",
              title: "关闭提示",
              onClick: d[0] || (d[0] = Nt(
                //@ts-ignore
                (...u) => N(Va) && N(Va)(...u),
                ["stop"]
              ))
            }, [
              B(W, {
                name: "close",
                size: 13
              })
            ])
          ])) : X("", !0)
        ]),
        _: 1
      }),
      B(Zs, { name: "bsa-fade" }, {
        default: Xa(() => [
          N(y).modalOpen ? (S(), T("div", {
            key: 0,
            class: "bsa-overlay",
            onClick: d[21] || (d[21] = Nt(
              //@ts-ignore
              (...u) => N(on) && N(on)(...u),
              ["self"]
            ))
          }, [
            c("div", {
              class: Y(["bsa-book-shell", { "is-immersive": i.value && N(y).activeTab === "album" }]),
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "特典集邮册"
            }, [
              i.value && N(y).activeTab === "album" ? (S(), T("button", {
                key: 0,
                type: "button",
                class: "bsa-immersive-exit",
                title: "退出全屏阅读",
                onClick: d[1] || (d[1] = (u) => i.value = !1)
              }, [
                B(W, {
                  name: "minimize",
                  size: 14
                }),
                d[22] || (d[22] = c("span", null, "退出全屏", -1))
              ])) : X("", !0),
              D.value === "royal-post" ? (S(), T(ie, { key: 1 }, [
                d[23] || (d[23] = c("span", {
                  class: "bsa-corner bsa-corner--tl",
                  "aria-hidden": "true"
                }, null, -1)),
                d[24] || (d[24] = c("span", {
                  class: "bsa-corner bsa-corner--tr",
                  "aria-hidden": "true"
                }, null, -1)),
                d[25] || (d[25] = c("span", {
                  class: "bsa-corner bsa-corner--bl",
                  "aria-hidden": "true"
                }, null, -1)),
                d[26] || (d[26] = c("span", {
                  class: "bsa-corner bsa-corner--br",
                  "aria-hidden": "true"
                }, null, -1))
              ], 64)) : X("", !0),
              Le(c("header", Yg, [
                c("div", Jg, [
                  c("div", Zg, [
                    c("div", Qg, [
                      B(W, {
                        name: "stamp",
                        size: 18
                      })
                    ]),
                    c("div", eh, [
                      c("div", th, [
                        d[27] || (d[27] = c("h2", { class: "bsa-brand-name" }, "特典集邮册", -1)),
                        c("span", nh, I(D.value === "royal-post" ? "ROYAL POSTAGE" : D.value === "star-journal" ? "STARLIGHT JOURNAL" : "ARCHIVE EDITION"), 1)
                      ]),
                      c("div", ah, I(Ve.value), 1)
                    ])
                  ]),
                  c("div", sh, [
                    c("button", {
                      type: "button",
                      class: Y(["bsa-icon-pill", { "is-on": N(y).prefs.privacyMask }]),
                      title: N(y).prefs.privacyMask ? "私密遮罩已开启（自动按分类和NSFW词条遮挡）" : "私密遮罩已关闭",
                      onClick: Oe
                    }, [
                      B(W, {
                        name: N(y).prefs.privacyMask ? "lock" : "unlock",
                        size: 14
                      }, null, 8, ["name"]),
                      c("span", oh, I(N(y).prefs.privacyMask ? "私密遮罩" : "遮罩已关"), 1)
                    ], 10, ih),
                    c("button", {
                      type: "button",
                      class: Y(["bsa-icon-pill", { "is-scanning": x.value }]),
                      title: "扫描当前聊天与本机历史盲盒侧写，补录旧盲盒",
                      onClick: we
                    }, [
                      B(W, {
                        name: "scan",
                        size: 14
                      }),
                      c("span", rh, I(x.value ? "停止扫描" : "扫描旧盲盒"), 1)
                    ], 2),
                    c("div", lh, [
                      c("button", {
                        type: "button",
                        class: "bsa-icon-pill",
                        title: "切换集邮册装帧风格",
                        onClick: d[2] || (d[2] = (u) => f.value = !f.value)
                      }, [
                        B(W, {
                          name: "palette",
                          size: 14
                        }),
                        d[28] || (d[28] = c("span", { class: "bsa-hide-sm" }, "装帧风格", -1))
                      ]),
                      f.value ? (S(), T("div", ch, [
                        c("div", dh, [
                          d[29] || (d[29] = c("span", null, "选择集邮册风格", -1)),
                          N(y).activeCharacter ? (S(), T("small", uh, "可为「" + I(N(y).activeCharacter) + "」单独绑定", 1)) : X("", !0)
                        ]),
                        c("div", ph, [
                          (S(), T(ie, null, Ae(t, (u) => c("div", {
                            key: u.id,
                            class: Y(["bsa-theme-opt", { "is-active": D.value === u.id }])
                          }, [
                            c("button", {
                              type: "button",
                              class: "bsa-theme-opt-main",
                              onClick: (w) => Ie(u.id, !1)
                            }, [
                              c("span", {
                                class: Y(["bsa-theme-swatch", `bsa-swatch--${u.id}`])
                              }, null, 2),
                              c("span", gh, [
                                c("strong", null, I(u.label), 1),
                                c("small", null, I(u.badge), 1)
                              ])
                            ], 8, fh),
                            N(y).activeCharacter ? (S(), T("button", {
                              key: 0,
                              type: "button",
                              class: "bsa-theme-bind-btn",
                              onClick: (w) => Ie(u.id, !0)
                            }, " 仅绑此角色 ", 8, hh)) : X("", !0)
                          ], 2)), 64))
                        ]),
                        ne.value ? (S(), T("button", {
                          key: 0,
                          type: "button",
                          class: "bsa-theme-reset-btn",
                          onClick: $e
                        }, " 恢复跟随全局装帧风格 ")) : X("", !0)
                      ])) : X("", !0)
                    ]),
                    c("button", {
                      type: "button",
                      class: "bsa-close-btn",
                      title: "关闭集邮册",
                      onClick: d[3] || (d[3] = //@ts-ignore
                      (...u) => N(on) && N(on)(...u))
                    }, [
                      B(W, {
                        name: "close",
                        size: 17
                      })
                    ])
                  ])
                ]),
                c("div", bh, [
                  c("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": N(y).activeTab === "album",
                    class: Y(["bsa-seg-btn", { "is-active": N(y).activeTab === "album" }]),
                    onClick: d[4] || (d[4] = (u) => N(y).activeTab = "album")
                  }, [
                    B(W, {
                      name: "book",
                      size: 14
                    }),
                    d[30] || (d[30] = c("span", null, "集邮册", -1))
                  ], 10, mh),
                  c("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": N(y).activeTab === "stats",
                    class: Y(["bsa-seg-btn", { "is-active": N(y).activeTab === "stats" }]),
                    onClick: d[5] || (d[5] = (u) => N(y).activeTab = "stats")
                  }, [
                    B(W, {
                      name: "chart",
                      size: 14
                    }),
                    d[31] || (d[31] = c("span", null, "进度统计与其他", -1))
                  ], 10, vh)
                ])
              ], 512), [
                [Da, !i.value || N(y).activeTab !== "album"]
              ]),
              N(y).bridgeConnected ? X("", !0) : (S(), T("div", xh, [
                B(W, {
                  name: "sparkles",
                  size: 14
                }),
                d[32] || (d[32] = c("span", null, " 当前未检测到冬雪版 v0.0.9+ 联动接口（旧版或原版不触发自动联动）。你仍可翻看已保存的本地记录，升级冬雪版至 v0.0.9+ 后将自动同步本机盲盒词库与自动入册。 ", -1))
              ])),
              x.value && M.value ? (S(), T("div", yh, [
                c("span", null, [
                  M.value.phase === "chat" ? (S(), T(ie, { key: 0 }, [
                    ze("正在快速扫描当前聊天记录…")
                  ], 64)) : M.value.phase === "folders" ? (S(), T(ie, { key: 1 }, [
                    ze(" 正在读取角色图库目录 " + I(M.value.scannedFolders) + " / " + I(M.value.totalFolders) + "… ", 1)
                  ], 64)) : (S(), T(ie, { key: 2 }, [
                    ze(" 正在解析侧写元数据 " + I(M.value.scannedFiles) + " / " + I(M.value.totalFiles) + " · 已新补录 " + I(M.value.newlyAddedCount) + " 张 ", 1)
                  ], 64))
                ]),
                c("button", {
                  type: "button",
                  class: "bsa-scan-cancel",
                  onClick: we
                }, "停止")
              ])) : X("", !0),
              c("div", kh, [
                D.value === "star-journal" ? (S(), T("div", wh, [
                  (S(), T(ie, null, Ae(6, (u) => c("span", {
                    key: u,
                    class: "bsa-ring-unit"
                  }, [...d[33] || (d[33] = [
                    c("i", { class: "bsa-ring-hole" }, null, -1),
                    c("i", { class: "bsa-ring-wire" }, null, -1)
                  ])])), 64))
                ])) : X("", !0),
                c("div", Ch, [
                  Le(c("div", _h, [
                    Le(c("div", Sh, [
                      c("div", Th, [
                        c("div", Ih, [
                          c("button", {
                            type: "button",
                            class: Y(["bsa-pill-btn", { "is-active": !N(y).activeCharacter }]),
                            onClick: d[6] || (d[6] = (u) => ue(null))
                          }, [
                            B(W, {
                              name: "book",
                              size: 13
                            }),
                            d[34] || (d[34] = c("span", null, "全局总图鉴", -1))
                          ], 2),
                          c("div", {
                            class: Y(["bsa-char-select-wrap", { "is-selected": !!N(y).activeCharacter }])
                          }, [
                            B(W, {
                              name: "user",
                              size: 13,
                              class: "bsa-char-select-ico"
                            }),
                            c("select", {
                              class: "bsa-char-select",
                              value: N(y).activeCharacter ?? "",
                              "aria-label": "按角色查看集邮册",
                              onChange: d[7] || (d[7] = (u) => ue(u.target.value || null))
                            }, [
                              d[35] || (d[35] = c("option", { value: "" }, "按角色查看", -1)),
                              (S(!0), T(ie, null, Ae(L.value, (u) => (S(), T("option", {
                                key: u,
                                value: u
                              }, I(u), 9, Ah))), 128))
                            ], 40, Eh),
                            B(W, {
                              name: "chevron-down",
                              size: 12,
                              class: "bsa-char-select-arrow"
                            })
                          ], 2)
                        ]),
                        c("div", Mh, [
                          c("div", Oh, [
                            B(W, {
                              name: "search",
                              size: 13,
                              class: "bsa-search-ico"
                            }),
                            Le(c("input", {
                              "onUpdate:modelValue": d[8] || (d[8] = (u) => r.value = u),
                              type: "search",
                              class: "bsa-search-input",
                              placeholder: "搜索盲盒名、分类或角色…"
                            }, null, 512), [
                              [Lt, r.value]
                            ])
                          ]),
                          V.value ? (S(), T("button", {
                            key: 0,
                            type: "button",
                            class: Y(["bsa-current-char-btn", { "is-active": N(y).activeCharacter === V.value }]),
                            title: `快速查看当前聊天角色「${V.value}」的集邮册`,
                            onClick: d[9] || (d[9] = (u) => ue(
                              N(y).activeCharacter === V.value ? null : V.value
                            ))
                          }, [
                            d[36] || (d[36] = c("span", {
                              class: "bsa-live-dot",
                              "aria-hidden": "true"
                            }, null, -1)),
                            c("span", Lh, I(V.value), 1)
                          ], 10, $h)) : X("", !0)
                        ])
                      ]),
                      c("div", Ph, [
                        c("div", {
                          class: Y(["bsa-cat-tabs bsa-scroll", { "is-expanded": s.value }])
                        }, [
                          c("button", {
                            type: "button",
                            class: Y(["bsa-cat-tab bsa-cat-tab--all", { "is-active": a.value === "all", "is-open": s.value }]),
                            "aria-expanded": s.value,
                            onClick: Q
                          }, [
                            d[37] || (d[37] = c("span", null, "全部分类", -1)),
                            c("small", null, I(Z.value.length), 1),
                            B(W, {
                              name: "chevron-down",
                              size: 12,
                              class: Y(["bsa-cat-chevron", { "is-rotated": s.value }])
                            }, null, 8, ["class"])
                          ], 10, zh),
                          (S(!0), T(ie, null, Ae(K.value.slice(1), (u) => (S(), T("button", {
                            key: u.id,
                            type: "button",
                            class: Y(["bsa-cat-tab", { "is-active": a.value === u.id }]),
                            onClick: (w) => he(u.id)
                          }, [
                            c("span", null, I(u.label), 1),
                            c("small", null, I(u.count), 1)
                          ], 10, Nh))), 128))
                        ], 2)
                      ]),
                      c("div", Bh, [
                        c("div", jh, [
                          !N(y).activeCharacter || N(y).prefs.showLockedInCharacterView ? (S(), T(ie, { key: 0 }, [
                            c("button", {
                              type: "button",
                              class: Y(["bsa-mini-tab", { "is-active": n.value === "all" }]),
                              onClick: d[10] || (d[10] = (u) => n.value = "all")
                            }, " 全部 ", 2),
                            c("button", {
                              type: "button",
                              class: Y(["bsa-mini-tab", { "is-active": n.value === "unlocked" }]),
                              onClick: d[11] || (d[11] = (u) => n.value = "unlocked")
                            }, " 已解锁 ", 2),
                            c("button", {
                              type: "button",
                              class: Y(["bsa-mini-tab", { "is-active": n.value === "locked" }]),
                              onClick: d[12] || (d[12] = (u) => n.value = "locked")
                            }, " 未解锁 ", 2)
                          ], 64)) : X("", !0),
                          N(y).activeCharacter ? (S(), T("button", {
                            key: 1,
                            type: "button",
                            class: Y(["bsa-mini-tab", { "is-active": N(y).prefs.showLockedInCharacterView }]),
                            title: "在角色册中显示未解锁空槽",
                            onClick: Be
                          }, I(N(y).prefs.showLockedInCharacterView ? "已含空槽" : "仅看已解锁"), 3)) : X("", !0)
                        ]),
                        c("div", Dh, [
                          c("button", {
                            type: "button",
                            class: Y(["bsa-layout-btn", { "is-dense": R.value === "grid24" }]),
                            title: R.value === "grid24" ? "当前 24 图库模式，点击切回 9 宫格" : "当前 9 宫格模式，点击切到 24 图库模式",
                            onClick: d[13] || (d[13] = //@ts-ignore
                            (...u) => N(vi) && N(vi)(...u))
                          }, [
                            B(W, {
                              name: R.value === "grid24" ? "grid24" : "grid9",
                              size: 13
                            }, null, 8, ["name"]),
                            c("span", null, I(R.value === "grid24" ? "24图库" : "9宫格"), 1)
                          ], 10, Rh),
                          c("button", {
                            type: "button",
                            class: "bsa-fullscreen-btn",
                            title: "全屏只看集邮页（隐藏上方操作面板）",
                            onClick: d[14] || (d[14] = (u) => i.value = !0)
                          }, [
                            B(W, {
                              name: "maximize",
                              size: 14
                            })
                          ])
                        ])
                      ])
                    ], 512), [
                      [Da, !i.value]
                    ]),
                    c("main", {
                      class: "bsa-page-stage bsa-scroll",
                      onTouchstartPassive: _,
                      onTouchendPassive: $
                    }, [
                      ae.value.length ? (S(), T("div", {
                        key: 0,
                        class: Y(["bsa-stamp-grid", `bsa-stamp-grid--${R.value}`])
                      }, [
                        (S(!0), T(ie, null, Ae(ae.value, (u, w) => (S(), ra($d, {
                          key: `${u.presetId}-${N(y).activeCharacter ?? "all"}`,
                          item: u,
                          index: (l.value - 1) * oe.value + w,
                          theme: D.value,
                          "layout-mode": R.value,
                          "privacy-mask": N(y).prefs.privacyMask,
                          "active-character": N(y).activeCharacter,
                          onOpen: d[15] || (d[15] = (k) => p.value = k.presetId)
                        }, null, 8, ["item", "index", "theme", "layout-mode", "privacy-mask", "active-character"]))), 128))
                      ], 2)) : (S(), T("div", Fh, [
                        c("div", Uh, [
                          B(W, {
                            name: "stamp",
                            size: 30
                          })
                        ]),
                        N(y).activeCharacter ? (S(), T("h4", Vh, "「" + I(N(y).activeCharacter) + "」还没有收录到符合条件的特典", 1)) : (S(), T("h4", Hh, "当前筛选下没有匹配的特典盲盒")),
                        c("p", null, [
                          r.value || a.value !== "all" || n.value !== "all" ? (S(), T(ie, { key: 0 }, [
                            ze(" 试试清空搜索词或切回「全部分类」。 ")
                          ], 64)) : (S(), T(ie, { key: 1 }, [
                            ze(" 在聊天里开启画集特典盲盒会自动收入此册；也可以点上方「扫描旧盲盒」一键补录以前抽到的特典～ ")
                          ], 64))
                        ])
                      ]))
                    ], 32),
                    c("footer", Kh, [
                      c("button", {
                        type: "button",
                        class: "bsa-page-btn",
                        disabled: l.value <= 1,
                        onClick: qe
                      }, [
                        B(W, {
                          name: "chevron-left",
                          size: 16
                        }),
                        d[38] || (d[38] = c("span", null, "上一页", -1))
                      ], 8, qh),
                      c("div", Gh, [
                        c("label", Wh, [
                          d[39] || (d[39] = c("span", null, "第", -1)),
                          c("input", {
                            class: "bsa-page-input",
                            type: "number",
                            inputmode: "numeric",
                            min: "1",
                            max: O.value,
                            value: l.value,
                            "aria-label": "跳转到指定页码",
                            onChange: v
                          }, null, 40, Xh),
                          c("span", null, "/ " + I(O.value) + " 页", 1)
                        ]),
                        c("span", Yh, "共 " + I(q.value.length) + " 款", 1)
                      ]),
                      c("button", {
                        type: "button",
                        class: "bsa-page-btn",
                        disabled: l.value >= O.value,
                        onClick: g
                      }, [
                        d[40] || (d[40] = c("span", null, "下一页", -1)),
                        B(W, {
                          name: "chevron-right",
                          size: 16
                        })
                      ], 8, Jh)
                    ])
                  ], 512), [
                    [Da, N(y).activeTab === "album"]
                  ]),
                  N(y).activeTab === "stats" ? (S(), ra(jg, {
                    key: 0,
                    stats: re.value,
                    "all-global-items": H.value,
                    "current-view-items": Z.value,
                    theme: D.value,
                    "active-character": N(y).activeCharacter,
                    "privacy-mask": N(y).prefs.privacyMask,
                    onSelectCharacter: ue,
                    onOpenPreset: d[16] || (d[16] = (u) => {
                      N(y).activeTab = "album", p.value = u;
                    }),
                    onBackToAlbum: d[17] || (d[17] = (u) => N(y).activeTab = "album")
                  }, null, 8, ["stats", "all-global-items", "current-view-items", "theme", "active-character", "privacy-mask"])) : X("", !0)
                ])
              ])
            ], 2),
            B(up, {
              item: ce.value,
              theme: D.value,
              "active-character": N(y).activeCharacter,
              "has-prev-slot": Me.value,
              "has-next-slot": pe.value,
              onClose: d[18] || (d[18] = (u) => p.value = null),
              onSelectCharacter: ue,
              onDrawn: N(on),
              onPrevSlot: d[19] || (d[19] = (u) => le(-1)),
              onNextSlot: d[20] || (d[20] = (u) => le(1))
            }, null, 8, ["item", "theme", "active-character", "has-prev-slot", "has-next-slot", "onDrawn"])
          ])) : X("", !0)
        ]),
        _: 1
      })
    ], 2));
  }
}), Qh = /* @__PURE__ */ Fn(Zh, [["__scopeId", "data-v-3313aef5"]]), zi = "bsa-extensions-menu-item";
function e0() {
  const e = () => {
    const n = document.getElementById("extensionsMenu");
    if (!n) return !1;
    if (document.getElementById(zi)) return !0;
    const a = document.createElement("div");
    a.id = zi, a.className = "list-group-item flex-container flexGap5 interactable", a.tabIndex = 0, a.title = "打开特典集邮册", a.innerHTML = '<i class="fa-solid fa-stamp" aria-hidden="true"></i><span>特典集邮册</span>';
    const s = () => {
      Ss({ tab: "album" }), document.getElementById("extensionsMenuButton") && n.style.display !== "none" && (n.style.display = "none");
    };
    return a.addEventListener("click", s), a.addEventListener("keydown", (i) => {
      (i.key === "Enter" || i.key === " ") && (i.preventDefault(), s());
    }), n.appendChild(a), !0;
  };
  if (e()) return;
  const t = new MutationObserver(() => {
    e() && t.disconnect();
  });
  t.observe(document.body, { childList: !0, subtree: !0 }), setTimeout(() => t.disconnect(), 3e4);
}
const Ni = "bsa-app-host", t0 = {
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
function n0() {
  const e = "./index.css", t = new URL(
    /* @vite-ignore */
    e,
    import.meta.url
  );
  return t.searchParams.set("ver", "0.0.2"), t.href;
}
function a0() {
  let e = document.getElementById(Ni);
  e || (e = document.createElement("div"), e.id = Ni, document.body.appendChild(e)), e.style.setProperty("display", "contents", "important");
  for (const [i, o] of Object.entries(t0))
    e.style.setProperty(i, o, "important");
  const t = e.shadowRoot ?? e.attachShadow({ mode: "open" });
  t.textContent = "";
  const n = document.createElement("link");
  n.rel = "stylesheet", n.href = n0(), t.appendChild(n);
  const a = document.createElement("div");
  t.appendChild(a);
  const s = Yc(Qh);
  s.mount(a), window.addEventListener("pagehide", () => s.unmount(), { once: !0 });
}
async function br(e = 0) {
  if (!!globalThis.SillyTavern?.getContext) {
    try {
      await Hd();
    } catch (n) {
      console.warn("[特典集邮册] 读取历史索引失败，使用空集邮册启动", n);
    }
    Ii(), console.log("[特典集邮册] 已就绪 v0.0.2");
    return;
  }
  if (e > 40) {
    Ii();
    return;
  }
  setTimeout(() => {
    br(e + 1);
  }, 500);
}
function Bi() {
  a0(), e0(), br();
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Bi, { once: !0 }) : Bi();
//# sourceMappingURL=index.js.map
