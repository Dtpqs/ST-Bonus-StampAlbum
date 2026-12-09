// @__NO_SIDE_EFFECTS__
function rs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ye = {}, Wt = [], mt = () => {
}, Bi = () => !1, ha = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ba = (e) => e.startsWith("onUpdate:"), Te = Object.assign, ls = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, mr = Object.prototype.hasOwnProperty, ge = (e, t) => mr.call(e, t), G = Array.isArray, Bt = (e) => dn(e) === "[object Map]", At = (e) => dn(e) === "[object Set]", As = (e) => dn(e) === "[object Date]", ie = (e) => typeof e == "function", Ce = (e) => typeof e == "string", vt = (e) => typeof e == "symbol", ve = (e) => e !== null && typeof e == "object", ji = (e) => (ve(e) || ie(e)) && ie(e.then) && ie(e.catch), Di = Object.prototype.toString, dn = (e) => Di.call(e), vr = (e) => dn(e).slice(8, -1), Ri = (e) => dn(e) === "[object Object]", cs = (e) => Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, xn = /* @__PURE__ */ rs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), xr = 1e4, ma = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((a) => {
    const s = t[a];
    return s !== void 0 ? s : (++n > xr && (t = /* @__PURE__ */ Object.create(null), n = 1), t[a] = e(a));
  });
}, yr = /-\w/g, st = /* @__PURE__ */ ma((e) => e.replace(yr, (t) => t.slice(1).toUpperCase())), kr = /\B([A-Z])/g, Ft = /* @__PURE__ */ ma(
  (e) => e.replace(kr, "-$1").toLowerCase()
), Fi = /* @__PURE__ */ ma((e) => e.charAt(0).toUpperCase() + e.slice(1)), Ma = /* @__PURE__ */ ma((e) => e ? `on${Fi(e)}` : ""), gt = (e, t) => !Object.is(e, t), Xn = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Ui = (e, t, n, a = !1) => {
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
let Ms;
const va = () => Ms || (Ms = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function un(e) {
  if (G(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const a = e[n], s = Ce(a) ? Tr(a) : un(a);
      if (s)
        for (const i in s)
          t[i] = s[i];
    }
    return t;
  } else if (Ce(e) || ve(e))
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
function J(e) {
  let t = "";
  if (Ce(e))
    t = e;
  else if (G(e))
    for (let n = 0; n < e.length; n++) {
      const a = J(e[n]);
      a && (t += a + " ");
    }
  else if (ve(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Ir = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Er = /* @__PURE__ */ rs(Ir);
function Vi(e) {
  return !!e || e === "";
}
function Ar(e, t, n) {
  if (e.length !== t.length) return !1;
  let a = !0;
  for (let s = 0; a && s < e.length; s++)
    a = Mt(e[s], t[s], n);
  return a;
}
function Os(e, t, n) {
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
    return a && s ? Os(e, t, n) : !1;
  const i = Object.keys(e).length, o = Object.keys(t).length;
  if (i !== o)
    return !1;
  for (const r in e) {
    const l = ge(e, r), d = ge(t, r);
    if (l && !d || !l && d || !Mt(e[r], t[r], n))
      return !1;
  }
  return Ls(e) === Ls(t);
}
function $s(e, t, n, a) {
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
  let a = As(e), s = As(t);
  return a || s ? a && s ? e.getTime() === t.getTime() : !1 : (a = vt(e), s = vt(t), a || s ? e === t : (a = G(e), s = G(t), a || s ? a && s ? $s(e, t, n, Ar) : !1 : (a = ve(e), s = ve(t), a || s ? !a || !s ? !1 : $s(e, t, n, Mr) : String(e) === String(t))));
}
function ds(e, t) {
  return e.findIndex((n) => Mt(n, t));
}
function Ls(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? dn(e) : String(e);
}
const Hi = (e) => !!(e && e.__v_isRef === !0), O = (e) => Ce(e) ? e : e == null ? "" : G(e) || ve(e) && (e.toString === Di || !ie(e.toString)) ? Hi(e) ? O(e.value) : JSON.stringify(e, Ki, 2) : String(e), Ki = (e, t) => Hi(t) ? Ki(e, t.value) : Bt(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [a, s], i) => (n[Oa(a, i) + " =>"] = s, n),
    {}
  )
} : At(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Oa(n))
} : vt(t) ? Oa(t) : ve(t) && !G(t) && !Ri(t) ? String(t) : t, Oa = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    vt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
let Ee;
class qi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Ee && (Ee.active ? (this.parent = Ee, this.index = (Ee.scopes || (Ee.scopes = [])).push(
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
      const n = Ee;
      try {
        return Ee = this, t();
      } finally {
        Ee = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ee, Ee = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Ee === this)
        Ee = this.prevScope;
      else {
        let t = Ee;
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
function Gi() {
  return Ee;
}
function Or(e, t = !1) {
  Ee && (Ee.active ? Ee.cleanups.push(e) : e());
}
let ke;
const $a = /* @__PURE__ */ new WeakSet();
class Wi {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ee && (Ee.active ? Ee.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, $a.has(this) && ($a.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Yi(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ps(this), Ji(this);
    const t = ke, n = it;
    ke = this, it = !0;
    try {
      return this.fn();
    } finally {
      Zi(this), ke = t, it = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ps(t);
      this.deps = this.depsTail = void 0, Ps(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? $a.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ka(this) && this.run();
  }
  get dirty() {
    return Ka(this);
  }
}
let Xi = 0, yn, kn;
function Yi(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = kn, kn = e;
    return;
  }
  e.next = yn, yn = e;
}
function us() {
  Xi++;
}
function fs() {
  if (--Xi > 0)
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
function Ji(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Zi(e) {
  let t, n = e.depsTail, a = n;
  for (; a; ) {
    const s = a.prevDep;
    a.version === -1 ? (a === n && (n = s), ps(a), $r(a)) : t = a, a.dep.activeLink = a.prevActiveLink, a.prevActiveLink = void 0, a = s;
  }
  e.deps = t, e.depsTail = n;
}
function Ka(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Qi(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Qi(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Tn) || (e.globalVersion = Tn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ka(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = ke, a = it;
  ke = e, it = !0;
  try {
    Ji(e);
    const s = e.fn(e._value);
    (t.version === 0 || gt(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    ke = n, it = a, Zi(e), e.flags &= -3;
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
let it = !0;
const eo = [];
function xt() {
  eo.push(it), it = !1;
}
function yt() {
  const e = eo.pop();
  it = e === void 0 ? !0 : e;
}
function Ps(e) {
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
class gs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!ke || !it || ke === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ke)
      n = this.activeLink = new Lr(ke, this), ke.deps ? (n.prevDep = ke.depsTail, ke.depsTail.nextDep = n, ke.depsTail = n) : ke.deps = ke.depsTail = n, to(n);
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
    us();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      fs();
    }
  }
}
function to(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let a = t.deps; a; a = a.nextDep)
        to(a);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const qa = /* @__PURE__ */ new WeakMap(), Yt = /* @__PURE__ */ Symbol(
  ""
), Ga = /* @__PURE__ */ Symbol(
  ""
), ln = /* @__PURE__ */ Symbol(
  ""
);
function Le(e, t, n) {
  if (it && ke) {
    let a = qa.get(e);
    a || qa.set(e, a = /* @__PURE__ */ new Map());
    let s = a.get(n);
    s || (a.set(n, s = new gs()), s.map = a, s.key = n), s.track();
  }
}
function It(e, t, n, a, s, i) {
  const o = qa.get(e);
  if (!o) {
    Tn++;
    return;
  }
  const r = (l) => {
    l && l.trigger();
  };
  if (us(), t === "clear")
    o.forEach(r);
  else {
    const l = G(e), d = l && cs(n);
    if (l && n === "length") {
      const u = Number(a);
      o.forEach((b, y) => {
        (y === "length" || y === ln || !vt(y) && y >= u) && r(b);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && r(o.get(n)), d && r(o.get(ln)), t) {
        case "add":
          l ? d && r(o.get("length")) : (r(o.get(Yt)), Bt(e) && r(o.get(Ga)));
          break;
        case "delete":
          l || (r(o.get(Yt)), Bt(e) && r(o.get(Ga)));
          break;
        case "set":
          Bt(e) && r(o.get(Yt));
          break;
      }
  }
  fs();
}
function an(e) {
  const t = /* @__PURE__ */ pe(e);
  return t === e || (Le(t, "iterate", ln), /* @__PURE__ */ We(e)) ? t : /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Et(e) ? t.map((n) => Dt(Xe(n))) : t.map(Dt) : t.map(Xe);
}
function xa(e) {
  return Le(e = /* @__PURE__ */ pe(e), "iterate", ln), e;
}
const Pr = (e) => Dt(Xe(e));
function St(e) {
  return /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Et(e) ? Pr : Dt : Xe;
}
const zr = {
  __proto__: null,
  [Symbol.iterator]() {
    return La(this, Symbol.iterator, St(this));
  },
  concat(...e) {
    return an(this).concat(
      ...e.map((t) => G(t) ? an(t) : t)
    );
  },
  entries() {
    const e = St(this);
    return La(this, "entries", (t) => (t[1] = e(t[1]), t));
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
    return Pa(this, "includes", e);
  },
  indexOf(...e) {
    return Pa(this, "indexOf", e);
  },
  join(e) {
    return an(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return Pa(this, "lastIndexOf", e);
  },
  map(e, t) {
    return wt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return fn(this, "pop");
  },
  push(...e) {
    return fn(this, "push", e);
  },
  reduce(e, ...t) {
    return Ns(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ns(this, "reduceRight", e, t);
  },
  shift() {
    return fn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return wt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return fn(this, "splice", e);
  },
  toReversed() {
    return an(this).toReversed();
  },
  toSorted(e) {
    return an(this).toSorted(e);
  },
  toSpliced(...e) {
    return an(this).toSpliced(...e);
  },
  unshift(...e) {
    return fn(this, "unshift", e);
  },
  values() {
    return La(this, "values", St(this));
  }
};
function La(e, t, n) {
  const a = xa(e), s = a[t], i = s.call(a);
  if (a !== e && !/* @__PURE__ */ We(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const o = Object.create(Object.getPrototypeOf(i));
      return o.next = () => zs(i.next(), n), s !== no[t] && Object.defineProperties(o, {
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
    i._next = i.next, i.next = () => zs(i._next(), n);
  }
  return i;
}
function zs(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const no = Array.prototype;
function wt(e, t, n, a, s, i) {
  const o = xa(e), r = o !== e && !/* @__PURE__ */ We(e), l = o[t];
  if (l !== no[t]) {
    const b = l.apply(e, i);
    return r ? Xe(b) : b;
  }
  let d = n;
  if (o !== e)
    if (r) {
      const b = St(e);
      d = function(y, M) {
        return n.call(this, b(y), M, e);
      };
    } else n.length > 2 && (d = function(b, y) {
      return n.call(this, b, y, e);
    });
  const u = l.call(o, d, a);
  return r && s ? s(u) : u;
}
function Ns(e, t, n, a) {
  const s = xa(e), i = s !== e && !/* @__PURE__ */ We(e);
  let o = n, r = !1;
  if (s !== e)
    if (i) {
      const d = St(e);
      r = a.length === 0, o = function(u, b, y) {
        return r && (r = !1, u = d(u)), n.call(this, u, d(b), y, e);
      };
    } else n.length > 3 && (o = function(d, u, b) {
      return n.call(this, d, u, b, e);
    });
  const l = s[t](o, ...a);
  return r ? St(e)(l) : l;
}
function Pa(e, t, n) {
  const a = /* @__PURE__ */ pe(e);
  Le(a, "iterate", ln);
  const s = a[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ ms(n[0]) ? (n[0] = /* @__PURE__ */ pe(n[0]), a[t](...n)) : s;
}
function fn(e, t, n = []) {
  xt(), us();
  const a = (/* @__PURE__ */ pe(e))[t].apply(e, n);
  return fs(), yt(), a;
}
const Nr = /* @__PURE__ */ rs("__proto__,__v_isRef,__isVue"), ao = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(vt)
);
function Br(e) {
  vt(e) || (e = String(e));
  const t = /* @__PURE__ */ pe(this);
  return Le(t, "has", e), t.hasOwnProperty(e);
}
class so {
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
      return a === (s ? i ? Gr : lo : i ? ro : oo).get(t) || // receiver is not the reactive proxy, but has the same prototype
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
      /* @__PURE__ */ ze(t) ? t : a
    );
    if ((vt(n) ? ao.has(n) : Nr(n)) || (s || Le(t, "get", n), i))
      return r;
    if (/* @__PURE__ */ ze(r)) {
      const l = o && cs(n) ? r : r.value;
      return s && ve(l) ? /* @__PURE__ */ Xa(l) : l;
    }
    return ve(r) ? s ? /* @__PURE__ */ Xa(r) : /* @__PURE__ */ ya(r) : r;
  }
}
class io extends so {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, a, s) {
    let i = t[n];
    const o = G(t) && cs(n);
    if (!this._isShallow) {
      const d = /* @__PURE__ */ ot(i);
      if (!/* @__PURE__ */ We(a) && !/* @__PURE__ */ ot(a) && (i = /* @__PURE__ */ pe(i), a = /* @__PURE__ */ pe(a)), !o && /* @__PURE__ */ ze(i) && !/* @__PURE__ */ ze(a))
        return d || (i.value = a), !0;
    }
    const r = o ? Number(n) < t.length : ge(t, n), l = Reflect.set(
      t,
      n,
      a,
      /* @__PURE__ */ ze(t) ? t : s
    );
    return t === /* @__PURE__ */ pe(s) && l && (r ? gt(a, i) && It(t, "set", n, a) : It(t, "add", n, a)), l;
  }
  deleteProperty(t, n) {
    const a = ge(t, n);
    t[n];
    const s = Reflect.deleteProperty(t, n);
    return s && a && It(t, "delete", n, void 0), s;
  }
  has(t, n) {
    const a = Reflect.has(t, n);
    return (!vt(n) || !ao.has(n)) && Le(t, "has", n), a;
  }
  ownKeys(t) {
    return Le(
      t,
      "iterate",
      G(t) ? "length" : Yt
    ), Reflect.ownKeys(t);
  }
}
class jr extends so {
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
const Dr = /* @__PURE__ */ new io(), Rr = /* @__PURE__ */ new jr(), Fr = /* @__PURE__ */ new io(!0);
const Wa = (e) => e, Un = (e) => Reflect.getPrototypeOf(e);
function Ur(e, t, n) {
  return function(...a) {
    const s = this.__v_raw, i = /* @__PURE__ */ pe(s), o = Bt(i), r = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, d = s[e](...a), u = n ? Wa : t ? Dt : Xe;
    return !t && Le(
      i,
      "iterate",
      l ? Ga : Yt
    ), Te(
      // inheriting all iterator properties
      Object.create(d),
      {
        // iterator protocol
        next() {
          const { value: b, done: y } = d.next();
          return y ? { value: b, done: y } : {
            value: r ? [u(b[0]), u(b[1])] : u(b),
            done: y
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
      const i = this.__v_raw, o = /* @__PURE__ */ pe(i), r = /* @__PURE__ */ pe(s);
      e || (gt(s, r) && Le(o, "get", s), Le(o, "get", r));
      const { has: l } = Un(o), d = t ? Wa : e ? Dt : Xe;
      if (l.call(o, s))
        return d(i.get(s));
      if (l.call(o, r))
        return d(i.get(r));
      i !== o && i.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && Le(/* @__PURE__ */ pe(s), "iterate", Yt), s.size;
    },
    has(s) {
      const i = this.__v_raw, o = /* @__PURE__ */ pe(i), r = /* @__PURE__ */ pe(s);
      return e || (gt(s, r) && Le(o, "has", s), Le(o, "has", r)), s === r ? i.has(s) : i.has(s) || i.has(r);
    },
    forEach(s, i) {
      const o = this, r = o.__v_raw, l = /* @__PURE__ */ pe(r), d = t ? Wa : e ? Dt : Xe;
      return !e && Le(l, "iterate", Yt), r.forEach((u, b) => s.call(i, d(u), d(b), o));
    }
  };
  return Te(
    n,
    e ? {
      add: Vn("add"),
      set: Vn("set"),
      delete: Vn("delete"),
      clear: Vn("clear")
    } : {
      add(s) {
        const i = /* @__PURE__ */ pe(this), o = Un(i), r = /* @__PURE__ */ pe(s), l = !t && !/* @__PURE__ */ We(s) && !/* @__PURE__ */ ot(s) ? r : s;
        return o.has.call(i, l) || gt(s, l) && o.has.call(i, s) || gt(r, l) && o.has.call(i, r) || (i.add(l), It(i, "add", l, l)), this;
      },
      set(s, i) {
        !t && !/* @__PURE__ */ We(i) && !/* @__PURE__ */ ot(i) && (i = /* @__PURE__ */ pe(i));
        const o = /* @__PURE__ */ pe(this), { has: r, get: l } = Un(o);
        let d = r.call(o, s);
        d || (s = /* @__PURE__ */ pe(s), d = r.call(o, s));
        const u = l.call(o, s);
        return o.set(s, i), d ? gt(i, u) && It(o, "set", s, i) : It(o, "add", s, i), this;
      },
      delete(s) {
        const i = /* @__PURE__ */ pe(this), { has: o, get: r } = Un(i);
        let l = o.call(i, s);
        l || (s = /* @__PURE__ */ pe(s), l = o.call(i, s)), r && r.call(i, s);
        const d = i.delete(s);
        return l && It(i, "delete", s, void 0), d;
      },
      clear() {
        const s = /* @__PURE__ */ pe(this), i = s.size !== 0, o = s.clear();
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
function hs(e, t) {
  const n = Vr(e, t);
  return (a, s, i) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? a : Reflect.get(
    ge(n, s) && s in a ? n : a,
    s,
    i
  );
}
const Hr = {
  get: /* @__PURE__ */ hs(!1, !1)
}, Kr = {
  get: /* @__PURE__ */ hs(!1, !0)
}, qr = {
  get: /* @__PURE__ */ hs(!0, !1)
};
const oo = /* @__PURE__ */ new WeakMap(), ro = /* @__PURE__ */ new WeakMap(), lo = /* @__PURE__ */ new WeakMap(), Gr = /* @__PURE__ */ new WeakMap();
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
  return /* @__PURE__ */ ot(e) ? e : bs(
    e,
    !1,
    Dr,
    Hr,
    oo
  );
}
// @__NO_SIDE_EFFECTS__
function Xr(e) {
  return bs(
    e,
    !1,
    Fr,
    Kr,
    ro
  );
}
// @__NO_SIDE_EFFECTS__
function Xa(e) {
  return bs(
    e,
    !0,
    Rr,
    qr,
    lo
  );
}
function bs(e, t, n, a, s) {
  if (!ve(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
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
  return /* @__PURE__ */ ot(e) ? /* @__PURE__ */ Et(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function ot(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function We(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ms(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function pe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ pe(t) : e;
}
function Yr(e) {
  return !ge(e, "__v_skip") && Object.isExtensible(e) && Ui(e, "__v_skip", !0), e;
}
const Xe = (e) => ve(e) ? /* @__PURE__ */ ya(e) : e, Dt = (e) => ve(e) ? /* @__PURE__ */ Xa(e) : e;
// @__NO_SIDE_EFFECTS__
function ze(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Q(e) {
  return Jr(e, !1);
}
function Jr(e, t) {
  return /* @__PURE__ */ ze(e) ? e : new Zr(e, t);
}
class Zr {
  constructor(t, n) {
    this.dep = new gs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ pe(t), this._value = n ? t : Xe(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, a = this.__v_isShallow || /* @__PURE__ */ We(t) || /* @__PURE__ */ ot(t);
    t = a ? t : /* @__PURE__ */ pe(t), gt(t, n) && (this._rawValue = t, this._value = a ? t : Xe(t), this.dep.trigger());
  }
}
function B(e) {
  return /* @__PURE__ */ ze(e) ? e.value : e;
}
const Qr = {
  get: (e, t, n) => t === "__v_raw" ? e : B(Reflect.get(e, t, n)),
  set: (e, t, n, a) => {
    const s = e[t];
    return /* @__PURE__ */ ze(s) && !/* @__PURE__ */ ze(n) ? (s.value = n, !0) : Reflect.set(e, t, n, a);
  }
};
function co(e) {
  return /* @__PURE__ */ Et(e) ? e : new Proxy(e, Qr);
}
class el {
  constructor(t, n, a) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new gs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Tn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = a;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    ke !== this)
      return Yi(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Qi(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function tl(e, t, n = !1) {
  let a, s;
  return ie(e) ? a = e : (a = e.get, s = e.set), new el(a, s, n);
}
const Hn = {}, ea = /* @__PURE__ */ new WeakMap();
let qt;
function nl(e, t = !1, n = qt) {
  if (n) {
    let a = ea.get(n);
    a || ea.set(n, a = []), a.push(e);
  }
}
function al(e, t, n = ye) {
  const { immediate: a, deep: s, once: i, scheduler: o, augmentJob: r, call: l, onStop: d } = n, u = (V) => s ? V : /* @__PURE__ */ We(V) || s === !1 || s === 0 ? ut(V, 1) : ut(V);
  let b, y, M, E, S = !1, p = !1;
  if (/* @__PURE__ */ ze(e) ? (y = () => e.value, S = /* @__PURE__ */ We(e)) : /* @__PURE__ */ Et(e) ? (y = () => u(e), S = !0) : G(e) ? (p = !0, S = e.some((V) => /* @__PURE__ */ Et(V) || /* @__PURE__ */ We(V)), y = () => e.map((V) => {
    if (/* @__PURE__ */ ze(V))
      return V.value;
    if (/* @__PURE__ */ Et(V))
      return u(V);
    if (ie(V))
      return l ? l(V, 2) : V();
  })) : ie(e) ? t ? y = l ? () => l(e, 2) : e : y = () => {
    if (M) {
      xt();
      try {
        M();
      } finally {
        yt();
      }
    }
    const V = qt;
    qt = b;
    try {
      return l ? l(e, 3, [E]) : e(E);
    } finally {
      qt = V;
    }
  } : y = mt, t && s) {
    const V = y, ee = s === !0 ? 1 / 0 : s;
    y = () => ut(V(), p ? ee + 1 : ee);
  }
  const R = Gi(), F = () => {
    b.stop(), R && R.active && ls(R.effects, b);
  };
  let D = !1;
  if (i && t) {
    const V = t;
    t = (...ee) => {
      D = !0;
      try {
        return V(...ee);
      } finally {
        F();
      }
    };
  }
  let te = p ? new Array(e.length).fill(Hn) : Hn;
  const oe = (V) => {
    if (!(D || !(b.flags & 1) || !b.dirty && !V))
      if (t) {
        const ee = b.run();
        if (V || s || S || (p ? ee.some((H, K) => gt(H, te[K])) : gt(ee, te))) {
          const H = qt;
          xt();
          try {
            M && M(), qt = b;
            const K = [
              ee,
              // pass undefined as the old value when it's changed for the first time
              te === Hn ? void 0 : p && te[0] === Hn ? [] : te,
              E
            ];
            te = ee, l ? l(t, 3, K) : (
              // @ts-expect-error
              t(...K)
            );
          } finally {
            qt = H, yt();
          }
        }
      } else
        b.run();
  };
  return r && r(oe), b = new Wi(y), b.scheduler = o ? () => o(oe, !1) : oe, E = (V) => nl(V, !1, b), M = b.onStop = () => {
    const V = ea.get(b);
    if (V) {
      if (l)
        l(V, 4);
      else
        for (const ee of V) ee();
      ea.delete(b);
    }
  }, d && (b.onStop = () => {
    M(), d();
  }), t ? a ? oe(!0) : te = b.run() : o ? o(oe.bind(null, !0), !0) : b.run(), F.pause = b.pause.bind(b), F.resume = b.resume.bind(b), F.stop = F, F;
}
function ut(e, t = 1 / 0, n) {
  if (t <= 0 || !ve(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ ze(e))
    ut(e.value, t, n);
  else if (G(e))
    if (/* @__PURE__ */ Et(e) && !/* @__PURE__ */ ot(e) && !/* @__PURE__ */ We(e)) {
      const a = /* @__PURE__ */ pe(e);
      Le(a, "iterate", ln);
      for (let s = 0; s < a.length; s++) {
        const i = a[s];
        ut(/* @__PURE__ */ ze(i) ? i : Xe(i), t, n);
      }
    } else
      for (let a = 0; a < e.length; a++)
        ut(e[a], t, n);
  else if (At(e) || Bt(e))
    e.forEach((a) => {
      ut(a, t, n);
    });
  else if (Ri(e)) {
    for (const s in e)
      ut(e[s], t, n);
    const a = /* @__PURE__ */ pe(e);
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
function Qe(e, t, n, a) {
  if (ie(e)) {
    const s = jn(e, t, n, a);
    return s && ji(s) && s.catch((i) => {
      ka(i, t, n, void 0, !0);
    }), s;
  }
  if (G(e)) {
    const s = [];
    for (let i = 0; i < e.length; i++)
      s.push(Qe(e[i], t, n, a));
    return s;
  }
}
function ka(e, t, n, a = !0, s = !1) {
  const i = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = t && t.appContext.config || ye;
  if (t) {
    let l = t.parent;
    const d = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; l; ) {
      const b = l.ec;
      if (b && !l.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || l.scope.active)) {
        for (let y = 0; y < b.length; y++)
          if (b[y](e, d, u) === !1)
            return;
      }
      l = l.parent;
    }
    if (o) {
      xt(), jn(o, null, 10, [
        e,
        d,
        u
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
let nt = -1;
const ft = [];
let Pt = null, on = 0;
const uo = /* @__PURE__ */ Promise.resolve();
let ta = null;
function fo(e) {
  const t = ta || uo;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function il(e) {
  let t = nt + 1, n = Fe.length;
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
    !(e.flags & 2) && t >= In(n) ? Fe.push(e) : Fe.splice(il(t), 0, e), e.flags |= 1, po();
  }
}
function po() {
  ta || (ta = uo.then(bo));
}
function ol(e) {
  if (!G(e))
    Pt && e.id === -1 ? Pt.splice(on + 1, 0, e) : e.flags & 1 || (ft.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      ft.push(e[t]);
  po();
}
function go(e, t, n, a = nt + 1) {
  for (; a < Fe.length; a++) {
    const s = Fe[a];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t))
        continue;
      Fe.splice(a, 1), a = e ? a - 1 : nt, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function ho(e, t, n = 0) {
  if (ft.length) {
    let a = ft, s = 0;
    if (t) {
      a = [];
      for (let o = 0; o < ft.length; o++) {
        const r = ft[o];
        (r.i !== void 0 ? !r.i || r.i.uid < n : t.has(r)) ? ft[s++] = r : a.push(r);
      }
    }
    const i = [...new Set(a)].sort((o, r) => In(o) - In(r));
    if (ft.length = s, Pt) {
      for (let o = 0; o < i.length; o++)
        Pt.push(i[o]);
      return;
    }
    for (Pt = i, on = 0; on < Pt.length; on++) {
      const o = Pt[on];
      o.flags & 4 && (o.flags &= -2), o.flags & 8 || o(), o.flags &= -2;
    }
    Pt = null, on = 0;
  }
}
let za = !1;
function rl(e, t) {
  if (za) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(ft);
  e(), za = !0;
  try {
    go(void 0, t), ho(void 0, n, t);
  } finally {
    za = !1;
  }
}
const In = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function bo(e) {
  try {
    for (nt = 0; nt < Fe.length; nt++) {
      const t = Fe[nt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), jn(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; nt < Fe.length; nt++) {
      const t = Fe[nt];
      t && (t.flags &= -2);
    }
    nt = -1, Fe.length = 0, ho(), ta = null, (Fe.length || ft.length) && bo();
  }
}
let Ze = null, mo = null;
function na(e) {
  const t = Ze;
  return Ze = e, mo = e && e.type.__scopeId || null, t;
}
function Ya(e, t = Ze, n) {
  if (!t || e._n)
    return e;
  const a = (...s) => {
    a._d && oa(-1);
    const i = na(t), o = Zt.length;
    let r;
    try {
      r = e(...s);
    } finally {
      for (let l = Zt.length; l > o; l--) Vo();
      na(i), a._d && oa(1);
    }
    return r;
  };
  return a._n = !0, a._c = !0, a._d = !0, a;
}
function Oe(e, t) {
  if (Ze === null)
    return e;
  const n = Ea(Ze), a = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [i, o, r, l = ye] = t[s];
    i && (ie(i) && (i = {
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
function Ut(e, t, n, a) {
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
    o ? l.oldValue = o[r].value : a === "mounted" && l.oldValue !== void 0 && (l = Te({}, l, { oldValue: void 0 }));
    let d = l.dir[a];
    d && (xt(), Qe(d, n, 8, [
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
  const a = Go();
  if (a || rn) {
    let s = rn ? rn._context.provides : a ? a.parent == null || a.ce ? a.vnode.appContext && a.vnode.appContext.provides : a.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && ie(t) ? t.call(a && a.proxy) : t;
  }
}
const cl = /* @__PURE__ */ Symbol.for("v-scx"), dl = () => Yn(cl);
function Ve(e, t, n) {
  return vo(e, t, n);
}
function vo(e, t, n = ye) {
  const { immediate: a, deep: s, flush: i, once: o } = n, r = Te({}, n), l = t && a || !t && i !== "post";
  let d;
  if (Ln) {
    if (i === "sync") {
      const E = dl();
      d = E.__watcherHandles || (E.__watcherHandles = []);
    } else if (!l) {
      const E = () => {
      };
      return E.stop = mt, E.resume = mt, E.pause = mt, E;
    }
  }
  let u = Ue, b;
  if (u && Gi() !== u.scope)
    if (u.scope.active) {
      const E = u.scope.run(() => new qi());
      E.run(
        () => Or(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              u = null, b && (b.i = null);
            })
          )
        )
      ), r.onStop = () => E.stop();
    } else
      u = null;
  r.call = (E, S, p) => Qe(E, u, S, p);
  let y = !1;
  i === "post" ? r.scheduler = (E) => {
    E.i = u, Re(E, u && u.suspense);
  } : i !== "sync" && (y = !0, r.scheduler = (E, S) => {
    S ? E() : wa(E);
  }), r.augmentJob = (E) => {
    b = E, t && (E.flags |= 4), y && (E.flags |= 2, u && (E.id = u.uid, E.i = u));
  };
  const M = al(e, t, r);
  return Ln && (d ? d.push(M) : l && M()), M;
}
function ul(e, t, n) {
  const a = this.proxy, s = Ce(e) ? e.includes(".") ? xo(a, e) : () => a[e] : e.bind(a, a);
  let i;
  ie(t) ? i = t : (i = t.handler, n = t);
  const o = Rn(this), r = vo(s, i.bind(a), n);
  return o(), r;
}
function xo(e, t) {
  const n = t.split(".");
  return () => {
    let a = e;
    for (let s = 0; s < n.length && a; s++)
      a = a[n[s]];
    return a;
  };
}
const fl = /* @__PURE__ */ Symbol("_vte"), Ca = (e) => e.__isTeleport, qe = /* @__PURE__ */ Symbol("_leaveCb"), pn = /* @__PURE__ */ Symbol("_enterCb");
function pl() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return Sa(() => {
    e.isMounted = !0;
  }), vs(() => {
    e.isUnmounting = !0;
  }), e;
}
const Ye = [Function, Array], yo = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: Ye,
  onEnter: Ye,
  onAfterEnter: Ye,
  onEnterCancelled: Ye,
  // leave
  onBeforeLeave: Ye,
  onLeave: Ye,
  onAfterLeave: Ye,
  onLeaveCancelled: Ye,
  // appear
  onBeforeAppear: Ye,
  onAppear: Ye,
  onAfterAppear: Ye,
  onAppearCancelled: Ye
}, gl = {
  name: "BaseTransition",
  props: yo,
  setup(e, { slots: t }) {
    const n = Go(), a = pl();
    return () => {
      const s = t.default && Co(t.default(), !0), i = s && s.length ? ko(s) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? W() : void 0
      );
      if (!i)
        return;
      const o = /* @__PURE__ */ pe(e), { mode: r } = o;
      if (a.isLeaving)
        return Na(i);
      const l = aa(i);
      if (!l)
        return Na(i);
      const d = Ja(
        l,
        o,
        a,
        n
      );
      l.type !== je && Jt(l, d);
      let u = n.subTree && aa(n.subTree);
      if (u && u.type !== je && !Gt(u, l) && En(n.subTree)) {
        let b = Ja(
          u,
          o,
          a,
          n
        );
        if (Jt(u, b), r === "out-in" && l.type !== je)
          return a.isLeaving = !0, b.afterLeave = () => {
            if (a.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const y = () => {
                  n.job.flags & 8 || n.update();
                };
                y.i = n, wa(y);
              } else
                n.update();
            delete b.afterLeave, u = void 0;
          }, Na(i);
        r === "in-out" && l.type !== je ? b.delayLeave = (y, M, E) => {
          const S = wo(
            a,
            u
          );
          S[String(u.key)] = u, y[qe] = () => {
            M(), y[qe] = void 0, delete d.delayedLeave, delete b.delayLeave, u = void 0;
          }, d.delayedLeave = () => {
            E(), delete d.delayedLeave, delete b.delayLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return i;
    };
  }
};
function ko(e) {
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
function wo(e, t) {
  const { leavingVNodes: n } = e;
  let a = n.get(t.type);
  return a || (a = /* @__PURE__ */ Object.create(null), n.set(t.type, a)), a;
}
function Ja(e, t, n, a) {
  const {
    appear: s,
    mode: i,
    persisted: o = !1,
    onBeforeEnter: r,
    onEnter: l,
    onAfterEnter: d,
    onEnterCancelled: u,
    onBeforeLeave: b,
    onLeave: y,
    onAfterLeave: M,
    onLeaveCancelled: E,
    onBeforeAppear: S,
    onAppear: p,
    onAfterAppear: R,
    onAppearCancelled: F
  } = t, D = String(e.key), te = wo(n, e), oe = (H, K) => {
    H && Qe(
      H,
      a,
      9,
      K
    );
  }, V = (H, K) => {
    const ne = K[1];
    oe(H, K), G(H) ? H.every((ae) => ae.length <= 1) && ne() : H.length <= 1 && ne();
  }, ee = {
    mode: i,
    persisted: o,
    beforeEnter(H) {
      let K = r;
      if (!n.isMounted)
        if (s)
          K = S || r;
        else
          return;
      H[qe] && H[qe](
        !0
        /* cancelled */
      );
      const ne = te[D];
      if (ne && Gt(e, ne)) {
        let ae = ne.el[qe];
        if (!ae) {
          const N = En(ne);
          ae = N && N.el[qe];
        }
        ae && ae();
      }
      oe(K, [H]);
    },
    enter(H) {
      if (H[qe]) {
        ee.delayedLeave && ee.delayedLeave();
        return;
      }
      let K = l, ne = d, ae = u;
      if (!n.isMounted)
        if (s)
          K = p || l, ne = R || d, ae = F || u;
        else
          return;
      let N = !1;
      H[pn] = (xe) => {
        N || (N = !0, xe ? oe(ae, [H]) : oe(ne, [H]), ee.delayedLeave && ee.delayedLeave(), H[pn] = void 0);
      };
      const de = H[pn].bind(null, !1);
      K ? V(K, [H, de]) : de();
    },
    leave(H, K) {
      const ne = String(e.key);
      if (H[pn] && H[pn](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return K();
      oe(b, [H]);
      let ae = !1;
      H[qe] = (de) => {
        ae || (ae = !0, K(), de ? oe(E, [H]) : oe(M, [H]), H[qe] = void 0, te[ne] === e && delete te[ne]);
      };
      const N = H[qe].bind(null, !1);
      te[ne] = e, y ? V(y, [H, N]) : N();
    },
    clone(H) {
      const K = Ja(H, t, n, a);
      return K.afterLeave = () => {
        ee.afterLeave && ee.afterLeave();
      }, K.delayLeave = (ne, ae, N) => {
        ee.delayLeave ? ee.delayLeave(ne, ae, N) : N();
      }, K.delayedLeave = () => {
        ee.delayedLeave && ee.delayedLeave();
      }, K;
    }
  };
  return ee;
}
function Na(e) {
  if (_a(e))
    return e = Rt(e), e.children = null, e;
}
function aa(e) {
  if (!_a(e))
    return Ca(e.type) && e.children ? ko(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && ie(n.default))
      return n.default();
  }
}
function Jt(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Jt(
      Ca(n.type) && aa(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const a = n.isHydrating ? n.pendingBranch : n.activeBranch;
      a && Jt(a, t.clone(a));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === le && G(e.children)) {
    const n = Mo(e.children, !1);
    n && Jt(n, t);
  }
}
function Co(e, t = !1, n) {
  let a = [], s = 0;
  for (let i = 0; i < e.length; i++) {
    let o = e[i];
    const r = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
    o.type === le ? (o.patchFlag & 128 && s++, a = a.concat(
      Co(o.children, t, r)
    )) : (t || o.type !== je) && a.push(r != null ? Rt(o, { key: r }) : o);
  }
  if (s > 1)
    for (let i = 0; i < a.length; i++)
      a[i].patchFlag = -2;
  return a;
}
function En(e) {
  if (e.component)
    return En(e.component.subTree);
  if (e.type === le) {
    const t = G(e.children) && Mo(e.children, !1);
    return t ? En(t) : void 0;
  }
  if (e.type !== je)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Dn(e, t) {
  return ie(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Te({ name: e.name }, t, { setup: e })
  ) : e;
}
function _o(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Bs(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const sa = /* @__PURE__ */ new WeakMap();
function wn(e, t, n, a, s = !1) {
  if (G(e)) {
    e.forEach(
      (S, p) => wn(
        S,
        t && (G(t) ? t[p] : t),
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
  const i = a.shapeFlag & 4 ? Ea(a.component) : a.el, o = s ? null : i, { i: r, r: l } = e, d = t && t.r, u = r.refs === ye ? r.refs = {} : r.refs, b = r.setupState, y = /* @__PURE__ */ pe(b), M = b === ye ? Bi : (S) => Bs(u, S) ? !1 : ge(y, S), E = (S, p) => !(p && Bs(u, p));
  if (d != null && d !== l) {
    if (js(t), Ce(d))
      u[d] = null, M(d) && (b[d] = null);
    else if (/* @__PURE__ */ ze(d)) {
      const S = t;
      E(d, S.k) && (d.value = null), S.k && (u[S.k] = null);
    }
  }
  if (ie(l))
    jn(l, r, 12, [o, u]);
  else {
    const S = Ce(l), p = /* @__PURE__ */ ze(l);
    if (S || p) {
      const R = () => {
        if (e.f) {
          const F = S ? M(l) ? b[l] : u[l] : E() || !e.k ? l.value : u[e.k];
          if (s)
            G(F) && ls(F, i);
          else if (G(F))
            F.includes(i) || F.push(i);
          else if (S)
            u[l] = [i], M(l) && (b[l] = u[l]);
          else {
            const D = [i];
            E(l, e.k) && (l.value = D), e.k && (u[e.k] = D);
          }
        } else S ? (u[l] = o, M(l) && (b[l] = o)) : p && (E(l, e.k) && (l.value = o), e.k && (u[e.k] = o));
      };
      if (o) {
        const F = () => {
          R(), sa.delete(e);
        };
        F.id = -1, sa.set(e, F), Re(F, n);
      } else
        js(e), R();
    }
  }
}
function js(e) {
  const t = sa.get(e);
  t && (t.flags |= 8, sa.delete(e));
}
va().requestIdleCallback;
va().cancelIdleCallback;
const Cn = (e) => !!e.type.__asyncLoader, _a = (e) => e.type.__isKeepAlive;
function bl(e, t) {
  So(e, "a", t);
}
function ml(e, t) {
  So(e, "da", t);
}
function So(e, t, n = Ue) {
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
    () => ls(a[t], s),
    n
  );
  i.flags = 16;
}
function An(e, t, n = Ue, a = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...o) => {
      xt();
      const r = Rn(n), l = Qe(t, n, e, o);
      return r(), yt(), l;
    });
    return a ? s.unshift(i) : s.push(i), i;
  }
}
const Ot = (e) => (t, n = Ue) => {
  (!Ln || e === "sp") && An(e, (...a) => t(...a), n);
}, xl = Ot("bm"), Sa = Ot("m"), yl = Ot(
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
function $e(e, t, n, a) {
  let s;
  const i = n, o = G(e);
  if (o || Ce(e)) {
    const r = o && /* @__PURE__ */ Et(e);
    let l = !1, d = !1;
    r && (l = !/* @__PURE__ */ We(e), d = /* @__PURE__ */ ot(e), e = xa(e)), s = new Array(e.length);
    for (let u = 0, b = e.length; u < b; u++)
      s[u] = t(
        l ? d ? Dt(Xe(e[u])) : Xe(e[u]) : e[u],
        u,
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
  else if (ve(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (r, l) => t(r, l, void 0, i)
      );
    else {
      const r = Object.keys(e);
      s = new Array(r.length);
      for (let l = 0, d = r.length; l < d; l++) {
        const u = r[l];
        s[l] = t(e[u], u, l, i);
      }
    }
  else
    s = [];
  return s;
}
const Za = (e) => e ? Wo(e) ? Ea(e) : Za(e.parent) : null, _n = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Te(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Za(e.parent),
    $root: (e) => Za(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Io(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      wa(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = fo.bind(e.proxy)),
    $watch: (e) => ul.bind(e)
  })
), Ba = (e, t) => e !== ye && !e.__isScriptSetup && ge(e, t), El = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: a, data: s, props: i, accessCache: o, type: r, appContext: l } = e;
    if (t[0] !== "$") {
      const y = o[t];
      if (y !== void 0)
        switch (y) {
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
        if (Ba(a, t))
          return o[t] = 1, a[t];
        if (s !== ye && ge(s, t))
          return o[t] = 2, s[t];
        if (ge(i, t))
          return o[t] = 3, i[t];
        if (n !== ye && ge(n, t))
          return o[t] = 4, n[t];
        Qa && (o[t] = 0);
      }
    }
    const d = _n[t];
    let u, b;
    if (d)
      return t === "$attrs" && Le(e.attrs, "get", ""), d(e);
    if (
      // css module (injected by vue-loader)
      (u = r.__cssModules) && (u = u[t])
    )
      return u;
    if (n !== ye && ge(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      b = l.config.globalProperties, ge(b, t)
    )
      return b[t];
  },
  set({ _: e }, t, n) {
    const { data: a, setupState: s, ctx: i } = e;
    return Ba(s, t) ? (s[t] = n, !0) : a !== ye && ge(a, t) ? (a[t] = n, !0) : ge(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: a, appContext: s, props: i, type: o }
  }, r) {
    let l;
    return !!(n[r] || e !== ye && r[0] !== "$" && ge(e, r) || Ba(t, r) || ge(i, r) || ge(a, r) || ge(_n, r) || ge(s.config.globalProperties, r) || (l = o.__cssModules) && l[r]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ge(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ds(e) {
  return G(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Qa = !0;
function Al(e) {
  const t = Io(e), n = e.proxy, a = e.ctx;
  Qa = !1, t.beforeCreate && Rs(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: i,
    methods: o,
    watch: r,
    provide: l,
    inject: d,
    // lifecycle
    created: u,
    beforeMount: b,
    mounted: y,
    beforeUpdate: M,
    updated: E,
    activated: S,
    deactivated: p,
    beforeDestroy: R,
    beforeUnmount: F,
    destroyed: D,
    unmounted: te,
    render: oe,
    renderTracked: V,
    renderTriggered: ee,
    errorCaptured: H,
    serverPrefetch: K,
    // public API
    expose: ne,
    inheritAttrs: ae,
    // assets
    components: N,
    directives: de,
    filters: xe
  } = t;
  if (d && Ml(d, a, null), o)
    for (const re in o) {
      const ue = o[re];
      ie(ue) && (a[re] = ue.bind(n));
    }
  if (s) {
    const re = s.call(n, n);
    ve(re) && (e.data = /* @__PURE__ */ ya(re));
  }
  if (Qa = !0, i)
    for (const re in i) {
      const ue = i[re], q = ie(ue) ? ue.bind(n, n) : ie(ue.get) ? ue.get.bind(n, n) : mt, P = !ie(ue) && ie(ue.set) ? ue.set.bind(n) : mt, Y = Z({
        get: q,
        set: P
      });
      Object.defineProperty(a, re, {
        enumerable: !0,
        configurable: !0,
        get: () => Y.value,
        set: (be) => Y.value = be
      });
    }
  if (r)
    for (const re in r)
      To(r[re], a, n, re);
  if (l) {
    const re = ie(l) ? l.call(n) : l;
    Reflect.ownKeys(re).forEach((ue) => {
      ll(ue, re[ue]);
    });
  }
  u && Rs(u, e, "c");
  function se(re, ue) {
    G(ue) ? ue.forEach((q) => re(q.bind(n))) : ue && re(ue.bind(n));
  }
  if (se(xl, b), se(Sa, y), se(yl, M), se(kl, E), se(bl, S), se(ml, p), se(Tl, H), se(Sl, V), se(_l, ee), se(vs, F), se(wl, te), se(Cl, K), G(ne))
    if (ne.length) {
      const re = e.exposed || (e.exposed = {});
      ne.forEach((ue) => {
        Object.defineProperty(re, ue, {
          get: () => n[ue],
          set: (q) => n[ue] = q,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  oe && e.render === mt && (e.render = oe), ae != null && (e.inheritAttrs = ae), N && (e.components = N), de && (e.directives = de), K && _o(e);
}
function Ml(e, t, n = mt) {
  G(e) && (e = es(e));
  for (const a in e) {
    const s = e[a];
    let i;
    ve(s) ? "default" in s ? i = Yn(
      s.from || a,
      s.default,
      !0
    ) : i = Yn(s.from || a) : i = Yn(s), /* @__PURE__ */ ze(i) ? Object.defineProperty(t, a, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (o) => i.value = o
    }) : t[a] = i;
  }
}
function Rs(e, t, n) {
  Qe(
    G(e) ? e.map((a) => a.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function To(e, t, n, a) {
  let s = a.includes(".") ? xo(n, a) : () => n[a];
  if (Ce(e)) {
    const i = t[e];
    ie(i) && Ve(s, i);
  } else if (ie(e))
    Ve(s, e.bind(n));
  else if (ve(e))
    if (G(e))
      e.forEach((i) => To(i, t, n, a));
    else {
      const i = ie(e.handler) ? e.handler.bind(n) : t[e.handler];
      ie(i) && Ve(s, i, e);
    }
}
function Io(e) {
  const t = e.type, { mixins: n, extends: a } = t, {
    mixins: s,
    optionsCache: i,
    config: { optionMergeStrategies: o }
  } = e.appContext, r = i.get(t);
  let l;
  return r ? l = r : !s.length && !n && !a ? l = t : (l = {}, s.length && s.forEach(
    (d) => ia(l, d, o, !0)
  ), ia(l, t, o)), ve(t) && i.set(t, l), l;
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
  data: Fs,
  props: Us,
  emits: Us,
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
  provide: Fs,
  inject: $l
};
function Fs(e, t) {
  return t ? e ? function() {
    return Te(
      ie(e) ? e.call(this, this) : e,
      ie(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function $l(e, t) {
  return mn(es(e), es(t));
}
function es(e) {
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
  return e ? Te(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Us(e, t) {
  return e ? G(e) && G(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Te(
    /* @__PURE__ */ Object.create(null),
    Ds(e),
    Ds(t ?? {})
  ) : t;
}
function Ll(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Te(/* @__PURE__ */ Object.create(null), e);
  for (const a in t)
    n[a] = De(e[a], t[a]);
  return n;
}
function Eo() {
  return {
    app: null,
    config: {
      isNativeTag: Bi,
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
    ie(a) || (a = Te({}, a)), s != null && !ve(s) && (s = null);
    const i = Eo(), o = /* @__PURE__ */ new WeakSet(), r = [];
    let l = !1;
    const d = i.app = {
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
      set config(u) {
      },
      use(u, ...b) {
        return o.has(u) || (u && ie(u.install) ? (o.add(u), u.install(d, ...b)) : ie(u) && (o.add(u), u(d, ...b))), d;
      },
      mixin(u) {
        return i.mixins.includes(u) || i.mixins.push(u), d;
      },
      component(u, b) {
        return b ? (i.components[u] = b, d) : i.components[u];
      },
      directive(u, b) {
        return b ? (i.directives[u] = b, d) : i.directives[u];
      },
      mount(u, b, y) {
        if (!l) {
          const M = d._ceVNode || j(a, s);
          return M.appContext = i, y === !0 ? y = "svg" : y === !1 && (y = void 0), e(M, u, y), l = !0, d._container = u, u.__vue_app__ = d, Ea(M.component);
        }
      },
      onUnmount(u) {
        r.push(u);
      },
      unmount() {
        l && (Qe(
          r,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(u, b) {
        return i.provides[u] = b, d;
      },
      runWithContext(u) {
        const b = rn;
        rn = d;
        try {
          return u();
        } finally {
          rn = b;
        }
      }
    };
    return d;
  };
}
let rn = null;
const Nl = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${st(t)}Modifiers`] || e[`${Ft(t)}Modifiers`];
function Bl(e, t, ...n) {
  if (e.isUnmounted) return;
  const a = e.vnode.props || ye;
  let s = n;
  const i = t.startsWith("update:"), o = i && Nl(a, t.slice(7));
  o && (o.trim && (s = n.map((u) => Ce(u) ? u.trim() : u)), o.number && (s = s.map(Bn)));
  let r, l = a[r = Ma(t)] || // also try camelCase event handler (#2249)
  a[r = Ma(st(t))];
  !l && i && (l = a[r = Ma(Ft(t))]), l && Qe(
    l,
    e,
    6,
    s
  );
  const d = a[r + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[r])
      return;
    e.emitted[r] = !0, Qe(
      d,
      e,
      6,
      s
    );
  }
}
const jl = /* @__PURE__ */ new WeakMap();
function Ao(e, t, n = !1) {
  const a = n ? jl : t.emitsCache, s = a.get(e);
  if (s !== void 0)
    return s;
  const i = e.emits;
  let o = {}, r = !1;
  if (!ie(e)) {
    const l = (d) => {
      const u = Ao(d, t, !0);
      u && (r = !0, Te(o, u));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !i && !r ? (ve(e) && a.set(e, null), null) : (G(i) ? i.forEach((l) => o[l] = null) : Te(o, i), ve(e) && a.set(e, o), o);
}
function Ta(e, t) {
  return !e || !ha(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ge(e, t[0].toLowerCase() + t.slice(1)) || ge(e, Ft(t)) || ge(e, t));
}
function Vs(e) {
  const {
    type: t,
    vnode: n,
    proxy: a,
    withProxy: s,
    propsOptions: [i],
    slots: o,
    attrs: r,
    emit: l,
    render: d,
    renderCache: u,
    props: b,
    data: y,
    setupState: M,
    ctx: E,
    inheritAttrs: S
  } = e, p = na(e);
  let R, F;
  try {
    if (n.shapeFlag & 4) {
      const te = s || a, oe = te;
      R = pt(
        d.call(
          oe,
          te,
          u,
          b,
          M,
          y,
          E
        )
      ), F = r;
    } else {
      const te = t;
      R = pt(
        te.length > 1 ? te(
          b,
          { attrs: r, slots: o, emit: l }
        ) : te(
          b,
          null
        )
      ), F = t.props ? r : Dl(r);
    }
  } catch (te) {
    Zt.length = 0, ka(te, e, 1), R = j(je);
  }
  let D = R;
  if (F && S !== !1) {
    const te = Object.keys(F), { shapeFlag: oe } = D;
    te.length && oe & 7 && (i && te.some(ba) && (F = Rl(
      F,
      i
    )), D = Rt(D, F, !1, !0));
  }
  if (n.dirs && (D = Rt(D, null, !1, !0), D.dirs = D.dirs ? D.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const te = Ca(D.type) && aa(D) || D;
    Jt(te, n.transition);
  }
  return R = D, na(p), R;
}
function Mo(e, t = !0) {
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
  const { props: a, children: s, component: i } = e, { props: o, children: r, patchFlag: l } = t, d = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return a ? Hs(a, o, d) : !!o;
    if (l & 8) {
      const u = t.dynamicProps;
      for (let b = 0; b < u.length; b++) {
        const y = u[b];
        if (Oo(o, a, y) && !Ta(d, y))
          return !0;
      }
    }
  } else
    return (s || r) && (!r || !r.$stable) ? !0 : a === o ? !1 : a ? o ? Hs(a, o, d) : !0 : !!o;
  return !1;
}
function Hs(e, t, n) {
  const a = Object.keys(t);
  if (a.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < a.length; s++) {
    const i = a[s];
    if (!ge(e, i) || Oo(t, e, i) && !Ta(n, i))
      return !0;
  }
  return !1;
}
function Oo(e, t, n) {
  const a = e[n], s = t[n];
  return n === "style" && ve(a) && ve(s) ? !Mt(a, s) : a !== s;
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
const $o = {}, Lo = () => Object.create($o), Po = (e) => Object.getPrototypeOf(e) === $o;
function Vl(e, t, n, a = !1) {
  const s = {}, i = Lo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), zo(e, t, s, i);
  for (const o in e.propsOptions[0])
    o in s || (s[o] = void 0);
  n ? e.props = a ? s : /* @__PURE__ */ Xr(s) : e.type.props ? e.props = s : e.props = i, e.attrs = i;
}
function Hl(e, t, n, a) {
  const {
    props: s,
    attrs: i,
    vnode: { patchFlag: o }
  } = e, r = /* @__PURE__ */ pe(s), [l] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (a || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const u = e.vnode.dynamicProps;
      for (let b = 0; b < u.length; b++) {
        let y = u[b];
        if (Ta(e.emitsOptions, y))
          continue;
        const M = t[y];
        if (l)
          if (ge(i, y))
            M !== i[y] && (i[y] = M, d = !0);
          else {
            const E = st(y);
            s[E] = ts(
              l,
              r,
              E,
              M,
              e,
              !1
            );
          }
        else
          M !== i[y] && (i[y] = M, d = !0);
      }
    }
  } else {
    zo(e, t, s, i) && (d = !0);
    let u;
    for (const b in r)
      (!t || // for camelCase
      !ge(t, b) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = Ft(b)) === b || !ge(t, u))) && (l ? n && // for camelCase
      (n[b] !== void 0 || // for kebab-case
      n[u] !== void 0) && (s[b] = ts(
        l,
        r,
        b,
        void 0,
        e,
        !0
      )) : delete s[b]);
    if (i !== r)
      for (const b in i)
        (!t || !ge(t, b)) && (delete i[b], d = !0);
  }
  d && It(e.attrs, "set", "");
}
function zo(e, t, n, a) {
  const [s, i] = e.propsOptions;
  let o = !1, r;
  if (t)
    for (let l in t) {
      if (xn(l))
        continue;
      const d = t[l];
      let u;
      s && ge(s, u = st(l)) ? !i || !i.includes(u) ? n[u] = d : (r || (r = {}))[u] = d : Ta(e.emitsOptions, l) || (!(l in a) || d !== a[l]) && (a[l] = d, o = !0);
    }
  if (i) {
    const l = /* @__PURE__ */ pe(n), d = r || ye;
    for (let u = 0; u < i.length; u++) {
      const b = i[u];
      n[b] = ts(
        s,
        l,
        b,
        d[b],
        e,
        !ge(d, b)
      );
    }
  }
  return o;
}
function ts(e, t, n, a, s, i) {
  const o = e[n];
  if (o != null) {
    const r = ge(o, "default");
    if (r && a === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && ie(l)) {
        const { propsDefaults: d } = s;
        if (n in d)
          a = d[n];
        else {
          const u = Rn(s);
          a = d[n] = l.call(
            null,
            t
          ), u();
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
    ] && (a === "" || a === Ft(n)) && (a = !0));
  }
  return a;
}
const Kl = /* @__PURE__ */ new WeakMap();
function No(e, t, n = !1) {
  const a = n ? Kl : t.propsCache, s = a.get(e);
  if (s)
    return s;
  const i = e.props, o = {}, r = [];
  let l = !1;
  if (!ie(e)) {
    const u = (b) => {
      l = !0;
      const [y, M] = No(b, t, !0);
      Te(o, y), M && r.push(...M);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !l)
    return ve(e) && a.set(e, Wt), Wt;
  if (G(i))
    for (let u = 0; u < i.length; u++) {
      const b = st(i[u]);
      Ks(b) && (o[b] = ye);
    }
  else if (i)
    for (const u in i) {
      const b = st(u);
      if (Ks(b)) {
        const y = i[u], M = o[b] = G(y) || ie(y) ? { type: y } : Te({}, y), E = M.type;
        let S = !1, p = !0;
        if (G(E))
          for (let R = 0; R < E.length; ++R) {
            const F = E[R], D = ie(F) && F.name;
            if (D === "Boolean") {
              S = !0;
              break;
            } else D === "String" && (p = !1);
          }
        else
          S = ie(E) && E.name === "Boolean";
        M[
          0
          /* shouldCast */
        ] = S, M[
          1
          /* shouldCastTrue */
        ] = p, (S || ge(M, "default")) && r.push(b);
      }
    }
  const d = [o, r];
  return ve(e) && a.set(e, d), d;
}
function Ks(e) {
  return e[0] !== "$" && !xn(e);
}
const xs = (e) => e === "_" || e === "_ctx" || e === "$stable", ys = (e) => G(e) ? e.map(pt) : [pt(e)], ql = (e, t, n) => {
  if (t._n)
    return t;
  const a = Ya((...s) => ys(t(...s)), n);
  return a._c = !1, a;
}, Bo = (e, t, n) => {
  const a = e._ctx;
  for (const s in e) {
    if (xs(s)) continue;
    const i = e[s];
    if (ie(i))
      t[s] = ql(s, i, a);
    else if (i != null) {
      const o = ys(i);
      t[s] = () => o;
    }
  }
}, jo = (e, t) => {
  const n = ys(t);
  e.slots.default = () => n;
}, Do = (e, t, n) => {
  for (const a in t)
    (n || !xs(a)) && (e[a] = t[a]);
}, Gl = (e, t, n) => {
  const a = e.slots = Lo();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (Do(a, t, n), n && Ui(a, "_", s, !0)) : Bo(t, a);
  } else t && jo(e, t);
}, Wl = (e, t, n) => {
  const { vnode: a, slots: s } = e;
  let i = !0, o = ye;
  if (a.shapeFlag & 32) {
    const r = t._;
    r ? n && r === 1 ? i = !1 : Do(s, t, n) : (i = !t.$stable, Bo(t, s)), o = t;
  } else t && (jo(e, t), o = { default: 1 });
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
    setText: d,
    setElementText: u,
    parentNode: b,
    nextSibling: y,
    setScopeId: M = mt,
    insertStaticContent: E
  } = e, S = (f, v, _, $ = null, A = null, k = null, x = void 0, C = null, L = !!v.dynamicChildren) => {
    if (f === v)
      return;
    f && !Gt(f, v) && ($ = _e(f), be(f, A, k, !0), f = null), v.patchFlag === -2 && (L = !1, v.dynamicChildren = null), v.dynamicChildren && f && f.dynamicChildren && f.dynamicChildren.hasOnce && (v.dynamicChildren === Wt && (v.dynamicChildren = []), v.dynamicChildren.hasOnce = !0);
    const { type: m, ref: h, shapeFlag: g } = v;
    switch (m) {
      case Ia:
        p(f, v, _, $);
        break;
      case je:
        R(f, v, _, $);
        break;
      case Jn:
        f == null && F(v, _, $, x);
        break;
      case le:
        N(
          f,
          v,
          _,
          $,
          A,
          k,
          x,
          C,
          L
        );
        break;
      default:
        g & 1 ? oe(
          f,
          v,
          _,
          $,
          A,
          k,
          x,
          C,
          L
        ) : g & 6 ? de(
          f,
          v,
          _,
          $,
          A,
          k,
          x,
          C,
          L
        ) : (g & 64 || g & 128) && m.process(
          f,
          v,
          _,
          $,
          A,
          k,
          x,
          C,
          L,
          we
        );
    }
    h != null && A ? wn(h, f && f.ref, k, v || f, !v) : h == null && f && f.ref != null && wn(f.ref, null, k, f, !0);
  }, p = (f, v, _, $) => {
    if (f == null)
      a(
        v.el = r(v.children),
        _,
        $
      );
    else {
      const A = v.el = f.el;
      v.children !== f.children && d(A, v.children);
    }
  }, R = (f, v, _, $) => {
    f == null ? a(
      v.el = l(v.children || ""),
      _,
      $
    ) : v.el = f.el;
  }, F = (f, v, _, $) => {
    [f.el, f.anchor] = E(
      f.children,
      v,
      _,
      $,
      f.el,
      f.anchor
    );
  }, D = ({ el: f, anchor: v }, _, $) => {
    let A;
    for (; f && f !== v; )
      A = y(f), a(f, _, $), f = A;
    a(v, _, $);
  }, te = ({ el: f, anchor: v }) => {
    let _;
    for (; f && f !== v; )
      _ = y(f), s(f), f = _;
    s(v);
  }, oe = (f, v, _, $, A, k, x, C, L) => {
    if (v.type === "svg" ? x = "svg" : v.type === "math" && (x = "mathml"), f == null)
      V(
        v,
        _,
        $,
        A,
        k,
        x,
        C,
        L
      );
    else {
      const m = f.el && f.el._isVueCE ? f.el : null;
      try {
        m && m._beginPatch(), K(
          f,
          v,
          A,
          k,
          x,
          C,
          L
        );
      } finally {
        m && m._endPatch();
      }
    }
  }, V = (f, v, _, $, A, k, x, C) => {
    let L, m;
    const { props: h, shapeFlag: g, transition: z, dirs: U } = f;
    if (L = f.el = o(
      f.type,
      k,
      h && h.is,
      h
    ), g & 8 ? u(L, f.children) : g & 16 && H(
      f.children,
      L,
      null,
      $,
      A,
      ja(f, k),
      x,
      C
    ), U && Ut(f, null, $, "created"), ee(L, f, f.scopeId, x, $), h) {
      for (const he in h)
        he !== "value" && !xn(he) && i(L, he, null, h[he], k, $);
      "value" in h && i(L, "value", null, h.value, k), (m = h.onVnodeBeforeMount) && dt(m, $, f);
    }
    U && Ut(f, null, $, "beforeMount");
    const ce = Jl(A, z);
    ce ? z.beforeEnter(L) : z && !z.persisted && (L[Ql] = !0), a(L, v, _), ((m = h && h.onVnodeMounted) || ce || U) && Re(() => {
      m && dt(m, $, f), ce && z.enter(L), U && Ut(f, null, $, "mounted");
    }, A);
  }, ee = (f, v, _, $, A) => {
    if (_ && M(f, _), $)
      for (let k = 0; k < $.length; k++)
        M(f, $[k]);
    if (A) {
      let k = A.subTree;
      if (v === k || Uo(k.type) && (k.ssContent === v || k.ssFallback === v)) {
        const x = A.vnode;
        ee(
          f,
          x,
          x.scopeId,
          x.slotScopeIds,
          A.parent
        );
      }
    }
  }, H = (f, v, _, $, A, k, x, C, L = 0) => {
    for (let m = L; m < f.length; m++) {
      const h = f[m] = C ? Tt(f[m]) : pt(f[m]);
      S(
        null,
        h,
        v,
        _,
        $,
        A,
        k,
        x,
        C
      );
    }
  }, K = (f, v, _, $, A, k, x) => {
    const C = v.el = f.el;
    let { patchFlag: L, dynamicChildren: m, dirs: h } = v;
    L |= f.patchFlag & 16;
    const g = f.props || ye, z = v.props || ye;
    let U;
    if (_ && Vt(_, !1), (U = z.onVnodeBeforeUpdate) && dt(U, _, v, f), h && Ut(v, f, _, "beforeUpdate"), _ && Vt(_, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    m && (!f.dynamicChildren || f.dynamicChildren.length !== m.length) && (L = 0, x = !1, m = null), (g.innerHTML && z.innerHTML == null || g.textContent && z.textContent == null) && u(C, ""), m ? ne(
      f.dynamicChildren,
      m,
      C,
      _,
      $,
      ja(v, A),
      k
    ) : x || ue(
      f,
      v,
      C,
      null,
      _,
      $,
      ja(v, A),
      k,
      !1
    ), L > 0) {
      if (L & 16)
        ae(C, g, z, _, A);
      else if (L & 2 && g.class !== z.class && i(C, "class", null, z.class, A), L & 4 && i(C, "style", g.style, z.style, A), L & 8) {
        const ce = v.dynamicProps;
        for (let he = 0; he < ce.length; he++) {
          const me = ce[he], Ie = g[me], Me = z[me];
          (Me !== Ie || me === "value") && i(C, me, Ie, Me, A, _);
        }
      }
      L & 1 && f.children !== v.children && u(C, v.children);
    } else !x && m == null && ae(C, g, z, _, A);
    ((U = z.onVnodeUpdated) || h) && Re(() => {
      U && dt(U, _, v, f), h && Ut(v, f, _, "updated");
    }, $);
  }, ne = (f, v, _, $, A, k, x) => {
    for (let C = 0; C < v.length; C++) {
      const L = f[C], m = v[C], h = L.el || Sn(L), g = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        h && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (L.type === le || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Gt(L, m) || // - In the case of a component, it could contain anything.
        L.shapeFlag & 198) ? b(h) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          _
        )
      );
      S(
        L,
        m,
        g,
        null,
        $,
        A,
        k,
        x,
        !0
      );
    }
  }, ae = (f, v, _, $, A) => {
    if (v !== _) {
      if (v !== ye)
        for (const k in v)
          !xn(k) && !(k in _) && i(
            f,
            k,
            v[k],
            null,
            A,
            $
          );
      for (const k in _) {
        if (xn(k)) continue;
        const x = _[k], C = v[k];
        x !== C && k !== "value" && i(f, k, C, x, A, $);
      }
      "value" in _ && i(f, "value", v.value, _.value, A);
    }
  }, N = (f, v, _, $, A, k, x, C, L) => {
    const m = v.el = f ? f.el : r(""), h = v.anchor = f ? f.anchor : r("");
    let { patchFlag: g, dynamicChildren: z, slotScopeIds: U } = v;
    U && (C = C ? C.concat(U) : U), f == null ? (a(m, _, $), a(h, _, $), H(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      v.children || [],
      _,
      h,
      A,
      k,
      x,
      C,
      L
    )) : g > 0 && g & 64 && z && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren && f.dynamicChildren.length === z.length ? (ne(
      f.dynamicChildren,
      z,
      _,
      A,
      k,
      x,
      C
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (v.key != null || A && v === A.subTree) && Ro(
      f,
      v,
      !0
      /* shallow */
    )) : ue(
      f,
      v,
      _,
      h,
      A,
      k,
      x,
      C,
      L
    );
  }, de = (f, v, _, $, A, k, x, C, L) => {
    v.slotScopeIds = C, f == null ? v.shapeFlag & 512 ? A.ctx.activate(
      v,
      _,
      $,
      x,
      L
    ) : xe(
      v,
      _,
      $,
      A,
      k,
      x,
      L
    ) : Ne(f, v, L);
  }, xe = (f, v, _, $, A, k, x) => {
    const C = f.component = rc(
      f,
      $,
      A
    );
    if (_a(f) && (C.ctx.renderer = we), lc(C, !1, x), C.asyncDep) {
      if (A && A.registerDep(
        C,
        se,
        x,
        k
      ), !f.el) {
        const L = C.subTree = j(je);
        R(null, L, v, _), f.placeholder = L.el;
      }
    } else
      se(
        C,
        f,
        v,
        _,
        A,
        k,
        x
      );
  }, Ne = (f, v, _) => {
    const $ = v.component = f.component;
    if (Fl(f, v, _))
      if ($.asyncDep && !$.asyncResolved) {
        v.el = f.el, v.placeholder = f.placeholder, re($, v, _);
        return;
      } else
        $.next = v, $.update();
    else
      v.el = f.el, v.placeholder = f.placeholder, $.vnode = v;
  }, se = (f, v, _, $, A, k, x) => {
    const C = () => {
      if (f.isMounted) {
        let { next: g, bu: z, u: U, parent: ce, vnode: he } = f;
        {
          const lt = Fo(f);
          if (lt) {
            g && (g.el = he.el, re(f, g, x)), lt.asyncDep.then(() => {
              const kt = () => {
                f.job.flags & 8 || (A && A.pendingBranch ? Re(kt, A) : m());
              };
              kt.flags = 48, Re(kt, A);
            });
            return;
          }
        }
        let me = g, Ie;
        Vt(f, !1), g ? (g.el = he.el, re(f, g, x)) : g = he, z && Xn(z), (Ie = g.props && g.props.onVnodeBeforeUpdate) && dt(Ie, ce, g, he), Vt(f, !0);
        const Me = Vs(f), tt = f.subTree;
        f.subTree = Me, S(
          tt,
          Me,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          b(
            tt.el || Sn(tt)
          ),
          // anchor may have changed if it's in a fragment
          _e(tt),
          f,
          A,
          k
        ), g.el = Me.el, me === null && Ul(f, Me.el), U && Re(U, A), (Ie = g.props && g.props.onVnodeUpdated) && Re(
          () => dt(Ie, ce, g, he),
          A
        );
      } else {
        let g;
        const { el: z, props: U } = v, { bm: ce, m: he, parent: me, root: Ie, type: Me } = f, tt = Cn(v);
        Vt(f, !1), ce && Xn(ce), !tt && (g = U && U.onVnodeBeforeMount) && dt(g, me, v), Vt(f, !0);
        {
          Ie.ce && Ie.ce._hasShadowRoot() && Ie.ce._injectChildStyle(
            Me,
            f.parent ? f.parent.type : void 0
          );
          const lt = f.subTree = Vs(f);
          S(
            null,
            lt,
            _,
            $,
            f,
            A,
            k
          ), v.el = lt.el;
        }
        if (he && Re(he, A), !tt && (g = U && U.onVnodeMounted)) {
          const lt = v;
          Re(
            () => dt(g, me, lt),
            A
          );
        }
        (v.shapeFlag & 256 || me && Cn(me.vnode) && me.vnode.shapeFlag & 256) && f.a && Re(f.a, A), f.isMounted = !0, v = _ = $ = null;
      }
    };
    f.scope.on();
    const L = f.effect = new Wi(C);
    f.scope.off();
    const m = f.update = L.run.bind(L), h = f.job = L.runIfDirty.bind(L);
    h.i = f, h.id = f.uid, L.scheduler = () => wa(h), Vt(f, !0), m();
  }, re = (f, v, _) => {
    v.component = f;
    const $ = f.vnode.props;
    f.vnode = v, f.next = null, Hl(f, v.props, $, _), Wl(f, v.children, _), xt(), go(f), yt();
  }, ue = (f, v, _, $, A, k, x, C, L = !1) => {
    const m = f && f.children, h = f ? f.shapeFlag : 0, g = v.children, { patchFlag: z, shapeFlag: U } = v;
    if (z > 0) {
      if (z & 128) {
        P(
          m,
          g,
          _,
          $,
          A,
          k,
          x,
          C,
          L
        );
        return;
      } else if (z & 256) {
        q(
          m,
          g,
          _,
          $,
          A,
          k,
          x,
          C,
          L
        );
        return;
      }
    }
    U & 8 ? (h & 16 && Be(m, A, k), g !== m && u(_, g)) : h & 16 ? U & 16 ? P(
      m,
      g,
      _,
      $,
      A,
      k,
      x,
      C,
      L
    ) : Be(m, A, k, !0) : (h & 8 && u(_, ""), U & 16 && H(
      g,
      _,
      $,
      A,
      k,
      x,
      C,
      L
    ));
  }, q = (f, v, _, $, A, k, x, C, L) => {
    f = f || Wt, v = v || Wt;
    const m = f.length, h = v.length, g = Math.min(m, h);
    let z;
    for (z = 0; z < g; z++) {
      const U = v[z] = L ? Tt(v[z]) : pt(v[z]);
      S(
        f[z],
        U,
        _,
        null,
        A,
        k,
        x,
        C,
        L
      );
    }
    m > h ? Be(
      f,
      A,
      k,
      !0,
      !1,
      g
    ) : H(
      v,
      _,
      $,
      A,
      k,
      x,
      C,
      L,
      g
    );
  }, P = (f, v, _, $, A, k, x, C, L) => {
    let m = 0;
    const h = v.length;
    let g = f.length - 1, z = h - 1;
    for (; m <= g && m <= z; ) {
      const U = f[m], ce = v[m] = L ? Tt(v[m]) : pt(v[m]);
      if (Gt(U, ce))
        S(
          U,
          ce,
          _,
          null,
          A,
          k,
          x,
          C,
          L
        );
      else
        break;
      m++;
    }
    for (; m <= g && m <= z; ) {
      const U = f[g], ce = v[z] = L ? Tt(v[z]) : pt(v[z]);
      if (Gt(U, ce))
        S(
          U,
          ce,
          _,
          null,
          A,
          k,
          x,
          C,
          L
        );
      else
        break;
      g--, z--;
    }
    if (m > g) {
      if (m <= z) {
        const U = z + 1, ce = U < h ? v[U].el : $;
        for (; m <= z; )
          S(
            null,
            v[m] = L ? Tt(v[m]) : pt(v[m]),
            _,
            ce,
            A,
            k,
            x,
            C,
            L
          ), m++;
      }
    } else if (m > z)
      for (; m <= g; )
        be(f[m], A, k, !0), m++;
    else {
      const U = m, ce = m, he = /* @__PURE__ */ new Map();
      for (m = ce; m <= z; m++) {
        const Ke = v[m] = L ? Tt(v[m]) : pt(v[m]);
        Ke.key != null && he.set(Ke.key, m);
      }
      let me, Ie = 0;
      const Me = z - ce + 1;
      let tt = !1, lt = 0;
      const kt = new Array(Me);
      for (m = 0; m < Me; m++) kt[m] = 0;
      for (m = U; m <= g; m++) {
        const Ke = f[m];
        if (Ie >= Me) {
          be(Ke, A, k, !0);
          continue;
        }
        let ct;
        if (Ke.key != null)
          ct = he.get(Ke.key);
        else
          for (me = ce; me <= z; me++)
            if (kt[me - ce] === 0 && Gt(Ke, v[me])) {
              ct = me;
              break;
            }
        ct === void 0 ? be(Ke, A, k, !0) : (kt[ct - ce] = m + 1, ct >= lt ? lt = ct : tt = !0, S(
          Ke,
          v[ct],
          _,
          null,
          A,
          k,
          x,
          C,
          L
        ), Ie++);
      }
      const Ts = tt ? Zl(kt) : Wt;
      for (me = Ts.length - 1, m = Me - 1; m >= 0; m--) {
        const Ke = ce + m, ct = v[Ke], Is = v[Ke + 1], Es = Ke + 1 < h ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Is.el || Sn(Is)
        ) : $;
        kt[m] === 0 ? S(
          null,
          ct,
          _,
          Es,
          A,
          k,
          x,
          C,
          L
        ) : tt && (me < 0 || m !== Ts[me] ? Y(ct, _, Es, 2) : me--);
      }
    }
  }, Y = (f, v, _, $, A = null) => {
    const { el: k, type: x, transition: C, children: L, shapeFlag: m } = f;
    if (m & 6) {
      Y(f.component.subTree, v, _, $);
      return;
    }
    if (m & 128) {
      f.suspense.move(v, _, $);
      return;
    }
    if (m & 64) {
      x.move(f, v, _, we);
      return;
    }
    if (x === le) {
      a(k, v, _);
      for (let g = 0; g < L.length; g++)
        Y(L[g], v, _, $);
      a(f.anchor, v, _);
      return;
    }
    if (x === Jn) {
      D(f, v, _);
      return;
    }
    if ($ !== 2 && m & 1 && C)
      if ($ === 0)
        C.persisted && !k[qe] ? a(k, v, _) : (C.beforeEnter(k), a(k, v, _), Re(() => C.enter(k), A));
      else {
        const { leave: g, delayLeave: z, afterLeave: U } = C, ce = () => {
          f.ctx.isUnmounted ? s(k) : a(k, v, _);
        }, he = () => {
          const me = k._isLeaving || !!k[qe];
          k._isLeaving && k[qe](
            !0
            /* cancelled */
          ), C.persisted && !me ? ce() : g(k, () => {
            ce(), U && U();
          });
        };
        z ? z(k, ce, he) : he();
      }
    else
      a(k, v, _);
  }, be = (f, v, _, $ = !1, A = !1) => {
    const {
      type: k,
      props: x,
      ref: C,
      children: L,
      dynamicChildren: m,
      shapeFlag: h,
      patchFlag: g,
      dirs: z,
      cacheIndex: U,
      memo: ce
    } = f;
    if ((g === -2 || m && m.hasOnce) && (A = !1), C != null && (xt(), wn(C, null, _, f, !0), yt()), U != null && (!f.ctx || f.ctx === v) && (v.renderCache[U] = void 0), h & 256 && v.ctx.deactivate(f))
      return;
    const he = h & 1 && z, me = !Cn(f);
    let Ie;
    if (me && (Ie = x && x.onVnodeBeforeUnmount) && dt(Ie, v, f), h & 6)
      Ae(f.component, _, $);
    else {
      if (h & 128) {
        f.suspense.unmount(_, $);
        return;
      }
      he && Ut(f, null, v, "beforeUnmount"), h & 64 ? f.type.remove(
        f,
        v,
        _,
        we,
        $
      ) : m && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !m.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (k !== le || g > 0 && g & 64) ? Be(
        m,
        v,
        _,
        !1,
        !0
      ) : (k === le && g & 384 || !A && h & 16) && Be(L, v, _), $ && He(f);
    }
    const Me = ce != null && U == null;
    (me && (Ie = x && x.onVnodeUnmounted) || he || Me) && Re(() => {
      Ie && dt(Ie, v, f), he && Ut(f, null, v, "unmounted"), Me && (f.el = null);
    }, _);
  }, He = (f) => {
    const { type: v, el: _, anchor: $, transition: A } = f, k = v === le;
    if (k && !A) {
      fe(_, $);
      return;
    }
    if (v === Jn) {
      te(f), A && !A.persisted && A.afterLeave && A.afterLeave();
      return;
    }
    const x = k ? En(f) : f, C = () => {
      k ? b(_) && fe(_, $) : s(_), A && !A.persisted && A.afterLeave && A.afterLeave();
    };
    if (x && x.shapeFlag & 1 && A && !A.persisted) {
      const { leave: L, delayLeave: m } = A, h = x.el, g = () => L(h, C);
      m ? m(h, C, g) : g();
    } else
      C();
  }, fe = (f, v) => {
    let _;
    for (; f !== v; )
      _ = y(f), s(f), f = _;
    s(v);
  }, Ae = (f, v, _) => {
    const { bum: $, scope: A, job: k, subTree: x, um: C, m: L, a: m } = f;
    qs(L), qs(m), $ && Xn($), A.stop(), k ? (k.flags |= 8, be(x, f, v, _)) : x && (x.transition = f.vnode.transition, be(x, f, v, _)), C && Re(C, v);
    const h = () => {
      f.isUnmounted = !0;
    };
    h.flags = 16, Re(h, v);
  }, Be = (f, v, _, $ = !1, A = !1, k = 0) => {
    for (let x = k; x < f.length; x++)
      be(f[x], v, _, $, A);
  }, _e = (f) => {
    if (f.shapeFlag & 6)
      return _e(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const v = y(f.anchor || f.el), _ = v && v[fl];
    return _ ? y(_) : v;
  }, Se = (f, v, _) => {
    const $ = f && v._vnode ? void 0 : f && f.component ? f.component.uid : oc();
    rl(() => {
      f == null ? v._vnode && be(v._vnode, null, null, !0) : S(
        v._vnode || null,
        f,
        v,
        null,
        null,
        null,
        _
      ), v._vnode = f;
    }, $);
  }, we = {
    p: S,
    um: be,
    m: Y,
    r: He,
    mt: xe,
    mc: H,
    pc: ue,
    pbc: ne,
    n: _e,
    o: e
  };
  return {
    render: Se,
    hydrate: void 0,
    createApp: zl(Se)
  };
}
function ja({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Vt({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Jl(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Ro(e, t, n = !1) {
  const a = e.children, s = t.children;
  if (G(a) && G(s))
    for (let i = 0; i < a.length; i++) {
      const o = a[i];
      let r = s[i];
      r.shapeFlag & 1 && !r.dynamicChildren && ((r.patchFlag <= 0 || r.patchFlag === 32) && (r = s[i] = Tt(s[i]), r.el = o.el), !n && r.patchFlag !== -2 && Ro(o, r)), r.type === Ia && (r.patchFlag === -1 && (r = s[i] = Tt(r)), r.el = o.el), r.type === je && !r.el && (r.el = o.el);
    }
}
function Zl(e) {
  const t = e.slice(), n = [0];
  let a, s, i, o, r;
  const l = e.length;
  for (a = 0; a < l; a++) {
    const d = e[a];
    if (d !== 0) {
      if (s = n[n.length - 1], e[s] < d) {
        t[a] = s, n.push(a);
        continue;
      }
      for (i = 0, o = n.length - 1; i < o; )
        r = i + o >> 1, e[n[r]] < d ? i = r + 1 : o = r;
      d < e[n[i]] && (i > 0 && (t[a] = n[i - 1]), n[i] = a);
    }
  }
  for (i = n.length, o = n[i - 1]; i-- > 0; )
    n[i] = o, o = t[o];
  return n;
}
function Fo(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Fo(t);
}
function qs(e) {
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
const Uo = (e) => e.__isSuspense, Ql = /* @__PURE__ */ Symbol("_deferredEnter");
function ec(e, t) {
  t && t.pendingBranch ? G(e) ? t.effects.push(...e) : t.effects.push(e) : ol(e);
}
const le = /* @__PURE__ */ Symbol.for("v-fgt"), Ia = /* @__PURE__ */ Symbol.for("v-txt"), je = /* @__PURE__ */ Symbol.for("v-cmt"), Jn = /* @__PURE__ */ Symbol.for("v-stc"), Zt = [];
let Ge = null;
function T(e = !1) {
  Zt.push(Ge = e ? null : []);
}
function Vo() {
  Zt.pop(), Ge = Zt[Zt.length - 1] || null;
}
let Mn = 1;
function oa(e, t = !1) {
  Mn += e, e < 0 && Ge && t && (Ge.hasOnce = !0);
}
function Ho(e) {
  return e.dynamicChildren = Mn > 0 ? Ge || Wt : null, Vo(), Mn > 0 && Ge && Ge.push(e), e;
}
function I(e, t, n, a, s, i) {
  return Ho(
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
  return Ho(
    j(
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
function Gt(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ko = ({ key: e }) => e ?? null, Zn = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Ce(e) || /* @__PURE__ */ ze(e) || ie(e) ? { i: Ze, r: e, k: t, f: !!n } : e : null);
function c(e, t = null, n = null, a = 0, s = null, i = e === le ? 0 : 1, o = !1, r = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ko(t),
    ref: t && Zn(t),
    scopeId: mo,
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
    ctx: Ze
  };
  return r ? (la(l, n), i & 128 && e.normalize(l)) : n && (l.shapeFlag |= Ce(n) ? 8 : 16), Mn > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ge && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ge.push(l), l;
}
const j = tc;
function tc(e, t = null, n = null, a = 0, s = null, i = !1) {
  if ((!e || e === Il) && (e = je), On(e)) {
    const r = Rt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && la(r, n), Mn > 0 && !i && Ge && (r.shapeFlag & 6 ? Ge[Ge.indexOf(e)] = r : Ge.push(r)), r.patchFlag = -2, r;
  }
  if (fc(e) && (e = e.__vccOpts), t) {
    t = nc(t);
    let { class: r, style: l } = t;
    r && !Ce(r) && (t.class = J(r)), ve(l) && (/* @__PURE__ */ ms(l) && !G(l) && (l = Te({}, l)), t.style = un(l));
  }
  const o = Ce(e) ? 1 : Uo(e) ? 128 : Ca(e) ? 64 : ve(e) ? 4 : ie(e) ? 2 : 0;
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
  return e ? /* @__PURE__ */ ms(e) ? Te({}, e) : Po(e) ? Te({}, e[Yo] || e) : e : null;
}
function Rt(e, t, n = !1, a = !1) {
  const { props: s, ref: i, patchFlag: o, children: r, transition: l } = e, d = t ? sc(s || {}, t) : s, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Ko(d),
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
    patchFlag: t && e.type !== le ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && Rt(e.ssContent),
    ssFallback: e.ssFallback && Rt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return l && a && Jt(
    u,
    l.clone(u)
  ), u;
}
function Pe(e = " ", t = 0) {
  return j(Ia, null, e, t);
}
function ac(e, t) {
  const n = j(Jn, null, e);
  return n.staticCount = t, n;
}
function W(e = "", t = !1) {
  return t ? (T(), ra(je, null, e)) : j(je, null, e);
}
function pt(e) {
  return e == null || typeof e == "boolean" ? j(je) : G(e) ? j(
    le,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : On(e) ? Tt(e) : j(Ia, null, String(e));
}
function Tt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Rt(e);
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
      !s && !Po(t) ? t._ctx = Ze : s === 3 && Ze && (Ze.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (ie(t)) {
    if (a & 65) {
      la(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Ze }, n = 32;
  } else
    t = String(t), a & 64 ? (n = 16, t = [Pe(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function sc(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const a = e[n];
    for (const s in a)
      if (s === "class")
        t.class !== a.class && (t.class = J([t.class, a.class]));
      else if (s === "style")
        t.style = un([t.style, a.style]);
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
  Qe(e, t, 7, [
    n,
    a
  ]);
}
const ic = /* @__PURE__ */ Eo();
let qo = 0;
function oc() {
  return qo;
}
function rc(e, t, n) {
  const a = e.type, s = (t ? t.appContext : e.appContext) || ic, i = {
    uid: qo++,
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
    scope: new qi(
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
    propsOptions: No(a, s),
    emitsOptions: Ao(a, s),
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
const Go = () => Ue || Ze;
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
}, Gs = () => {
  Ue && Ue.scope.off(), ca(null);
};
function Wo(e) {
  return e.vnode.shapeFlag & 4;
}
let Ln = !1;
function lc(e, t = !1, n = !1) {
  t && $n(t);
  const { props: a, children: s } = e.vnode, i = Wo(e);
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
    ), r = ji(o);
    if (yt(), i(), (r || e.sp) && !Cn(e) && _o(e), r) {
      if (o.then(Gs, Gs), t)
        return o.then((l) => {
          $n(!0);
          try {
            Ws(e, l, t);
          } finally {
            $n(!1);
          }
        }).catch((l) => {
          ka(l, e, 0, void 0, !0), e.ssrRender = (d, u) => u("<!---->");
        });
      e.asyncDep = o;
    } else
      Ws(e, o);
  } else
    Xo(e);
}
function Ws(e, t, n) {
  ie(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ve(t) && (e.setupState = co(t)), Xo(e);
}
function Xo(e, t, n) {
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
const Yo = /* @__PURE__ */ Symbol(), dc = {
  get(e, t) {
    return Le(e, "get", ""), t === Yo ? e : e[t];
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
function Ea(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(co(Yr(e.exposed)), {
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
function fc(e) {
  return ie(e) && "__vccOpts" in e;
}
const Z = (e, t) => /* @__PURE__ */ tl(e, t, Ln);
function pc(e, t, n) {
  try {
    oa(-1);
    const a = arguments.length;
    return a === 2 ? ve(t) && !G(t) ? On(t) ? j(e, null, [t]) : j(e, t) : j(e, null, t) : (a > 3 ? n = Array.prototype.slice.call(arguments, 2) : a === 3 && On(n) && (n = [n]), j(e, t, n));
  } finally {
    oa(1);
  }
}
const gc = "3.5.47";
let ns;
const Xs = typeof window < "u" && window.trustedTypes;
if (Xs)
  try {
    ns = /* @__PURE__ */ Xs.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Jo = ns ? (e) => ns.createHTML(e) : (e) => e, hc = "http://www.w3.org/2000/svg", bc = "http://www.w3.org/1998/Math/MathML", _t = typeof document < "u" ? document : null, Ys = _t && /* @__PURE__ */ _t.createElement("template"), mc = {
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
      Ys.innerHTML = Jo(
        a === "svg" ? `<svg>${e}</svg>` : a === "mathml" ? `<math>${e}</math>` : e
      );
      const r = Ys.content;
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
}, $t = "transition", gn = "animation", Pn = /* @__PURE__ */ Symbol("_vtc"), Zo = {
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
}, vc = /* @__PURE__ */ Te(
  {},
  yo,
  Zo
), xc = (e) => (e.displayName = "Transition", e.props = vc, e), Js = /* @__PURE__ */ xc(
  (e, { slots: t }) => pc(hl, yc(e), t)
), Ht = (e, t = []) => {
  G(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Zs = (e) => e ? G(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function yc(e) {
  const t = {};
  for (const N in e)
    N in Zo || (t[N] = e[N]);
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
    appearActiveClass: d = o,
    appearToClass: u = r,
    leaveFromClass: b = `${n}-leave-from`,
    leaveActiveClass: y = `${n}-leave-active`,
    leaveToClass: M = `${n}-leave-to`
  } = e, E = kc(s), S = E && E[0], p = E && E[1], {
    onBeforeEnter: R,
    onEnter: F,
    onEnterCancelled: D,
    onLeave: te,
    onLeaveCancelled: oe,
    onBeforeAppear: V = R,
    onAppear: ee = F,
    onAppearCancelled: H = D
  } = t, K = (N, de, xe, Ne) => {
    N._enterResolve = void 0, N._enterCancelled = Ne, Kt(N, de ? u : r), Kt(N, de ? d : o), xe && xe();
  }, ne = (N, de) => {
    N._leaveResolve = void 0, N._isLeaving = !1, Kt(N, b), Kt(N, M), Kt(N, y), de && de();
  }, ae = (N) => (de, xe) => {
    const Ne = N ? ee : F, se = () => {
      de._enterResolve === se && K(de, N, xe);
    };
    de._enterResolve = se, Ht(Ne, [de, se]), Qs(() => {
      Kt(de, N ? l : i), de._enterResolve === se && (Ct(de, N ? u : r), Zs(Ne) || ei(de, a, S, se));
    });
  };
  return Te(t, {
    onBeforeEnter(N) {
      Ht(R, [N]), Ct(N, i), Ct(N, o);
    },
    onBeforeAppear(N) {
      Ht(V, [N]), Ct(N, l), Ct(N, d);
    },
    onEnter: ae(!1),
    onAppear: ae(!0),
    onLeave(N, de) {
      N._isLeaving = !0;
      const xe = () => {
        N._leaveResolve === xe && ne(N, de);
      };
      N._leaveResolve = xe, Ct(N, b), N._enterCancelled ? (Ct(N, y), ai(N)) : (ai(N), Ct(N, y)), Qs(() => {
        N._leaveResolve === xe && (Kt(N, b), Ct(N, M), Zs(te) || ei(N, a, p, xe));
      }), Ht(te, [N, xe]);
    },
    onEnterCancelled(N) {
      K(N, !1, void 0, !0), Ht(D, [N]);
    },
    onAppearCancelled(N) {
      K(N, !0, void 0, !0), Ht(H, [N]);
    },
    onLeaveCancelled(N) {
      ne(N), Ht(oe, [N]);
    }
  });
}
function kc(e) {
  if (e == null)
    return null;
  if (ve(e))
    return [Da(e.enter), Da(e.leave)];
  {
    const t = Da(e);
    return [t, t];
  }
}
function Da(e) {
  return wr(e);
}
function Ct(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[Pn] || (e[Pn] = /* @__PURE__ */ new Set())).add(t);
}
function Kt(e, t) {
  t.split(/\s+/).forEach((a) => a && e.classList.remove(a));
  const n = e[Pn];
  n && (n.delete(t), n.size || (e[Pn] = void 0));
}
function Qs(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let wc = 0;
function ei(e, t, n, a) {
  const s = e._endId = ++wc, i = () => {
    s === e._endId && a();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: o, timeout: r, propCount: l } = Cc(e, t);
  if (!o)
    return a();
  const d = o + "end";
  let u = 0;
  const b = () => {
    e.removeEventListener(d, y), i();
  }, y = (M) => {
    M.target === e && ++u >= l && b();
  };
  setTimeout(() => {
    u < l && b();
  }, r + 1), e.addEventListener(d, y);
}
function Cc(e, t) {
  const n = window.getComputedStyle(e), a = (E) => (n[E] || "").split(", "), s = a(`${$t}Delay`), i = a(`${$t}Duration`), o = ti(s, i), r = a(`${gn}Delay`), l = a(`${gn}Duration`), d = ti(r, l);
  let u = null, b = 0, y = 0;
  t === $t ? o > 0 && (u = $t, b = o, y = i.length) : t === gn ? d > 0 && (u = gn, b = d, y = l.length) : (b = Math.max(o, d), u = b > 0 ? o > d ? $t : gn : null, y = u ? u === $t ? i.length : l.length : 0);
  const M = u === $t && /\b(?:transform|all)(?:,|$)/.test(
    a(`${$t}Property`).toString()
  );
  return {
    type: u,
    timeout: b,
    propCount: y,
    hasTransform: M
  };
}
function ti(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, a) => ni(n) + ni(e[a])));
}
function ni(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function ai(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function _c(e, t, n) {
  const a = e[Pn];
  a && (t = (t ? [t, ...a] : [...a]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const da = /* @__PURE__ */ Symbol("_vod"), Qo = /* @__PURE__ */ Symbol("_vsh"), Ra = {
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
  e.style.display = t ? e[da] : "none", e[Qo] = !t;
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
  da in e && ((!s || t !== n) && (e[da] = i ? a.display : ""), e[Qo] && (a.display = "none"));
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
      Ft(a),
      n.replace(Kn, ""),
      "important"
    ) : e[a] = n;
  }
}
const si = ["Webkit", "Moz", "ms"], Fa = {};
function Ec(e, t) {
  const n = Fa[t];
  if (n)
    return n;
  let a = st(t);
  if (a !== "filter" && a in e)
    return Fa[t] = a;
  a = Fi(a);
  for (let s = 0; s < si.length; s++) {
    const i = si[s] + a;
    if (i in e)
      return Fa[t] = i;
  }
  return t;
}
function Ac(e, t, n, a) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Ce(a) && n === a;
}
const ii = "http://www.w3.org/1999/xlink";
function oi(e, t, n, a, s, i = Er(t)) {
  a && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ii, t.slice(6, t.length)) : e.setAttributeNS(ii, t, n) : n == null || i && !Vi(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : vt(n) ? String(n) : n
  );
}
function ri(e, t, n, a, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Jo(n) : n);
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
    r === "boolean" ? n = Vi(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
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
const li = /* @__PURE__ */ Symbol("_vei");
function Oc(e, t, n, a, s = null) {
  const i = e[li] || (e[li] = {}), o = i[t];
  if (a && o)
    o.value = a;
  else {
    const [r, l] = Pc(t);
    if (a) {
      const d = i[t] = Bc(
        a,
        s
      );
      zt(e, r, d, l);
    } else o && (Mc(e, r, o, l), i[t] = void 0);
  }
}
const $c = /(Once|Passive|Capture)$/, Lc = /^on:?(?:Once|Passive|Capture)$/;
function Pc(e) {
  let t, n;
  for (; (n = e.match($c)) && !Lc.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : Ft(e.slice(2)), t];
}
let Ua = 0;
const zc = /* @__PURE__ */ Promise.resolve(), Nc = () => Ua || (zc.then(() => Ua = 0), Ua = Date.now());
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
        const d = o[l];
        d && Qe(
          d,
          t,
          5,
          r
        );
      }
    } else
      Qe(
        s,
        t,
        5,
        [a]
      );
  };
  return n.value = e, n.attached = Nc(), n;
}
const ci = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, jc = (e, t, n, a, s, i) => {
  const o = s === "svg";
  t === "class" ? _c(e, a, o) : t === "style" ? Ic(e, n, a) : ha(t) ? ba(t) || Oc(e, t, n, a, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Dc(e, t, a, o)) ? (ri(e, t, a), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && oi(e, t, a, o, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Rc(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ce(a))) ? ri(e, st(t), a, i, t) : (t === "true-value" ? e._trueValue = a : t === "false-value" && (e._falseValue = a), oi(e, t, a, o));
};
function Dc(e, t, n, a) {
  if (a)
    return !!(t === "innerHTML" || t === "textContent" || t in e && ci(t) && ie(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return ci(t) && Ce(n) ? !1 : t in e;
}
function Rc(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const a = st(t);
  return Array.isArray(n) ? n.some((s) => st(s) === a) : Object.keys(n).some((s) => st(s) === a);
}
const cn = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return G(t) ? (n) => Xn(t, n) : t;
};
function Fc(e) {
  e.target.composing = !0;
}
function di(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ht = /* @__PURE__ */ Symbol("_assign"), qn = /* @__PURE__ */ Symbol("_initialValue");
function Va(e, t, n) {
  return t && (e = e.trim()), n && (e = Bn(e)), e;
}
const Lt = {
  created(e, { modifiers: { lazy: t, trim: n, number: a } }, s) {
    e.parentNode && (e.type === "text" ? e[qn] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[qn] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ht] = cn(s);
    const i = a || s.props && s.props.type === "number";
    zt(e, t ? "change" : "input", (o) => {
      o.target.composing || e[ht](Va(e.value, n, i));
    }), (n || i) && zt(e, "change", () => {
      e.value = Va(e.value, n, i);
    }), t || (zt(e, "compositionstart", Fc), zt(e, "compositionend", di), zt(e, "change", di));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: a } }) {
    const s = t ?? "", i = e[qn];
    delete e[qn], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[ht](Va(e.value, n, a)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: a, trim: s, number: i } }, o) {
    if (e[ht] = cn(o), e.composing) return;
    const r = (i || e.type === "number") && !/^0\d/.test(e.value) ? Bn(e.value) : e.value, l = t ?? "";
    if (r === l)
      return;
    const d = e.getRootNode();
    (d instanceof Document || d instanceof ShadowRoot) && d.activeElement === e && e.type !== "range" && (a && t === n || s && e.value.trim() === l) || (e.value = l);
  }
}, Uc = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[ht] = cn(n), zt(e, "change", () => {
      const a = e._modelValue, s = zn(e), i = e.checked, o = e[ht];
      if (G(a)) {
        const r = ds(a, s), l = r !== -1;
        if (i && !l)
          o(a.concat(s));
        else if (!i && l) {
          const d = [...a];
          d.splice(r, 1), o(d);
        }
      } else if (At(a)) {
        const r = new Set(a);
        i ? r.add(s) : r.delete(s), o(r);
      } else
        o(er(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: ui,
  beforeUpdate(e, t, n) {
    e[ht] = cn(n), ui(e, t, n);
  }
};
function ui(e, { value: t, oldValue: n }, a) {
  e._modelValue = t;
  let s;
  if (G(t))
    s = ds(t, a.props.value) > -1;
  else if (At(t))
    s = t.has(a.props.value);
  else {
    if (t === n) return;
    s = Mt(t, er(e, !0));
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
    }), e[ht] = cn(a);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    fi(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[ht] = cn(n);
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
          const d = typeof l;
          d === "string" || d === "number" ? r.selected = t.some((u) => String(u) === String(l)) : r.selected = ds(t, l) > -1;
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
function er(e, t) {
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
    const r = Ft(o.key);
    if (t.some(
      (l) => l === r || qc[l] === r
    ))
      return e(o);
  });
}, Wc = /* @__PURE__ */ Te({ patchProp: jc }, mc);
let pi;
function Xc() {
  return pi || (pi = Xl(Wc));
}
const Yc = ((...e) => {
  const t = Xc().createApp(...e), { mount: n } = t;
  return t.mount = (a) => {
    const s = Zc(a);
    if (!s) return;
    const i = t._component;
    !ie(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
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
    }, a = Z(() => n[t.name] ?? ""), s = Z(() => t.size ? typeof t.size == "number" ? `${t.size}px` : t.size : "1em");
    return (i, o) => (T(), I("svg", {
      class: "bsa-icon",
      style: un({ width: s.value, height: s.value }),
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
}, X = /* @__PURE__ */ Fn(ed, [["__scopeId", "data-v-31a53d0d"]]), gi = /* @__PURE__ */ new Set(["sillytavern system", "system", "assistant"]);
function tr() {
  const e = nn();
  if (!e || !(!!((e.getCurrentChatId?.() ?? e.chatId ?? "") || "") || e.characterId !== void 0 && e.characterId !== null && String(e.characterId) !== "" || !!e.groupId)) return "";
  const a = typeof e.name2 == "string" ? e.name2.trim() : "";
  if (a && !gi.has(a.toLowerCase()))
    return a;
  if (Array.isArray(e.chat))
    for (let s = e.chat.length - 1; s >= 0; s--) {
      const i = e.chat[s];
      if (!i || i.is_user || i.is_system) continue;
      const o = typeof i.name == "string" ? i.name.trim() : "";
      if (o && !gi.has(o.toLowerCase())) return o;
    }
  return "";
}
function nn() {
  try {
    return globalThis.SillyTavern?.getContext?.() ?? null;
  } catch {
    return null;
  }
}
function rt(e) {
  if (!e || typeof e != "string") return "";
  let t = e.trim();
  t = t.replace(/^https?:\/\/[^/]+/i, ""), t = t.replace(/[?#].*$/, "");
  try {
    t = decodeURIComponent(t);
  } catch {
  }
  return t = t.replace(/^\/+/, ""), t;
}
function at(e) {
  const t = rt(e);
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
  const n = nn();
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
  const n = nn();
  if (!n?.getRequestHeaders) throw new Error("SillyTavern 上下文不可用");
  const a = await fetch(e, {
    method: "POST",
    headers: n.getRequestHeaders(),
    body: JSON.stringify(t)
  });
  if (!a.ok) throw new Error(`ST 接口失败 (${a.status})`);
  return await a.json();
}
async function nr() {
  const e = await ua("/api/images/folders", {});
  return Array.isArray(e) ? e.filter((t) => typeof t == "string") : [];
}
async function ar(e, t = "desc") {
  const n = await ua("/api/images/list", {
    folder: e,
    sortField: "date",
    sortOrder: t
  });
  return Array.isArray(n) ? n.filter((a) => typeof a == "string") : [];
}
function Je(e) {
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
      const d = new Date(o, r - 1, l).getTime();
      if (Number.isFinite(d) && d > 9466848e5) return d;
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
  const a = [], s = nn(), i = tr(), o = i && i.toLowerCase() === n.toLowerCase();
  if (o) {
    const y = Je(s?.chatMetadata?.create_date);
    y && a.push(y);
  }
  if (Array.isArray(s?.chat))
    for (let y = 0; y < Math.min(s.chat.length, o ? 12 : 40); y++) {
      const M = s.chat[y];
      if (!M || !o && (M.name || "").trim().toLowerCase() !== n.toLowerCase()) continue;
      const E = Je(M.send_date);
      if (E) {
        a.push(E);
        break;
      }
    }
  const r = sd(s, n), l = /* @__PURE__ */ new Set();
  for (const y of r)
    y.avatar && l.add(y.avatar);
  l.size || l.add(`${n}.png`);
  for (const y of l)
    try {
      const M = await ua("/api/characters/chats", {
        avatar_url: y,
        simple: !0
      });
      if (!Array.isArray(M) || !M.length) continue;
      let E = !1;
      for (const S of M) {
        const p = typeof S == "string" ? S : S && typeof S == "object" ? String(S.file_name ?? S.file_id ?? "") : "", R = Je(p);
        R ? a.push(R) : p && (E = !0);
      }
      if (E)
        try {
          const S = await ua("/api/characters/chats", {
            avatar_url: y,
            metadata: !0
          });
          if (Array.isArray(S))
            for (const p of S) {
              if (!p || typeof p != "object") continue;
              const R = p, F = [
                Je(R.chat_metadata?.create_date),
                Je(R.file_name),
                Je(R.file_id),
                Je(R.last_mes)
              ].filter((D) => D !== null);
              F.length && a.push(Math.min(...F));
            }
        } catch {
        }
    } catch {
    }
  if (a.length > 0)
    return { timestamp: Math.min(...a), sourceLabel: "已自动读取最早聊天记录日期" };
  const d = [];
  for (const y of r) {
    const M = [
      Je(y.date_added),
      Je(y.create_date),
      Je(y.data?.create_date),
      Je(y.date_last_chat)
    ];
    for (const E of M)
      E && d.push(E);
  }
  if (d.length > 0)
    return { timestamp: Math.min(...d), sourceLabel: "已读取角色卡入库日期（未查到带日期历史聊天）" };
  const u = [];
  try {
    const y = await nr(), M = `柏宝绘_${n}`;
    if (y.includes(M)) {
      const S = (await ar(M, "asc")).find((p) => /^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(p));
      if (S) {
        const p = sr(S);
        if (p) {
          const R = await fetch(p);
          if (R.ok) {
            const F = await R.json(), D = Je(F?.createdAt);
            D && u.push(D);
          }
        }
      }
    }
  } catch {
  }
  if (u.length > 0)
    return { timestamp: Math.min(...u), sourceLabel: "已读取该角色首张生图日期" };
  const b = t.filter(
    (y) => typeof y == "number" && Number.isFinite(y) && y > 9466848e5
  );
  return b.length ? { timestamp: Math.min(...b), sourceLabel: "未查到更早聊天记录，暂按首张特典日（可手动修改）" } : { timestamp: null, sourceLabel: "未探测到日期，请手动选择" };
}
function sr(e) {
  const t = e.split("/").pop() ?? "";
  return /^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(t) ? `/user/files/${t.replace(/\.[^./]*$/, "")}.json` : "";
}
const od = { class: "bsa-stamp-frame" }, rd = { class: "bsa-stamp-top" }, ld = { class: "bsa-stamp-serial" }, cd = { class: "bsa-stamp-badges" }, dd = {
  key: 0,
  class: "bsa-badge bsa-badge--archived"
}, ud = {
  key: 1,
  class: "bsa-badge bsa-badge--count"
}, fd = {
  key: 2,
  class: "bsa-badge bsa-badge--nsfw"
}, pd = { class: "bsa-stamp-media" }, gd = ["src", "alt"], hd = {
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
    const n = e, a = t, s = /* @__PURE__ */ Q(!1), i = /* @__PURE__ */ Q(!1);
    Ve(
      () => [n.item.presetId, n.item.coverPath, n.privacyMask],
      () => {
        s.value = !1, i.value = !1;
      }
    );
    const o = Z(() => n.item.coverPath ? at(n.item.coverPath) : ""), r = Z(() => n.privacyMask && n.item.isNsfw && !i.value), l = Z(() => n.item.visibleImages.length), d = Z(() => `NO.${String(n.index + 1).padStart(3, "0")}`), u = Z(() => {
      const S = n.item.lastUnlockedAt || n.item.firstUnlockedAt;
      if (!S) return "POST";
      const p = new Date(S), R = p.getFullYear(), F = String(p.getMonth() + 1).padStart(2, "0"), D = String(p.getDate()).padStart(2, "0");
      return `${R}.${F}.${D}`;
    }), b = Z(() => {
      if (!n.item.unlocked) return n.item.categoryLabel;
      if (n.activeCharacter)
        return l.value > 1 ? `${n.activeCharacter} · ${l.value} 张` : n.activeCharacter;
      const S = n.item.triggeredCharacters;
      return S.length ? S.length === 1 ? S[0].name : `${S[0].name} 等 ${S.length} 位` : n.item.categoryLabel;
    }), y = Z(() => `bsa-tape--${n.index % 4 + 1}`), M = Z(() => {
      if (n.theme !== "star-journal") return {};
      const S = [-1.15, 0.95, -0.7, 1.2, -0.9, 0.75];
      return { "--bsa-tilt": `${S[n.index % S.length]}deg` };
    });
    function E(S) {
      S.stopPropagation(), i.value = !i.value;
    }
    return (S, p) => (T(), I("article", {
      class: J(["bsa-stamp", [
        `bsa-stamp--${e.theme}`,
        `bsa-stamp--${e.layoutMode}`,
        e.item.unlocked ? "is-unlocked" : "is-locked",
        { "is-masked": r.value, "is-archived": e.item.archived }
      ]]),
      style: un(M.value),
      role: "button",
      tabindex: "0",
      onClick: p[1] || (p[1] = (R) => a("open", e.item)),
      onKeydown: p[2] || (p[2] = Gc(Nt((R) => a("open", e.item), ["prevent"]), ["enter"]))
    }, [
      e.theme === "star-journal" ? (T(), I("div", {
        key: 0,
        class: J(["bsa-washi-tape", y.value]),
        "aria-hidden": "true"
      }, null, 2)) : W("", !0),
      c("div", od, [
        c("div", rd, [
          c("span", ld, O(d.value), 1),
          c("div", cd, [
            e.item.archived ? (T(), I("span", dd, "绝版")) : W("", !0),
            e.item.unlocked && l.value > 1 ? (T(), I("span", ud, "×" + O(l.value), 1)) : W("", !0),
            e.item.isNsfw && !e.privacyMask ? (T(), I("span", fd, "私密")) : W("", !0)
          ])
        ]),
        c("div", pd, [
          e.item.unlocked && o.value && !s.value ? (T(), I(le, { key: 0 }, [
            c("img", {
              class: J(["bsa-stamp-img", { "is-blurred": r.value }]),
              src: o.value,
              alt: r.value ? "私密特典已遮罩" : e.item.displayTitle,
              loading: "lazy",
              decoding: "async",
              onError: p[0] || (p[0] = (R) => s.value = !0)
            }, null, 42, gd),
            e.theme === "obsidian-gold" && !r.value ? (T(), I("div", hd)) : W("", !0),
            r.value ? (T(), I("div", bd, [
              c("div", md, [
                j(X, {
                  name: "lock",
                  size: 18
                })
              ]),
              c("span", vd, O(e.theme === "royal-post" ? "火漆封缄" : e.theme === "star-journal" ? "硫酸纸遮罩" : "私密典藏"), 1),
              c("button", {
                type: "button",
                class: "bsa-peek-btn",
                title: "临时掀开预览",
                onClick: E
              }, [
                j(X, {
                  name: "eye",
                  size: 13
                }),
                p[3] || (p[3] = c("span", null, "掀开预览", -1))
              ])
            ])) : e.privacyMask && e.item.isNsfw && i.value ? (T(), I("button", {
              key: 2,
              type: "button",
              class: "bsa-remask-btn",
              title: "重新盖上私密遮罩",
              onClick: E
            }, [
              j(X, {
                name: "eye-off",
                size: 13
              })
            ])) : W("", !0),
            e.theme === "royal-post" && !r.value ? (T(), I("svg", xd, [
              p[4] || (p[4] = ac('<circle cx="44" cy="44" r="39" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 2" data-v-80d540bb></circle><circle cx="44" cy="44" r="31" fill="none" stroke="currentColor" stroke-width="1.2" data-v-80d540bb></circle><line x1="14" y1="36" x2="74" y2="36" stroke="currentColor" stroke-width="1" data-v-80d540bb></line><line x1="14" y1="52" x2="74" y2="52" stroke="currentColor" stroke-width="1" data-v-80d540bb></line><text x="44" y="27" text-anchor="middle" font-size="8" letter-spacing="1.6" fill="currentColor" data-v-80d540bb>POSTAGE</text>', 5)),
              c("text", yd, O(u.value), 1),
              p[5] || (p[5] = c("text", {
                x: "44",
                y: "65",
                "text-anchor": "middle",
                "font-size": "7.5",
                "letter-spacing": "1.4",
                fill: "currentColor"
              }, "COLLECTED", -1))
            ])) : W("", !0)
          ], 64)) : e.item.unlocked && s.value ? (T(), I("div", kd, [
            j(X, {
              name: "image",
              size: 24
            }),
            p[6] || (p[6] = c("span", { class: "bsa-broken-title" }, "原图链路失效", -1)),
            p[7] || (p[7] = c("span", { class: "bsa-broken-sub" }, "点击切换同款或整理", -1))
          ])) : (T(), I("div", wd, [
            c("div", Cd, [
              j(X, {
                name: e.item.isNsfw && e.privacyMask ? "lock" : "stamp",
                size: 24
              }, null, 8, ["name"])
            ]),
            c("span", _d, O(e.item.isNsfw && e.privacyMask ? "私密待寄达" : "待寄达 · UNCOLLECTED"), 1),
            c("span", Sd, O(e.item.categoryLabel), 1)
          ]))
        ]),
        c("div", Td, [
          c("div", {
            class: "bsa-stamp-title",
            title: r.value && !e.item.unlocked ? "私密特典" : e.item.displayTitle
          }, O(!e.item.unlocked && r.value ? "私密限定 · 未解锁" : e.item.displayTitle), 9, Id),
          c("div", Ed, [
            c("span", Ad, O(b.value), 1),
            e.item.unlocked ? (T(), I("span", Md, O(u.value), 1)) : W("", !0)
          ])
        ])
      ])
    ], 38));
  }
}), $d = /* @__PURE__ */ Fn(Od, [["__scopeId", "data-v-80d540bb"]]), Ld = /\b(nsfw|r18|r-18|explicit|questionable|nude|completely\s+nude|naked|topless|bottomless|nipples?|areolae?|pussy|vagina|vaginal|penis|cock|testicles?|scrotum|cum|ejaculation|semen|fellatio|blowjob|paizuri|titfuck|handjob|footjob|sex|having\s+sex|intercourse|penetration|cowgirl\s+position|doggy\s+style|missionary|gangbang|threesome|orgasm|ahegao|bdsm|bondage|shibari|lactation|breast\s+grab|grope|groping|uncensored|censored|mosaic\s+censoring|bar\s+censor|erection|cameltoe|spread\s+pussy|spread\s+legs\s+nude|lingerie|micro\s+bikini|pasties|see-through\s+nipples?|camel\s+toe|sex\s+toy|vibrator|dildo|masturbation|fingering|cunnilingus|anilingus|anal|butt\s+plug|spitroast|imminent\s+rape|tentacle\s+sex|after\s+sex|post-sex|sweaty\s+sex|love\s+hotel\s+bed\s+nude)\b/i, Pd = /(私密限定|色情|情色|裸体|全裸|半裸|露点|乳头|乳晕|性爱|做爱|交合|高潮|潮吹|阿黑颜|束缚调教|绳艺调教|口交|乳交|足交|手交|自慰|情趣内衣|情趣睡衣|成人限定|里番|禁断床笫|床事|欢爱|事后温存|浴后裸|无码|肉欲|色气满满|18禁|R18)/i;
function jt(e) {
  return !e || typeof e != "string" ? !1 : Ld.test(e) || Pd.test(e);
}
function Aa(e) {
  return e.isNsfw || e.category === "nsfw" ? !0 : jt(e.name) || jt(e.prompt);
}
function en(e, t, n) {
  return typeof e.manualNsfw == "boolean" ? e.manualNsfw : n && Aa(n) || t && (t.isNsfwSnapshot || t.originalCategory === "nsfw" || jt(t.originalTitle)) ? !0 : jt(e.prompt) || jt(e.note);
}
function hi(e, t, n) {
  return e ? en(e, t, n) : n ? Aa(n) : t ? !!(t.isNsfwSnapshot || t.originalCategory === "nsfw" || jt(t.originalTitle)) : !1;
}
const ir = "bonus_stamp_album_v1.json", or = "bonus_stamp_album", rr = "bsa_stamp_album_cache_v1";
function lr() {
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
const w = /* @__PURE__ */ ya({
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
  prefs: lr(),
  toast: null
});
let Gn = null, Xt = null, zd = 0, ws = null, cr = null;
function dr(e) {
  ws = e;
}
function ur(e) {
  cr = e;
}
function Qt() {
  const e = tr();
  return w.currentChatCharacter = e, e;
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
function bi(e) {
  return e === "royal-post" || e === "star-journal" || e === "obsidian-gold";
}
function Bd(e) {
  return e === "grid9" || e === "grid24";
}
function jd() {
  const t = nn()?.extensionSettings?.[or], n = lr();
  if (t && typeof t == "object" && (bi(t.theme) && (n.theme = t.theme), Bd(t.layoutMode) && (n.layoutMode = t.layoutMode), typeof t.privacyMask == "boolean" && (n.privacyMask = t.privacyMask), typeof t.showUnlockToast == "boolean" && (n.showUnlockToast = t.showUnlockToast), typeof t.showLockedInCharacterView == "boolean" && (n.showLockedInCharacterView = t.showLockedInCharacterView), t.characterThemes && typeof t.characterThemes == "object"))
    for (const [a, s] of Object.entries(t.characterThemes))
      a.trim() && bi(s) && (n.characterThemes[a.trim()] = s);
  w.prefs = n;
}
function Nn() {
  const e = nn();
  e?.extensionSettings && (e.extensionSettings[or] = {
    theme: w.prefs.theme,
    layoutMode: w.prefs.layoutMode,
    privacyMask: w.prefs.privacyMask,
    showUnlockToast: w.prefs.showUnlockToast,
    showLockedInCharacterView: w.prefs.showLockedInCharacterView,
    characterThemes: { ...w.prefs.characterThemes }
  }, e.saveSettingsDebounced?.());
}
function mi() {
  return w.prefs.layoutMode = w.prefs.layoutMode === "grid24" ? "grid9" : "grid24", Nn(), w.prefs.layoutMode;
}
function Dd(e) {
  return e && w.prefs.characterThemes[e] ? w.prefs.characterThemes[e] : w.prefs.theme;
}
function Rd(e, t) {
  t ? w.prefs.characterThemes[t] = e : w.prefs.theme = e, Nn();
}
function Fd(e) {
  delete w.prefs.characterThemes[e], Nn();
}
function Ud(e) {
  if (!e || typeof e != "object") return null;
  const t = e, n = rt(typeof t.path == "string" ? t.path : "");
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
function fa(e) {
  if (!e || typeof e != "object") return ks();
  const t = e, n = {};
  if (t.slots && typeof t.slots == "object")
    for (const [a, s] of Object.entries(t.slots)) {
      if (!a || !s || typeof s != "object") continue;
      const i = s, o = /* @__PURE__ */ new Set(), r = [];
      if (Array.isArray(i.images))
        for (const b of i.images) {
          const y = Ud(b);
          !y || o.has(y.path) || (o.add(y.path), r.push(y));
        }
      if (!r.length) continue;
      r.sort((b, y) => b.unlockedAt - y.unlockedAt);
      const l = {};
      if (i.characterCovers && typeof i.characterCovers == "object")
        for (const [b, y] of Object.entries(i.characterCovers)) {
          const M = rt(typeof y == "string" ? y : "");
          b && M && o.has(M) && (l[b] = M);
        }
      const d = rt(typeof i.globalCoverPath == "string" ? i.globalCoverPath : ""), u = d && o.has(d) ? d : r[r.length - 1].path;
      n[a] = {
        presetId: typeof i.presetId == "string" && i.presetId ? i.presetId : a,
        originalTitle: typeof i.originalTitle == "string" && i.originalTitle.trim() ? i.originalTitle.trim() : a,
        originalCategory: typeof i.originalCategory == "string" && i.originalCategory ? i.originalCategory : "editorial",
        originalCategoryLabel: typeof i.originalCategoryLabel == "string" && i.originalCategoryLabel.trim() ? i.originalCategoryLabel.trim() : "画报媒介",
        firstUnlockedAt: typeof i.firstUnlockedAt == "number" && i.firstUnlockedAt > 0 ? i.firstUnlockedAt : r[0].unlockedAt,
        lastUnlockedAt: typeof i.lastUnlockedAt == "number" && i.lastUnlockedAt > 0 ? i.lastUnlockedAt : r[r.length - 1].unlockedAt,
        globalCoverPath: u,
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
function vi(e, t) {
  const n = fa(e), a = fa(t);
  for (const [s, i] of Object.entries(a.slots)) {
    const o = n.slots[s];
    if (!o) {
      n.slots[s] = i;
      continue;
    }
    const r = new Set(o.images.map((l) => l.path));
    for (const l of i.images)
      r.has(l.path) || (o.images.push(l), r.add(l.path));
    o.images.sort((l, d) => l.unlockedAt - d.unlockedAt), o.firstUnlockedAt = Math.min(o.firstUnlockedAt || 1 / 0, i.firstUnlockedAt || 1 / 0), Number.isFinite(o.firstUnlockedAt) || (o.firstUnlockedAt = 0), o.lastUnlockedAt = Math.max(o.lastUnlockedAt, i.lastUnlockedAt);
    for (const [l, d] of Object.entries(i.characterCovers))
      !o.characterCovers[l] && r.has(d) && (o.characterCovers[l] = d);
  }
  return n.updatedAt = Math.max(n.updatedAt, a.updatedAt), n;
}
function Vd() {
  try {
    if (typeof localStorage > "u") return null;
    const e = localStorage.getItem(rr);
    return e ? fa(JSON.parse(e)) : null;
  } catch {
    return null;
  }
}
function _s(e) {
  try {
    if (typeof localStorage > "u") return;
    localStorage.setItem(rr, JSON.stringify(e));
  } catch {
  }
}
async function Hd() {
  jd();
  const e = Vd(), t = await ad(ir), n = t ? fa(t) : null;
  n && e ? w.data = n.updatedAt >= e.updatedAt ? vi(n, e) : vi(e, n) : n ? w.data = n : e ? w.data = e : w.data = ks(), _s(w.data), w.hydrated = !0, ws?.();
}
function tn() {
  w.data.updatedAt = Date.now(), _s(w.data), ws?.(), Gn && clearTimeout(Gn), Gn = setTimeout(() => {
    Gn = null, Qn();
  }, 500);
}
async function Qn() {
  w.saving = !0;
  try {
    return _s(w.data), await nd(ir, w.data);
  } finally {
    w.saving = !1;
  }
}
function pa(e, t = {}) {
  const n = rt(e.path), a = Nd(e.bonus), s = e.character.trim() || "未命名角色", i = (e.bonus.title || "").trim() || a;
  if (!n)
    return { added: !1, isNewSlot: !1, slotKey: a, title: i, character: s, path: "" };
  let o = w.data.slots[a];
  const r = !o, l = w.library?.presets.find((b) => b.id === a), d = !!(e.categoryIsNsfw || e.bonus.category === "nsfw" || l && Aa(l) || jt(i) || jt(e.prompt));
  if (!o) {
    const b = (e.bonus.categoryLabel || "").trim() || l?.categoryLabel || Yd(e.bonus.category);
    o = {
      presetId: a,
      originalTitle: i,
      originalCategory: e.bonus.category || "editorial",
      originalCategoryLabel: b,
      firstUnlockedAt: e.unlockedAt || Date.now(),
      lastUnlockedAt: e.unlockedAt || Date.now(),
      globalCoverPath: n,
      characterCovers: { [s]: n },
      isNsfwSnapshot: d,
      images: []
    }, w.data.slots[a] = o;
  }
  if (o.images.some((b) => b.path === n))
    return { added: !1, isNewSlot: !1, slotKey: a, title: o.originalTitle, character: s, path: n };
  const u = {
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
  return o.images.push(u), o.images.sort((b, y) => b.unlockedAt - y.unlockedAt), u.unlockedAt > 0 && (o.firstUnlockedAt = o.firstUnlockedAt ? Math.min(o.firstUnlockedAt, u.unlockedAt) : u.unlockedAt, o.lastUnlockedAt = Math.max(o.lastUnlockedAt, u.unlockedAt)), o.globalCoverPath || (o.globalCoverPath = n), o.characterCovers[s] || (o.characterCovers[s] = n), d && (o.isNsfwSnapshot = !0), t.persist !== !1 && tn(), t.notifyToast && w.prefs.showUnlockToast && Kd({
    presetId: a,
    title: o.originalTitle,
    character: s,
    path: n,
    isNewSlot: r,
    isNsfw: en(u, o, l ?? null)
  }), { added: !0, isNewSlot: r, slotKey: a, title: o.originalTitle, character: s, path: n };
}
function Kd(e) {
  Xt && clearTimeout(Xt), w.toast = { ...e, id: ++zd }, Xt = setTimeout(() => {
    w.toast = null, Xt = null;
  }, 5200);
}
function Ha() {
  Xt && clearTimeout(Xt), Xt = null, w.toast = null;
}
function qd(e, t) {
  const n = w.data.slots[e], a = rt(t);
  return !n || !n.images.some((s) => s.path === a) ? !1 : (n.globalCoverPath = a, tn(), !0);
}
function Gd(e, t, n) {
  const a = w.data.slots[e], s = rt(n);
  return !a || !t.trim() || !a.images.some((i) => i.path === s && i.character === t) ? !1 : (a.characterCovers[t] = s, tn(), !0);
}
function Wd(e, t, n) {
  const a = w.data.slots[e], s = rt(t), i = a?.images.find((o) => o.path === s);
  return i ? (n === void 0 ? delete i.manualNsfw : i.manualNsfw = n, tn(), !0) : !1;
}
function Xd(e, t) {
  const n = w.data.slots[e], a = rt(t);
  if (!n) return !1;
  const s = n.images.findIndex((o) => o.path === a);
  if (s < 0) return !1;
  const i = n.images[s];
  if (n.images.splice(s, 1), n.images.length === 0)
    return delete w.data.slots[e], tn(), !0;
  if (n.globalCoverPath === a && (n.globalCoverPath = n.images[n.images.length - 1].path), n.characterCovers[i.character] === a) {
    const o = [...n.images].reverse().find((r) => r.character === i.character);
    o ? n.characterCovers[i.character] = o.path : delete n.characterCovers[i.character];
  }
  return n.firstUnlockedAt = n.images[0].unlockedAt, n.lastUnlockedAt = n.images[n.images.length - 1].unlockedAt, tn(), !0;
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
function xi(e, t) {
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
function yi(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Map();
  for (const n of e.images)
    t.set(n.character, (t.get(n.character) ?? 0) + 1);
  return [...t.entries()].map(([n, a]) => ({ name: n, count: a })).sort((n, a) => a.count - n.count || n.name.localeCompare(a.name, "zh-Hans-CN"));
}
function ki(e, t, n, a = !1) {
  const s = e?.presets ?? [], i = /* @__PURE__ */ new Map();
  for (const l of s) i.set(l.id, l);
  const o = [], r = /* @__PURE__ */ new Set();
  for (const l of s) {
    r.add(l.id);
    const d = t.slots[l.id] ?? null, u = d ? n ? d.images.filter((S) => S.character === n) : d.images : [], b = u.length > 0;
    if (n && !b && !a) continue;
    const y = d ? xi(d, n) : null, M = d ? d.originalTitle : l.name, E = d && d.originalTitle !== l.name ? l.name : null;
    o.push({
      presetId: l.id,
      displayTitle: M,
      currentLibraryTitle: E,
      categoryId: l.category,
      categoryLabel: l.categoryLabel,
      unlocked: b,
      archived: !1,
      coverPath: y?.path ?? null,
      visibleImages: u,
      allImages: d?.images ?? [],
      triggeredCharacters: yi(d),
      isNsfw: hi(y, d, l),
      libraryPrompt: l.prompt,
      firstUnlockedAt: b ? n ? u[0].unlockedAt : d.firstUnlockedAt : null,
      lastUnlockedAt: b ? n ? u[u.length - 1].unlockedAt : d.lastUnlockedAt : null
    });
  }
  for (const l of Object.values(t.slots)) {
    if (r.has(l.presetId)) continue;
    const d = n ? l.images.filter((b) => b.character === n) : l.images;
    if (!d.length) continue;
    const u = xi(l, n);
    o.push({
      presetId: l.presetId,
      displayTitle: l.originalTitle,
      currentLibraryTitle: null,
      categoryId: "__archived__",
      categoryLabel: l.originalCategoryLabel || "典藏旧印",
      unlocked: !0,
      archived: !0,
      coverPath: u?.path ?? null,
      visibleImages: d,
      allImages: l.images,
      triggeredCharacters: yi(l),
      isNsfw: hi(u, l, null),
      libraryPrompt: "",
      firstUnlockedAt: n ? d[0].unlockedAt : l.firstUnlockedAt,
      lastUnlockedAt: n ? d[d.length - 1].unlockedAt : l.lastUnlockedAt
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
  const n = e?.presets ?? [], a = e?.categories ?? [], s = new Map(n.map((S) => [S.id, S])), i = /* @__PURE__ */ new Map();
  for (const S of a)
    i.set(S.id, { name: S.name, total: 0, unlocked: 0, isNsfw: !!S.isNsfw });
  let o = 0;
  for (const S of n) {
    const p = i.get(S.category) ?? {
      name: S.categoryLabel,
      total: 0,
      unlocked: 0,
      isNsfw: Aa(S)
    };
    p.total += 1, t.slots[S.id]?.images.length && (p.unlocked += 1, o += 1), i.set(S.category, p);
  }
  let r = 0, l = 0;
  const d = /* @__PURE__ */ new Map(), u = [];
  for (const S of Object.values(t.slots)) {
    const p = s.get(S.presetId) ?? null;
    p || (r += 1), l += S.images.length;
    for (const R of S.images) {
      const F = en(R, S, p);
      u.push({
        presetId: S.presetId,
        title: S.originalTitle,
        character: R.character,
        path: R.path,
        unlockedAt: R.unlockedAt,
        isNsfw: F
      });
      let D = d.get(R.character);
      D || (D = { slots: /* @__PURE__ */ new Set(), totalImages: 0, lastUnlockedAt: 0, coverPath: null, coverIsNsfw: !1 }, d.set(R.character, D)), D.slots.add(S.presetId), D.totalImages += 1, R.unlockedAt >= D.lastUnlockedAt && (D.lastUnlockedAt = R.unlockedAt, (!F || !D.coverPath) && (D.coverPath = R.path, D.coverIsNsfw = F));
    }
  }
  u.sort((S, p) => p.unlockedAt - S.unlockedAt);
  const b = [...i.entries()].filter(([, S]) => S.total > 0).map(([S, p]) => ({
    id: S,
    name: p.name,
    unlocked: p.unlocked,
    total: p.total,
    percent: p.total > 0 ? Math.round(p.unlocked / p.total * 1e3) / 10 : 0,
    isNsfw: p.isNsfw
  }));
  r > 0 && b.push({
    id: "__archived__",
    name: "典藏旧印（词库外）",
    unlocked: r,
    total: r,
    percent: 100,
    isNsfw: !1,
    archived: !0
  });
  const y = [...d.entries()].map(([S, p]) => ({
    name: S,
    unlockedSlots: p.slots.size,
    totalImages: p.totalImages,
    lastUnlockedAt: p.lastUnlockedAt,
    coverPath: p.coverPath,
    coverIsNsfw: p.coverIsNsfw
  })).sort((S, p) => p.unlockedSlots - S.unlockedSlots || p.totalImages - S.totalImages || S.name.localeCompare(p.name, "zh-Hans-CN")), M = n.length, E = M > 0 ? Math.round(o / M * 1e3) / 10 : 0;
  return {
    totalPresets: M,
    unlockedPresets: o,
    archivedUnlocked: r,
    totalUnlockedAll: o + r,
    totalImages: l,
    percent: E,
    characterCount: y.length,
    categories: b,
    characters: y,
    recentUnlocks: u.slice(0, 6)
  };
}
function Ss(e) {
  Qt(), cr?.(), w.activeTab = e?.tab ?? "album", w.activeCharacter = e?.character?.trim() ? e.character.trim() : null, w.focusPresetId = e?.presetId?.trim() ? e.presetId.trim() : null, w.modalOpen = !0;
}
function sn() {
  w.modalOpen = !1, w.focusPresetId = null;
}
const Qd = "st-baibai-winter-snow-bonus:ready", eu = "st-baibai-winter-snow-bonus:generated";
let bt = null, as = null, ss = null, wi = !1, Ci = !1;
function ga() {
  const e = globalThis.STBaiBaiWinterSnowBonus;
  return !e || typeof e != "object" || e.edition !== "winter-snow" || typeof e.bridgeVersion != "number" || e.bridgeVersion < 1 || typeof e.registerAlbum != "function" || typeof e.getBonusLibrary != "function" ? null : e;
}
function _i() {
  return bt;
}
function fr(e) {
  if (!e || typeof e != "object" || (Qt(), e.autoCollect === !1)) return;
  pa(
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
function is() {
  const e = bt ?? ga();
  if (!e) return 0;
  try {
    const t = e.getBonusLibrary();
    if (t && t.autoCollect === !1) return 0;
    const n = e.getCurrentChatBonusEntries();
    let a = 0;
    for (const s of n)
      pa(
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
    return a > 0 && tn(), e.notifyAlbumUpdated(), a;
  } catch (t) {
    return console.warn("[特典集邮册] 读取当前聊天存量盲盒失败", t), 0;
  }
}
function pr() {
  if (Ci) return;
  const e = nn(), t = e?.eventSource, n = e?.event_types;
  if (!t?.on || !n) return;
  Ci = !0;
  const a = () => {
    Qt(), setTimeout(() => {
      Qt(), is();
    }, 180);
  };
  n.CHAT_CHANGED && t.on(n.CHAT_CHANGED, a), n.CHARACTER_MESSAGE_RENDERED && t.on(n.CHARACTER_MESSAGE_RENDERED, () => Qt());
}
function Si(e) {
  bt !== e && (tu(), bt = e, w.bridgeConnected = !0, w.bridgeVersion = e.pluginVersion || "", w.library = e.getBonusLibrary(), Qt(), ss = e.subscribeLibraryChange((t) => {
    w.library = t, e.notifyAlbumUpdated();
  }), as = e.registerAlbum({
    id: "st-bonus-stamp-album",
    name: "特典集邮册",
    version: "0.0.1",
    open: (t) => Ss(t),
    onBonusGenerated: fr,
    getBadgeSummary: () => Jd(w.library, w.data)
  }), dr(() => {
    bt?.notifyAlbumUpdated();
  }), ur(() => {
    const t = bt ?? ga();
    t && (w.library = t.getBonusLibrary(), is());
  }), pr(), is());
}
function tu() {
  as?.(), as = null, ss?.(), ss = null, bt = null, w.bridgeConnected = !1, w.bridgeVersion = "", dr(null), ur(null);
}
function Ti() {
  if (wi) return;
  wi = !0, Qt(), pr();
  const e = ga();
  e && Si(e), typeof window < "u" && (window.addEventListener(Qd, () => {
    const t = ga();
    t && Si(t);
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
}, du = { class: "bsa-detail-head-actions" }, uu = { class: "bsa-detail-body bsa-scroll" }, fu = {
  key: 0,
  class: "bsa-detail-front"
}, pu = ["src", "alt", "title"], gu = {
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
}, Qu = { class: "bsa-locked-emblem" }, ef = { class: "bsa-locked-desc" }, tf = {
  key: 0,
  class: "bsa-locked-preview"
}, nf = {
  key: 0,
  class: "bsa-detail-footnav"
}, af = ["disabled"], sf = { class: "bsa-slot-nav-hint" }, of = ["disabled"], rf = { class: "bsa-lightbox-top" }, lf = { class: "bsa-lightbox-cap" }, cf = { class: "bsa-lightbox-actions" }, df = ["src", "alt"], uf = /* @__PURE__ */ Dn({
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
    const n = e, a = t, s = /* @__PURE__ */ Q(!1), i = /* @__PURE__ */ Q(""), o = /* @__PURE__ */ Q(!1), r = /* @__PURE__ */ Q(!1), l = /* @__PURE__ */ Q(!1), d = /* @__PURE__ */ Q(!1), u = /* @__PURE__ */ Q(!1), b = /* @__PURE__ */ Q(!1), y = Z(() => n.item ? n.item.visibleImages.length ? n.item.visibleImages : n.item.allImages : []);
    Ve(
      () => [n.item?.presetId, n.activeCharacter],
      () => {
        s.value = !1, o.value = !1, r.value = !1, d.value = !1, l.value = !1, u.value = !1, b.value = !1, n.item ? i.value = n.item.coverPath || y.value[y.value.length - 1]?.path || "" : i.value = "";
      },
      { immediate: !0 }
    );
    function M() {
      K.value || r.value || !p.value || (b.value = !1, u.value = !0);
    }
    function E() {
      u.value = !1, b.value = !1;
    }
    const S = Z(() => {
      if (!y.value.length) return -1;
      const q = y.value.findIndex((P) => P.path === i.value);
      return q >= 0 ? q : y.value.length - 1;
    }), p = Z(() => S.value < 0 ? null : y.value[S.value] ?? null);
    function R(q) {
      if (y.value.length <= 1) return;
      const P = (S.value + q + y.value.length) % y.value.length;
      N(y.value[P].path);
    }
    let F = 0, D = 0;
    function te(q) {
      q.touches.length === 1 && (F = q.touches[0].clientX, D = q.touches[0].clientY);
    }
    function oe(q) {
      if (q.changedTouches.length !== 1 || y.value.length <= 1) return;
      const P = q.changedTouches[0].clientX - F, Y = q.changedTouches[0].clientY - D;
      Math.abs(P) > 42 && Math.abs(P) > Math.abs(Y) * 1.35 && R(P < 0 ? 1 : -1);
    }
    const V = Z(() => n.item ? w.data.slots[n.item.presetId] ?? null : null), ee = Z(
      () => n.item ? w.library?.presets.find((q) => q.id === n.item.presetId) ?? null : null
    ), H = Z(() => p.value ? en(p.value, V.value, ee.value) : !!n.item?.isNsfw), K = Z(() => w.prefs.privacyMask && H.value && !o.value), ne = Z(() => !V.value || !p.value ? !1 : V.value.globalCoverPath === p.value.path), ae = Z(() => !n.activeCharacter || !V.value || !p.value ? !1 : V.value.characterCovers[n.activeCharacter] === p.value.path);
    function N(q) {
      i.value = q, r.value = !1, d.value = !1;
    }
    function de(q) {
      !n.item || !p.value || (q === "character" && n.activeCharacter ? Gd(n.item.presetId, n.activeCharacter, p.value.path) && toastr?.success?.(`已设为「${n.activeCharacter}」专属册封面`, "特典集邮册") : qd(n.item.presetId, p.value.path) && toastr?.success?.("已设为总图鉴封面", "特典集邮册"));
    }
    function xe() {
      if (!n.item || !p.value) return;
      const q = !H.value;
      Wd(n.item.presetId, p.value.path, q), o.value = !q, toastr?.info?.(q ? "已为这张特典开启私密遮罩" : "已取消这张特典的私密遮罩", "特典集邮册");
    }
    function Ne() {
      if (!n.item || !p.value) return;
      if (!d.value) {
        d.value = !0;
        return;
      }
      const q = n.item.presetId, P = p.value.path;
      Xd(q, P), d.value = !1;
      const Y = w.data.slots[q]?.images ?? [];
      Y.length ? i.value = Y[Y.length - 1].path : a("close"), toastr?.info?.("已从集邮册移出该条记录（不删原图文件）", "特典集邮册");
    }
    async function se() {
      const q = p.value?.prompt || n.item?.libraryPrompt || "";
      if (q)
        try {
          await navigator.clipboard.writeText(q), l.value = !0, setTimeout(() => {
            l.value = !1;
          }, 1800);
        } catch {
          toastr?.warning?.("复制失败，请手动选中复制", "特典集邮册");
        }
    }
    function re() {
      if (!n.item) return;
      nu(n.item.presetId) ? (a("drawn"), a("close")) : toastr?.warning?.("请先进入一个角色聊天，再从集邮册补抽这一款盲盒", "特典集邮册");
    }
    function ue(q) {
      if (!q) return "未知时间";
      const P = new Date(q), Y = (be) => String(be).padStart(2, "0");
      return `${P.getFullYear()}-${Y(P.getMonth() + 1)}-${Y(P.getDate())} ${Y(P.getHours())}:${Y(P.getMinutes())}`;
    }
    return (q, P) => e.item ? (T(), I("div", {
      key: 0,
      class: "bsa-detail-mask",
      onClick: P[10] || (P[10] = Nt((Y) => a("close"), ["self"]))
    }, [
      c("div", {
        class: J(["bsa-detail-sheet", `bsa-theme--${e.theme}`]),
        role: "dialog",
        "aria-modal": "true"
      }, [
        c("header", au, [
          c("div", su, [
            c("div", iu, [
              c("h3", ou, O(!e.item.unlocked && K.value ? "私密限定 · 未解锁" : e.item.displayTitle), 1),
              c("span", ru, O(e.item.categoryLabel), 1),
              e.item.archived ? (T(), I("span", lu, "典藏绝版")) : W("", !0)
            ]),
            e.item.currentLibraryTitle ? (T(), I("p", cu, " 原解锁名已保留 · 当前词库名：" + O(e.item.currentLibraryTitle), 1)) : W("", !0)
          ]),
          c("div", du, [
            e.item.unlocked ? (T(), I("button", {
              key: 0,
              type: "button",
              class: J(["bsa-action-pill", { "is-active": s.value }]),
              onClick: P[0] || (P[0] = (Y) => s.value = !s.value)
            }, [
              j(X, {
                name: "flip",
                size: 14
              }),
              c("span", null, O(s.value ? "看正面画片" : "翻看邮票背面"), 1)
            ], 2)) : W("", !0),
            c("button", {
              type: "button",
              class: "bsa-close-circle",
              title: "关闭",
              onClick: P[1] || (P[1] = (Y) => a("close"))
            }, [
              j(X, {
                name: "close",
                size: 16
              })
            ])
          ])
        ]),
        c("div", uu, [
          e.item.unlocked && p.value ? (T(), I(le, { key: 0 }, [
            s.value ? (T(), I("div", Au, [
              c("div", Mu, [
                c("div", Ou, [
                  P[15] || (P[15] = c("span", { class: "bsa-postcard-kicker" }, "POSTCARD ARCHIVE · 特典档案卡", -1)),
                  c("span", $u, O(ue(p.value.unlockedAt)), 1)
                ]),
                c("div", Lu, [
                  c("div", Pu, [
                    P[16] || (P[16] = c("span", { class: "bsa-k" }, "保留原名", -1)),
                    c("span", zu, O(e.item.displayTitle), 1)
                  ]),
                  e.item.currentLibraryTitle ? (T(), I("div", Nu, [
                    P[17] || (P[17] = c("span", { class: "bsa-k" }, "现词库名", -1)),
                    c("span", Bu, O(e.item.currentLibraryTitle), 1)
                  ])) : W("", !0),
                  c("div", ju, [
                    P[18] || (P[18] = c("span", { class: "bsa-k" }, "归属角色", -1)),
                    c("span", Du, O(p.value.character), 1)
                  ]),
                  p.value.cast.length ? (T(), I("div", Ru, [
                    P[19] || (P[19] = c("span", { class: "bsa-k" }, "画面参演", -1)),
                    c("span", Fu, O(p.value.cast.join(" · ")), 1)
                  ])) : W("", !0),
                  c("div", Uu, [
                    P[20] || (P[20] = c("span", { class: "bsa-k" }, "解锁进度", -1)),
                    c("span", Vu, "共 " + O(e.item.allImages.length) + " 张 · 涉及 " + O(e.item.triggeredCharacters.length) + " 位角色", 1)
                  ]),
                  p.value.seed !== null ? (T(), I("div", Hu, [
                    P[21] || (P[21] = c("span", { class: "bsa-k" }, "生成种子", -1)),
                    c("span", Ku, O(p.value.seed), 1)
                  ])) : W("", !0),
                  c("div", qu, [
                    P[22] || (P[22] = c("span", { class: "bsa-k" }, "图片链路", -1)),
                    c("span", Gu, O(p.value.path), 1)
                  ])
                ]),
                p.value.note ? (T(), I("div", Wu, [
                  P[23] || (P[23] = c("span", { class: "bsa-k" }, "特典题记", -1)),
                  c("p", null, "「" + O(p.value.note) + "」", 1)
                ])) : W("", !0),
                p.value.prompt ? (T(), I("div", Xu, [
                  c("div", Yu, [
                    P[24] || (P[24] = c("span", { class: "bsa-k" }, "生图提示词", -1)),
                    c("button", {
                      type: "button",
                      class: "bsa-copy-btn",
                      onClick: se
                    }, [
                      j(X, {
                        name: l.value ? "check" : "copy",
                        size: 12
                      }, null, 8, ["name"]),
                      c("span", null, O(l.value ? "已复制" : "复制"), 1)
                    ])
                  ]),
                  c("pre", Ju, O(K.value ? "（私密遮罩开启中，请先在正面掀开查看）" : p.value.prompt), 1)
                ])) : W("", !0)
              ])
            ])) : (T(), I("div", fu, [
              c("div", {
                class: "bsa-detail-stage",
                onTouchstartPassive: te,
                onTouchendPassive: oe
              }, [
                r.value ? (T(), I("div", gu, [
                  j(X, {
                    name: "image",
                    size: 36
                  }),
                  P[11] || (P[11] = c("p", null, "原图路径已失效（可能已在图库删除或更换了设备）", -1)),
                  c("small", null, O(p.value.path), 1)
                ])) : (T(), I("img", {
                  key: 0,
                  class: J(["bsa-detail-img", { "is-blurred": K.value, "is-clickable": !K.value }]),
                  src: B(at)(p.value.path),
                  alt: e.item.displayTitle,
                  title: K.value ? "" : "点击放大查看原图",
                  onClick: M,
                  onError: P[2] || (P[2] = (Y) => r.value = !0)
                }, null, 42, pu)),
                K.value && !r.value ? (T(), I("div", hu, [
                  c("div", bu, [
                    j(X, {
                      name: "lock",
                      size: 22
                    })
                  ]),
                  P[13] || (P[13] = c("p", null, "已启用私密遮罩保护", -1)),
                  c("button", {
                    type: "button",
                    class: "bsa-veil-open-btn",
                    onClick: P[3] || (P[3] = (Y) => o.value = !0)
                  }, [
                    j(X, {
                      name: "eye",
                      size: 14
                    }),
                    P[12] || (P[12] = Pe(" 临时掀开查看 ", -1))
                  ])
                ])) : W("", !0)
              ], 32),
              p.value.note && !K.value ? (T(), I("blockquote", mu, " 「" + O(p.value.note) + "」 ", 1)) : W("", !0),
              c("div", vu, [
                e.activeCharacter ? (T(), I("button", {
                  key: 0,
                  type: "button",
                  class: J(["bsa-tool-btn", { "is-current": ae.value }]),
                  onClick: P[4] || (P[4] = (Y) => de("character"))
                }, [
                  j(X, {
                    name: "crown",
                    size: 14
                  }),
                  c("span", null, O(ae.value ? "当前角色册封面" : `设为「${e.activeCharacter}」封面`), 1)
                ], 2)) : W("", !0),
                c("button", {
                  type: "button",
                  class: J(["bsa-tool-btn", { "is-current": ne.value }]),
                  onClick: P[5] || (P[5] = (Y) => de("global"))
                }, [
                  j(X, {
                    name: "crown",
                    size: 14
                  }),
                  c("span", null, O(ne.value ? "当前总图鉴封面" : "设为总图鉴封面"), 1)
                ], 2),
                c("button", {
                  type: "button",
                  class: "bsa-tool-btn",
                  onClick: xe
                }, [
                  j(X, {
                    name: H.value ? "unlock" : "lock",
                    size: 14
                  }, null, 8, ["name"]),
                  c("span", null, O(H.value ? "取消私密遮罩" : "标记私密遮罩"), 1)
                ]),
                c("button", {
                  type: "button",
                  class: "bsa-tool-btn bsa-tool-btn--danger",
                  onClick: Ne
                }, [
                  j(X, {
                    name: "trash",
                    size: 14
                  }),
                  c("span", null, O(d.value ? "再点确认移出" : "移出记录"), 1)
                ])
              ]),
              y.value.length > 1 ? (T(), I("div", xu, [
                c("div", yu, " 同款已收录 " + O(y.value.length) + " 张（点选预览或更换封面） ", 1),
                c("div", ku, [
                  (T(!0), I(le, null, $e(y.value, (Y, be) => (T(), I("button", {
                    key: Y.path,
                    type: "button",
                    class: J(["bsa-strip-thumb", { "is-selected": Y.path === p.value.path }]),
                    onClick: (He) => N(Y.path)
                  }, [
                    c("img", {
                      src: B(at)(Y.path),
                      alt: `第 ${be + 1} 张`,
                      class: J({
                        "is-blurred": B(w).prefs.privacyMask && B(en)(Y, V.value, ee.value)
                      }),
                      loading: "lazy"
                    }, null, 10, Cu),
                    c("span", _u, O(Y.character), 1)
                  ], 10, wu))), 128))
                ])
              ])) : W("", !0),
              e.item.triggeredCharacters.length ? (T(), I("div", Su, [
                c("span", Tu, [
                  j(X, {
                    name: "users",
                    size: 13
                  }),
                  P[14] || (P[14] = Pe(" 触发过此特典的角色： ", -1))
                ]),
                c("div", Iu, [
                  (T(!0), I(le, null, $e(e.item.triggeredCharacters, (Y) => (T(), I("button", {
                    key: Y.name,
                    type: "button",
                    class: J(["bsa-char-chip", { "is-active": Y.name === e.activeCharacter }]),
                    onClick: (be) => {
                      a("select-character", Y.name), a("close");
                    }
                  }, [
                    c("span", null, O(Y.name), 1),
                    c("small", null, "×" + O(Y.count), 1)
                  ], 10, Eu))), 128))
                ])
              ])) : W("", !0)
            ]))
          ], 64)) : (T(), I("div", Zu, [
            c("div", Qu, [
              j(X, {
                name: K.value ? "lock" : "gift",
                size: 36
              }, null, 8, ["name"])
            ]),
            c("h4", null, O(K.value ? "私密限定 · 尚未解锁" : e.item.displayTitle), 1),
            c("p", ef, " 分类：" + O(e.item.categoryLabel) + " · 尚未在任何聊天中收集到这款特典盲盒。 ", 1),
            e.item.libraryPrompt && !K.value ? (T(), I("div", tf, [
              P[25] || (P[25] = c("span", { class: "bsa-k" }, "盲盒风格指引", -1)),
              c("p", null, O(e.item.libraryPrompt), 1)
            ])) : W("", !0),
            B(w).bridgeConnected ? (T(), I("button", {
              key: 1,
              type: "button",
              class: "bsa-draw-cta",
              onClick: re
            }, [
              j(X, {
                name: "sparkles",
                size: 15
              }),
              P[26] || (P[26] = c("span", null, "去当前楼层补抽这一款", -1))
            ])) : W("", !0)
          ]))
        ]),
        e.hasPrevSlot || e.hasNextSlot ? (T(), I("footer", nf, [
          c("button", {
            type: "button",
            class: "bsa-slot-nav-btn",
            disabled: !e.hasPrevSlot,
            onClick: P[6] || (P[6] = (Y) => a("prev-slot"))
          }, [
            j(X, {
              name: "chevron-left",
              size: 15
            }),
            P[27] || (P[27] = c("span", null, "上一款特典", -1))
          ], 8, af),
          c("span", sf, O(y.value.length > 1 ? `同款 ${S.value + 1}/${y.value.length} · 点击图片放大` : "点击图片可放大查看"), 1),
          c("button", {
            type: "button",
            class: "bsa-slot-nav-btn",
            disabled: !e.hasNextSlot,
            onClick: P[7] || (P[7] = (Y) => a("next-slot"))
          }, [
            P[28] || (P[28] = c("span", null, "下一款特典", -1)),
            j(X, {
              name: "chevron-right",
              size: 15
            })
          ], 8, of)
        ])) : W("", !0)
      ], 2),
      u.value && p.value && !K.value ? (T(), I("div", {
        key: 0,
        class: "bsa-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "放大查看原图",
        onClick: Nt(E, ["self"])
      }, [
        c("div", rf, [
          c("span", lf, [
            Pe(O(e.item.displayTitle) + " ", 1),
            y.value.length > 1 ? (T(), I(le, { key: 0 }, [
              Pe(" · " + O(S.value + 1) + "/" + O(y.value.length), 1)
            ], 64)) : W("", !0)
          ]),
          c("div", cf, [
            c("button", {
              type: "button",
              class: "bsa-lightbox-btn",
              onClick: P[8] || (P[8] = (Y) => b.value = !b.value)
            }, [
              j(X, {
                name: b.value ? "minimize" : "maximize",
                size: 15
              }, null, 8, ["name"]),
              c("span", null, O(b.value ? "适应屏幕" : "放大原图"), 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-lightbox-close",
              title: "关闭灯箱",
              onClick: E
            }, [
              j(X, {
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
            src: B(at)(p.value.path),
            alt: e.item.displayTitle,
            class: J(["bsa-lightbox-img", { "is-zoomed": b.value }]),
            onClick: P[9] || (P[9] = Nt((Y) => b.value = !b.value, ["stop"]))
          }, null, 10, df)
        ])
      ])) : W("", !0)
    ])) : W("", !0);
  }
}), ff = /* @__PURE__ */ Fn(uf, [["__scopeId", "data-v-2fcf16d9"]]);
function Ii(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function pf(e) {
  const t = `帷幕尚未拉起之前，所有值得私藏的瞬间都该被妥善装裱、缄于火漆之下。从初遇的那场晚风算起，我们已在这座私人沙龙里共度了 ${e.companionDays} 天——这册编号档案从不对外展陈，只留待漫长的冬夜里，在壁炉与烛影间重温那些令心跳失衡的华美幕间。`, n = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(n).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${Ii(e.bookTitle)} — 欧式巴洛克金雕典藏本</title>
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
        <span class="brand-label">${Ii(e.bookTitle)} · BAROQUE FOLIO</span>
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
function Ei(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function gf(e) {
  const t = `初遇至今，寒来暑往，已相伴 ${e.companionDays} 日。拾取散落于日常与梦境间的几幅光影，宣纸线装成册，留待岁月长存。`, n = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(n).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${Ei(e.bookTitle)} — 中式线装宣纸诗画集</title>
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
      <h1>${Ei(e.bookTitle)}</h1>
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
function Ai(e) {
  return String(e || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function hf(e) {
  const t = `把每一次心跳加速与灯火明灭，都压制成高反差银盐与冷光波段。这不是规整的纪念相册，而是一册持续显影的当代特刊——记录从初次对话至今共 ${e.companionDays} 天，所有未被时间稀释的锋芒与偏爱。`, n = {
    ...e,
    preface: e.preface.trim() || t
  }, a = JSON.stringify(n).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>${Ai(e.bookTitle)} — 先锋前卫现代艺术志</title>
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
        <span class="hud-title">${Ai(e.bookTitle)} // AVANT-GARDE</span>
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
function os(e) {
  if (!e) return "";
  const t = new Date(e);
  return `${t.getFullYear()}.${String(t.getMonth() + 1).padStart(2, "0")}.${String(t.getDate()).padStart(2, "0")}`;
}
function bf(e, t = Date.now()) {
  const n = e.filter((M) => typeof M == "number" && Number.isFinite(M) && M > 9466848e5), a = n.length ? Math.min(...n) : t, s = Math.min(a, t), i = os(s), o = os(t), r = `${i} ～ ${o}`, l = new Date(s), d = new Date(t), u = Date.UTC(l.getFullYear(), l.getMonth(), l.getDate()), b = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()), y = Math.max(1, Math.floor((b - u) / 864e5) + 1);
  return { firstDateStr: i, todayDateStr: o, dateRangeStr: r, companionDays: y };
}
async function Mi(e) {
  const t = at(e);
  if (!t) return null;
  try {
    const n = await new Promise((d) => {
      const u = new Image();
      u.crossOrigin = "anonymous", u.onload = () => d(u), u.onerror = () => d(null), u.src = t;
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
function mf(e) {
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
  return e.style === "celestial" ? gf(n) : e.style === "cinema" ? hf(n) : pf(n);
}
function vf(e, t, n = Date.now()) {
  const s = typeof e == "number" && Number.isFinite(e) && e > 9466848e5 ? [e] : t;
  return bf(s, n);
}
async function xf(e) {
  if (!e.entries.length) return !1;
  const t = e.entries.length + 1;
  let n = 0;
  e.onProgress?.(0, t);
  const a = await Mi(e.coverPath || e.entries[0].path) ?? "";
  n += 1, e.onProgress?.(n, t);
  const s = [];
  for (let d = 0; d < e.entries.length; d++) {
    const u = e.entries[d], b = await Mi(u.path);
    n += 1, e.onProgress?.(n, t), b && s.push({
      index: s.length + 1,
      title: u.title,
      categoryLabel: u.categoryLabel,
      note: u.note,
      cast: u.cast.join(" · "),
      date: os(u.unlockedAt),
      dataUrl: b
    });
  }
  if (!s.length) return !1;
  const i = vf(
    e.startTimestamp,
    e.entries.map((d) => d.unlockedAt)
  ), o = mf({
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
    const d = document.createElement("a");
    d.href = l;
    const u = e.character.replace(/[\\/:*?"<>|]/g, "_");
    d.download = `${u}_盲盒特典画集_${i.todayDateStr.replace(/\./g, "")}.html`, document.body.appendChild(d), d.click(), d.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(l), 1800);
  }
  return !0;
}
const gr = {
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
function yf(e, t, n, a) {
  const s = gr[e], i = (a || "").trim(), o = i ? `${s.styleEn} · ${i}` : `${s.styleEn} · ${s.styleZh}`, d = `集邮档案 · ${(n || "").trim() || (t || "全局特典图鉴")}`;
  return { kickerLine: o, mainTitleLine: d };
}
function kf(e) {
  return new Promise((t) => {
    const n = new Image();
    n.crossOrigin = "anonymous", n.onload = () => t(n), n.onerror = () => t(null), n.src = e;
  });
}
function Wn(e, t, n, a, s, i) {
  e.beginPath(), e.moveTo(t + i, n), e.arcTo(t + a, n, t + a, n + s, i), e.arcTo(t + a, n + s, t, n + s, i), e.arcTo(t, n + s, t, n, i), e.arcTo(t, n, t + a, n, i), e.closePath();
}
function wf(e, t, n, a, s, i) {
  const o = t.width / t.height, r = s / i;
  let l = 0, d = 0, u = t.width, b = t.height;
  o > r ? (u = t.height * r, l = (t.width - u) / 2) : (b = t.width / r, d = (t.height - b) / 2), e.drawImage(t, l, d, u, b, n, a, s, i);
}
async function hr(e, t = 1) {
  const n = e.slotCount === 12 ? 4 : 3, a = e.slotCount === 6 ? 2 : 3, s = n === 4 ? 2240 : 1800, i = 80, o = 148, r = s - o * 2, l = n === 4 ? 32 : 40, d = 36, u = Math.floor((r - l * (n - 1)) / n), b = Math.round(u * 1.38), y = 768, M = y + a * b + (a - 1) * d + 210, E = gr[e.theme], S = document.createElement("canvas");
  S.width = Math.round(s * t), S.height = Math.round(M * t);
  const p = S.getContext("2d");
  if (!p) return null;
  p.imageSmoothingEnabled = !0, p.imageSmoothingQuality = "high", p.scale(t, t);
  const R = p.createLinearGradient(0, 0, s, M);
  if (R.addColorStop(0, E.bgTop), R.addColorStop(1, E.bgBottom), p.fillStyle = R, p.fillRect(0, 0, s, M), p.strokeStyle = E.frame, p.lineWidth = 3, p.strokeRect(36, 36, s - 72, M - 72), p.globalAlpha = 0.45, p.strokeRect(52, 52, s - 104, M - 104), p.globalAlpha = 1, Wn(p, i, i, s - i * 2, M - i * 2, 26), p.fillStyle = E.paper, p.fill(), e.theme === "star-journal") {
    const fe = p.createRadialGradient(280, 220, 40, 280, 220, 680);
    fe.addColorStop(0, "rgba(156, 182, 245, 0.25)"), fe.addColorStop(1, "rgba(156, 182, 245, 0)"), p.fillStyle = fe, p.fillRect(i, i, s - i * 2, M - i * 2);
    const Ae = p.createRadialGradient(s - 280, M - 300, 40, s - 280, M - 300, 740);
    Ae.addColorStop(0, "rgba(208, 172, 224, 0.22)"), Ae.addColorStop(1, "rgba(208, 172, 224, 0)"), p.fillStyle = Ae, p.fillRect(i, i, s - i * 2, M - i * 2);
  }
  const { kickerLine: F, mainTitleLine: D } = yf(
    e.theme,
    e.character,
    e.customTitle,
    e.customSubtitle
  ), te = /* @__PURE__ */ new Date(), oe = `${te.getFullYear()}.${String(te.getMonth() + 1).padStart(2, "0")}.${String(te.getDate()).padStart(2, "0")}`;
  p.fillStyle = E.accent, p.font = '600 32px "Cormorant Garamond", "Noto Serif SC", serif', p.fillText(F.slice(0, 46), o, 178), p.fillStyle = E.ink, p.font = '700 66px "Noto Serif SC", "Songti SC", serif', p.fillText(D.slice(0, 24), o, 268), p.fillStyle = E.muted, p.font = '500 30px "Cormorant Garamond", "Noto Serif SC", serif', p.fillText(`RECORDED ON ${oe}`, o, 326), p.strokeStyle = E.barTrack, p.lineWidth = 2.5, p.beginPath(), p.moveTo(o, 362), p.lineTo(s - o, 362), p.stroke();
  const V = e.stats.categories.filter((fe) => !fe.archived && fe.unlocked > 0).length, ee = e.stats.categories.filter((fe) => !fe.archived).length, H = e.stats.totalPresets || 1, K = e.character ? e.characterUnlockedSlots ?? e.pickedItems.length : e.stats.unlockedPresets, ne = Math.min(100, Math.round(K / H * 1e3) / 10), ae = o + 152, N = 530, de = 114;
  p.lineWidth = 20, p.strokeStyle = E.barTrack, p.beginPath(), p.arc(ae, N, de, 0, Math.PI * 2), p.stroke(), p.strokeStyle = E.accent, p.lineCap = "round", p.beginPath(), p.arc(ae, N, de, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ne / 100), p.stroke(), p.fillStyle = E.ink, p.textAlign = "center", p.font = '700 50px "Cormorant Garamond", serif', p.fillText(`${ne}%`, ae, N + 12), p.fillStyle = E.muted, p.font = '500 24px "PingFang SC", sans-serif', p.fillText(e.character ? "角色占比" : "全图鉴进度", ae, N + 48), p.textAlign = "left";
  const xe = e.character ? [
    { label: "已解锁特典款式", val: `${e.characterUnlockedSlots ?? 0} 款` },
    { label: "该角色收录画片", val: `${e.characterTotalImages ?? 0} 张` },
    { label: "本机盲盒词库池", val: `${e.stats.totalPresets} 款` },
    { label: "本次甄选展示", val: `${Math.min(e.slotCount, e.pickedItems.length)} / ${e.slotCount} 幅` }
  ] : [
    { label: "全图鉴已解锁", val: `${e.stats.unlockedPresets} / ${e.stats.totalPresets}` },
    { label: "累计收录画片", val: `${e.stats.totalImages} 张` },
    { label: "参与解锁角色", val: `${e.stats.characterCount} 位` },
    { label: "已点亮分类", val: `${V} / ${ee}` }
  ], Ne = o + 340, se = s - o - Ne, re = 28, ue = Math.floor((se - re) / 2), q = 112;
  xe.forEach((fe, Ae) => {
    const Be = Ae % 2, _e = Math.floor(Ae / 2), Se = Ne + Be * (ue + re), we = 414 + _e * (q + 24);
    Wn(p, Se, we, ue, q, 16), p.fillStyle = E.cardBg, p.fill(), p.strokeStyle = E.barTrack, p.lineWidth = 2, p.stroke(), p.fillStyle = E.muted, p.font = '500 24px "PingFang SC", sans-serif', p.fillText(fe.label, Se + 26, we + 42), p.fillStyle = E.ink, p.font = '700 40px "Noto Serif SC", serif', p.fillText(fe.val, Se + 26, we + 90);
  }), p.fillStyle = E.ink, p.font = '700 36px "Noto Serif SC", serif', p.fillText(`甄选特典邮票墙 · ${n}×${a}（${e.slotCount} 幅）`, o, 728);
  const P = e.pickedItems.filter((fe) => !(e.privacyMask && fe.isNsfw)).slice(0, e.slotCount), Y = await Promise.all(P.map((fe) => kf(at(fe.path)))), be = 16, He = 104;
  for (let fe = 0; fe < e.slotCount; fe++) {
    const Ae = fe % n, Be = Math.floor(fe / n), _e = o + Ae * (u + l), Se = y + Be * (b + d);
    Wn(p, _e, Se, u, b, 14), p.fillStyle = E.cardBg, p.fill(), p.strokeStyle = E.barTrack, p.lineWidth = 2, p.stroke();
    const we = P[fe], et = Y[fe];
    if (we && et) {
      p.save(), Wn(p, _e + be, Se + be, u - be * 2, b - He, 8), p.clip(), wf(p, et, _e + be, Se + be, u - be * 2, b - He), p.restore(), p.fillStyle = E.ink, p.font = '700 28px "Noto Serif SC", serif';
      const f = we.title.length > 11 ? `${we.title.slice(0, 11)}…` : we.title;
      p.fillText(f, _e + be + 4, Se + b - 46), p.fillStyle = E.muted, p.font = '500 21px "PingFang SC", sans-serif', p.fillText(we.character, _e + be + 4, Se + b - 16);
    } else
      p.strokeStyle = E.barTrack, p.setLineDash([10, 10]), p.strokeRect(_e + 24, Se + 24, u - 48, b - He - 16), p.setLineDash([]), p.fillStyle = E.muted, p.textAlign = "center", p.font = '500 26px "Noto Serif SC", serif', p.fillText(we ? "图片暂不可用" : "虚位以待", _e + u / 2, Se + b / 2 - 18), p.textAlign = "left";
  }
  return p.fillStyle = E.muted, p.font = '500 28px "Cormorant Garamond", "Noto Serif SC", serif', p.fillText(`BONUS STAMP ALBUM · ${oe}`, o, M - 118), S;
}
async function Cf(e) {
  const t = await hr(e, 1);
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
const _f = { class: "bsa-stats bsa-scroll" }, Sf = { class: "bsa-stats-hero" }, Tf = { class: "bsa-stats-ring-wrap" }, If = {
  class: "bsa-stats-ring",
  viewBox: "0 0 132 132",
  "aria-hidden": "true"
}, Ef = ["stroke-dasharray", "stroke-dashoffset"], Af = { class: "bsa-ring-center" }, Mf = { class: "bsa-ring-pct" }, Of = { class: "bsa-stats-kpis" }, $f = { class: "bsa-kpi" }, Lf = { class: "bsa-kpi-val" }, Pf = { class: "bsa-kpi" }, zf = { class: "bsa-kpi-val" }, Nf = { class: "bsa-kpi" }, Bf = { class: "bsa-kpi-val" }, jf = { class: "bsa-kpi" }, Df = { class: "bsa-kpi-val" }, Rf = { class: "bsa-stats-panel bsa-studio-panel" }, Ff = { class: "bsa-studio-head" }, Uf = { class: "bsa-panel-title" }, Vf = { class: "bsa-studio-grid" }, Hf = { class: "bsa-preview-stage" }, Kf = { class: "bsa-preview-frame" }, qf = ["src"], Gf = {
  key: 1,
  class: "bsa-preview-placeholder"
}, Wf = {
  key: 2,
  class: "bsa-preview-loading"
}, Xf = { class: "bsa-studio-controls" }, Yf = { class: "bsa-form-row" }, Jf = ["value"], Zf = { class: "bsa-form-row" }, Qf = { class: "bsa-chip-row" }, ep = { class: "bsa-form-row" }, tp = { class: "bsa-chip-row" }, np = { class: "bsa-form-row" }, ap = { class: "bsa-dual-inputs" }, sp = { class: "bsa-studio-actions" }, ip = ["disabled"], op = {
  key: 0,
  class: "bsa-picker-drawer"
}, rp = { class: "bsa-picker-head" }, lp = { class: "bsa-picker-filters" }, cp = ["value"], dp = ["value"], up = {
  key: 0,
  class: "bsa-picker-grid bsa-scroll"
}, fp = ["onClick"], pp = ["src", "alt"], gp = {
  key: 0,
  class: "bsa-pick-order"
}, hp = { class: "bsa-pick-cap" }, bp = {
  key: 1,
  class: "bsa-empty-tip"
}, mp = { class: "bsa-stats-panel bsa-artbook-panel" }, vp = { class: "bsa-studio-head" }, xp = { class: "bsa-panel-title" }, yp = {
  key: 0,
  class: "bsa-artbook-body"
}, kp = { class: "bsa-artbook-fields" }, wp = { class: "bsa-form-row" }, Cp = ["value"], _p = { class: "bsa-form-row" }, Sp = { class: "bsa-chip-row" }, Tp = { class: "bsa-form-row" }, Ip = { class: "bsa-dual-inputs" }, Ep = ["placeholder"], Ap = { class: "bsa-form-row" }, Mp = { class: "bsa-form-label" }, Op = {
  key: 0,
  style: { opacity: "0.7" }
}, $p = {
  key: 1,
  style: { opacity: "0.78" }
}, Lp = { class: "bsa-check-row" }, Pp = { class: "bsa-studio-actions" }, zp = ["disabled"], Np = {
  key: 0,
  class: "bsa-picker-drawer"
}, Bp = { class: "bsa-picker-filters" }, jp = ["value"], Dp = {
  key: 0,
  class: "bsa-picker-grid bsa-scroll"
}, Rp = ["onClick"], Fp = ["src", "alt"], Up = ["onClick"], Vp = { class: "bsa-pick-cap" }, Hp = {
  key: 1,
  class: "bsa-empty-tip"
}, Kp = {
  key: 1,
  class: "bsa-empty-tip"
}, qp = { class: "bsa-stats-columns" }, Gp = { class: "bsa-stats-panel" }, Wp = { class: "bsa-panel-title" }, Xp = {
  key: 0,
  class: "bsa-cat-bars bsa-scroll"
}, Yp = { class: "bsa-cat-head" }, Jp = { class: "bsa-cat-name" }, Zp = {
  key: 0,
  class: "bsa-nsfw-pill"
}, Qp = { class: "bsa-cat-num" }, eg = { class: "bsa-bar-track" }, tg = {
  key: 0,
  class: "bsa-archived-foot"
}, ng = {
  key: 1,
  class: "bsa-empty-tip"
}, ag = { class: "bsa-stats-panel" }, sg = { class: "bsa-panel-title" }, ig = {
  key: 0,
  class: "bsa-char-rank bsa-scroll"
}, og = ["onClick"], rg = { class: "bsa-char-thumb" }, lg = ["src", "alt"], cg = { class: "bsa-char-info" }, dg = { class: "bsa-char-name" }, ug = { class: "bsa-char-sub" }, fg = { class: "bsa-char-date" }, pg = {
  key: 1,
  class: "bsa-empty-tip"
}, gg = {
  key: 0,
  class: "bsa-stats-panel"
}, hg = { class: "bsa-panel-title" }, bg = { class: "bsa-recent-grid" }, mg = ["onClick"], vg = { class: "bsa-recent-thumb" }, xg = ["src", "alt"], yg = { class: "bsa-recent-meta" }, kg = { class: "bsa-recent-title" }, wg = /* @__PURE__ */ Dn({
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
    const n = e, a = t, s = Z(() => n.stats.categories.filter((m) => !m.archived)), i = Z(() => s.value.filter((m) => m.unlocked > 0).length), o = Z(() => {
      const m = 2 * Math.PI * 54;
      return m - m * Math.min(100, n.stats.percent) / 100;
    }), r = /* @__PURE__ */ Q(n.activeCharacter || "__global__"), l = /* @__PURE__ */ Q(n.theme), d = /* @__PURE__ */ Q(9), u = /* @__PURE__ */ Q(""), b = /* @__PURE__ */ Q(""), y = /* @__PURE__ */ Q(!1), M = /* @__PURE__ */ Q("all"), E = /* @__PURE__ */ Q("all"), S = /* @__PURE__ */ Q(""), p = /* @__PURE__ */ Q([]), R = /* @__PURE__ */ Q(""), F = /* @__PURE__ */ Q(!1), D = /* @__PURE__ */ Q(!1);
    let te = 0, oe = null;
    Ve(
      () => n.theme,
      (m) => {
        l.value = m;
      }
    ), Ve(
      () => n.activeCharacter,
      (m) => {
        m && (r.value = m);
      }
    );
    const V = Z(() => {
      const m = r.value === "__global__" ? null : r.value, h = new Map((w.library?.presets ?? []).map((z) => [z.id, z])), g = [];
      for (const z of Object.values(w.data.slots)) {
        const U = h.get(z.presetId) ?? null, ce = U?.categoryLabel || z.originalCategoryLabel || "特典";
        for (const he of z.images) {
          if (m && he.character !== m) continue;
          const me = en(he, z, U);
          n.privacyMask && me || g.push({
            path: he.path,
            title: z.originalTitle,
            character: he.character,
            categoryLabel: ce,
            isNsfw: me
          });
        }
      }
      return g.reverse();
    }), ee = Z(() => {
      const m = /* @__PURE__ */ new Set();
      for (const h of V.value) m.add(h.character);
      return [...m].sort((h, g) => h.localeCompare(g, "zh-Hans-CN"));
    }), H = Z(() => {
      const m = /* @__PURE__ */ new Set();
      for (const h of V.value)
        h.categoryLabel && m.add(h.categoryLabel);
      return [...m];
    }), K = Z(() => {
      const m = S.value.trim().toLowerCase(), h = M.value, g = E.value;
      return V.value.filter((z) => !(h !== "all" && z.character !== h || g !== "all" && z.categoryLabel !== g || m && !`${z.title} ${z.character} ${z.categoryLabel ?? ""}`.toLowerCase().includes(m)));
    }), ne = Z(() => {
      const m = new Map(V.value.map((g) => [g.path, g])), h = p.value.map((g) => m.get(g)).filter((g) => !!g);
      return h.length > 0 ? h.slice(0, d.value) : V.value.slice(0, d.value);
    }), ae = Z(() => r.value === "__global__" ? null : n.stats.characters.find((m) => m.name === r.value) ?? null);
    function N(m) {
      const h = p.value.indexOf(m);
      if (h >= 0) {
        p.value.splice(h, 1);
        return;
      }
      if (p.value.length >= d.value) {
        toastr?.info?.(`当前版式最多展示 ${d.value} 幅，请先取消一张或切换更大版式`, "海报工坊");
        return;
      }
      p.value.push(m);
    }
    function de() {
      p.value = [];
    }
    async function xe() {
      const m = ++te;
      F.value = !0;
      try {
        const h = r.value === "__global__" ? null : r.value, g = await hr(
          {
            theme: l.value,
            stats: n.stats,
            character: h,
            characterUnlockedSlots: ae.value?.unlockedSlots,
            characterTotalImages: ae.value?.totalImages,
            slotCount: d.value,
            pickedItems: ne.value,
            customTitle: u.value,
            customSubtitle: b.value,
            privacyMask: n.privacyMask
          },
          0.42
        );
        if (m !== te || !g) return;
        R.value = g.toDataURL("image/jpeg", 0.86);
      } finally {
        m === te && (F.value = !1);
      }
    }
    Ve(
      [r, l, d, u, b, p, () => n.privacyMask],
      () => {
        oe && clearTimeout(oe), oe = setTimeout(() => {
          oe = null, xe();
        }, 220);
      },
      { deep: !0 }
    ), Ve(r, () => {
      p.value = [], M.value = "all", E.value = "all", S.value = "";
    }), Sa(() => {
      xe();
    });
    async function Ne() {
      if (!D.value) {
        D.value = !0;
        try {
          const m = r.value === "__global__" ? null : r.value;
          await Cf({
            theme: l.value,
            stats: n.stats,
            character: m,
            characterUnlockedSlots: ae.value?.unlockedSlots,
            characterTotalImages: ae.value?.totalImages,
            slotCount: d.value,
            pickedItems: ne.value,
            customTitle: u.value,
            customSubtitle: b.value,
            privacyMask: n.privacyMask
          }) ? toastr?.success?.("高清集邮海报已导出保存", "特典集邮册") : toastr?.warning?.("海报导出失败，请稍后重试", "特典集邮册");
        } finally {
          D.value = !1;
        }
      }
    }
    const se = /* @__PURE__ */ Q(n.activeCharacter || n.stats.characters[0]?.name || ""), re = /* @__PURE__ */ Q(
      n.theme === "star-journal" ? "celestial" : n.theme === "obsidian-gold" ? "cinema" : "monograph"
    ), ue = /* @__PURE__ */ Q(""), q = /* @__PURE__ */ Q(""), P = /* @__PURE__ */ Q(""), Y = /* @__PURE__ */ Q(""), be = /* @__PURE__ */ Q(!1), He = /* @__PURE__ */ Q(!1), fe = /* @__PURE__ */ Q(/* @__PURE__ */ new Set()), Ae = /* @__PURE__ */ Q(""), Be = /* @__PURE__ */ Q(!1), _e = /* @__PURE__ */ Q("all"), Se = /* @__PURE__ */ Q(""), we = /* @__PURE__ */ Q(!1), et = /* @__PURE__ */ Q("");
    Ve(
      () => n.stats.characters,
      (m) => {
        !se.value && m.length && (se.value = m[0].name);
      },
      { immediate: !0 }
    );
    function f(m) {
      if (!m) return "";
      const h = new Date(m), g = (z) => String(z).padStart(2, "0");
      return `${h.getFullYear()}-${g(h.getMonth() + 1)}-${g(h.getDate())}`;
    }
    async function v(m) {
      if (!m) {
        P.value = "", Y.value = "";
        return;
      }
      be.value = !0, Y.value = "";
      try {
        const h = _.value.map((z) => z.unlockedAt), g = await id(m, h);
        se.value === m && (P.value = f(g.timestamp), Y.value = g.sourceLabel);
      } finally {
        se.value === m && (be.value = !1);
      }
    }
    Ve(
      se,
      (m) => {
        fe.value = /* @__PURE__ */ new Set(), Ae.value = "", _e.value = "all", Se.value = "", v(m);
      },
      { immediate: !0 }
    );
    const _ = Z(() => {
      if (!se.value) return [];
      const m = new Map((w.library?.presets ?? []).map((g) => [g.id, g])), h = [];
      for (const g of Object.values(w.data.slots)) {
        const z = m.get(g.presetId) ?? null;
        for (const U of g.images) {
          if (U.character !== se.value) continue;
          const ce = en(U, g, z);
          ce && !He.value || h.push({
            title: g.originalTitle,
            categoryLabel: z?.categoryLabel || g.originalCategoryLabel || "特典",
            path: U.path,
            note: U.note,
            cast: U.cast,
            unlockedAt: U.unlockedAt,
            isNsfw: ce
          });
        }
      }
      return h.sort((g, z) => g.unlockedAt - z.unlockedAt), h;
    }), $ = Z(
      () => _.value.filter((m) => !fe.value.has(m.path))
    ), A = Z(() => {
      const m = /* @__PURE__ */ new Set();
      for (const h of _.value) m.add(h.categoryLabel);
      return [...m];
    }), k = Z(() => {
      const m = Se.value.trim().toLowerCase(), h = _e.value;
      return _.value.filter((g) => !(h !== "all" && g.categoryLabel !== h || m && !`${g.title} ${g.categoryLabel} ${g.note}`.toLowerCase().includes(m)));
    });
    function x(m) {
      const h = new Set(fe.value);
      h.has(m) ? h.delete(m) : h.add(m), fe.value = h;
    }
    async function C() {
      if (!(we.value || !se.value || !$.value.length)) {
        we.value = !0, et.value = "准备中…";
        try {
          let m = null;
          if (P.value) {
            const [g, z, U] = P.value.split("-").map(Number);
            g && z && U && (m = new Date(g, z - 1, U).getTime());
          }
          await xf({
            character: se.value,
            bookTitle: ue.value.trim() || `${se.value} · 特典画集`,
            preface: q.value.trim(),
            style: re.value,
            coverPath: Ae.value || $.value[0].path,
            entries: $.value,
            startTimestamp: m,
            onProgress: (g, z) => {
              et.value = `正在装帧画片 ${g} / ${z}…`;
            }
          }) ? toastr?.success?.(`「${se.value}」专属交互式精装画集 HTML 已导出！双击即可离线翻阅`, "特典集邮册") : toastr?.warning?.("画集导出失败，请检查所选图片是否可访问", "特典集邮册");
        } finally {
          we.value = !1, et.value = "";
        }
      }
    }
    function L(m) {
      if (!m) return "";
      const h = new Date(m);
      return `${h.getFullYear()}.${String(h.getMonth() + 1).padStart(2, "0")}.${String(h.getDate()).padStart(2, "0")}`;
    }
    return (m, h) => (T(), I("section", _f, [
      c("div", Sf, [
        c("div", Tf, [
          (T(), I("svg", If, [
            h[24] || (h[24] = c("circle", {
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
            }, null, 8, Ef)
          ])),
          c("div", Af, [
            c("strong", Mf, O(e.stats.percent) + "%", 1),
            h[25] || (h[25] = c("span", { class: "bsa-ring-sub" }, "总图鉴进度", -1))
          ])
        ]),
        c("div", Of, [
          c("div", $f, [
            h[26] || (h[26] = c("span", { class: "bsa-kpi-label" }, "全图鉴已解锁", -1)),
            c("strong", Lf, [
              Pe(O(e.stats.unlockedPresets) + " ", 1),
              c("small", null, "/ " + O(e.stats.totalPresets), 1)
            ])
          ]),
          c("div", Pf, [
            h[28] || (h[28] = c("span", { class: "bsa-kpi-label" }, "累计收录画片", -1)),
            c("strong", zf, [
              Pe(O(e.stats.totalImages) + " ", 1),
              h[27] || (h[27] = c("small", null, "张", -1))
            ])
          ]),
          c("div", Nf, [
            h[30] || (h[30] = c("span", { class: "bsa-kpi-label" }, "触发过角色数", -1)),
            c("strong", Bf, [
              Pe(O(e.stats.characterCount) + " ", 1),
              h[29] || (h[29] = c("small", null, "位", -1))
            ])
          ]),
          c("div", jf, [
            h[31] || (h[31] = c("span", { class: "bsa-kpi-label" }, "已点亮分类", -1)),
            c("strong", Df, [
              Pe(O(i.value) + " ", 1),
              c("small", null, "/ " + O(s.value.length), 1)
            ])
          ])
        ])
      ]),
      c("div", Rf, [
        c("div", Ff, [
          c("div", null, [
            c("h4", Uf, [
              j(X, {
                name: "image",
                size: 15
              }),
              h[32] || (h[32] = c("span", null, "纪念海报工坊（实时预览 · 自由拣选展示图）", -1))
            ]),
            h[33] || (h[33] = c("p", { class: "bsa-studio-sub" }, "挑你最爱的特典拼成高清纪念海报，所见即所得。", -1))
          ])
        ]),
        c("div", Vf, [
          c("div", Hf, [
            c("div", Kf, [
              R.value ? (T(), I("img", {
                key: 0,
                src: R.value,
                alt: "纪念海报实时预览"
              }, null, 8, qf)) : (T(), I("div", Gf, "正在生成预览…")),
              F.value ? (T(), I("span", Wf, "刷新预览中…")) : W("", !0)
            ])
          ]),
          c("div", Xf, [
            c("div", Yf, [
              h[35] || (h[35] = c("label", { class: "bsa-form-label" }, "内容范围", -1)),
              Oe(c("select", {
                "onUpdate:modelValue": h[0] || (h[0] = (g) => r.value = g),
                class: "bsa-input"
              }, [
                h[34] || (h[34] = c("option", { value: "__global__" }, "全局盲盒总图鉴", -1)),
                (T(!0), I(le, null, $e(e.stats.characters, (g) => (T(), I("option", {
                  key: g.name,
                  value: g.name
                }, " 角色专属：" + O(g.name) + "（" + O(g.totalImages) + " 张） ", 9, Jf))), 128))
              ], 512), [
                [bn, r.value]
              ])
            ]),
            c("div", Zf, [
              h[36] || (h[36] = c("label", { class: "bsa-form-label" }, "海报装帧", -1)),
              c("div", Qf, [
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": l.value === "royal-post" }]),
                  onClick: h[1] || (h[1] = (g) => l.value = "royal-post")
                }, " 皇家邮政 ", 2),
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": l.value === "star-journal" }]),
                  onClick: h[2] || (h[2] = (g) => l.value = "star-journal")
                }, " 星砂手账 ", 2),
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": l.value === "obsidian-gold" }]),
                  onClick: h[3] || (h[3] = (g) => l.value = "obsidian-gold")
                }, " 黑金典藏 ", 2)
              ])
            ]),
            c("div", ep, [
              h[37] || (h[37] = c("label", { class: "bsa-form-label" }, "展示数量", -1)),
              c("div", tp, [
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": d.value === 6 }]),
                  onClick: h[4] || (h[4] = (g) => d.value = 6)
                }, " 6 幅（3×2） ", 2),
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": d.value === 9 }]),
                  onClick: h[5] || (h[5] = (g) => d.value = 9)
                }, " 9 幅（3×3） ", 2),
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": d.value === 12 }]),
                  onClick: h[6] || (h[6] = (g) => d.value = 12)
                }, " 12 幅（4×3） ", 2)
              ])
            ]),
            c("div", np, [
              h[38] || (h[38] = c("label", { class: "bsa-form-label" }, "主标题与款式副标题（日期自动保留）", -1)),
              c("div", ap, [
                Oe(c("input", {
                  "onUpdate:modelValue": h[7] || (h[7] = (g) => u.value = g),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "主标题（显示为「集邮档案 · 你的内容」）"
                }, null, 512), [
                  [Lt, u.value]
                ]),
                Oe(c("input", {
                  "onUpdate:modelValue": h[8] || (h[8] = (g) => b.value = g),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "副标题（留空用款式名，填写则保留英文名）"
                }, null, 512), [
                  [Lt, b.value]
                ])
              ])
            ]),
            c("div", sp, [
              c("button", {
                type: "button",
                class: "bsa-export-btn",
                onClick: h[9] || (h[9] = (g) => y.value = !y.value)
              }, [
                j(X, {
                  name: "sparkles",
                  size: 14
                }),
                c("span", null, O(y.value ? "收起挑图面板" : `拣选展示图（已选 ${p.value.length || "自动"}/${d.value}）`), 1)
              ]),
              c("button", {
                type: "button",
                class: "bsa-export-btn bsa-export-btn--primary",
                disabled: D.value,
                onClick: Ne
              }, [
                j(X, {
                  name: "download",
                  size: 15
                }),
                c("span", null, O(D.value ? "导出高清中…" : "保存高清 PNG 海报"), 1)
              ], 8, ip)
            ])
          ])
        ]),
        y.value ? (T(), I("div", op, [
          c("div", rp, [
            c("span", null, "点选想要登上纪念海报的特典（按点选顺序排版，不选则默认展示最新 " + O(d.value) + " 幅）", 1),
            p.value.length ? (T(), I("button", {
              key: 0,
              type: "button",
              class: "bsa-link-btn",
              onClick: de
            }, " 重置自动精选 ")) : W("", !0)
          ]),
          c("div", lp, [
            r.value === "__global__" && ee.value.length > 1 ? Oe((T(), I("select", {
              key: 0,
              "onUpdate:modelValue": h[10] || (h[10] = (g) => M.value = g),
              class: "bsa-input bsa-picker-select",
              "aria-label": "按角色筛选挑图"
            }, [
              h[39] || (h[39] = c("option", { value: "all" }, "全部角色", -1)),
              (T(!0), I(le, null, $e(ee.value, (g) => (T(), I("option", {
                key: g,
                value: g
              }, O(g), 9, cp))), 128))
            ], 512)), [
              [bn, M.value]
            ]) : W("", !0),
            H.value.length > 1 ? Oe((T(), I("select", {
              key: 1,
              "onUpdate:modelValue": h[11] || (h[11] = (g) => E.value = g),
              class: "bsa-input bsa-picker-select",
              "aria-label": "按分类筛选挑图"
            }, [
              h[40] || (h[40] = c("option", { value: "all" }, "全部分类", -1)),
              (T(!0), I(le, null, $e(H.value, (g) => (T(), I("option", {
                key: g,
                value: g
              }, O(g), 9, dp))), 128))
            ], 512)), [
              [bn, E.value]
            ]) : W("", !0),
            Oe(c("input", {
              "onUpdate:modelValue": h[12] || (h[12] = (g) => S.value = g),
              type: "search",
              class: "bsa-input bsa-picker-search",
              placeholder: "搜索特典名称、角色或分类…"
            }, null, 512), [
              [Lt, S.value]
            ])
          ]),
          K.value.length ? (T(), I("div", up, [
            (T(!0), I(le, null, $e(K.value, (g) => (T(), I("button", {
              key: g.path,
              type: "button",
              class: J(["bsa-pick-tile", { "is-picked": p.value.includes(g.path) }]),
              onClick: (z) => N(g.path)
            }, [
              c("img", {
                src: B(at)(g.path),
                alt: g.title,
                loading: "lazy"
              }, null, 8, pp),
              p.value.includes(g.path) ? (T(), I("span", gp, O(p.value.indexOf(g.path) + 1), 1)) : W("", !0),
              c("span", hp, O(g.title), 1)
            ], 10, fp))), 128))
          ])) : (T(), I("p", bp, "当前筛选条件下暂无可展示的特典图。"))
        ])) : W("", !0)
      ]),
      c("div", mp, [
        c("div", vp, [
          c("div", null, [
            c("h4", xp, [
              j(X, {
                name: "book-open",
                size: 15
              }),
              h[41] || (h[41] = c("span", null, "按角色导出盲盒精装画集（单文件交互翻页 HTML）", -1))
            ]),
            h[42] || (h[42] = c("p", { class: "bsa-studio-sub" }, " 含硬壳封面、可掀开的半透明硫酸纸扉页、对开盲盒展页与题记；手机电脑离线双击直接翻阅，平时零占酒馆内存。 ", -1))
          ])
        ]),
        e.stats.characters.length ? (T(), I("div", yp, [
          c("div", kp, [
            c("div", wp, [
              h[43] || (h[43] = c("label", { class: "bsa-form-label" }, "选择角色", -1)),
              Oe(c("select", {
                "onUpdate:modelValue": h[13] || (h[13] = (g) => se.value = g),
                class: "bsa-input"
              }, [
                (T(!0), I(le, null, $e(e.stats.characters, (g) => (T(), I("option", {
                  key: g.name,
                  value: g.name
                }, O(g.name) + "（已解锁 " + O(g.unlockedSlots) + " 款 · " + O(g.totalImages) + " 张） ", 9, Cp))), 128))
              ], 512), [
                [bn, se.value]
              ])
            ]),
            c("div", _p, [
              h[44] || (h[44] = c("label", { class: "bsa-form-label" }, "画集装帧风", -1)),
              c("div", Sp, [
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": re.value === "monograph" }]),
                  onClick: h[14] || (h[14] = (g) => re.value = "monograph")
                }, " 欧式巴洛克金雕 ", 2),
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": re.value === "celestial" }]),
                  onClick: h[15] || (h[15] = (g) => re.value = "celestial")
                }, " 中式线装宣纸 ", 2),
                c("button", {
                  type: "button",
                  class: J(["bsa-opt-chip", { "is-active": re.value === "cinema" }]),
                  onClick: h[16] || (h[16] = (g) => re.value = "cinema")
                }, " 先锋前卫现代 ", 2)
              ])
            ]),
            c("div", Tp, [
              h[45] || (h[45] = c("label", { class: "bsa-form-label" }, "画集书名与扉页寄语", -1)),
              c("div", Ip, [
                Oe(c("input", {
                  "onUpdate:modelValue": h[17] || (h[17] = (g) => ue.value = g),
                  type: "text",
                  class: "bsa-input",
                  placeholder: `${se.value} · 特典画集`
                }, null, 8, Ep), [
                  [Lt, ue.value]
                ]),
                Oe(c("input", {
                  "onUpdate:modelValue": h[18] || (h[18] = (g) => q.value = g),
                  type: "text",
                  class: "bsa-input",
                  placeholder: "自定义扉页寄语（留空将自动按装帧风匹配专属序文）"
                }, null, 512), [
                  [Lt, q.value]
                ])
              ])
            ]),
            c("div", Ap, [
              c("label", Mp, [
                h[46] || (h[46] = Pe(" 相识起始日期（优先最早聊天，可手动微调） ", -1)),
                be.value ? (T(), I("small", Op, "· 探测中…")) : Y.value ? (T(), I("small", $p, "· " + O(Y.value), 1)) : W("", !0)
              ]),
              Oe(c("input", {
                "onUpdate:modelValue": h[19] || (h[19] = (g) => P.value = g),
                type: "date",
                class: "bsa-input"
              }, null, 512), [
                [Lt, P.value]
              ])
            ]),
            c("label", Lp, [
              Oe(c("input", {
                "onUpdate:modelValue": h[20] || (h[20] = (g) => He.value = g),
                type: "checkbox"
              }, null, 512), [
                [Uc, He.value]
              ]),
              h[47] || (h[47] = c("span", null, "包含私密限定画片（默认跳过以防误分享）", -1))
            ])
          ]),
          c("div", Pp, [
            c("button", {
              type: "button",
              class: "bsa-export-btn",
              onClick: h[21] || (h[21] = (g) => Be.value = !Be.value)
            }, [
              j(X, {
                name: "image",
                size: 14
              }),
              c("span", null, O(Be.value ? "收起画片编排" : `挑选画片与封面（已入选 ${$.value.length}/${_.value.length} 幅）`), 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-export-btn bsa-export-btn--primary",
              disabled: we.value || !$.value.length,
              onClick: C
            }, [
              j(X, {
                name: "book-open",
                size: 15
              }),
              c("span", null, O(we.value ? et.value : `导出「${se.value}」精装画集 HTML`), 1)
            ], 8, zp)
          ]),
          Be.value ? (T(), I("div", Np, [
            h[49] || (h[49] = c("div", { class: "bsa-picker-head" }, [
              c("span", null, "点击画片可勾选/取消编入画集；点右上角皇冠可指定为精装硬壳封面")
            ], -1)),
            c("div", Bp, [
              A.value.length > 1 ? Oe((T(), I("select", {
                key: 0,
                "onUpdate:modelValue": h[22] || (h[22] = (g) => _e.value = g),
                class: "bsa-input bsa-picker-select",
                "aria-label": "按分类筛选画集画片"
              }, [
                h[48] || (h[48] = c("option", { value: "all" }, "全部分类", -1)),
                (T(!0), I(le, null, $e(A.value, (g) => (T(), I("option", {
                  key: g,
                  value: g
                }, O(g), 9, jp))), 128))
              ], 512)), [
                [bn, _e.value]
              ]) : W("", !0),
              Oe(c("input", {
                "onUpdate:modelValue": h[23] || (h[23] = (g) => Se.value = g),
                type: "search",
                class: "bsa-input bsa-picker-search",
                placeholder: "搜索特典名称、分类或题记…"
              }, null, 512), [
                [Lt, Se.value]
              ])
            ]),
            k.value.length ? (T(), I("div", Dp, [
              (T(!0), I(le, null, $e(k.value, (g) => (T(), I("div", {
                key: g.path,
                class: J(["bsa-pick-tile", { "is-picked": !fe.value.has(g.path) }]),
                onClick: (z) => x(g.path)
              }, [
                c("img", {
                  src: B(at)(g.path),
                  alt: g.title,
                  loading: "lazy"
                }, null, 8, Fp),
                c("button", {
                  type: "button",
                  class: J(["bsa-cover-crown", { "is-cover": (Ae.value || $.value[0]?.path) === g.path }]),
                  title: "设为画集封面",
                  onClick: Nt((z) => Ae.value = g.path, ["stop"])
                }, [
                  j(X, {
                    name: "crown",
                    size: 11
                  })
                ], 10, Up),
                c("span", Vp, O(g.title), 1)
              ], 10, Rp))), 128))
            ])) : (T(), I("p", Hp, "当前筛选下没有可编入画集的画片。"))
          ])) : W("", !0)
        ])) : (T(), I("p", Kp, "还没有收集到任何角色的特典盲盒，先去开盒或扫描旧盲盒吧～"))
      ]),
      c("div", qp, [
        c("div", Gp, [
          c("h4", Wp, [
            j(X, {
              name: "book",
              size: 15
            }),
            h[50] || (h[50] = c("span", null, "各分类解锁进度", -1))
          ]),
          s.value.length ? (T(), I("div", Xp, [
            (T(!0), I(le, null, $e(s.value, (g) => (T(), I("div", {
              key: g.id,
              class: "bsa-cat-row"
            }, [
              c("div", Yp, [
                c("span", Jp, [
                  Pe(O(g.name) + " ", 1),
                  g.isNsfw ? (T(), I("small", Zp, "私密")) : W("", !0)
                ]),
                c("span", Qp, O(g.unlocked) + " / " + O(g.total) + "（" + O(g.percent) + "%）", 1)
              ]),
              c("div", eg, [
                c("div", {
                  class: "bsa-bar-fill",
                  style: un({ width: `${Math.min(100, g.percent)}%` })
                }, null, 4)
              ])
            ]))), 128)),
            e.stats.archivedUnlocked > 0 ? (T(), I("p", tg, " 另保留 " + O(e.stats.archivedUnlocked) + " 款已从词库移除的历史解锁特典。 ", 1)) : W("", !0)
          ])) : (T(), I("p", ng, "尚未读取到本机盲盒词库分类。"))
        ]),
        c("div", ag, [
          c("h4", sg, [
            j(X, {
              name: "users",
              size: 15
            }),
            h[51] || (h[51] = c("span", null, "已触发角色名录（点选直达角色册）", -1))
          ]),
          e.stats.characters.length ? (T(), I("div", ig, [
            (T(!0), I(le, null, $e(e.stats.characters, (g) => (T(), I("button", {
              key: g.name,
              type: "button",
              class: "bsa-char-row",
              onClick: (z) => a("select-character", g.name)
            }, [
              c("div", rg, [
                g.coverPath ? (T(), I("img", {
                  key: 0,
                  src: B(at)(g.coverPath),
                  alt: g.name,
                  class: J({ "is-blurred": e.privacyMask && g.coverIsNsfw }),
                  loading: "lazy"
                }, null, 10, lg)) : (T(), ra(X, {
                  key: 1,
                  name: "user",
                  size: 16
                }))
              ]),
              c("div", cg, [
                c("span", dg, O(g.name), 1),
                c("span", ug, "已解锁 " + O(g.unlockedSlots) + " 款 · 共 " + O(g.totalImages) + " 张", 1)
              ]),
              c("span", fg, O(L(g.lastUnlockedAt)), 1)
            ], 8, og))), 128))
          ])) : (T(), I("p", pg, "还没有收集到任何角色的特典盲盒。"))
        ])
      ]),
      e.stats.recentUnlocks.length ? (T(), I("div", gg, [
        c("h4", hg, [
          j(X, {
            name: "sparkles",
            size: 15
          }),
          h[52] || (h[52] = c("span", null, "最近入册特典", -1))
        ]),
        c("div", bg, [
          (T(!0), I(le, null, $e(e.stats.recentUnlocks, (g) => (T(), I("button", {
            key: `${g.presetId}-${g.path}`,
            type: "button",
            class: "bsa-recent-card",
            onClick: (z) => a("open-preset", g.presetId)
          }, [
            c("div", vg, [
              c("img", {
                src: B(at)(g.path),
                alt: g.title,
                class: J({ "is-blurred": e.privacyMask && g.isNsfw }),
                loading: "lazy"
              }, null, 10, xg)
            ]),
            c("div", yg, [
              c("span", kg, O(e.privacyMask && g.isNsfw ? "私密特典" : g.title), 1),
              c("small", null, O(g.character) + " · " + O(L(g.unlockedAt)), 1)
            ])
          ], 8, mg))), 128))
        ])
      ])) : W("", !0)
    ]));
  }
}), Cg = /* @__PURE__ */ Fn(wg, [["__scopeId", "data-v-57a5cf0c"]]), Oi = "柏宝绘_", _g = "柏宝绘_画师串", $i = 6, Sg = 3500;
function Tg(e) {
  if (!e || typeof e != "string") return null;
  const t = e.match(/<bonus>([\s\S]*?)<\/bonus>/i);
  if (!t) return null;
  try {
    const n = JSON.parse(t[1].trim());
    if (!n || typeof n != "object") return null;
    const a = typeof n.title == "string" ? n.title.replace(/\s+/g, " ").trim() : "";
    if (!a) return null;
    const s = typeof n.presetId == "string" ? n.presetId.trim() : "", i = typeof n.category == "string" && n.category.trim() ? n.category.trim() : "editorial", o = typeof n.categoryLabel == "string" ? n.categoryLabel.replace(/\s+/g, " ").trim() : "", r = typeof n.note == "string" ? n.note.replace(/\s+/g, " ").trim() : "", l = Array.isArray(n.cast) ? n.cast.filter((d) => typeof d == "string").map((d) => d.replace(/\s+/g, " ").trim()).filter(Boolean) : [];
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
async function Ig(e, t) {
  const n = sr(e);
  if (!n) return null;
  const a = new AbortController(), s = () => a.abort();
  t?.addEventListener("abort", s, { once: !0 });
  const i = setTimeout(() => a.abort(), Sg);
  try {
    const o = await fetch(n, { signal: a.signal });
    return o.ok ? await o.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(i), t?.removeEventListener("abort", s);
  }
}
async function Li(e, t, n, a) {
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
async function Eg(e, t) {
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
  for (const l of Object.values(w.data.slots))
    for (const d of l.images) s.add(d.path);
  const i = _i();
  if (i)
    try {
      const l = i.getCurrentChatBonusEntries();
      for (const d of l) {
        n.discoveredCount += 1;
        const u = rt(d.path || d.rawPath);
        if (s.has(u)) continue;
        pa(
          {
            path: u,
            character: d.character,
            bonus: d.bonus,
            prompt: d.prompt,
            seed: d.seed,
            floor: d.floor,
            chatId: d.chatId,
            unlockedAt: d.createdAt || Date.now()
          },
          { persist: !1, notifyToast: !1 }
        ).added && (s.add(u), n.newlyAddedCount += 1);
      }
    } catch (l) {
      console.warn("[特典集邮册] 扫描当前聊天失败", l);
    }
  if (t?.aborted)
    return n.phase = "cancelled", a(), n;
  n.phase = "folders", a();
  let o = [];
  try {
    o = (await nr()).filter(
      (l) => l.startsWith(Oi) && l !== _g
    );
  } catch (l) {
    return console.warn("[特典集邮册] 读取图片目录列表失败", l), n.phase = "done", n.newlyAddedCount > 0 && await Qn(), a(), n;
  }
  n.totalFolders = o.length, a();
  const r = [];
  return await Li(
    o,
    $i,
    async (l) => {
      try {
        const d = await ar(l), u = l.slice(Oi.length) || "未命名角色";
        for (const b of d) {
          if (!/^bbi_[a-zA-Z0-9_]+-[a-zA-Z0-9]+\.[a-z0-9]+$/i.test(b)) continue;
          const y = rt(`user/images/${l}/${b}`);
          s.has(y) || r.push({ folder: l, character: u, file: b, normPath: y });
        }
      } catch {
      } finally {
        n.scannedFolders += 1, a();
      }
    },
    t
  ), t?.aborted ? (n.phase = "cancelled", n.newlyAddedCount > 0 && await Qn(), a(), n) : (n.phase = "sidecars", n.totalFiles = r.length, a(), await Li(
    r,
    $i,
    async (l) => {
      try {
        const d = await Ig(l.normPath, t);
        if (d?.prompt) {
          const u = Tg(d.prompt);
          u && (n.discoveredCount += 1, pa(
            {
              path: l.normPath,
              character: d.character?.trim() || l.character,
              bonus: u,
              prompt: d.prompt,
              seed: typeof d.seed == "number" ? d.seed : null,
              floor: null,
              chatId: null,
              unlockedAt: typeof d.createdAt == "number" ? d.createdAt : Date.now()
            },
            { persist: !1, notifyToast: !1 }
          ).added && (s.add(l.normPath), n.newlyAddedCount += 1));
        }
      } finally {
        n.scannedFiles += 1, a();
      }
    },
    t
  ), n.phase = t?.aborted ? "cancelled" : "done", n.newlyAddedCount > 0 && (w.data.updatedAt = Date.now(), await Qn(), _i()?.notifyAlbumUpdated()), a(), n);
}
const Ag = { class: "bsa-toast-thumb" }, Mg = ["src", "alt"], Og = { class: "bsa-toast-info" }, $g = { class: "bsa-toast-kicker" }, Lg = { class: "bsa-toast-title" }, Pg = { class: "bsa-toast-sub" }, zg = { class: "bsa-topbar" }, Ng = { class: "bsa-topbar-main" }, Bg = { class: "bsa-brand" }, jg = { class: "bsa-brand-emblem" }, Dg = { class: "bsa-brand-titles" }, Rg = { class: "bsa-brand-row" }, Fg = { class: "bsa-brand-edition" }, Ug = { class: "bsa-brand-progress" }, Vg = { class: "bsa-top-tools" }, Hg = ["title"], Kg = { class: "bsa-hide-sm" }, qg = { class: "bsa-hide-sm" }, Gg = { class: "bsa-theme-popover-wrap" }, Wg = {
  key: 0,
  class: "bsa-theme-menu"
}, Xg = { class: "bsa-theme-menu-head" }, Yg = { key: 0 }, Jg = { class: "bsa-theme-options" }, Zg = ["onClick"], Qg = { class: "bsa-theme-opt-text" }, eh = ["onClick"], th = {
  class: "bsa-seg-tabs",
  role: "tablist"
}, nh = ["aria-selected"], ah = ["aria-selected"], sh = {
  key: 2,
  class: "bsa-compat-banner"
}, ih = {
  key: 3,
  class: "bsa-scan-bar"
}, oh = { class: "bsa-book-body" }, rh = {
  key: 0,
  class: "bsa-binder-rings",
  "aria-hidden": "true"
}, lh = { class: "bsa-book-page" }, ch = { class: "bsa-tab-pane" }, dh = { class: "bsa-controls" }, uh = { class: "bsa-controls-top" }, fh = { class: "bsa-view-switcher" }, ph = ["value"], gh = ["value"], hh = { class: "bsa-search-line" }, bh = { class: "bsa-search-box" }, mh = ["title"], vh = { class: "bsa-current-char-text" }, xh = { class: "bsa-cat-section" }, yh = ["aria-expanded"], kh = ["onClick"], wh = { class: "bsa-controls-bottom" }, Ch = { class: "bsa-status-group" }, _h = { class: "bsa-right-tools" }, Sh = ["title"], Th = {
  key: 1,
  class: "bsa-empty-stage"
}, Ih = { class: "bsa-empty-badge" }, Eh = { key: 0 }, Ah = { key: 1 }, Mh = { class: "bsa-pager" }, Oh = ["disabled"], $h = { class: "bsa-page-indicator" }, Lh = { class: "bsa-page-jump" }, Ph = ["max", "value"], zh = { class: "bsa-page-total" }, Nh = ["disabled"], Bh = /* @__PURE__ */ Dn({
  __name: "App",
  setup(e) {
    const t = [
      { id: "royal-post", label: "皇家邮政", badge: "烫金邮册" },
      { id: "star-journal", label: "星砂手账", badge: "活页剪贴" },
      { id: "obsidian-gold", label: "黑金典藏", badge: "幻彩卡册" }
    ], n = /* @__PURE__ */ Q("all"), a = /* @__PURE__ */ Q("all"), s = /* @__PURE__ */ Q(!1), i = /* @__PURE__ */ Q(!1), o = /* @__PURE__ */ Q("next"), r = /* @__PURE__ */ Q(""), l = /* @__PURE__ */ Q(1), d = /* @__PURE__ */ Q(null), u = /* @__PURE__ */ Q(!1), b = /* @__PURE__ */ Q(typeof window < "u" ? window.innerWidth <= 720 : !1), y = /* @__PURE__ */ Q(!1), M = /* @__PURE__ */ Q(null);
    let E = null, S = 0, p = 0;
    function R() {
      b.value = window.innerWidth <= 720;
    }
    function F(k) {
      w.modalOpen && k.key === "Escape" && (d.value ? d.value = null : u.value ? u.value = !1 : i.value ? i.value = !1 : sn());
    }
    Sa(() => {
      window.addEventListener("resize", R, { passive: !0 }), window.addEventListener("keydown", F);
    }), vs(() => {
      window.removeEventListener("resize", R), window.removeEventListener("keydown", F), E?.abort();
    });
    const D = Z(() => Dd(w.activeCharacter)), te = Z(
      () => !!(w.activeCharacter && w.prefs.characterThemes[w.activeCharacter])
    ), oe = Z(() => Zd(w.library, w.data)), V = Z(
      () => ki(w.library, w.data, null, !0)
    ), ee = Z(
      () => ki(
        w.library,
        w.data,
        w.activeCharacter,
        w.prefs.showLockedInCharacterView
      )
    ), H = Z(() => {
      const k = /* @__PURE__ */ new Map();
      for (const m of ee.value) {
        const h = k.get(m.categoryId);
        h ? h.count += 1 : k.set(m.categoryId, { label: m.archived ? "典藏旧印" : m.categoryLabel, count: 1 });
      }
      const x = [
        { id: "all", label: "全部分类", count: ee.value.length }
      ], C = w.library?.categories ?? [], L = /* @__PURE__ */ new Set();
      for (const m of C) {
        const h = k.get(m.id);
        h && (x.push({ id: m.id, label: m.name, count: h.count }), L.add(m.id));
      }
      for (const [m, h] of k.entries())
        L.has(m) || x.push({ id: m, label: h.label, count: h.count });
      return x;
    }), K = Z(() => {
      const k = r.value.trim().toLowerCase(), x = a.value, C = n.value, L = w.prefs.privacyMask;
      return ee.value.filter((m) => !(x !== "all" && m.categoryId !== x || C === "unlocked" && !m.unlocked || C === "locked" && m.unlocked || k && ![
        m.displayTitle,
        m.currentLibraryTitle ?? "",
        m.categoryLabel,
        ...m.triggeredCharacters.map((g) => g.name),
        ...L && m.isNsfw ? [] : [m.libraryPrompt]
      ].join(" ").toLowerCase().includes(k)));
    }), ne = Z(() => w.prefs.layoutMode), ae = Z(() => ne.value === "grid24" ? 24 : b.value ? 9 : 12), N = Z(() => Math.max(1, Math.ceil(K.value.length / ae.value)));
    Ve(
      [n, a, r, () => w.activeCharacter, ae, ne],
      () => {
        l.value = 1;
      }
    ), Ve(N, (k) => {
      l.value > k && (l.value = k);
    });
    const de = Z(() => {
      const k = (l.value - 1) * ae.value;
      return K.value.slice(k, k + ae.value);
    }), xe = Z(() => d.value ? K.value.findIndex((k) => k.presetId === d.value) : -1), Ne = Z(() => xe.value > 0), se = Z(
      () => xe.value >= 0 && xe.value < K.value.length - 1
    );
    function re(k) {
      const x = xe.value;
      if (x < 0) return;
      const C = K.value[x + k];
      if (!C) return;
      d.value = C.presetId;
      const L = Math.floor((x + k) / ae.value) + 1;
      L !== l.value && (o.value = k > 0 ? "next" : "prev", l.value = L);
    }
    const ue = Z(() => d.value ? ee.value.find((k) => k.presetId === d.value) ?? V.value.find((k) => k.presetId === d.value) ?? null : null);
    Ve(
      () => [w.modalOpen, w.focusPresetId],
      ([k, x]) => {
        if (!k) {
          i.value = !1;
          return;
        }
        k && x && (d.value = x, w.focusPresetId = null);
      }
    );
    const q = Z(() => w.currentChatCharacter), P = Z(() => {
      const k = oe.value.characters.map((x) => x.name);
      return q.value && !k.includes(q.value) ? [q.value, ...k] : k;
    });
    function Y() {
      a.value = "all", s.value = !s.value;
    }
    function be(k) {
      a.value = k, s.value = !1;
    }
    const He = Z(() => {
      if (w.activeCharacter) {
        const k = ee.value.filter((C) => C.unlocked).length, x = ee.value.reduce((C, L) => C + L.visibleImages.length, 0);
        return `已收集 ${k} 款 · 共 ${x} 张`;
      }
      return `全图鉴 ${oe.value.unlockedPresets} / ${oe.value.totalPresets} 款（${oe.value.percent}%）`;
    });
    function fe(k) {
      w.activeCharacter = k, w.activeTab = "album", a.value = "all", n.value = "all";
    }
    function Ae() {
      w.prefs.privacyMask = !w.prefs.privacyMask, Nn();
    }
    function Be() {
      w.prefs.showLockedInCharacterView = !w.prefs.showLockedInCharacterView, Nn();
    }
    function _e(k, x) {
      Rd(k, x ? w.activeCharacter : null), u.value = !1;
    }
    function Se() {
      w.activeCharacter && Fd(w.activeCharacter);
    }
    async function we() {
      if (y.value) {
        E?.abort();
        return;
      }
      y.value = !0, E = new AbortController();
      try {
        const k = await Eg((x) => {
          M.value = x;
        }, E.signal);
        k.phase === "cancelled" ? toastr?.info?.(`已停止扫描，本次已补录 ${k.newlyAddedCount} 张历史特典`, "特典集邮册") : k.newlyAddedCount > 0 ? toastr?.success?.(`扫描完成！共发现 ${k.discoveredCount} 张特典，新补录 ${k.newlyAddedCount} 张入册`, "特典集邮册") : toastr?.info?.("扫描完成，历史特典均已全部收录在册", "特典集邮册");
      } finally {
        y.value = !1, E = null;
      }
    }
    function et() {
      l.value > 1 && (o.value = "prev", l.value -= 1);
    }
    function f() {
      l.value < N.value && (o.value = "next", l.value += 1);
    }
    function v(k) {
      const x = k.target, C = Number.parseInt(x.value, 10);
      if (Number.isFinite(C)) {
        const L = Math.min(N.value, Math.max(1, C));
        o.value = L >= l.value ? "next" : "prev", l.value = L;
      }
      x.value = String(l.value);
    }
    function _(k) {
      k.touches.length === 1 && (S = k.touches[0].clientX, p = k.touches[0].clientY);
    }
    function $(k) {
      if (k.changedTouches.length !== 1) return;
      const x = k.changedTouches[0].clientX - S, C = k.changedTouches[0].clientY - p;
      Math.abs(x) > 58 && Math.abs(x) > Math.abs(C) * 1.45 && (x < 0 ? f() : et());
    }
    function A() {
      const k = w.toast;
      k && (Ha(), Ss({ presetId: k.presetId, tab: "album" }));
    }
    return (k, x) => (T(), I("div", {
      class: J(["bsa-root", `bsa-theme--${D.value}`])
    }, [
      j(Js, { name: "bsa-toast-slide" }, {
        default: Ya(() => [
          B(w).toast && !B(w).modalOpen ? (T(), I("div", {
            key: 0,
            class: "bsa-unlock-toast",
            role: "status",
            onClick: A
          }, [
            c("div", Ag, [
              c("img", {
                src: B(at)(B(w).toast.path),
                alt: B(w).toast.title,
                class: J({ "is-blurred": B(w).prefs.privacyMask && B(w).toast.isNsfw })
              }, null, 10, Mg)
            ]),
            c("div", Og, [
              c("span", $g, [
                j(X, {
                  name: "sparkles",
                  size: 12
                }),
                Pe(" " + O(B(w).toast.isNewSlot ? "新特典解锁入册" : "特典已收入集邮册"), 1)
              ]),
              c("strong", Lg, O(B(w).prefs.privacyMask && B(w).toast.isNsfw ? "私密限定特典" : B(w).toast.title), 1),
              c("small", Pg, O(B(w).toast.character) + " · 点此翻阅集邮册", 1)
            ]),
            c("button", {
              type: "button",
              class: "bsa-toast-close",
              title: "关闭提示",
              onClick: x[0] || (x[0] = Nt(
                //@ts-ignore
                (...C) => B(Ha) && B(Ha)(...C),
                ["stop"]
              ))
            }, [
              j(X, {
                name: "close",
                size: 13
              })
            ])
          ])) : W("", !0)
        ]),
        _: 1
      }),
      j(Js, { name: "bsa-fade" }, {
        default: Ya(() => [
          B(w).modalOpen ? (T(), I("div", {
            key: 0,
            class: "bsa-overlay",
            onClick: x[21] || (x[21] = Nt(
              //@ts-ignore
              (...C) => B(sn) && B(sn)(...C),
              ["self"]
            ))
          }, [
            c("div", {
              class: J(["bsa-book-shell", { "is-immersive": i.value && B(w).activeTab === "album" }]),
              role: "dialog",
              "aria-modal": "true",
              "aria-label": "特典集邮册"
            }, [
              i.value && B(w).activeTab === "album" ? (T(), I("button", {
                key: 0,
                type: "button",
                class: "bsa-immersive-exit",
                title: "退出全屏阅读",
                onClick: x[1] || (x[1] = (C) => i.value = !1)
              }, [
                j(X, {
                  name: "minimize",
                  size: 14
                }),
                x[22] || (x[22] = c("span", null, "退出全屏", -1))
              ])) : W("", !0),
              D.value === "royal-post" ? (T(), I(le, { key: 1 }, [
                x[23] || (x[23] = c("span", {
                  class: "bsa-corner bsa-corner--tl",
                  "aria-hidden": "true"
                }, null, -1)),
                x[24] || (x[24] = c("span", {
                  class: "bsa-corner bsa-corner--tr",
                  "aria-hidden": "true"
                }, null, -1)),
                x[25] || (x[25] = c("span", {
                  class: "bsa-corner bsa-corner--bl",
                  "aria-hidden": "true"
                }, null, -1)),
                x[26] || (x[26] = c("span", {
                  class: "bsa-corner bsa-corner--br",
                  "aria-hidden": "true"
                }, null, -1))
              ], 64)) : W("", !0),
              Oe(c("header", zg, [
                c("div", Ng, [
                  c("div", Bg, [
                    c("div", jg, [
                      j(X, {
                        name: "stamp",
                        size: 18
                      })
                    ]),
                    c("div", Dg, [
                      c("div", Rg, [
                        x[27] || (x[27] = c("h2", { class: "bsa-brand-name" }, "特典集邮册", -1)),
                        c("span", Fg, O(D.value === "royal-post" ? "ROYAL POSTAGE" : D.value === "star-journal" ? "STARLIGHT JOURNAL" : "ARCHIVE EDITION"), 1)
                      ]),
                      c("div", Ug, O(He.value), 1)
                    ])
                  ]),
                  c("div", Vg, [
                    c("button", {
                      type: "button",
                      class: J(["bsa-icon-pill", { "is-on": B(w).prefs.privacyMask }]),
                      title: B(w).prefs.privacyMask ? "私密遮罩已开启（自动按分类和NSFW词条遮挡）" : "私密遮罩已关闭",
                      onClick: Ae
                    }, [
                      j(X, {
                        name: B(w).prefs.privacyMask ? "lock" : "unlock",
                        size: 14
                      }, null, 8, ["name"]),
                      c("span", Kg, O(B(w).prefs.privacyMask ? "私密遮罩" : "遮罩已关"), 1)
                    ], 10, Hg),
                    c("button", {
                      type: "button",
                      class: J(["bsa-icon-pill", { "is-scanning": y.value }]),
                      title: "扫描当前聊天与本机历史盲盒侧写，补录旧盲盒",
                      onClick: we
                    }, [
                      j(X, {
                        name: "scan",
                        size: 14
                      }),
                      c("span", qg, O(y.value ? "停止扫描" : "扫描旧盲盒"), 1)
                    ], 2),
                    c("div", Gg, [
                      c("button", {
                        type: "button",
                        class: "bsa-icon-pill",
                        title: "切换集邮册装帧风格",
                        onClick: x[2] || (x[2] = (C) => u.value = !u.value)
                      }, [
                        j(X, {
                          name: "palette",
                          size: 14
                        }),
                        x[28] || (x[28] = c("span", { class: "bsa-hide-sm" }, "装帧风格", -1))
                      ]),
                      u.value ? (T(), I("div", Wg, [
                        c("div", Xg, [
                          x[29] || (x[29] = c("span", null, "选择集邮册风格", -1)),
                          B(w).activeCharacter ? (T(), I("small", Yg, "可为「" + O(B(w).activeCharacter) + "」单独绑定", 1)) : W("", !0)
                        ]),
                        c("div", Jg, [
                          (T(), I(le, null, $e(t, (C) => c("div", {
                            key: C.id,
                            class: J(["bsa-theme-opt", { "is-active": D.value === C.id }])
                          }, [
                            c("button", {
                              type: "button",
                              class: "bsa-theme-opt-main",
                              onClick: (L) => _e(C.id, !1)
                            }, [
                              c("span", {
                                class: J(["bsa-theme-swatch", `bsa-swatch--${C.id}`])
                              }, null, 2),
                              c("span", Qg, [
                                c("strong", null, O(C.label), 1),
                                c("small", null, O(C.badge), 1)
                              ])
                            ], 8, Zg),
                            B(w).activeCharacter ? (T(), I("button", {
                              key: 0,
                              type: "button",
                              class: "bsa-theme-bind-btn",
                              onClick: (L) => _e(C.id, !0)
                            }, " 仅绑此角色 ", 8, eh)) : W("", !0)
                          ], 2)), 64))
                        ]),
                        te.value ? (T(), I("button", {
                          key: 0,
                          type: "button",
                          class: "bsa-theme-reset-btn",
                          onClick: Se
                        }, " 恢复跟随全局装帧风格 ")) : W("", !0)
                      ])) : W("", !0)
                    ]),
                    c("button", {
                      type: "button",
                      class: "bsa-close-btn",
                      title: "关闭集邮册",
                      onClick: x[3] || (x[3] = //@ts-ignore
                      (...C) => B(sn) && B(sn)(...C))
                    }, [
                      j(X, {
                        name: "close",
                        size: 17
                      })
                    ])
                  ])
                ]),
                c("div", th, [
                  c("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": B(w).activeTab === "album",
                    class: J(["bsa-seg-btn", { "is-active": B(w).activeTab === "album" }]),
                    onClick: x[4] || (x[4] = (C) => B(w).activeTab = "album")
                  }, [
                    j(X, {
                      name: "book",
                      size: 14
                    }),
                    x[30] || (x[30] = c("span", null, "集邮册", -1))
                  ], 10, nh),
                  c("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": B(w).activeTab === "stats",
                    class: J(["bsa-seg-btn", { "is-active": B(w).activeTab === "stats" }]),
                    onClick: x[5] || (x[5] = (C) => B(w).activeTab = "stats")
                  }, [
                    j(X, {
                      name: "chart",
                      size: 14
                    }),
                    x[31] || (x[31] = c("span", null, "进度统计与其他", -1))
                  ], 10, ah)
                ])
              ], 512), [
                [Ra, !i.value || B(w).activeTab !== "album"]
              ]),
              B(w).bridgeConnected ? W("", !0) : (T(), I("div", sh, [
                j(X, {
                  name: "sparkles",
                  size: 14
                }),
                x[32] || (x[32] = c("span", null, " 当前未检测到冬雪版 v0.0.9+ 联动接口（旧版或原版不触发自动联动）。你仍可翻看已保存的本地记录，升级冬雪版至 v0.0.9+ 后将自动同步本机盲盒词库与自动入册。 ", -1))
              ])),
              y.value && M.value ? (T(), I("div", ih, [
                c("span", null, [
                  M.value.phase === "chat" ? (T(), I(le, { key: 0 }, [
                    Pe("正在快速扫描当前聊天记录…")
                  ], 64)) : M.value.phase === "folders" ? (T(), I(le, { key: 1 }, [
                    Pe(" 正在读取角色图库目录 " + O(M.value.scannedFolders) + " / " + O(M.value.totalFolders) + "… ", 1)
                  ], 64)) : (T(), I(le, { key: 2 }, [
                    Pe(" 正在解析侧写元数据 " + O(M.value.scannedFiles) + " / " + O(M.value.totalFiles) + " · 已新补录 " + O(M.value.newlyAddedCount) + " 张 ", 1)
                  ], 64))
                ]),
                c("button", {
                  type: "button",
                  class: "bsa-scan-cancel",
                  onClick: we
                }, "停止")
              ])) : W("", !0),
              c("div", oh, [
                D.value === "star-journal" ? (T(), I("div", rh, [
                  (T(), I(le, null, $e(6, (C) => c("span", {
                    key: C,
                    class: "bsa-ring-unit"
                  }, [...x[33] || (x[33] = [
                    c("i", { class: "bsa-ring-hole" }, null, -1),
                    c("i", { class: "bsa-ring-wire" }, null, -1)
                  ])])), 64))
                ])) : W("", !0),
                c("div", lh, [
                  Oe(c("div", ch, [
                    Oe(c("div", dh, [
                      c("div", uh, [
                        c("div", fh, [
                          c("button", {
                            type: "button",
                            class: J(["bsa-pill-btn", { "is-active": !B(w).activeCharacter }]),
                            onClick: x[6] || (x[6] = (C) => fe(null))
                          }, [
                            j(X, {
                              name: "book",
                              size: 13
                            }),
                            x[34] || (x[34] = c("span", null, "全局总图鉴", -1))
                          ], 2),
                          c("div", {
                            class: J(["bsa-char-select-wrap", { "is-selected": !!B(w).activeCharacter }])
                          }, [
                            j(X, {
                              name: "user",
                              size: 13,
                              class: "bsa-char-select-ico"
                            }),
                            c("select", {
                              class: "bsa-char-select",
                              value: B(w).activeCharacter ?? "",
                              "aria-label": "按角色查看集邮册",
                              onChange: x[7] || (x[7] = (C) => fe(C.target.value || null))
                            }, [
                              x[35] || (x[35] = c("option", { value: "" }, "按角色查看", -1)),
                              (T(!0), I(le, null, $e(P.value, (C) => (T(), I("option", {
                                key: C,
                                value: C
                              }, O(C), 9, gh))), 128))
                            ], 40, ph),
                            j(X, {
                              name: "chevron-down",
                              size: 12,
                              class: "bsa-char-select-arrow"
                            })
                          ], 2)
                        ]),
                        c("div", hh, [
                          c("div", bh, [
                            j(X, {
                              name: "search",
                              size: 13,
                              class: "bsa-search-ico"
                            }),
                            Oe(c("input", {
                              "onUpdate:modelValue": x[8] || (x[8] = (C) => r.value = C),
                              type: "search",
                              class: "bsa-search-input",
                              placeholder: "搜索盲盒名、分类或角色…"
                            }, null, 512), [
                              [Lt, r.value]
                            ])
                          ]),
                          q.value ? (T(), I("button", {
                            key: 0,
                            type: "button",
                            class: J(["bsa-current-char-btn", { "is-active": B(w).activeCharacter === q.value }]),
                            title: `快速查看当前聊天角色「${q.value}」的集邮册`,
                            onClick: x[9] || (x[9] = (C) => fe(
                              B(w).activeCharacter === q.value ? null : q.value
                            ))
                          }, [
                            x[36] || (x[36] = c("span", {
                              class: "bsa-live-dot",
                              "aria-hidden": "true"
                            }, null, -1)),
                            c("span", vh, O(q.value), 1)
                          ], 10, mh)) : W("", !0)
                        ])
                      ]),
                      c("div", xh, [
                        c("div", {
                          class: J(["bsa-cat-tabs bsa-scroll", { "is-expanded": s.value }])
                        }, [
                          c("button", {
                            type: "button",
                            class: J(["bsa-cat-tab bsa-cat-tab--all", { "is-active": a.value === "all", "is-open": s.value }]),
                            "aria-expanded": s.value,
                            onClick: Y
                          }, [
                            x[37] || (x[37] = c("span", null, "全部分类", -1)),
                            c("small", null, O(ee.value.length), 1),
                            j(X, {
                              name: "chevron-down",
                              size: 12,
                              class: J(["bsa-cat-chevron", { "is-rotated": s.value }])
                            }, null, 8, ["class"])
                          ], 10, yh),
                          (T(!0), I(le, null, $e(H.value.slice(1), (C) => (T(), I("button", {
                            key: C.id,
                            type: "button",
                            class: J(["bsa-cat-tab", { "is-active": a.value === C.id }]),
                            onClick: (L) => be(C.id)
                          }, [
                            c("span", null, O(C.label), 1),
                            c("small", null, O(C.count), 1)
                          ], 10, kh))), 128))
                        ], 2)
                      ]),
                      c("div", wh, [
                        c("div", Ch, [
                          !B(w).activeCharacter || B(w).prefs.showLockedInCharacterView ? (T(), I(le, { key: 0 }, [
                            c("button", {
                              type: "button",
                              class: J(["bsa-mini-tab", { "is-active": n.value === "all" }]),
                              onClick: x[10] || (x[10] = (C) => n.value = "all")
                            }, " 全部 ", 2),
                            c("button", {
                              type: "button",
                              class: J(["bsa-mini-tab", { "is-active": n.value === "unlocked" }]),
                              onClick: x[11] || (x[11] = (C) => n.value = "unlocked")
                            }, " 已解锁 ", 2),
                            c("button", {
                              type: "button",
                              class: J(["bsa-mini-tab", { "is-active": n.value === "locked" }]),
                              onClick: x[12] || (x[12] = (C) => n.value = "locked")
                            }, " 未解锁 ", 2)
                          ], 64)) : W("", !0),
                          B(w).activeCharacter ? (T(), I("button", {
                            key: 1,
                            type: "button",
                            class: J(["bsa-mini-tab", { "is-active": B(w).prefs.showLockedInCharacterView }]),
                            title: "在角色册中显示未解锁空槽",
                            onClick: Be
                          }, O(B(w).prefs.showLockedInCharacterView ? "已含空槽" : "仅看已解锁"), 3)) : W("", !0)
                        ]),
                        c("div", _h, [
                          c("button", {
                            type: "button",
                            class: J(["bsa-layout-btn", { "is-dense": ne.value === "grid24" }]),
                            title: ne.value === "grid24" ? "当前 24 图库模式，点击切回 9 宫格" : "当前 9 宫格模式，点击切到 24 图库模式",
                            onClick: x[13] || (x[13] = //@ts-ignore
                            (...C) => B(mi) && B(mi)(...C))
                          }, [
                            j(X, {
                              name: ne.value === "grid24" ? "grid24" : "grid9",
                              size: 13
                            }, null, 8, ["name"]),
                            c("span", null, O(ne.value === "grid24" ? "24图库" : "9宫格"), 1)
                          ], 10, Sh),
                          c("button", {
                            type: "button",
                            class: "bsa-fullscreen-btn",
                            title: "全屏只看集邮页（隐藏上方操作面板）",
                            onClick: x[14] || (x[14] = (C) => i.value = !0)
                          }, [
                            j(X, {
                              name: "maximize",
                              size: 14
                            })
                          ])
                        ])
                      ])
                    ], 512), [
                      [Ra, !i.value]
                    ]),
                    c("main", {
                      class: "bsa-page-stage bsa-scroll",
                      onTouchstartPassive: _,
                      onTouchendPassive: $
                    }, [
                      de.value.length ? (T(), I("div", {
                        key: 0,
                        class: J(["bsa-stamp-grid", `bsa-stamp-grid--${ne.value}`])
                      }, [
                        (T(!0), I(le, null, $e(de.value, (C, L) => (T(), ra($d, {
                          key: `${C.presetId}-${B(w).activeCharacter ?? "all"}`,
                          item: C,
                          index: (l.value - 1) * ae.value + L,
                          theme: D.value,
                          "layout-mode": ne.value,
                          "privacy-mask": B(w).prefs.privacyMask,
                          "active-character": B(w).activeCharacter,
                          onOpen: x[15] || (x[15] = (m) => d.value = m.presetId)
                        }, null, 8, ["item", "index", "theme", "layout-mode", "privacy-mask", "active-character"]))), 128))
                      ], 2)) : (T(), I("div", Th, [
                        c("div", Ih, [
                          j(X, {
                            name: "stamp",
                            size: 30
                          })
                        ]),
                        B(w).activeCharacter ? (T(), I("h4", Eh, "「" + O(B(w).activeCharacter) + "」还没有收录到符合条件的特典", 1)) : (T(), I("h4", Ah, "当前筛选下没有匹配的特典盲盒")),
                        c("p", null, [
                          r.value || a.value !== "all" || n.value !== "all" ? (T(), I(le, { key: 0 }, [
                            Pe(" 试试清空搜索词或切回「全部分类」。 ")
                          ], 64)) : (T(), I(le, { key: 1 }, [
                            Pe(" 在聊天里开启画集特典盲盒会自动收入此册；也可以点上方「扫描旧盲盒」一键补录以前抽到的特典～ ")
                          ], 64))
                        ])
                      ]))
                    ], 32),
                    c("footer", Mh, [
                      c("button", {
                        type: "button",
                        class: "bsa-page-btn",
                        disabled: l.value <= 1,
                        onClick: et
                      }, [
                        j(X, {
                          name: "chevron-left",
                          size: 16
                        }),
                        x[38] || (x[38] = c("span", null, "上一页", -1))
                      ], 8, Oh),
                      c("div", $h, [
                        c("label", Lh, [
                          x[39] || (x[39] = c("span", null, "第", -1)),
                          c("input", {
                            class: "bsa-page-input",
                            type: "number",
                            inputmode: "numeric",
                            min: "1",
                            max: N.value,
                            value: l.value,
                            "aria-label": "跳转到指定页码",
                            onChange: v
                          }, null, 40, Ph),
                          c("span", null, "/ " + O(N.value) + " 页", 1)
                        ]),
                        c("span", zh, "共 " + O(K.value.length) + " 款", 1)
                      ]),
                      c("button", {
                        type: "button",
                        class: "bsa-page-btn",
                        disabled: l.value >= N.value,
                        onClick: f
                      }, [
                        x[40] || (x[40] = c("span", null, "下一页", -1)),
                        j(X, {
                          name: "chevron-right",
                          size: 16
                        })
                      ], 8, Nh)
                    ])
                  ], 512), [
                    [Ra, B(w).activeTab === "album"]
                  ]),
                  B(w).activeTab === "stats" ? (T(), ra(Cg, {
                    key: 0,
                    stats: oe.value,
                    "all-global-items": V.value,
                    "current-view-items": ee.value,
                    theme: D.value,
                    "active-character": B(w).activeCharacter,
                    "privacy-mask": B(w).prefs.privacyMask,
                    onSelectCharacter: fe,
                    onOpenPreset: x[16] || (x[16] = (C) => {
                      B(w).activeTab = "album", d.value = C;
                    }),
                    onBackToAlbum: x[17] || (x[17] = (C) => B(w).activeTab = "album")
                  }, null, 8, ["stats", "all-global-items", "current-view-items", "theme", "active-character", "privacy-mask"])) : W("", !0)
                ])
              ])
            ], 2),
            j(ff, {
              item: ue.value,
              theme: D.value,
              "active-character": B(w).activeCharacter,
              "has-prev-slot": Ne.value,
              "has-next-slot": se.value,
              onClose: x[18] || (x[18] = (C) => d.value = null),
              onSelectCharacter: fe,
              onDrawn: B(sn),
              onPrevSlot: x[19] || (x[19] = (C) => re(-1)),
              onNextSlot: x[20] || (x[20] = (C) => re(1))
            }, null, 8, ["item", "theme", "active-character", "has-prev-slot", "has-next-slot", "onDrawn"])
          ])) : W("", !0)
        ]),
        _: 1
      })
    ], 2));
  }
}), jh = /* @__PURE__ */ Fn(Bh, [["__scopeId", "data-v-3313aef5"]]), Pi = "bsa-extensions-menu-item";
function Dh() {
  const e = () => {
    const n = document.getElementById("extensionsMenu");
    if (!n) return !1;
    if (document.getElementById(Pi)) return !0;
    const a = document.createElement("div");
    a.id = Pi, a.className = "list-group-item flex-container flexGap5 interactable", a.tabIndex = 0, a.title = "打开特典集邮册", a.innerHTML = '<i class="fa-solid fa-stamp" aria-hidden="true"></i><span>特典集邮册</span>';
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
const zi = "bsa-app-host", Rh = {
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
function Fh() {
  const e = "./index.css", t = new URL(
    /* @vite-ignore */
    e,
    import.meta.url
  );
  return t.searchParams.set("ver", "0.0.1"), t.href;
}
function Uh() {
  let e = document.getElementById(zi);
  e || (e = document.createElement("div"), e.id = zi, document.body.appendChild(e)), e.style.setProperty("display", "contents", "important");
  for (const [i, o] of Object.entries(Rh))
    e.style.setProperty(i, o, "important");
  const t = e.shadowRoot ?? e.attachShadow({ mode: "open" });
  t.textContent = "";
  const n = document.createElement("link");
  n.rel = "stylesheet", n.href = Fh(), t.appendChild(n);
  const a = document.createElement("div");
  t.appendChild(a);
  const s = Yc(jh);
  s.mount(a), window.addEventListener("pagehide", () => s.unmount(), { once: !0 });
}
async function br(e = 0) {
  if (!!globalThis.SillyTavern?.getContext) {
    try {
      await Hd();
    } catch (n) {
      console.warn("[特典集邮册] 读取历史索引失败，使用空集邮册启动", n);
    }
    Ti(), console.log("[特典集邮册] 已就绪 v0.0.1");
    return;
  }
  if (e > 40) {
    Ti();
    return;
  }
  setTimeout(() => {
    br(e + 1);
  }, 500);
}
function Ni() {
  Uh(), Dh(), br();
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Ni, { once: !0 }) : Ni();
//# sourceMappingURL=index.js.map
