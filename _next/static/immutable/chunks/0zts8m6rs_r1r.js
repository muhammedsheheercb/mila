(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 10542, 42980, e => {
    "use strict";
    var t = e.i(60140),
        r = e.i(30551),
        n = e.i(86427),
        s = e.i(65566),
        a = e.i(71645),
        o = e.i(60830),
        i = e.i(87022);

    function l(e) {
        return !("u" < typeof window) && (e ? (0, r.supportsViewTimeline)() : (0, r.supportsScrollTimeline)())
    }
    var c = e.i(61327),
        f = e.i(83920),
        u = e.i(25791);
    let d = () => ({
            current: 0,
            offset: [],
            progress: 0,
            scrollLength: 0,
            targetOffset: 0,
            targetLength: 0,
            containerLength: 0,
            velocity: 0
        }),
        p = () => ({
            time: 0,
            x: d(),
            y: d()
        }),
        h = {
            x: {
                length: "Width",
                position: "Left"
            },
            y: {
                length: "Height",
                position: "Top"
            }
        };
    var m = e.i(76959);
    let g = {
        start: 0,
        center: .5,
        end: 1
    };

    function x(e, t, r = 0) {
        let n = 0;
        if (e in g && (e = g[e]), "string" == typeof e) {
            let t = parseFloat(e);
            e.endsWith("px") ? n = t : e.endsWith("%") ? e = t / 100 : e.endsWith("vw") ? n = t / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? n = t / 100 * document.documentElement.clientHeight : e = t
        }
        return "number" == typeof e && (n = t * e), r + n
    }
    let y = [0, 0],
        v = [
            [0, 0],
            [1, 1]
        ];
    var b = e.i(72846);
    let j = new WeakMap,
        w = new WeakMap,
        _ = new WeakMap,
        N = new WeakMap,
        k = e => e === document.scrollingElement ? window : e;

    function T(e, {
        container: t = document.scrollingElement,
        trackContentSize: r = !1,
        ...n
    } = {}) {
        if (!t) return o.noop;
        let s = _.get(t);
        s || (s = new Set, _.set(t, s));
        let a = function(e, t, r, n = {}) {
            let {
                target: s
            } = n, a = s || n.offset;
            return {
                measure: t => {
                    if (a) {
                        for (let e in r.time = t.time, h) {
                            let {
                                offset: n
                            } = r[e];
                            Object.assign(r[e], t[e]), r[e].offset = n
                        }
                        if (s && s !== e) {
                            let t = function(e, t) {
                                    let r = {
                                            x: 0,
                                            y: 0
                                        },
                                        n = e;
                                    for (; n && n !== t;)
                                        if ((0, b.isHTMLElement)(n)) r.x += n.offsetLeft, r.y += n.offsetTop, n = n.offsetParent;
                                        else if ("svg" === n.tagName) {
                                        let e = n.getBoundingClientRect(),
                                            t = (n = n.parentElement).getBoundingClientRect();
                                        r.x += e.left - t.left, r.y += e.top - t.top
                                    } else if (n instanceof SVGGraphicsElement) {
                                        let {
                                            x: e,
                                            y: t
                                        } = n.getBBox();
                                        r.x += e, r.y += t;
                                        let s = null,
                                            a = n.parentNode;
                                        for (; !s;) "svg" === a.tagName && (s = a), a = n.parentNode;
                                        n = s
                                    } else break;
                                    return r
                                }(s, e),
                                n = "getBBox" in s && "svg" !== s.tagName ? s.getBBox() : {
                                    width: s.clientWidth,
                                    height: s.clientHeight
                                };
                            r.x.targetOffset = t.x, r.y.targetOffset = t.y, r.x.targetLength = n.width, r.y.targetLength = n.height
                        }! function(e, t) {
                            let {
                                offset: r = v,
                                axis: n = "y"
                            } = t, s = e[n];
                            s.offset.length = 0;
                            let a = r.length;
                            for (let e = 0; e < a; e++) s.offset[e] = function(e, t, r, n) {
                                let s = Array.isArray(e) ? e : y,
                                    a = 0;
                                return "number" == typeof e ? s = [e, e] : "string" == typeof e && (s = (e = e.trim()).includes(" ") ? e.split(" ") : [e, g[e] ? e : "0"]), (a = x(s[0], r, n)) - x(s[1], t)
                            }(r[e], s.containerLength, s.targetLength, s.targetOffset);
                            s.progress = (0, m.clamp)(0, 1, function(e, t) {
                                let r = e.length - 1;
                                if (r < 1) return 0;
                                let n = e[0] > e[r],
                                    s = t => e[n ? r - t : t];
                                if (e[0] === e[1] && t < s(0)) return +!!n;
                                let a = 0;
                                for (; a < r - 1 && t >= s(a + 1);) a++;
                                let o = (a + (0, f.progress)(s(a), s(a + 1), t)) / r;
                                return n ? 1 - o : o
                            }(s.offset, s.current))
                        }(r, n)
                    }
                },
                notify: e => t(a ? r : e)
            }
        }(t, e, p(), n);
        if (s.add(a), !j.has(t)) {
            let e = p(),
                r = () => {
                    var r = i.frameData.timestamp;
                    for (let n in h) ! function(e, t, r, n) {
                        let s = r[t],
                            {
                                length: a,
                                position: o
                            } = h[t],
                            i = s.current,
                            l = r.time;
                        s.current = Math.abs(e[`scroll${o}`]), s.containerLength = e[`client${a}`], s.targetLength = e[`scroll${a}`], s.scrollLength = s.targetLength - s.containerLength, s.offset.length = 0, s.offset[0] = 0, s.offset[1] = s.scrollLength, s.progress = (0, f.progress)(0, s.scrollLength, s.current);
                        let c = n - l;
                        s.velocity = c > 50 ? 0 : (0, u.velocityPerSecond)(s.current - i, c)
                    }(t, n, e, r);
                    for (let t of (e.time = r, s)) t.measure(e);
                    i.frame.preUpdate(n)
                },
                n = () => {
                    for (let t of s) t.notify(e)
                },
                a = () => i.frame.read(r);
            j.set(t, a);
            let o = k(t);
            window.addEventListener("resize", a), t !== document.documentElement && w.set(t, (0, c.resize)(t, a)), o.addEventListener("scroll", a), a()
        }
        if (r && !N.has(t)) {
            let e = j.get(t),
                r = {
                    width: t.scrollWidth,
                    height: t.scrollHeight
                },
                n = i.frame.read(() => {
                    let n = t.scrollWidth,
                        s = t.scrollHeight;
                    (r.width !== n || r.height !== s) && (e(), r.width = n, r.height = s)
                }, !0);
            N.set(t, n)
        }
        let l = j.get(t);
        return i.frame.read(l, !1, !0), () => {
            (0, i.cancelFrame)(l);
            let e = _.get(t);
            if (!e || (e.delete(a), e.size)) return;
            _.delete(t);
            let r = j.get(t);
            j.delete(t), r && (k(t).removeEventListener("scroll", r), w.get(t) ? .(), window.removeEventListener("resize", r));
            let n = N.get(t);
            n && ((0, i.cancelFrame)(n), N.delete(t))
        }
    }
    let E = [
            [
                [
                    [0, 1],
                    [1, 1]
                ], "entry"
            ],
            [
                [
                    [0, 0],
                    [1, 0]
                ], "exit"
            ],
            [
                [
                    [1, 0],
                    [0, 1]
                ], "cover"
            ],
            [v, "contain"]
        ],
        S = {
            start: 0,
            end: 1
        };

    function O(e) {
        if (!e) return {
            rangeStart: "contain 0%",
            rangeEnd: "contain 100%"
        };
        for (let [t, r] of E)
            if (function(e, t) {
                    let r = function(e) {
                        if (2 !== e.length) return;
                        let t = [];
                        for (let r of e)
                            if (Array.isArray(r)) t.push(r);
                            else {
                                if ("string" != typeof r) return;
                                let e = function(e) {
                                    let t = e.trim().split(/\s+/);
                                    if (2 !== t.length) return;
                                    let r = S[t[0]],
                                        n = S[t[1]];
                                    if (void 0 !== r && void 0 !== n) return [r, n]
                                }(r);
                                if (!e) return;
                                t.push(e)
                            }
                        return t
                    }(e);
                    if (!r) return !1;
                    for (let e = 0; e < 2; e++) {
                        let n = r[e],
                            s = t[e];
                        if (n[0] !== s[0] || n[1] !== s[1]) return !1
                    }
                    return !0
                }(e, t)) return {
                rangeStart: `${r} 0%`,
                rangeEnd: `${r} 100%`
            }
    }
    let P = new Map;

    function $(e) {
        let t = {
                value: 0
            },
            r = T(r => {
                t.value = 100 * r[e.axis].progress
            }, e);
        return {
            currentTime: t,
            cancel: r
        }
    }

    function L(e, {
        axis: t = "y",
        source: r,
        container: n = document.scrollingElement,
        ...s
    } = {}) {
        let a, c, f;
        if (!n) return o.noop;
        let u = {
            axis: t,
            container: r || n,
            ...s
        };
        return "function" == typeof e ? T(r => e(r[t].progress, r), u) : (a = function({
            container: e,
            ...t
        }) {
            let {
                axis: r
            } = t, n = P.get(e);
            n || (n = new Map, P.set(e, n));
            let s = t.target ? ? "self",
                a = n.get(s);
            a || (a = {}, n.set(s, a));
            let o = r + (t.offset ? ? []).join(",");
            return a[o] || (t.target && l(t.target) ? O(t.offset) ? a[o] = new ViewTimeline({
                subject: t.target,
                axis: r
            }) : a[o] = $({
                container: e,
                ...t
            }) : l() ? a[o] = new ScrollTimeline({
                source: e,
                axis: r
            }) : a[o] = $({
                container: e,
                ...t
            })), a[o]
        }(u), c = u.target ? O(u.offset) : void 0, f = u.target ? l(u.target) && !!c : l(), e.attachTimeline({
            timeline: f ? a : void 0,
            ...c && f && {
                rangeStart: c.rangeStart,
                rangeEnd: c.rangeEnd
            },
            observe: e => {
                var t;
                let r, n;
                return e.pause(), t = t => {
                    e.time = e.iterationDuration * t
                }, n = () => {
                    let {
                        currentTime: e
                    } = a, n = (null === e ? 0 : e.value) / 100;
                    r !== n && t(n), r = n
                }, i.frame.preUpdate(n, !0), () => (0, i.cancelFrame)(n)
            }
        }))
    }
    var C = e.i(47414),
        M = e.i(74008);
    let R = () => ({
            scrollX: (0, n.motionValue)(0),
            scrollY: (0, n.motionValue)(0),
            scrollXProgress: (0, n.motionValue)(0),
            scrollYProgress: (0, n.motionValue)(0)
        }),
        A = e => !!e && !e.current;

    function B(e, r, n, s) {
        return {
            factory: a => {
                let o, i = () => {
                    A(n) || A(s) ? t.microtask.read(i) : o = L(a, { ...r,
                        axis: e,
                        container: n ? .current || void 0,
                        target: s ? .current || void 0
                    })
                };
                return t.microtask.read(i), () => {
                    (0, t.cancelMicrotask)(i), o ? .()
                }
            },
            times: [0, 1],
            keyframes: [0, 1],
            ease: e => e,
            duration: 1
        }
    }
    e.s(["useScroll", 0, function({
        container: e,
        target: n,
        ...o
    } = {}) {
        var i;
        let l = (0, C.useConstant)(R);
        i = o.offset, !("u" < typeof window) && (n ? (0, r.supportsViewTimeline)() && !!O(i) : (0, r.supportsScrollTimeline)()) && (l.scrollXProgress.accelerate = B("x", o, e, n), l.scrollYProgress.accelerate = B("y", o, e, n));
        let c = (0, a.useRef)(null),
            f = (0, a.useRef)(!1),
            u = (0, a.useCallback)(() => (c.current = L((e, {
                x: t,
                y: r
            }) => {
                l.scrollX.set(t.current), l.scrollXProgress.set(t.progress), l.scrollY.set(r.current), l.scrollYProgress.set(r.progress)
            }, { ...o,
                container: e ? .current || void 0,
                target: n ? .current || void 0
            }), () => {
                c.current ? .()
            }), [e, n, JSON.stringify(o.offset)]);
        return (0, M.useIsomorphicLayoutEffect)(() => {
            if (f.current = !1, !(A(e) || A(n))) return u();
            f.current = !0
        }, [u]), (0, a.useEffect)(() => {
            let r;
            if (!f.current) return;
            let a = () => {
                let t = A(e),
                    a = A(n);
                (0, s.invariant)(!t, "Container ref is defined but not hydrated", "use-scroll-ref"), (0, s.invariant)(!a, "Target ref is defined but not hydrated", "use-scroll-ref"), t || a || (r = u())
            };
            return t.microtask.read(a), () => {
                (0, t.cancelMicrotask)(a), r ? .()
            }
        }, [u]), l
    }], 10542);
    var W = e.i(43476),
        F = e.i(32181),
        I = e.i(10210);
    let U = ["var(--color-bottle)", "var(--color-terracotta)", "#fff", "var(--color-leaf)", "var(--color-terracotta)", "#fff"];

    function D({
        r0: e,
        r1: t,
        n: r = 36
    }) {
        let n = (e, t) => `${(Math.cos(t)*e).toFixed(2)},${(Math.sin(t)*e).toFixed(2)}`;
        return (0, W.jsx)("g", {
            children: Array.from({
                length: r
            }, (s, a) => {
                let o = a / r * Math.PI * 2,
                    i = (a + 1) / r * Math.PI * 2,
                    l = (o + i) / 2;
                return (0, W.jsxs)("g", {
                    children: [(0, W.jsx)("polygon", {
                        points: `${n(e,o)} ${n(t,l)} ${n(e,i)}`,
                        fill: U[a % U.length]
                    }), (0, W.jsx)("polygon", {
                        points: `${n(t,o)} ${n(e,l)} ${n(t,i)}`,
                        fill: U[(a + 2) % U.length],
                        opacity: "0.85"
                    })]
                }, a)
            })
        })
    }
    e.s(["Badge", 0, function({
        className: e
    }) {
        let t = (0, I.useReduced)();
        return (0, W.jsxs)("div", {
            className: `relative aspect-square ${e??""}`,
            children: [(0, W.jsx)("div", {
                className: "absolute inset-0 rounded-full shadow-[0_18px_40px_-10px_rgb(0_0_0/0.9),0_0_0_1px_rgb(0_0_0/0.6)]"
            }), (0, W.jsxs)(F.motion.svg, {
                "aria-hidden": !0,
                viewBox: "-100 -100 200 200",
                className: "absolute inset-0 h-full w-full will-change-transform",
                animate: t ? void 0 : {
                    rotate: 360
                },
                transition: {
                    duration: 90,
                    ease: "linear",
                    repeat: 1 / 0
                },
                children: [(0, W.jsx)("circle", {
                    r: "99",
                    fill: "#0b0c0b"
                }), (0, W.jsx)(D, {
                    r0: 70,
                    r1: 96,
                    n: 30
                }), (0, W.jsx)("circle", {
                    r: "97.5",
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeWidth: "2.4"
                }), (0, W.jsx)("circle", {
                    r: "69",
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeWidth: "2.4"
                })]
            }), (0, W.jsxs)("div", {
                className: "absolute inset-[16.5%] flex flex-col items-center justify-center rounded-full bg-cream shadow-[inset_0_2px_0_rgb(255_255_255/0.8),inset_0_-6px_14px_rgb(120_80_30/0.25)]",
                children: [(0, W.jsx)("span", {
                    className: "foil font-display text-[2.35em] font-semibold leading-[0.95] [font-variation-settings:'SOFT'_100,'WONK'_1,'opsz'_144]",
                    children: "Mila"
                }), (0, W.jsx)("span", {
                    className: "mt-[0.2em] text-[0.5em] font-bold uppercase tracking-[0.34em] text-gold [font-stretch:120%]",
                    children: "Café"
                })]
            })]
        })
    }, "RingTiles", 0, D, "WaveTiles", 0, function({
        className: e,
        scale: t = 1.8
    }) {
        let r = (0, a.useId)().replace(/:/g, ""),
            n = e => `M-2 ${e} Q 8 ${e-5} 18 ${e} T 38 ${e} T 58 ${e}`,
            s = (0, W.jsxs)("g", {
                children: [(0, W.jsx)("rect", {
                    width: "40",
                    height: "40",
                    fill: "#090a09"
                }), [8, 20, 32].map(e => (0, W.jsxs)("g", {
                    children: [(0, W.jsx)("path", {
                        d: n(e + 2.6),
                        stroke: "#000",
                        strokeWidth: "9",
                        fill: "none"
                    }), (0, W.jsx)("path", {
                        d: n(e),
                        stroke: `url(#${r}-body)`,
                        strokeWidth: "7.6",
                        fill: "none"
                    }), (0, W.jsx)("path", {
                        d: n(e - 1.8),
                        stroke: "#fff",
                        strokeOpacity: "0.1",
                        strokeWidth: "2.6",
                        fill: "none"
                    }), (0, W.jsx)("path", {
                        d: n(e - 2.9),
                        stroke: "#fff",
                        strokeOpacity: "0.34",
                        strokeWidth: "0.7",
                        fill: "none"
                    })]
                }, e)), (0, W.jsx)("rect", {
                    width: "40",
                    height: "40",
                    fill: `url(#${r}-glaze)`
                }), (0, W.jsx)("rect", {
                    x: "0.3",
                    y: "0.3",
                    width: "39.4",
                    height: "39.4",
                    fill: "none",
                    stroke: "#000",
                    strokeWidth: "0.6"
                })]
            });
        return (0, W.jsxs)("svg", {
            "aria-hidden": !0,
            className: e,
            width: "100%",
            height: "100%",
            children: [(0, W.jsxs)("defs", {
                children: [(0, W.jsxs)("linearGradient", {
                    id: `${r}-body`,
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [(0, W.jsx)("stop", {
                        offset: "0",
                        stopColor: "#3a3c3a"
                    }), (0, W.jsx)("stop", {
                        offset: "0.45",
                        stopColor: "#171817"
                    }), (0, W.jsx)("stop", {
                        offset: "1",
                        stopColor: "#050505"
                    })]
                }), (0, W.jsxs)("linearGradient", {
                    id: `${r}-glaze`,
                    x1: "0",
                    y1: "0",
                    x2: "1",
                    y2: "1",
                    children: [(0, W.jsx)("stop", {
                        offset: "0",
                        stopColor: "#fff",
                        stopOpacity: "0.07"
                    }), (0, W.jsx)("stop", {
                        offset: "0.5",
                        stopColor: "#fff",
                        stopOpacity: "0"
                    }), (0, W.jsx)("stop", {
                        offset: "1",
                        stopColor: "#000",
                        stopOpacity: "0.25"
                    })]
                }), (0, W.jsx)("clipPath", {
                    id: `${r}-clip`,
                    children: (0, W.jsx)("rect", {
                        width: "40",
                        height: "40"
                    })
                }), (0, W.jsxs)("pattern", {
                    id: `${r}-p`,
                    width: "80",
                    height: "80",
                    patternUnits: "userSpaceOnUse",
                    patternTransform: `scale(${t})`,
                    children: [(0, W.jsx)("g", {
                        clipPath: `url(#${r}-clip)`,
                        children: s
                    }), (0, W.jsx)("g", {
                        transform: "translate(40 0) rotate(90 20 20)",
                        clipPath: `url(#${r}-clip)`,
                        children: s
                    }), (0, W.jsx)("g", {
                        transform: "translate(0 40) rotate(90 20 20)",
                        clipPath: `url(#${r}-clip)`,
                        children: s
                    }), (0, W.jsx)("g", {
                        transform: "translate(40 40)",
                        clipPath: `url(#${r}-clip)`,
                        children: s
                    })]
                })]
            }), (0, W.jsx)("rect", {
                width: "100%",
                height: "100%",
                fill: `url(#${r}-p)`
            })]
        })
    }], 42980)
}, 22016, (e, t, r) => {
    "use strict";
    e.i(47167), Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        default: function() {
            return x
        },
        useLinkStatus: function() {
            return v
        }
    };
    for (var s in n) Object.defineProperty(r, s, {
        enumerable: !0,
        get: n[s]
    });
    let a = e.r(90809),
        o = e.r(43476),
        i = a._(e.r(71645)),
        l = e.r(95057),
        c = e.r(8372),
        f = e.r(18581),
        u = e.r(18967),
        d = e.r(5550),
        p = e.r(88540),
        h = e.r(91949),
        m = e.r(73668),
        g = e.r(9396);

    function x(t) {
        var r;
        let n, s, a, [x, v] = (0, i.useOptimistic)(h.IDLE_LINK_STATUS),
            b = (0, i.useRef)(null),
            {
                href: j,
                as: w,
                children: _,
                prefetch: N = null,
                passHref: k,
                replace: T,
                shallow: E,
                scroll: S,
                onClick: O,
                onMouseEnter: P,
                onTouchStart: $,
                legacyBehavior: L = !1,
                onNavigate: C,
                transitionTypes: M,
                ref: R,
                unstable_dynamicOnHover: A,
                ...B
            } = t;
        n = _, L && ("string" == typeof n || "number" == typeof n) && (n = (0, o.jsx)("a", {
            children: n
        }));
        let W = i.default.useContext(c.AppRouterContext),
            F = !1 !== N,
            I = !1 === N ? "none" : !0 === N ? "full" : "auto",
            U = "none" !== I ? "auto" === I ? g.FetchStrategy.PPR : g.FetchStrategy.Full : g.FetchStrategy.PPR,
            D = "string" == typeof(r = w || j) ? r : (0, l.formatUrl)(r);
        if (L) {
            if (n ? .$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                value: "E863",
                enumerable: !1,
                configurable: !0
            });
            s = i.default.Children.only(n)
        }
        let z = L ? s && "object" == typeof s && s.ref : R,
            K, V = i.default.useCallback(e => (null !== W && (b.current = (0, h.mountLinkInstance)(e, D, W, U, F, v, K)), () => {
                b.current && ((0, h.unmountLinkForCurrentNavigation)(b.current), b.current = null), (0, h.unmountPrefetchableInstance)(e)
            }), [F, D, W, U, v, K]),
            X = {
                ref: (0, f.useMergedRef)(V, z),
                onClick(t) {
                    L || "function" != typeof O || O(t), L && s.props && "function" == typeof s.props.onClick && s.props.onClick(t), !W || t.defaultPrevented || function(t, r, n, s, a, o, l, c = "none") {
                        if ("u" > typeof window) {
                            let f, {
                                nodeName: u
                            } = t.currentTarget;
                            if ("A" === u.toUpperCase() && ((f = t.currentTarget.getAttribute("target")) && "_self" !== f || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download")) return;
                            if (!(0, m.isLocalURL)(r)) {
                                s && (t.preventDefault(), location.replace(r));
                                return
                            }
                            if (t.preventDefault(), o) {
                                let e = !1;
                                if (o({
                                        preventDefault: () => {
                                            e = !0
                                        }
                                    }), e) return
                            }
                            let {
                                dispatchNavigateAction: d
                            } = e.r(99781);
                            i.default.startTransition(() => {
                                d(r, s ? "replace" : "push", !1 === a ? p.ScrollBehavior.NoScroll : p.ScrollBehavior.Default, n.current, l, c)
                            })
                        }
                    }(t, D, b, T, S, C, M, I)
                },
                onMouseEnter(e) {
                    L || "function" != typeof P || P(e), L && s.props && "function" == typeof s.props.onMouseEnter && s.props.onMouseEnter(e), W && F && (0, h.onNavigationIntent)(e.currentTarget, !0 === A)
                },
                onTouchStart: function(e) {
                    L || "function" != typeof $ || $(e), L && s.props && "function" == typeof s.props.onTouchStart && s.props.onTouchStart(e), W && F && (0, h.onNavigationIntent)(e.currentTarget, !0 === A)
                }
            };
        return (0, u.isAbsoluteUrl)(D) ? X.href = D : L && !k && ("a" !== s.type || "href" in s.props) || (X.href = (0, d.addBasePath)(D)), a = L ? i.default.cloneElement(s, X) : (0, o.jsx)("a", { ...B,
            ...X,
            children: n
        }), (0, o.jsx)(y.Provider, {
            value: x,
            children: a
        })
    }
    let y = (0, i.createContext)(h.IDLE_LINK_STATUS),
        v = () => (0, i.useContext)(y);
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 73668, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let n = e.r(18967),
        s = e.r(52817);

    function a(e) {
        if (!(0, n.isAbsoluteUrl)(e)) return !0;
        try {
            let t = (0, n.getLocationOrigin)(),
                r = new URL(e, t);
            return r.origin === t && (0, s.hasBasePath)(r.pathname)
        } catch (e) {
            return !1
        }
    }
}, 98183, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        assign: function() {
            return l
        },
        searchParamsToUrlQuery: function() {
            return a
        },
        urlQueryToSearchParams: function() {
            return i
        }
    };
    for (var s in n) Object.defineProperty(r, s, {
        enumerable: !0,
        get: n[s]
    });

    function a(e) {
        let t = {};
        for (let [r, n] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = n : Array.isArray(e) ? e.push(n) : t[r] = [e, n]
        }
        return t
    }

    function o(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }

    function i(e) {
        let t = new URLSearchParams;
        for (let [r, n] of Object.entries(e))
            if (Array.isArray(n))
                for (let e of n) t.append(r, o(e));
            else t.set(r, o(n));
        return t
    }

    function l(e, ...t) {
        for (let r of t) {
            for (let t of r.keys()) e.delete(t);
            for (let [t, n] of r.entries()) e.append(t, n)
        }
        return e
    }
}, 95057, (e, t, r) => {
    "use strict";
    e.i(47167), Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        formatUrl: function() {
            return i
        },
        formatWithValidation: function() {
            return c
        },
        urlObjectKeys: function() {
            return l
        }
    };
    for (var s in n) Object.defineProperty(r, s, {
        enumerable: !0,
        get: n[s]
    });
    let a = e.r(90809)._(e.r(98183)),
        o = /https?|ftp|gopher|file/;

    function i(e) {
        let {
            auth: t,
            hostname: r
        } = e, n = e.protocol || "", s = e.pathname || "", i = e.hash || "", l = e.query || "", c = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? c = t + e.host : r && (c = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (c += ":" + e.port)), l && "object" == typeof l && (l = String(a.urlQueryToSearchParams(l)));
        let f = e.search || l && `?${l}` || "";
        return n && !n.endsWith(":") && (n += ":"), e.slashes || (!n || o.test(n)) && !1 !== c ? (c = "//" + (c || ""), s && "/" !== s[0] && (s = "/" + s)) : c || (c = ""), i && "#" !== i[0] && (i = "#" + i), f && "?" !== f[0] && (f = "?" + f), s = s.replace(/[?#]/g, encodeURIComponent), f = f.replace("#", "%23"), `${n}${c}${s}${f}${i}`
    }
    let l = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

    function c(e) {
        return i(e)
    }
}, 18967, (e, t, r) => {
    "use strict";
    e.i(47167), Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        DecodeError: function() {
            return x
        },
        MiddlewareNotFoundError: function() {
            return j
        },
        MissingStaticPage: function() {
            return b
        },
        NormalizeError: function() {
            return y
        },
        PageNotFoundError: function() {
            return v
        },
        SP: function() {
            return m
        },
        ST: function() {
            return g
        },
        WEB_VITALS: function() {
            return a
        },
        execOnce: function() {
            return o
        },
        getDisplayName: function() {
            return u
        },
        getLocationOrigin: function() {
            return c
        },
        getURL: function() {
            return f
        },
        isAbsoluteUrl: function() {
            return l
        },
        isResSent: function() {
            return d
        },
        loadGetInitialProps: function() {
            return h
        },
        normalizeRepeatedSlashes: function() {
            return p
        },
        stringifyError: function() {
            return w
        }
    };
    for (var s in n) Object.defineProperty(r, s, {
        enumerable: !0,
        get: n[s]
    });
    let a = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

    function o(e) {
        let t, r = !1;
        return (...n) => (r || (r = !0, t = e(...n)), t)
    }
    let i = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
        l = e => {
            let t = e.charCodeAt(0);
            return !!(t >= 65 && t <= 90 || t >= 97 && t <= 122) && i.test(e)
        };

    function c() {
        let {
            protocol: e,
            hostname: t,
            port: r
        } = window.location;
        return `${e}//${t}${r?":"+r:""}`
    }

    function f() {
        let {
            href: e
        } = window.location, t = c();
        return e.substring(t.length)
    }

    function u(e) {
        return "string" == typeof e ? e : e.displayName || e.name || "Unknown"
    }

    function d(e) {
        return e.finished || e.headersSent
    }

    function p(e) {
        let t = e.split("?");
        return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    }
    async function h(e, t) {
        let r = t.res || t.ctx && t.ctx.res;
        if (!e.getInitialProps) return t.ctx && t.Component ? {
            pageProps: await h(t.Component, t.ctx)
        } : {};
        let n = await e.getInitialProps(t);
        if (r && d(r)) return n;
        if (!n) throw Object.defineProperty(Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`), "__NEXT_ERROR_CODE", {
            value: "E1025",
            enumerable: !1,
            configurable: !0
        });
        return n
    }
    let m = "u" > typeof performance,
        g = m && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class x extends Error {}
    class y extends Error {}
    class v extends Error {
        constructor(e) {
            super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`
        }
    }
    class b extends Error {
        constructor(e, t) {
            super(), this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class j extends Error {
        constructor() {
            super(), this.code = "ENOENT", this.message = "Cannot find the middleware module"
        }
    }

    function w(e) {
        return JSON.stringify({
            message: e.message,
            stack: e.stack
        })
    }
}, 81469, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(22016),
        n = e.i(32181),
        s = e.i(10542),
        a = e.i(95420),
        o = e.i(71645),
        i = e.i(78303),
        l = e.i(42980),
        c = e.i(47133),
        f = e.i(49142),
        u = e.i(10210);

    function d({
        signs: e,
        from: s,
        className: a
    }) {
        let o = (0, u.useReduced)();
        return (0, t.jsx)("ul", {
            className: `grid w-full max-w-md grid-cols-2 gap-3 sm:gap-4 lg:flex lg:w-auto lg:max-w-none lg:flex-1 ${a??""}`,
            children: e.map((e, a) => (0, t.jsx)(n.motion.li, {
                initial: !o && {
                    rotateX: -85,
                    y: 30,
                    opacity: 0
                },
                whileInView: {
                    rotateX: 0,
                    y: 0,
                    opacity: 1
                },
                viewport: {
                    once: !0,
                    margin: "0px 0px -8% 0px"
                },
                transition: {
                    duration: .9,
                    delay: .15 + (s + a) * .09,
                    ease: [.16, 1, .3, 1]
                },
                style: {
                    transformPerspective: 700
                },
                children: (0, t.jsx)(r.default, {
                    href: `/menu#${e.key}`,
                    className: "sign min-h-14 w-full px-4 py-4 text-[clamp(0.95rem,1.5vw,1.45rem)] transition-transform duration-300 ease-out-expo hover:-translate-y-1.5 active:translate-y-0.5 lg:min-w-[12rem] lg:px-7 lg:py-5",
                    style: {
                        "--sign": e.tone
                    },
                    children: e.word
                })
            }, e.key))
        })
    }

    function p({
        children: e
    }) {
        return (0, t.jsx)("p", {
            className: "mb-4 text-[12px] font-bold uppercase tracking-[0.3em] text-gold-hi/85 [font-stretch:120%]",
            children: e
        })
    }

    function h() {
        return (0, t.jsx)("span", {
            "aria-hidden": !0,
            className: "h-1.5 w-1.5 rotate-45 bg-gold"
        })
    }
    e.s(["Footer", 0, function({
        data: e
    }) {
        let m = (0, o.useRef)(null),
            g = (0, u.useReduced)(),
            {
                scrollYProgress: x
            } = (0, s.useScroll)({
                target: m,
                offset: ["start end", "end end"]
            }),
            y = (0, a.useTransform)(x, e => `${-60+120*e}%`),
            v = new Date().getFullYear(),
            [b, j] = [f.SIGNS.slice(0, 2), f.SIGNS.slice(2)];
        return (0, t.jsxs)("footer", {
            ref: m,
            className: "relative overflow-clip bg-ink text-cream",
            children: [(0, t.jsxs)("div", {
                className: "relative border-y border-black shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]",
                children: [(0, t.jsx)(l.WaveTiles, {
                    className: "absolute inset-0"
                }), (0, t.jsx)(n.motion.div, {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute inset-y-0 left-0 w-full will-change-transform motion-reduce:hidden",
                    style: {
                        x: y
                    },
                    children: (0, t.jsx)("div", {
                        className: "h-full w-full bg-[linear-gradient(105deg,transparent_30%,rgb(255_255_255/0.13)_45%,rgb(255_255_255/0.2)_50%,rgb(255_255_255/0.13)_55%,transparent_70%)] mix-blend-screen"
                    })
                }), (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.35),transparent_22%,transparent_78%,rgb(0_0_0/0.55))]"
                }), (0, t.jsxs)("nav", {
                    "aria-label": "The four signs",
                    className: "relative mx-auto flex max-w-[1400px] flex-col items-center gap-8 px-4 py-12 sm:px-8 lg:flex-row lg:justify-center lg:gap-10 lg:py-16",
                    children: [(0, t.jsx)(r.default, {
                        href: "/",
                        "aria-label": `${e.name}, home`,
                        className: "order-first transition-transform duration-700 ease-out-expo hover:scale-[1.03] lg:order-none lg:mx-4",
                        children: (0, t.jsx)(n.motion.div, {
                            initial: !g && {
                                scale: .6,
                                rotate: -40,
                                opacity: 0
                            },
                            whileInView: {
                                scale: 1,
                                rotate: 0,
                                opacity: 1
                            },
                            viewport: {
                                once: !0,
                                margin: "0px 0px -10% 0px"
                            },
                            transition: {
                                type: "spring",
                                stiffness: 70,
                                damping: 14
                            },
                            children: (0, t.jsx)(l.Badge, {
                                className: "w-[200px] text-[19px] sm:w-[220px] sm:text-[21px] lg:w-[250px] lg:text-[24px]"
                            })
                        })
                    }), (0, t.jsx)(d, {
                        signs: b,
                        from: 0,
                        className: "lg:order-first lg:justify-end"
                    }), (0, t.jsx)(d, {
                        signs: j,
                        from: 2,
                        className: "lg:justify-start"
                    })]
                })]
            }), (0, t.jsx)("div", {
                className: "relative border-b border-cream/10 bg-[#050505] py-3.5 shadow-[0_14px_24px_-14px_rgb(0_0_0/0.9)]",
                children: (0, t.jsx)(i.Marquee, {
                    duration: 38,
                    className: "text-cream/85",
                    children: Array.from({
                        length: 3
                    }, (e, r) => (0, t.jsxs)("span", {
                        className: "flex items-center gap-8 pr-8 text-[0.8rem] font-bold uppercase tracking-[0.3em] [font-stretch:120%]",
                        children: [(0, t.jsx)("span", {
                            className: "font-display text-[1.15rem] font-semibold normal-case tracking-normal text-cream [font-variation-settings:'SOFT'_100,'WONK'_1]",
                            children: "milacafe"
                        }), (0, t.jsx)(h, {}), (0, t.jsx)("span", {
                            children: "Eat-in"
                        }), (0, t.jsx)(h, {}), (0, t.jsx)("span", {
                            children: "Takeaway"
                        }), (0, t.jsx)(h, {}), (0, t.jsx)("span", {
                            children: "Delivery"
                        }), (0, t.jsx)(h, {})]
                    }, r))
                })
            }), (0, t.jsxs)("div", {
                className: "relative mx-auto grid max-w-[1400px] gap-10 px-4 pb-10 pt-14 sm:px-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-12",
                children: [(0, t.jsxs)("div", {
                    children: [(0, t.jsxs)("p", {
                        className: "font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-medium leading-[1.02] tracking-[-0.01em] [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                        children: ["Through the round window, ", (0, t.jsx)("span", {
                            className: "foil italic",
                            children: "and in."
                        })]
                    }), (0, t.jsx)("a", {
                        href: c.BOOK_URL,
                        className: "sign mt-7 min-h-12 px-6 py-3.5 text-[0.95rem] transition-transform duration-300 ease-out-expo hover:-translate-y-1 active:translate-y-0.5",
                        style: {
                            "--sign": "var(--color-coral)"
                        },
                        children: "Book a table"
                    })]
                }), (0, t.jsxs)("div", {
                    children: [(0, t.jsx)(p, {
                        children: "Find your way"
                    }), (0, t.jsx)("ul", {
                        className: "grid gap-0.5",
                        children: c.NAV.map(e => (0, t.jsx)("li", {
                            children: (0, t.jsxs)(r.default, {
                                href: e.href,
                                className: "group inline-flex min-h-11 items-center font-display text-[1.35rem] [font-variation-settings:'SOFT'_80,'WONK'_1]",
                                children: [(0, t.jsx)("span", {
                                    className: "h-px w-0 bg-gold-hi transition-[width,margin] duration-500 ease-out-expo group-hover:mr-3 group-hover:w-6"
                                }), e.label]
                            })
                        }, e.href))
                    })]
                }), (0, t.jsxs)("div", {
                    children: [(0, t.jsx)(p, {
                        children: "Visit"
                    }), e.address ? (0, t.jsx)("address", {
                        className: "whitespace-pre-line text-[1rem] not-italic leading-relaxed text-cream/80",
                        children: e.address
                    }) : (0, t.jsx)("p", {
                        className: "text-cream/60",
                        children: "Address coming soon."
                    }), (0, t.jsxs)("div", {
                        className: "mt-2 flex flex-wrap gap-x-6",
                        children: [e.mapsUrl && (0, t.jsxs)("a", {
                            href: e.mapsUrl,
                            target: "_blank",
                            rel: "noreferrer",
                            className: "inline-flex min-h-11 items-center gap-2 text-[0.78rem] font-bold uppercase tracking-[0.2em] text-gold-hi [font-stretch:115%]",
                            children: [(0, t.jsx)("span", {
                                className: "border-b border-gold-hi/40 pb-0.5",
                                children: "Directions"
                            }), (0, t.jsx)("span", {
                                "aria-hidden": !0,
                                children: "↗"
                            })]
                        }), e.phone && (0, t.jsx)("a", {
                            href: `tel:${e.phone.replace(/[^\d+]/g,"")}`,
                            className: "inline-flex min-h-11 items-center text-[0.78rem] font-bold uppercase tracking-[0.2em] text-gold-hi [font-stretch:115%]",
                            children: (0, t.jsx)("span", {
                                className: "border-b border-gold-hi/40 pb-0.5",
                                children: e.phone
                            })
                        })]
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "mx-auto flex max-w-[1400px] flex-col gap-2 border-t border-cream/10 px-4 py-6 text-[12px] uppercase tracking-[0.18em] text-cream/50 sm:flex-row sm:justify-between sm:px-8 [font-stretch:110%]",
                children: [(0, t.jsxs)("p", {
                    children: ["© ", v, " Mila Café"]
                }), (0, t.jsx)("p", {
                    children: "Menu, prices and hours from Swiftt"
                })]
            })]
        })
    }])
}, 49409, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(22016),
        n = e.i(71645),
        s = e.i(47133);
    e.s(["Nav", 0, function({
        solid: e = !1
    } = {}) {
        let [a, o] = (0, n.useState)(!1);
        return (0, n.useEffect)(() => {
            let e = () => o(window.scrollY > 24);
            return e(), window.addEventListener("scroll", e, {
                passive: !0
            }), () => window.removeEventListener("scroll", e)
        }, []), (0, t.jsx)("header", {
            className: `fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-500 ease-out-expo ${e||a?"h-14 bg-ink/95 shadow-[0_1px_0_rgb(255_255_255/0.06),0_12px_30px_-18px_rgb(0_0_0/0.8)] backdrop-blur":"h-16 bg-transparent sm:h-20"}`,
            children: (0, t.jsxs)("nav", {
                "aria-label": "Main",
                className: "mx-auto flex h-full max-w-[1400px] items-center justify-between gap-3 px-4 text-cream sm:px-8",
                children: [(0, t.jsxs)(r.default, {
                    href: "/",
                    "aria-label": "Mila Café, home",
                    className: "group flex items-baseline gap-1.5",
                    children: [(0, t.jsx)("span", {
                        className: "foil font-display text-[1.7rem] font-semibold leading-none tracking-tight [font-variation-settings:'SOFT'_100,'WONK'_1] sm:text-3xl",
                        children: "Mila"
                    }), (0, t.jsx)("span", {
                        className: "hidden text-[0.6rem] font-bold uppercase tracking-[0.3em] text-gold-hi/80 sm:inline",
                        children: "café"
                    })]
                }), (0, t.jsx)("ul", {
                    className: "flex items-center gap-4 text-[0.8rem] font-semibold uppercase tracking-[0.14em] [font-stretch:115%] sm:gap-9 sm:text-sm",
                    children: s.NAV.map(e => (0, t.jsx)("li", {
                        children: (0, t.jsx)(r.default, {
                            href: e.href,
                            className: "relative inline-flex min-h-11 items-center after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-gold-hi after:transition-transform after:duration-500 after:ease-out-expo hover:after:scale-x-100 focus-visible:after:scale-x-100",
                            children: e.label
                        })
                    }, e.href))
                }), (0, t.jsxs)("a", {
                    href: s.BOOK_URL,
                    className: "sign min-h-11 px-3.5 text-[0.72rem] transition-transform duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0.5 sm:px-5 sm:text-sm",
                    style: {
                        "--sign": "var(--color-coral)"
                    },
                    children: [(0, t.jsx)("span", {
                        className: "sm:hidden",
                        children: "Book"
                    }), (0, t.jsx)("span", {
                        className: "hidden sm:inline",
                        children: "Book a table"
                    })]
                })]
            })
        })
    }])
}, 47133, e => {
    "use strict";
    var t = e.i(47167);
    let r = `${(t.default.env.NEXT_PUBLIC_SWIFTT_SITE||"https://mila-cafe.swiftt.ai").replace(/\/+$/,"")}/book`;
    e.s(["BOOK_URL", 0, "/book", "NAV", 0, [{
        href: "/",
        label: "Home"
    }, {
        href: "/menu",
        label: "Menu"
    }, {
        href: "/#hours",
        label: "Hours"
    }], "SWIFTT_BOOK_URL", 0, r])
}, 49142, e => {
    "use strict";
    e.s(["COPY", 0, {
        hero: {
            title: "Step inside the round window.",
            sub: "A corner café in an old Tudor house, where Istanbul, the Levant and Manchester share one breakfast table.",
            scroll: "Scroll to walk in"
        },
        scenes: {
            morning: {
                eyebrow: "Good morning, Didsbury",
                alt: "in the early-morning sun"
            },
            afternoon: {
                eyebrow: "Afternoon on the terrace",
                alt: "on a sunny afternoon"
            },
            dusk: {
                eyebrow: "The lanterns are on",
                alt: "at dusk, lit from inside"
            },
            night: {
                eyebrow: "Didsbury is asleep",
                alt: "at night, closed"
            }
        },
        portal: {
            title: "Every hour at Mila tastes different.",
            sub: "Four signs hang over our door. They are the shape of our day."
        }
    }, "SIGNS", 0, [{
        key: "breakfast",
        word: "Breakfast",
        tone: "var(--color-rose)",
        moment: "First light",
        line: "Mornings from three kitchens on one table: Turkish, Levantine and a proper English.",
        sections: /^breakfast$|sourdough/i
    }, {
        key: "brunch",
        word: "Brunch",
        tone: "var(--color-teal)",
        moment: "Late morning",
        line: "Plates for lingering: mezze to share, wraps, salads, and lunch that runs as long as the sun does.",
        sections: /wrap|sandwich|salad|appeti[sz]er|lunch/i
    }, {
        key: "coffee",
        word: "Coffee",
        tone: "var(--color-coral)",
        moment: "Afternoon",
        line: "Espresso done properly, matcha whisked to order, frappés, velvetinos and fruit coolers for the terrace.",
        sections: /classic|coffee|caffeine|\btea\b|frapp|velvetino|cooler|refresher|matcha|chilled/i
    }, {
        key: "dessert",
        word: "Dessert",
        tone: "var(--color-bottle)",
        moment: "Golden hour",
        line: "French toast stacked high, ice cream, and something sweet to finish under the lanterns.",
        sections: /dessert|ice cream|french toast/i
    }]])
}]);