(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 88653, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        i = e.i(31178),
        n = e.i(47414),
        s = e.i(74008),
        o = e.i(21476),
        a = e.i(72846),
        l = r,
        c = e.i(37806);

    function d(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t)
    }
    class u extends l.Component {
        getSnapshotBeforeUpdate(e) {
            let t = this.props.childRef.current;
            if ((0, a.isHTMLElement)(t) && e.isPresent && !this.props.isPresent && !1 !== this.props.pop) {
                let e = t.offsetParent,
                    r = (0, a.isHTMLElement)(e) && e.offsetWidth || 0,
                    i = (0, a.isHTMLElement)(e) && e.offsetHeight || 0,
                    n = getComputedStyle(t),
                    s = this.props.sizeRef.current;
                s.height = parseFloat(n.height), s.width = parseFloat(n.width), s.top = t.offsetTop, s.left = t.offsetLeft, s.right = r - s.width - s.left, s.bottom = i - s.height - s.top, s.direction = n.direction
            }
            return null
        }
        componentDidUpdate() {}
        render() {
            return this.props.children
        }
    }

    function m({
        children: e,
        isPresent: i,
        anchorX: n,
        anchorY: s,
        root: o,
        pop: a
    }) {
        let h = (0, l.useId)(),
            p = (0, l.useRef)(null),
            f = (0, l.useRef)({
                width: 0,
                height: 0,
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                direction: "ltr"
            }),
            {
                nonce: g
            } = (0, l.useContext)(c.MotionConfigContext),
            v = function(...e) {
                return r.useCallback(function(...e) {
                    return t => {
                        let r = !1,
                            i = e.map(e => {
                                let i = d(e, t);
                                return r || "function" != typeof i || (r = !0), i
                            });
                        if (r) return () => {
                            for (let t = 0; t < i.length; t++) {
                                let r = i[t];
                                "function" == typeof r ? r() : d(e[t], null)
                            }
                        }
                    }
                }(...e), e)
            }(p, !1 !== a ? e.props ? .ref ? ? e ? .ref : void 0);
        return (0, l.useInsertionEffect)(() => {
            let {
                width: e,
                height: t,
                top: r,
                left: l,
                right: c,
                bottom: d,
                direction: u
            } = f.current;
            if (i || !1 === a || !p.current || !e || !t) return;
            let m = "rtl" === u,
                v = "left" === n ? m ? `right: ${c}` : `left: ${l}` : m ? `left: ${l}` : `right: ${c}`,
                x = "bottom" === s ? `bottom: ${d}` : `top: ${r}`;
            p.current.dataset.motionPopId = h;
            let w = document.createElement("style");
            g && (w.nonce = g);
            let y = o ? ? document.head;
            return y.appendChild(w), w.sheet && w.sheet.insertRule(`
          [data-motion-pop-id="${h}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${v}px !important;
            ${x}px !important;
          }
        `), () => {
                p.current ? .removeAttribute("data-motion-pop-id"), y.contains(w) && y.removeChild(w)
            }
        }, [i]), (0, t.jsx)(u, {
            isPresent: i,
            childRef: p,
            sizeRef: f,
            pop: a,
            children: !1 === a ? e : l.cloneElement(e, {
                ref: v
            })
        })
    }
    let h = ({
        children: e,
        initial: i,
        isPresent: a,
        onExitComplete: l,
        custom: c,
        presenceAffectsLayout: d,
        mode: u,
        anchorX: h,
        anchorY: f,
        root: g
    }) => {
        let v = (0, n.useConstant)(p),
            x = (0, r.useId)(),
            w = (0, r.useRef)(a),
            y = (0, r.useRef)(l);
        (0, s.useIsomorphicLayoutEffect)(() => {
            w.current = a, y.current = l
        });
        let b = !0,
            E = (0, r.useMemo)(() => (b = !1, {
                id: x,
                initial: i,
                isPresent: a,
                custom: c,
                onExitComplete: e => {
                    for (let t of (v.set(e, !0), v.values()))
                        if (!t) return;
                    l && l()
                },
                register: e => (v.set(e, !1), () => {
                    v.delete(e), w.current || v.size || y.current ? .()
                })
            }), [a, v, l]);
        return d && b && (E = { ...E
        }), (0, r.useMemo)(() => {
            v.forEach((e, t) => v.set(t, !1))
        }, [a]), r.useEffect(() => {
            a || v.size || !l || l()
        }, [a]), e = (0, t.jsx)(m, {
            pop: "popLayout" === u,
            isPresent: a,
            anchorX: h,
            anchorY: f,
            root: g,
            children: e
        }), (0, t.jsx)(o.PresenceContext.Provider, {
            value: E,
            children: e
        })
    };

    function p() {
        return new Map
    }
    var f = e.i(64978);
    let g = e => e.key || "";

    function v(e) {
        let t = [];
        return r.Children.forEach(e, e => {
            (0, r.isValidElement)(e) && t.push(e)
        }), t
    }
    e.s(["AnimatePresence", 0, ({
        children: e,
        custom: o,
        initial: a = !0,
        onExitComplete: l,
        presenceAffectsLayout: c = !0,
        mode: d = "sync",
        propagate: u = !1,
        anchorX: m = "left",
        anchorY: p = "top",
        root: x
    }) => {
        let [w, y] = (0, f.usePresence)(u), b = (0, r.useMemo)(() => v(e), [e]), E = u && !w ? [] : b.map(g), k = (0, r.useRef)(!0), j = (0, r.useRef)(b), T = (0, n.useConstant)(() => new Map), C = (0, r.useRef)(new Set), [L, N] = (0, r.useState)(b), [S, M] = (0, r.useState)(b);
        (0, s.useIsomorphicLayoutEffect)(() => {
            !u || w || S.length || y ? .()
        }, [w, u, S.length, y]), (0, s.useIsomorphicLayoutEffect)(() => {
            k.current = !1, j.current = b;
            for (let e = 0; e < S.length; e++) {
                let t = g(S[e]);
                E.includes(t) ? (T.delete(t), C.current.delete(t)) : !0 !== T.get(t) && T.set(t, !1)
            }
        }, [S, E.length, E.join("-")]);
        let P = [];
        if (b !== L) {
            let e = [...b],
                t = 0;
            for (let r of S) {
                let i = E.indexOf(g(r)); - 1 === i ? (e.splice(t++, 0, r), P.push(r)) : t = i + P.length + 1
            }
            return "wait" === d && P.length && (e = P), M(v(e)), N(b), null
        }
        let {
            forceRender: _
        } = (0, r.useContext)(i.LayoutGroupContext);
        return (0, t.jsx)(t.Fragment, {
            children: S.map(e => {
                let r = g(e),
                    i = (!u || !!w) && (b === S || E.includes(r));
                return (0, t.jsx)(h, {
                    isPresent: i,
                    initial: (!k.current || !!a) && void 0,
                    custom: o,
                    presenceAffectsLayout: c,
                    mode: d,
                    root: x,
                    onExitComplete: i ? void 0 : () => {
                        if (C.current.has(r) || !T.has(r)) return;
                        C.current.add(r), T.set(r, !0);
                        let e = !0;
                        T.forEach(t => {
                            t || (e = !1)
                        }), e && (_ ? .(), M(j.current), u && y ? .(), l && l())
                    },
                    anchorX: m,
                    anchorY: p,
                    children: e
                }, r)
            })
        })
    }], 88653)
}, 91994, e => {
    "use strict";
    e.i(86427);
    var t = e.i(96173),
        r = e.i(68514),
        i = e.i(12008),
        n = e.i(44573),
        s = e.i(79294),
        o = e.i(87022);
    let a = new Set,
        l = ({
            timestamp: e
        }) => {
            a.forEach(t => t.tick(e))
        };
    class c extends s.WithPromise {
        constructor(e) {
            super(), this.state = "idle", this.startTime = 0, this.currentTime = 0, this.started = !1, this.hasNextTarget = !1, this.nextTarget = 0, this.stop = () => {
                "idle" !== this.state && (this.teardown(), this.options.onStop ? .())
            }, this.options = e, (0, n.replaceTransitionType)(e), this.factory = e.type || r.keyframes, this.generator = this.factory(e);
            const {
                driver: t
            } = e;
            t && (this.driver = t(e => this.tick(e))), this.startTime = this.now(), this.state = "running", this.driver ? this.driver.start() : (a.size || o.frame.update(l, !0), a.add(this))
        }
        setTarget(e, t) {
            this.nextTarget = e, this.nextVelocity = t, this.hasNextTarget = !0
        }
        retarget(e, t) {
            let {
                options: r,
                generator: i
            } = this;
            r.keyframes = e, r.velocity = t, this.startTime = this.now(), this.currentTime = 0, i.retarget ? i.retarget(e, t) : this.generator = this.factory(r)
        }
        tick(e) {
            let {
                options: t,
                hasNextTarget: r
            } = this, {
                delay: i = 0,
                onUpdate: n,
                onPlay: s
            } = t, o = Math.round(e - this.startTime) - i, a = this.currentTime = Math.max(0, o), l = this.generator.next(a), c = o < 0 ? t.keyframes[0] : l.value;
            if (r) {
                this.hasNextTarget = !1;
                let {
                    keyframes: e
                } = t;
                e[0] = c, e[1] = this.nextTarget, this.retarget(e, this.nextVelocity ? ? this.getGeneratorVelocity())
            }(r || !this.started) && (this.started = !0, s ? .()), "running" === this.state && (n ? .(c), l.done && o >= 0 && !r && !this.hasNextTarget && "running" === this.state && (this.notifyFinished(), this.teardown(), this.state = "finished", t.onComplete ? .()))
        }
        getGeneratorVelocity() {
            return (0, i.calcGeneratorVelocity)(this.generator, this.currentTime, this.options.velocity)
        }
        now() {
            return this.driver ? this.driver.now() : t.time.now()
        }
        teardown() {
            this.state = "idle", this.driver ? this.driver.stop() : (a.delete(this), a.size || (0, o.cancelFrame)(l))
        }
    }
    var d = e.i(83411);

    function u(e) {
        return "number" == typeof e ? e : parseFloat(e)
    }
    var m = e.i(71645),
        h = e.i(37806),
        p = e.i(35382),
        f = e.i(95420);
    e.s(["useSpring", 0, function(e, t = {}) {
        return function(e, t = {}) {
            let {
                isStatic: r
            } = (0, m.useContext)(h.MotionConfigContext), i = () => (0, d.isMotionValue)(e) ? e.get() : e;
            if (r) return (0, f.useTransform)(i);
            let n = (0, p.useMotionValue)(i());
            return (0, m.useInsertionEffect)(() => (function(e, t, r = {}) {
                let i, n = e.get(),
                    s = null,
                    o = "string" == typeof n ? n.replace(/[\d.-]/g, "") : void 0,
                    a = e => i(o ? e + o : e),
                    l = () => e.events.animationStart ? .notify(),
                    m = () => {
                        s && (s.stop(), s = null), e.animation = void 0
                    };
                if (e.attach((t, n) => {
                        i = n;
                        let o = u(t);
                        if (s ? .state === "running") return void s.setTarget(o, r.velocity);
                        let d = u(e.get()),
                            h = s ? s.getGeneratorVelocity() : e.getVelocity();
                        if (m(), d === o) return;
                        let p = s = new c({ ...{
                                keyframes: [d, o],
                                velocity: h,
                                type: "spring",
                                restDelta: .001,
                                restSpeed: .01,
                                ...r,
                                onUpdate: a
                            },
                            onPlay: l
                        });
                        e.animation = p, p.then(() => {
                            s === p && (s = null, e.animation = void 0, e.events.animationComplete ? .notify())
                        })
                    }, m), (0, d.isMotionValue)(t)) {
                    let i = !0 === r.skipInitialAnimation,
                        n = t.on("change", t => {
                            var r, n, s, a;
                            i ? (i = !1, e.jump((r = t, (n = o) ? r + n : r), !1)) : e.set((s = t, (a = o) ? s + a : s))
                        }),
                        s = e.on("destroy", n);
                    return () => {
                        n(), s()
                    }
                }
                return m
            })(n, e, t), [n, JSON.stringify(t)]), n
        }(e, {
            type: "spring",
            ...t
        })
    }], 91994)
}, 18566, (e, t, r) => {
    t.exports = e.r(76562)
}, 49003, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(88653),
        i = e.i(32181),
        n = e.i(71645),
        s = e.i(10210),
        o = e.i(17230),
        a = e.i(25070);
    let l = [.16, 1, .3, 1];

    function c({
        dish: e
    }) {
        let r = (0, s.useReduced)(),
            o = (0, n.useRef)(null),
            u = (0, n.useRef)(null),
            [m, h] = (0, n.useState)(0),
            [p, f] = (0, n.useState)(!1),
            [g, v] = (0, n.useState)(!1);
        (0, n.useEffect)(() => {
            let e = document.activeElement;
            o.current ? .focus();
            let t = e => "Escape" === e.key && (0, a.closeAr)();
            window.addEventListener("keydown", t);
            let r = document.body.style.overflow;
            return document.body.style.overflow = "hidden", () => {
                window.removeEventListener("keydown", t), document.body.style.overflow = r, e ? .focus ? .()
            }
        }, []), (0, n.useEffect)(() => {
            let e = u.current ? .querySelector("model-viewer");
            if (!e) return;
            let t = e => h(e.detail.totalProgress),
                r = () => {
                    f(!0), v(!!e.canActivateAR)
                };
            return e.addEventListener("progress", t), e.addEventListener("load", r), () => {
                e.removeEventListener("progress", t), e.removeEventListener("load", r)
            }
        }, []);
        let x = e.model,
            w = (0, n.createElement)("model-viewer", {
                src: x.glb,
                ...x.usdz ? {
                    "ios-src": x.usdz
                } : {},
                ...e.photo ? {
                    poster: e.photo
                } : {},
                alt: `A 3D scan of ${e.name} from Mila Caf\xe9`,
                ar: !0,
                "ar-scale": "fixed",
                "ar-modes": "webxr scene-viewer quick-look",
                "camera-controls": !0,
                "camera-orbit": "0deg 68deg 85%",
                "auto-rotate": !r || void 0,
                "auto-rotate-delay": "600",
                "rotation-per-second": "18deg",
                "interaction-prompt": "none",
                "shadow-intensity": "1.1",
                "shadow-softness": "0.9",
                exposure: "1.05",
                "environment-image": "neutral",
                loading: "eager",
                style: {
                    width: "100%",
                    height: "100%",
                    background: "transparent",
                    "--poster-color": "transparent"
                }
            }, (0, n.createElement)("button", {
                slot: "ar-button",
                type: "button",
                className: "absolute bottom-5 left-1/2 inline-flex min-h-12 -translate-x-1/2 items-center gap-2 rounded-full bg-gold-hi px-5 text-[0.85rem] font-bold uppercase tracking-[0.14em] text-ink shadow-[0_0.8rem_1.6rem_-0.6rem_rgb(0_0_0/0.6)] [font-stretch:115%]"
            }, "View on your table"));
        return (0, t.jsxs)(i.motion.div, {
            className: "fixed inset-0 z-[95] flex items-end justify-center sm:items-center sm:p-6",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": `${e.name} in 3D`,
            "data-lenis-prevent": !0,
            "data-ar-sheet": !0,
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            transition: {
                duration: .3
            },
            children: [(0, t.jsx)("button", {
                type: "button",
                "aria-label": "Close",
                tabIndex: -1,
                onClick: a.closeAr,
                className: "absolute inset-0 bg-ink/70 backdrop-blur-md"
            }), (0, t.jsxs)(i.motion.div, {
                initial: !r && {
                    y: 60,
                    opacity: 0,
                    scale: .97
                },
                animate: {
                    y: 0,
                    opacity: 1,
                    scale: 1
                },
                exit: {
                    y: 40,
                    opacity: 0
                },
                transition: {
                    duration: .6,
                    ease: l
                },
                className: "relative grid max-h-[92svh] w-full max-w-4xl overflow-hidden rounded-t-[2rem] bg-paper shadow-[0_2rem_5rem_-2rem_rgb(0_0_0/0.7)] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:rounded-[2.2rem]",
                children: [(0, t.jsx)("div", {
                    ref: u,
                    className: "relative p-3 pb-0 sm:p-5",
                    children: (0, t.jsxs)("div", {
                        className: "relative h-[min(52svh,26rem)] overflow-hidden rounded-t-[999px] rounded-b-[1.6rem] bg-[radial-gradient(80%_60%_at_50%_42%,#fff6e4,#efdcb4_60%,#d9b877)] sm:h-[34rem]",
                        children: [(0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-2.5 z-10 rounded-t-[999px] rounded-b-[1.2rem] border border-gold/55"
                        }), (0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className: "absolute bottom-[18%] left-1/2 h-[10%] w-[62%] -translate-x-1/2 rounded-[50%] bg-ink/20 blur-xl"
                        }), w, !p && (0, t.jsx)("div", {
                            className: "pointer-events-none absolute inset-0 z-10 grid place-items-center",
                            children: (0, t.jsx)(d, {
                                value: m
                            })
                        })]
                    })
                }), (0, t.jsxs)("div", {
                    className: "relative overflow-y-auto px-6 pb-7 pt-6 sm:px-8 sm:pb-9 sm:pt-16",
                    children: [(0, t.jsx)("button", {
                        ref: o,
                        type: "button",
                        onClick: a.closeAr,
                        "aria-label": "Close",
                        className: "absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-cream sm:right-5 sm:top-5",
                        children: (0, t.jsx)("svg", {
                            viewBox: "0 0 24 24",
                            className: "size-4",
                            "aria-hidden": !0,
                            children: (0, t.jsx)("path", {
                                d: "M6 6l12 12M18 6L6 18",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round"
                            })
                        })
                    }), (0, t.jsxs)("p", {
                        className: "flex items-center gap-3 pr-12 text-[0.78rem] font-bold uppercase tracking-[0.3em] text-bottle [font-stretch:120%]",
                        children: [(0, t.jsx)("span", {
                            className: "h-px w-7 bg-bottle/50"
                        }), "In 3D · ", e.section]
                    }), (0, t.jsx)("h2", {
                        className: "mt-4 pr-10 font-display text-[clamp(2rem,4vw,2.8rem)] font-medium leading-[1.02] tracking-[-0.02em] [overflow-wrap:anywhere] [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                        children: e.name
                    }), e.price && (0, t.jsx)("p", {
                        className: "mt-3 font-display text-[1.4rem] text-gold [font-variation-settings:'SOFT'_80,'opsz'_36]",
                        children: e.price
                    }), e.description && (0, t.jsx)("p", {
                        className: "mt-4 text-[1rem] leading-relaxed text-ink/75",
                        children: e.description
                    }), x.widthCm ? (0, t.jsxs)("p", {
                        className: "mt-4 text-[0.95rem] font-semibold text-ink",
                        children: ["About ", x.widthCm, " cm across on the table."]
                    }) : null, (0, t.jsxs)("div", {
                        className: "mt-6 space-y-2 border-t border-ink/10 pt-5 text-[0.92rem] leading-relaxed text-ink/70",
                        children: [(0, t.jsx)("p", {
                            children: "Drag to turn it round. Pinch or scroll to look closer."
                        }), (0, t.jsx)("p", {
                            children: p && !g ? "On your phone, open this page and tap “View on your table” to set it down at the size it arrives." : "On a phone, tap “View on your table” to set it down on your own table at the size it arrives."
                        })]
                    })]
                })]
            })]
        })
    }

    function d({
        value: e
    }) {
        let r = 2 * Math.PI * 26;
        return (0, t.jsxs)("div", {
            className: "grid place-items-center gap-3",
            children: [(0, t.jsxs)("svg", {
                viewBox: "0 0 64 64",
                className: "size-16 -rotate-90",
                "aria-hidden": !0,
                children: [(0, t.jsx)("circle", {
                    cx: "32",
                    cy: "32",
                    r: 26,
                    fill: "none",
                    stroke: "rgb(13 14 12 / 0.12)",
                    strokeWidth: "3"
                }), (0, t.jsx)("circle", {
                    cx: "32",
                    cy: "32",
                    r: 26,
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeWidth: "3",
                    strokeLinecap: "round",
                    strokeDasharray: r.toFixed(2),
                    strokeDashoffset: (r * (1 - e)).toFixed(2)
                })]
            }), (0, t.jsxs)("span", {
                role: "status",
                className: "text-[0.75rem] font-bold uppercase tracking-[0.2em] text-ink/70 [font-stretch:115%]",
                children: ["Setting the table… ", Math.round(100 * e), "%"]
            })]
        })
    }
    e.s(["ArHost", 0, function() {
        let e = (0, a.useArDish)();
        return (0, n.useEffect)(() => {
            e && (0, o.loadModelViewer)()
        }, [e]), (0, t.jsx)(r.AnimatePresence, {
            children: e ? .model && (0, t.jsx)(c, {
                dish: e
            }, e.id)
        })
    }])
}, 17230, e => {
    "use strict";
    let t = "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";
    e.s(["loadModelViewer", 0, function() {
        if (customElements.get("model-viewer") || document.querySelector(`script[src="${t}"]`)) return;
        let e = document.createElement("script");
        e.type = "module", e.src = t, document.head.appendChild(e)
    }])
}, 25070, e => {
    "use strict";
    var t = e.i(71645);
    let r = null,
        i = new Set;
    e.s(["closeAr", 0, function() {
        r = null, i.forEach(e => e())
    }, "openAr", 0, function(e) {
        e.model && (r = e, i.forEach(e => e()))
    }, "useArDish", 0, function() {
        return (0, t.useSyncExternalStore)(e => (i.add(e), () => i.delete(e)), () => r, () => null)
    }])
}, 87151, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(32181),
        i = e.i(35382),
        n = e.i(91994),
        s = e.i(71645);
    e.s(["Cursor", 0, function() {
        let [e, o] = (0, s.useState)(!1), [a, l] = (0, s.useState)("rest"), [c, d] = (0, s.useState)(!1), u = (0, i.useMotionValue)(-100), m = (0, i.useMotionValue)(-100), h = (0, n.useSpring)(u, {
            stiffness: 900,
            damping: 60,
            mass: .4
        }), p = (0, n.useSpring)(m, {
            stiffness: 900,
            damping: 60,
            mass: .4
        }), f = (0, n.useSpring)(u, {
            stiffness: 260,
            damping: 30,
            mass: .6
        }), g = (0, n.useSpring)(m, {
            stiffness: 260,
            damping: 30,
            mass: .6
        });
        if ((0, s.useEffect)(() => {
                let e = window.matchMedia("(pointer: fine) and (hover: hover)"),
                    t = window.matchMedia("(prefers-reduced-motion: reduce)"),
                    r = () => o(e.matches && !t.matches),
                    i = window.setTimeout(r, 0);
                return e.addEventListener("change", r), t.addEventListener("change", r), () => {
                    window.clearTimeout(i), e.removeEventListener("change", r), t.removeEventListener("change", r)
                }
            }, []), (0, s.useEffect)(() => {
                if (!e) return;
                document.documentElement.classList.add("has-cursor");
                let t = e => {
                        u.set(e.clientX), m.set(e.clientY);
                        let t = e.target,
                            r = t ? .closest("a, button, [role=button], summary, label") ? "link" : t ? .closest("img, video, [data-cursor=view]") ? "view" : "rest";
                        l(e => e === r ? e : r)
                    },
                    r = () => {
                        u.set(-100), m.set(-100)
                    },
                    i = () => d(!0),
                    n = () => d(!1);
                return window.addEventListener("pointermove", t, {
                    passive: !0
                }), document.addEventListener("pointerleave", r), window.addEventListener("pointerdown", i), window.addEventListener("pointerup", n), () => {
                    document.documentElement.classList.remove("has-cursor"), window.removeEventListener("pointermove", t), document.removeEventListener("pointerleave", r), window.removeEventListener("pointerdown", i), window.removeEventListener("pointerup", n)
                }
            }, [e, u, m]), !e) return null;
        let v = "view" === a ? 88 : "link" === a ? 54 : 30;
        return (0, t.jsxs)("div", {
            "aria-hidden": !0,
            className: "pointer-events-none fixed inset-0 z-[90]",
            children: [(0, t.jsx)(r.motion.div, {
                className: "absolute left-0 top-0 rounded-full border border-gold-hi/80 mix-blend-difference",
                style: {
                    x: f,
                    y: g,
                    translateX: "-50%",
                    translateY: "-50%"
                },
                animate: {
                    width: v,
                    height: v,
                    scale: c ? .85 : 1,
                    borderWidth: "rest" === a ? 1 : 1.5
                },
                transition: {
                    type: "spring",
                    stiffness: 380,
                    damping: 28
                },
                children: (0, t.jsx)(r.motion.span, {
                    className: "absolute inset-0 grid place-items-center text-[0.62rem] font-bold uppercase tracking-[0.22em] text-gold-hi [font-stretch:120%]",
                    animate: {
                        opacity: +("view" === a)
                    },
                    children: "Look"
                })
            }), (0, t.jsx)(r.motion.div, {
                className: "absolute left-0 top-0 size-1.5 rounded-full bg-gold-hi",
                style: {
                    x: h,
                    y: p,
                    translateX: "-50%",
                    translateY: "-50%"
                },
                animate: {
                    scale: +("link" !== a)
                }
            })]
        })
    }])
}, 43673, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(32181),
        i = e.i(47414),
        n = e.i(74008),
        s = e.i(76859),
        o = e.i(47834),
        a = e.i(65566);

    function l(e, t) {
        [...t].reverse().forEach(r => {
            let i = e.getVariant(r);
            i && (0, o.setTarget)(e, i), e.variantChildren && e.variantChildren.forEach(e => {
                l(e, t)
            })
        })
    }

    function c() {
        let e = !1,
            t = new Set,
            r = {
                subscribe: e => (t.add(e), () => void t.delete(e)),
                start(r, i) {
                    (0, a.invariant)(e, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                    let n = [];
                    return t.forEach(e => {
                        n.push((0, s.animateVisualElement)(e, r, {
                            transitionOverride: i
                        }))
                    }), Promise.all(n)
                },
                set: r => ((0, a.invariant)(e, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."), t.forEach(e => {
                    var t, i;
                    t = e, Array.isArray(i = r) ? l(t, i) : "string" == typeof i ? l(t, [i]) : (0, o.setTarget)(t, i)
                })),
                stop() {
                    t.forEach(e => {
                        e.values.forEach(e => e.stop())
                    })
                },
                mount: () => (e = !0, () => {
                    e = !1, r.stop()
                })
            };
        return r
    }
    var d = e.i(18566),
        u = e.i(71645);
    e.s(["PageIris", 0, function() {
        let e, s = (0, d.useRouter)(),
            o = (0, d.usePathname)(),
            a = (e = (0, i.useConstant)(c), (0, n.useIsomorphicLayoutEffect)(e.mount, []), e),
            [l, m] = (0, u.useState)({
                x: 50,
                y: 50
            }),
            [h, p] = (0, u.useState)(!1),
            f = (0, u.useRef)(null);
        return (0, u.useEffect)(() => {
            let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
                t = t => {
                    if (e.matches || t.defaultPrevented || 0 !== t.button || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey) return;
                    let r = t.target ? .closest ? .("a[href]");
                    if (!r || "_blank" === r.target || r.hasAttribute("download")) return;
                    let i = new URL(r.href, window.location.href);
                    i.origin === window.location.origin && i.pathname !== window.location.pathname && (t.preventDefault(), f.current = i.pathname + i.search + i.hash, m({
                        x: t.clientX / window.innerWidth * 100,
                        y: t.clientY / window.innerHeight * 100
                    }), p(!0))
                };
            return document.addEventListener("click", t, !0), () => document.removeEventListener("click", t, !0)
        }, []), (0, u.useEffect)(() => {
            if (!h || !f.current) return;
            let e = !0;
            (async () => {
                await a.start({
                    clipPath: `circle(0% at ${l.x}% ${l.y}%)`
                }, {
                    duration: 0
                }), await a.start({
                    clipPath: `circle(150% at ${l.x}% ${l.y}%)`
                }, {
                    duration: .55,
                    ease: [.83, 0, .17, 1]
                }), e && f.current && s.push(f.current)
            })();
            let t = window.setTimeout(() => {
                a.start({
                    clipPath: "circle(0% at 50% 50%)"
                }, {
                    duration: .5
                }).then(() => {
                    f.current = null, p(!1)
                })
            }, 5e3);
            return () => {
                e = !1, window.clearTimeout(t)
            }
        }, [h, l, a, s]), (0, u.useEffect)(() => {
            if (!h) return;
            let e = !0;
            return (async () => {
                await new Promise(e => setTimeout(e, 180)), e && (await a.start({
                    clipPath: "circle(0% at 50% 50%)"
                }, {
                    duration: .7,
                    ease: [.16, 1, .3, 1]
                }), f.current = null, p(!1))
            })(), () => {
                e = !1
            }
        }, [o]), (0, t.jsx)(r.motion.div, {
            "aria-hidden": !0,
            initial: {
                clipPath: "circle(0% at 50% 50%)"
            },
            animate: a,
            className: "pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-ink",
            style: {
                visibility: h ? "visible" : "hidden"
            },
            children: (0, t.jsx)(r.motion.span, {
                className: "foil font-display text-[clamp(4rem,14vw,11rem)] font-semibold leading-none [font-variation-settings:'SOFT'_100,'WONK'_1]",
                initial: {
                    opacity: 0,
                    scale: .9
                },
                animate: h ? {
                    opacity: 1,
                    scale: 1
                } : {
                    opacity: 0,
                    scale: .9
                },
                transition: {
                    duration: .5,
                    delay: .25 * !!h
                },
                children: "Mila"
            })
        })
    }], 43673)
}]);