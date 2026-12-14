(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 64978, t => {
    "use strict";
    var e = t.i(71645),
        i = t.i(21476);
    t.s(["usePresence", 0, function(t = !0) {
        let s = (0, e.useContext)(i.PresenceContext);
        if (null === s) return [!0, null];
        let {
            isPresent: n,
            onExitComplete: r,
            register: o
        } = s, a = (0, e.useId)();
        (0, e.useEffect)(() => {
            if (t) return o(a)
        }, [t]);
        let l = (0, e.useCallback)(() => t && r && r(a), [a, r, t]);
        return !n && r ? [!1, l] : [!0]
    }])
}, 31178, t => {
    "use strict";
    let e = (0, t.i(71645).createContext)({});
    t.s(["LayoutGroupContext", 0, e])
}, 48070, t => {
    "use strict";
    let e = (0, t.i(71645).createContext)({
        strict: !1
    });
    t.s(["LazyContext", 0, e])
}, 37806, t => {
    "use strict";
    let e = (0, t.i(71645).createContext)({
        transformPagePoint: t => t,
        isStatic: !1,
        reducedMotion: "never"
    });
    t.s(["MotionConfigContext", 0, e])
}, 88291, 82474, 86549, 11587, 8576, 30665, 33871, t => {
    "use strict";
    var e = t.i(71645);
    let i = (0, e.createContext)({});
    t.s(["MotionContext", 0, i], 88291);
    var s = t.i(87576),
        n = t.i(32525);

    function r(t) {
        return Array.isArray(t) ? t.join(" ") : t
    }
    t.s(["useCreateMotionContext", 0, function(t) {
        let {
            initial: o,
            animate: a
        } = function(t, e) {
            if ((0, s.isControllingVariants)(t)) {
                let {
                    initial: e,
                    animate: i
                } = t;
                return {
                    initial: !1 === e || (0, n.isVariantLabel)(e) ? e : void 0,
                    animate: (0, n.isVariantLabel)(i) ? i : void 0
                }
            }
            return !1 !== t.inherit ? e : {}
        }(t, (0, e.useContext)(i));
        return (0, e.useMemo)(() => ({
            initial: o,
            animate: a
        }), [r(o), r(a)])
    }], 82474);
    var o = t.i(83411),
        a = t.i(30789),
        l = t.i(44947);
    let u = () => ({
        style: {},
        transform: {},
        transformOrigin: {},
        vars: {}
    });

    function h(t, e, i) {
        for (let s in e)(0, o.isMotionValue)(e[s]) || (0, a.isForcedMotionValue)(s, i) || (t[s] = e[s])
    }
    t.s(["createHtmlRenderState", 0, u], 86549);
    var c = t.i(81261),
        d = t.i(99951);
    let p = () => ({ ...u(),
        attrs: {}
    });
    t.s(["createSvgRenderState", 0, p], 11587);
    let m = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);

    function f(t) {
        return t.startsWith("while") || t.startsWith("drag") && "draggable" !== t || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || m.has(t)
    }
    var g = t.i(44966);
    t.s(["useRender", 0, function(t, i, s, {
        latestValues: n
    }, r, a = !1, m, v) {
        let y = (m ? ? (0, g.isSVGComponent)(t) ? function(t, i, s, n) {
                let r = (0, e.useMemo)(() => {
                    let e = p();
                    return (0, c.buildSVGAttrs)(e, i, (0, d.isSVGTag)(n), t.transformTemplate, t.style), { ...e.attrs,
                        style: { ...e.style
                        }
                    }
                }, [i]);
                if (t.style) {
                    let e = {};
                    h(e, t.style, t), r.style = { ...e,
                        ...r.style
                    }
                }
                return r
            } : function(t, i) {
                let s, n, r = {},
                    o = (s = t.style || {}, h(n = {}, s, t), Object.assign(n, function({
                        transformTemplate: t
                    }, i) {
                        return (0, e.useMemo)(() => {
                            let e = u();
                            return (0, l.buildHTMLStyles)(e, i, t), Object.assign({}, e.vars, e.style)
                        }, [i])
                    }(t, i)), n);
                return t.drag && !1 !== t.dragListener && (r.draggable = !1, o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none", o.touchAction = !0 === t.drag ? "none" : `pan-${"x"===t.drag?"y":"x"}`), void 0 === t.tabIndex && (t.onTap || t.onTapStart || t.whileTap) && (r.tabIndex = 0), r.style = o, r
            })(i, n, r, t),
            x = function(t, e, i, s) {
                let n = {};
                for (let r in t)("values" !== r || "object" != typeof t.values) && !(0, o.isMotionValue)(t[r]) && ((r.startsWith("on") ? !f(r) : s ? .(r) ? ? !f(r)) || !0 === i && f(r) || !e && !f(r) || t.draggable && r.startsWith("onDrag")) && (n[r] = t[r]);
                return n
            }(i, "string" == typeof t, a, v),
            w = t !== e.Fragment ? { ...x,
                ...y,
                ref: s
            } : {},
            {
                children: S
            } = i,
            b = (0, e.useMemo)(() => (0, o.isMotionValue)(S) ? S.get() : S, [S]);
        return (0, e.createElement)(t, { ...w,
            children: b
        })
    }], 8576);
    var v = t.i(84049);
    t.s(["scrapeHTMLMotionValuesFromProps", () => v.scrapeMotionValuesFromProps], 30665), t.s(["resolveMotionValue", 0, function(t) {
        return (0, o.isMotionValue)(t) ? t.get() : t
    }], 33871)
}, 21476, t => {
    "use strict";
    let e = (0, t.i(71645).createContext)(null);
    t.s(["PresenceContext", 0, e])
}, 33986, 61327, 19880, 41327, 65536, 85651, 7230, t => {
    "use strict";
    let e, i;
    var s = t.i(42098),
        n = t.i(60830),
        r = t.i(30162),
        o = t.i(87022),
        a = t.i(55559),
        l = t.i(53689),
        u = t.i(27677),
        h = t.i(80538),
        c = t.i(39011),
        d = t.i(706),
        p = t.i(82774),
        m = t.i(37541),
        f = t.i(65091),
        g = t.i(52101),
        v = t.i(89026),
        y = t.i(49652);
    let x = new WeakMap,
        w = (t, e, i) => (s, n) => n && n[0] ? n[0][t + "Size"] : (0, v.isSVGElement)(s) && "getBBox" in s ? s.getBBox()[e] : s[i],
        S = w("inline", "width", "offsetWidth"),
        b = w("block", "height", "offsetHeight");

    function T({
        target: t,
        borderBoxSize: e
    }) {
        x.get(t) ? .forEach(i => {
            i(t, {
                get width() {
                    return S(t, e)
                },
                get height() {
                    return b(t, e)
                }
            })
        })
    }

    function P(t) {
        t.forEach(T)
    }
    let M = new Set;

    function E(t, s) {
        let n;
        return "function" == typeof t ? (M.add(t), i || (i = () => {
            let t = {
                get width() {
                    return window.innerWidth
                },
                get height() {
                    return window.innerHeight
                }
            };
            M.forEach(e => e(t))
        }, window.addEventListener("resize", i)), () => {
            M.delete(t), M.size || "function" != typeof i || (window.removeEventListener("resize", i), i = void 0)
        }) : (!e && "u" > typeof ResizeObserver && (e = new ResizeObserver(P)), (n = (0, y.resolveElements)(t)).forEach(t => {
            let i = x.get(t);
            i || (i = new Set, x.set(t, i)), i.add(s), e ? .observe(t)
        }), () => {
            n.forEach(t => {
                let i = x.get(t);
                i ? .delete(s), i ? .size || e ? .unobserve(t)
            })
        })
    }
    t.s(["resize", 0, E], 61327);
    let V = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
        C = new Set(["INPUT", "SELECT", "TEXTAREA"]);

    function A(t) {
        return C.has(t.tagName) || !0 === t.isContentEditable
    }
    t.s(["isElementKeyboardAccessible", 0, function(t) {
        return V.has(t.tagName) || !0 === t.isContentEditable
    }, "isElementTextInput", 0, A], 19880);
    var R = t.i(65566);
    let D = t => "mouse" === t.pointerType ? "number" != typeof t.button || t.button <= 0 : !1 !== t.isPrimary;

    function L(t) {
        return {
            point: {
                x: t.pageX,
                y: t.pageY
            }
        }
    }
    t.s(["isPrimaryPointer", 0, D], 41327);
    let k = t => e => D(e) && t(e, L(e));

    function O(t, e, i, s) {
        return (0, p.addDomEvent)(t, e, k(i), s)
    }
    t.s(["addPointerInfo", 0, k, "extractEventInfo", 0, L], 65536);
    let j = ({
        current: t
    }) => t ? t.ownerDocument.defaultView : null;
    var B = t.i(25522),
        F = t.i(96173),
        I = t.i(38638),
        N = t.i(63074);
    let _ = (t, e) => Math.abs(t - e),
        z = new Set(["auto", "scroll"]);
    class W {
        constructor(t, e, {
            transformPagePoint: i,
            contextWindow: s = window,
            dragSnapToOrigin: n = !1,
            distanceThreshold: r = 3,
            element: a
        } = {}) {
            if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = new Map, this.removeScrollListeners = null, this.onElementScroll = t => {
                    this.handleScroll(t.target)
                }, this.onWindowScroll = () => {
                    this.handleScroll(window)
                }, this.updatePoint = () => {
                    var t, e;
                    if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                    this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = U(this.lastRawMoveEventInfo, this.transformPagePoint));
                    let i = H(this.lastMoveEventInfo, this.history),
                        s = null !== this.startEvent,
                        n = (t = i.offset, e = {
                            x: 0,
                            y: 0
                        }, Math.sqrt(_(t.x, e.x) ** 2 + _(t.y, e.y) ** 2) >= this.distanceThreshold);
                    if (!s && !n) return;
                    let {
                        point: r
                    } = i;
                    this.history.push({ ...r,
                        timestamp: F.time.now()
                    });
                    let {
                        onStart: o,
                        onMove: a
                    } = this.handlers;
                    s || (o && o(this.lastMoveEvent, i), this.startEvent = this.lastMoveEvent), a && a(this.lastMoveEvent, i)
                }, this.handlePointerMove = (t, e) => {
                    this.lastMoveEvent = t, this.lastRawMoveEventInfo = e, this.lastMoveEventInfo = U(e, this.transformPagePoint), this.hasPendingMove = !0, o.frame.update(this.updatePoint, !0)
                }, this.handlePointerUp = (t, e) => {
                    this.hasPendingMove && this.updatePoint(), this.end();
                    let {
                        onEnd: i,
                        onSessionEnd: s,
                        resumeAnimation: n
                    } = this.handlers;
                    if ((this.dragSnapToOrigin || !this.startEvent) && n && n(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                    let r = H("pointercancel" === t.type ? this.lastMoveEventInfo : U(e, this.transformPagePoint), this.history);
                    this.startEvent && i && i(t, r), s && s(t, r)
                }, !D(t)) return;
            this.dragSnapToOrigin = n, this.handlers = e, this.transformPagePoint = i, this.distanceThreshold = r, this.contextWindow = s || window;
            const l = U(L(t), this.transformPagePoint),
                {
                    point: u
                } = l,
                {
                    timestamp: h
                } = o.frameData;
            this.history = [{ ...u,
                timestamp: h
            }];
            const {
                onSessionStart: c
            } = e;
            c && c(t, H(l, this.history));
            const d = {
                passive: !0,
                capture: !0
            };
            this.removeListeners = (0, I.pipe)(O(this.contextWindow, "pointermove", this.handlePointerMove, d), O(this.contextWindow, "pointerup", this.handlePointerUp, d), O(this.contextWindow, "pointercancel", this.handlePointerUp, d)), a && this.startScrollTracking(a)
        }
        startScrollTracking(t) {
            let e = t.parentElement;
            for (; e;) {
                let t = getComputedStyle(e);
                (z.has(t.overflowX) || z.has(t.overflowY)) && this.scrollPositions.set(e, {
                    x: e.scrollLeft,
                    y: e.scrollTop
                }), e = e.parentElement
            }
            this.scrollPositions.set(window, {
                x: window.scrollX,
                y: window.scrollY
            }), window.addEventListener("scroll", this.onElementScroll, {
                capture: !0
            }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
                window.removeEventListener("scroll", this.onElementScroll, {
                    capture: !0
                }), window.removeEventListener("scroll", this.onWindowScroll)
            }
        }
        handleScroll(t) {
            let e = this.scrollPositions.get(t);
            if (!e) return;
            let i = t === window,
                s = i ? {
                    x: window.scrollX,
                    y: window.scrollY
                } : {
                    x: t.scrollLeft,
                    y: t.scrollTop
                },
                n = {
                    x: s.x - e.x,
                    y: s.y - e.y
                };
            (0 !== n.x || 0 !== n.y) && (i ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += n.x, this.lastMoveEventInfo.point.y += n.y) : this.history.length > 0 && (this.history[0].x -= n.x, this.history[0].y -= n.y), this.scrollPositions.set(t, s), o.frame.update(this.updatePoint, !0))
        }
        updateHandlers(t) {
            this.handlers = t
        }
        end() {
            this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), (0, o.cancelFrame)(this.updatePoint)
        }
    }

    function U(t, e) {
        return e ? {
            point: e(t.point)
        } : t
    }

    function $(t, e) {
        return {
            x: t.x - e.x,
            y: t.y - e.y
        }
    }

    function H({
        point: t
    }, e) {
        return {
            point: t,
            delta: $(t, G(e)),
            offset: $(t, e[0]),
            velocity: function(t) {
                if (t.length < 2) return {
                    x: 0,
                    y: 0
                };
                let e = t.length - 1,
                    i = null,
                    s = G(t);
                for (; e >= 0 && (i = t[e], !(s.timestamp - i.timestamp > (0, N.secondsToMilliseconds)(.1)));) e--;
                if (!i) return {
                    x: 0,
                    y: 0
                };
                i === t[0] && t.length > 2 && s.timestamp - i.timestamp > 2 * (0, N.secondsToMilliseconds)(.1) && (i = t[1]);
                let n = (0, N.millisecondsToSeconds)(s.timestamp - i.timestamp);
                if (0 === n) return {
                    x: 0,
                    y: 0
                };
                let r = {
                    x: (s.x - i.x) / n,
                    y: (s.y - i.y) / n
                };
                return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r
            }(e)
        }
    }

    function G(t) {
        return t[t.length - 1]
    }
    var X = t.i(83920),
        Y = t.i(76959);

    function q(t, e, i) {
        return {
            min: void 0 !== e ? t.min + e : void 0,
            max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0
        }
    }

    function K(t, e) {
        let i = e.min - t.min,
            s = e.max - t.max;
        return e.max - e.min < t.max - t.min && ([i, s] = [s, i]), {
            min: i,
            max: s
        }
    }

    function Z(t, e, i) {
        return {
            min: Q(t, e),
            max: Q(t, i)
        }
    }

    function Q(t, e) {
        return "number" == typeof t ? t : t[e] || 0
    }
    let J = new WeakMap;
    class tt {
        constructor(t) {
            this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
                x: 0,
                y: 0
            }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = (0, r.createBox)(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t
        }
        start(t, {
            snapToCursor: e = !1,
            distanceThreshold: i
        } = {}) {
            let {
                presenceContext: s
            } = this.visualElement;
            if (s && !1 === s.isPresent) return;
            let n = t => {
                    e && this.snapToCursor(t), this.stopAnimation()
                },
                r = (t, e) => {
                    let {
                        drag: i,
                        dragPropagation: s,
                        onDragStart: n
                    } = this.getProps();
                    if (i && !s && (this.openDragLock && this.openDragLock(), this.openDragLock = (0, m.setDragLock)(i), !this.openDragLock)) return;
                    this.latestPointerEvent = t, this.latestPanInfo = e, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), (0, a.eachAxis)(t => {
                        let e = this.getAxisMotionValue(t).get() || 0;
                        if (f.percent.test(e)) {
                            let {
                                projection: i
                            } = this.visualElement;
                            if (i && i.layout) {
                                let s = i.layout.layoutBox[t];
                                s && (e = (0, g.calcLength)(s) * (parseFloat(e) / 100))
                            }
                        }
                        this.originPoint[t] = e
                    }), n && o.frame.update(() => n(t, e), !1, !0), (0, h.addValueToWillChange)(this.visualElement, "transform");
                    let {
                        animationState: r
                    } = this.visualElement;
                    r && r.setActive("whileDrag", !0)
                },
                l = (t, e) => {
                    this.latestPointerEvent = t, this.latestPanInfo = e;
                    let {
                        dragPropagation: i,
                        dragDirectionLock: s,
                        onDirectionLock: n,
                        onDrag: r
                    } = this.getProps();
                    if (!i && !this.openDragLock) return;
                    let {
                        offset: a
                    } = e;
                    if (s && null === this.currentDirection) {
                        this.currentDirection = function(t, e = 10) {
                            let i = null;
                            return Math.abs(t.y) > e ? i = "y" : Math.abs(t.x) > e && (i = "x"), i
                        }(a), null !== this.currentDirection && n && n(this.currentDirection);
                        return
                    }
                    this.updateAxis("x", e.point, a), this.updateAxis("y", e.point, a), this.visualElement.render(), r && o.frame.update(() => r(t, e), !1, !0)
                },
                u = (t, e) => {
                    this.latestPointerEvent = t, this.latestPanInfo = e, this.stop(t, e), this.latestPointerEvent = null, this.latestPanInfo = null
                },
                c = () => {
                    let {
                        dragSnapToOrigin: t
                    } = this.getProps();
                    (t || this.constraints) && this.startAnimation({
                        x: 0,
                        y: 0
                    })
                },
                {
                    dragSnapToOrigin: d
                } = this.getProps();
            this.panSession = new W(t, {
                onSessionStart: n,
                onStart: r,
                onMove: l,
                onSessionEnd: u,
                resumeAnimation: c
            }, {
                transformPagePoint: this.visualElement.getTransformPagePoint(),
                dragSnapToOrigin: d,
                distanceThreshold: i,
                contextWindow: j(this.visualElement),
                element: this.visualElement.current
            })
        }
        stop(t, e) {
            let i = t || this.latestPointerEvent,
                s = e || this.latestPanInfo,
                n = this.isDragging;
            if (this.cancel(), !n || !s || !i) return;
            let {
                velocity: r
            } = s;
            this.startAnimation(r);
            let {
                onDragEnd: a
            } = this.getProps();
            a && o.frame.postRender(() => a(i, s))
        }
        cancel() {
            this.isDragging = !1;
            let {
                projection: t,
                animationState: e
            } = this.visualElement;
            t && (t.isAnimationBlocked = !1), this.endPanSession();
            let {
                dragPropagation: i
            } = this.getProps();
            !i && this.openDragLock && (this.openDragLock(), this.openDragLock = null), e && e.setActive("whileDrag", !1)
        }
        endPanSession() {
            this.panSession && this.panSession.end(), this.panSession = void 0
        }
        updateAxis(t, e, i) {
            let {
                drag: s
            } = this.getProps();
            if (!i || !ti(t, s, this.currentDirection)) return;
            let n = this.getAxisMotionValue(t),
                r = this.originPoint[t] + i[t];
            this.constraints && this.constraints[t] && (r = function(t, {
                min: e,
                max: i
            }, s) {
                return void 0 !== e && t < e ? t = s ? (0, d.mixNumber)(e, t, s.min) : Math.max(t, e) : void 0 !== i && t > i && (t = s ? (0, d.mixNumber)(i, t, s.max) : Math.min(t, i)), t
            }(r, this.constraints[t], this.elastic[t])), n.set(r)
        }
        resolveConstraints() {
            let {
                dragConstraints: t,
                dragElastic: e
            } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection ? .layout, s = this.constraints;
            t && (0, B.isRefObject)(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && i ? this.constraints = function(t, {
                top: e,
                left: i,
                bottom: s,
                right: n
            }) {
                return {
                    x: q(t.x, i, n),
                    y: q(t.y, e, s)
                }
            }(i.layoutBox, t) : this.constraints = !1, this.elastic = function(t = .35) {
                return !1 === t ? t = 0 : !0 === t && (t = .35), {
                    x: Z(t, "left", "right"),
                    y: Z(t, "top", "bottom")
                }
            }(e), s !== this.constraints && !(0, B.isRefObject)(t) && i && this.constraints && !this.hasMutatedConstraints && (0, a.eachAxis)(t => {
                var e, s;
                let n;
                !1 !== this.constraints && this.getAxisMotionValue(t) && (this.constraints[t] = (e = i.layoutBox[t], s = this.constraints[t], n = {}, void 0 !== s.min && (n.min = s.min - e.min), void 0 !== s.max && (n.max = s.max - e.min), n))
            })
        }
        resolveRefConstraints() {
            var t;
            let {
                dragConstraints: e,
                onMeasureDragConstraints: i
            } = this.getProps();
            if (!e || !(0, B.isRefObject)(e)) return !1;
            let s = e.current;
            (0, R.invariant)(null !== s, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
            let {
                projection: n
            } = this.visualElement;
            if (!n || !n.layout) return !1;
            n.root && (n.root.scroll = void 0, n.root.updateScroll());
            let r = (0, l.measurePageBox)(s, n.root, this.visualElement.getTransformPagePoint()),
                o = (t = n.layout.layoutBox, {
                    x: K(t.x, r.x),
                    y: K(t.y, r.y)
                });
            if (i) {
                let t = i((0, u.convertBoxToBoundingBox)(o));
                this.hasMutatedConstraints = !!t, t && (o = (0, u.convertBoundingBoxToBox)(t))
            }
            return o
        }
        startAnimation(t) {
            let {
                drag: e,
                dragMomentum: i,
                dragElastic: s,
                dragTransition: n,
                dragSnapToOrigin: r,
                onDragTransitionEnd: o
            } = this.getProps(), l = this.constraints || {};
            return Promise.all((0, a.eachAxis)(o => {
                if (!ti(o, e, this.currentDirection)) return;
                let a = l && l[o] || {};
                (!0 === r || r === o) && (a = {
                    min: 0,
                    max: 0
                });
                let u = {
                    type: "inertia",
                    velocity: i ? t[o] : 0,
                    bounceStiffness: s ? 200 : 1e6,
                    bounceDamping: s ? 40 : 1e7,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...n,
                    ...a
                };
                return this.startAxisValueAnimation(o, u)
            })).then(o)
        }
        startAxisValueAnimation(t, e) {
            let i = this.getAxisMotionValue(t);
            return (0, h.addValueToWillChange)(this.visualElement, t), i.start((0, c.animateMotionValue)(t, i, 0, e, this.visualElement, !1))
        }
        stopAnimation() {
            (0, a.eachAxis)(t => this.getAxisMotionValue(t).stop())
        }
        getAxisMotionValue(t) {
            let e = `_drag${t.toUpperCase()}`;
            return this.visualElement.getProps()[e] || this.visualElement.getValue(t, this.visualElement.latestValues[t] ? ? 0)
        }
        snapToCursor({
            clientX: t,
            clientY: e
        }) {
            let {
                drag: i
            } = this.getProps(), s = {
                x: t,
                y: e
            }, n = this.visualElement.getTransformPagePoint() ? .(s) || s, r = this.visualElement.measureViewportBox();
            (0, a.eachAxis)(t => {
                if (!ti(t, i, this.currentDirection)) return;
                let e = this.getAxisMotionValue(t),
                    {
                        min: s,
                        max: o
                    } = r[t];
                e.set((e.get() || 0) + n[t] - (0, d.mixNumber)(s, o, .5))
            })
        }
        scalePositionWithinConstraints() {
            if (!this.visualElement.current) return;
            let {
                drag: t,
                dragConstraints: e
            } = this.getProps(), {
                projection: i
            } = this.visualElement;
            if (!(0, B.isRefObject)(e) || !i || !this.constraints) return;
            this.stopAnimation();
            let s = this.constraints,
                n = {
                    x: 0,
                    y: 0
                };
            (0, a.eachAxis)(t => {
                var e, i;
                let r, o, a, l = this.getAxisMotionValue(t).get();
                n[t] = (e = {
                    min: l,
                    max: l
                }, i = s[t], r = .5, o = (0, g.calcLength)(e), (a = (0, g.calcLength)(i)) > o ? r = (0, X.progress)(i.min, i.max - o, e.min) : o > a && (r = (0, X.progress)(e.min, e.max - a, i.min)), (0, Y.clamp)(0, 1, r))
            });
            let {
                transformTemplate: r
            } = this.visualElement.getProps();
            this.visualElement.current.style.transform = r ? r({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.constraints = !1, this.resolveConstraints(), (0, a.eachAxis)(e => {
                let i = this.getAxisMotionValue(e);
                if (!ti(e, t, null) || !i.get()) return;
                let {
                    min: s,
                    max: r
                } = this.constraints[e];
                i.set((0, d.mixNumber)(s, r, n[e]))
            }), this.visualElement.render()
        }
        addListeners() {
            let t;
            if (!this.visualElement.current) return;
            J.set(this.visualElement, this);
            let e = this.visualElement.current,
                i = O(e, "pointerdown", t => {
                    let {
                        drag: i,
                        dragListener: s = !0
                    } = this.getProps(), n = t.target, r = n !== e && A(n);
                    i && s && !r && this.start(t)
                }),
                s = () => {
                    var i, s, n;
                    let r, o, {
                        dragConstraints: a
                    } = this.getProps();
                    (0, B.isRefObject)(a) && a.current && (this.constraints = this.resolveRefConstraints(), t || (i = e, s = a.current, r = E(i, te(n = () => this.scalePositionWithinConstraints())), o = E(s, te(n)), t = () => {
                        r(), o()
                    }))
                },
                {
                    projection: n
                } = this.visualElement,
                r = n.addEventListener("measure", s);
            n && !n.layout && (n.root && n.root.updateScroll(), n.updateLayout()), o.frame.read(s);
            let l = (0, p.addDomEvent)(window, "resize", () => this.scalePositionWithinConstraints()),
                u = n.addEventListener("didUpdate", ({
                    delta: t,
                    hasLayoutChanged: e
                }) => {
                    this.isDragging && e && ((0, a.eachAxis)(e => {
                        let i = this.getAxisMotionValue(e);
                        i && (this.originPoint[e] += t[e].translate, i.set(i.get() + t[e].translate))
                    }), this.visualElement.render())
                });
            return () => {
                l(), i(), r(), u && u(), t && t()
            }
        }
        getProps() {
            let t = this.visualElement.getProps(),
                {
                    drag: e = !1,
                    dragDirectionLock: i = !1,
                    dragPropagation: s = !1,
                    dragConstraints: n = !1,
                    dragElastic: r = .35,
                    dragMomentum: o = !0
                } = t;
            return { ...t,
                drag: e,
                dragDirectionLock: i,
                dragPropagation: s,
                dragConstraints: n,
                dragElastic: r,
                dragMomentum: o
            }
        }
    }

    function te(t) {
        let e = !0;
        return () => {
            if (e) {
                e = !1;
                return
            }
            t()
        }
    }

    function ti(t, e, i) {
        return (!0 === e || e === t) && (null === i || i === t)
    }
    class ts extends s.Feature {
        constructor(t) {
            super(t), this.removeGroupControls = n.noop, this.removeListeners = n.noop, this.controls = new tt(t)
        }
        mount() {
            let {
                dragControls: t
            } = this.node.getProps();
            t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || n.noop
        }
        update() {
            let {
                dragControls: t
            } = this.node.getProps(), {
                dragControls: e
            } = this.node.prevProps || {};
            t !== e && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)))
        }
        unmount() {
            this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession()
        }
    }
    t.s(["DragGesture", 0, ts], 33986);
    var tn = s;
    let tr = t => (e, i) => {
        t && o.frame.update(() => t(e, i), !1, !0)
    };
    class to extends tn.Feature {
        constructor() {
            super(...arguments), this.removePointerDownListener = n.noop
        }
        onPointerDown(t) {
            this.session = new W(t, this.createPanHandlers(), {
                transformPagePoint: this.node.getTransformPagePoint(),
                contextWindow: j(this.node)
            })
        }
        createPanHandlers() {
            let {
                onPanSessionStart: t,
                onPanStart: e,
                onPan: i,
                onPanEnd: s
            } = this.node.getProps();
            return {
                onSessionStart: tr(t),
                onStart: tr(e),
                onMove: tr(i),
                onEnd: (t, e) => {
                    delete this.session, s && o.frame.postRender(() => s(t, e))
                }
            }
        }
        mount() {
            this.removePointerDownListener = O(this.node.current, "pointerdown", t => this.onPointerDown(t))
        }
        update() {
            this.session && this.session.updateHandlers(this.createPanHandlers())
        }
        unmount() {
            this.removePointerDownListener(), this.session && this.session.end()
        }
    }
    t.s(["PanGesture", 0, to], 85651), t.s(["globalProjectionState", 0, {
        hasAnimatedSinceResize: !0,
        hasEverUpdated: !1
    }], 7230)
}, 46816, 77397, 17871, 73089, 57512, 99642, t => {
    "use strict";
    var e = t.i(33986),
        i = t.i(85651),
        s = t.i(43476),
        n = t.i(7230),
        r = t.i(87022),
        o = t.i(60140),
        a = t.i(71645),
        l = t.i(64978),
        u = t.i(31178),
        h = t.i(4035);
    let c = !1;
    class d extends a.Component {
        componentDidMount() {
            let {
                visualElement: t,
                layoutGroup: e,
                switchLayoutGroup: i,
                layoutId: s
            } = this.props, {
                projection: r
            } = t;
            r && (e.group && e.group.add(r), i && i.register && s && i.register(r), c && r.root.didUpdate(), r.addEventListener("animationComplete", () => {
                this.safeToRemove()
            }), r.setOptions({ ...r.options,
                layoutDependency: this.props.layoutDependency,
                onExitComplete: () => this.safeToRemove()
            })), n.globalProjectionState.hasEverUpdated = !0
        }
        getSnapshotBeforeUpdate(t) {
            let {
                layoutDependency: e,
                visualElement: i,
                drag: s,
                isPresent: n
            } = this.props, {
                projection: o
            } = i;
            return o && (o.isPresent = n, t.layoutDependency !== e && o.setOptions({ ...o.options,
                layoutDependency: e
            }), c = !0, s || t.layoutDependency !== e || void 0 === e || t.isPresent !== n ? o.willUpdate() : this.safeToRemove(), t.isPresent !== n && (n ? o.promote() : o.relegate() || r.frame.postRender(() => {
                let t = o.getStack();
                t && t.members.length || this.safeToRemove()
            }))), null
        }
        componentDidUpdate() {
            let {
                visualElement: t,
                layoutAnchor: e
            } = this.props, {
                projection: i
            } = t;
            i && (i.options.layoutAnchor = e, i.root.didUpdate(), o.microtask.postRender(() => {
                !i.currentAnimation && i.isLead() && this.safeToRemove()
            }))
        }
        componentWillUnmount() {
            let {
                visualElement: t,
                layoutGroup: e,
                switchLayoutGroup: i
            } = this.props, {
                projection: s
            } = t;
            c = !0, s && (s.scheduleCheckAfterUnmount(), e && e.group && e.group.remove(s), i && i.deregister && i.deregister(s))
        }
        safeToRemove() {
            let {
                safeToRemove: t
            } = this.props;
            t && t()
        }
        render() {
            return null
        }
    }

    function p(t) {
        let [e, i] = (0, l.usePresence)(), n = (0, a.useContext)(u.LayoutGroupContext);
        return (0, s.jsx)(d, { ...t,
            layoutGroup: n,
            switchLayoutGroup: (0, a.useContext)(h.SwitchLayoutGroupContext),
            isPresent: e,
            safeToRemove: i
        })
    }
    t.s(["MeasureLayout", 0, p], 77397);
    var m = t.i(70596),
        f = t.i(76959),
        g = t.i(60830),
        v = t.i(39011),
        y = t.i(86427),
        x = t.i(83411),
        w = t.i(49404),
        S = t.i(16896),
        b = t.i(87333),
        T = t.i(96173),
        P = t.i(24463);
    t.i(63074);
    var M = t.i(89026),
        E = t.i(706),
        V = t.i(33871),
        C = t.i(65091),
        A = t.i(83920),
        R = t.i(91559),
        D = t.i(95051);
    let L = D.cornerRadiusProps.length,
        k = t => "string" == typeof t ? parseFloat(t) : t,
        O = t => "number" == typeof t || C.px.test(t);

    function j(t, e) {
        return void 0 !== t[e] ? t[e] : t.borderRadius
    }
    let B = I(0, .5, R.circOut),
        F = I(.5, .95, g.noop);

    function I(t, e, i) {
        return s => s < t ? 0 : s > e ? 1 : i((0, A.progress)(t, e, s))
    }

    function N(t, e) {
        t.min = e.min, t.max = e.max
    }

    function _(t, e) {
        N(t.x, e.x), N(t.y, e.y)
    }

    function z(t, e) {
        t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin
    }
    var W = t.i(35636),
        U = t.i(52101);

    function $(t, e, i, s, n) {
        return t -= e, t = (0, W.scalePoint)(t, 1 / i, s), void 0 !== n && (t = (0, W.scalePoint)(t, 1 / n, s)), t
    }

    function H(t, e, [i, s, n], r, o) {
        ! function(t, e = 0, i = 1, s = .5, n, r = t, o = t) {
            if (C.percent.test(e) && (e = parseFloat(e), e = (0, E.mixNumber)(o.min, o.max, e / 100) - o.min), "number" != typeof e) return;
            let a = (0, E.mixNumber)(r.min, r.max, s);
            t === r && (a -= e), t.min = $(t.min, e, i, a, n), t.max = $(t.max, e, i, a, n)
        }(t, e[i], e[s], e[n], e.scale, r, o)
    }
    let G = ["x", "scaleX", "originX"],
        X = ["y", "scaleY", "originY"];

    function Y(t, e, i, s) {
        H(t.x, e, G, i ? i.x : void 0, s ? s.x : void 0), H(t.y, e, X, i ? i.y : void 0, s ? s.y : void 0)
    }
    var q = t.i(30162);

    function K(t) {
        return 0 === t.translate && 1 === t.scale
    }

    function Z(t) {
        return K(t.x) && K(t.y)
    }

    function Q(t, e) {
        return t.min === e.min && t.max === e.max
    }

    function J(t, e) {
        return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max)
    }

    function tt(t, e) {
        return J(t.x, e.x) && J(t.y, e.y)
    }

    function te(t) {
        return (0, U.calcLength)(t.x) / (0, U.calcLength)(t.y)
    }

    function ti(t, e) {
        return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint
    }
    var ts = t.i(33887);
    class tn {
        constructor() {
            this.members = []
        }
        add(t) {
            (0, ts.addUniqueItem)(this.members, t);
            for (let e = this.members.length - 1; e >= 0; e--) {
                let i = this.members[e];
                if (i === t || i === this.lead || i === this.prevLead) continue;
                let s = i.instance;
                s && !1 !== s.isConnected || i.snapshot || ((0, ts.removeItem)(this.members, i), i.unmount())
            }
            t.scheduleRender()
        }
        remove(t) {
            if ((0, ts.removeItem)(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
                let t = this.members[this.members.length - 1];
                t && this.promote(t)
            }
        }
        relegate(t) {
            for (let e = this.members.indexOf(t) - 1; e >= 0; e--) {
                let t = this.members[e];
                if (!1 !== t.isPresent && t.instance ? .isConnected !== !1) return this.promote(t), !0
            }
            return !1
        }
        promote(t, e) {
            let i = this.lead;
            if (t !== i && (this.prevLead = i, this.lead = t, t.show(), i)) {
                i.updateSnapshot(), t.scheduleRender();
                let {
                    layoutDependency: s
                } = i.options, {
                    layoutDependency: n
                } = t.options;
                (void 0 === s || s !== n) && (t.resumeFrom = i, e && (i.preserveOpacity = !0), i.snapshot && (t.snapshot = i.snapshot, t.snapshot.latestValues = i.animationValues || i.latestValues), t.root ? .isUpdating && (t.isLayoutDirty = !0)), !1 === t.options.crossfade && i.hide()
            }
        }
        exitAnimationComplete() {
            this.members.forEach(t => {
                t.options.onExitComplete ? .(), t.resumingFrom ? .options.onExitComplete ? .()
            })
        }
        scheduleRender() {
            this.members.forEach(t => t.instance && t.scheduleRender(!1))
        }
        removeLeadSnapshot() {
            this.lead ? .snapshot && (this.lead.snapshot = void 0)
        }
    }
    var tr = t.i(55559);
    let to = (t, e) => t.depth - e.depth;
    class ta {
        constructor() {
            this.children = [], this.isDirty = !1
        }
        add(t) {
            (0, ts.addUniqueItem)(this.children, t), this.isDirty = !0
        }
        remove(t) {
            (0, ts.removeItem)(this.children, t), this.isDirty = !0
        }
        forEach(t) {
            this.isDirty && this.children.sort(to), this.isDirty = !1, this.children.forEach(t)
        }
    }
    var tl = t.i(77777);
    let tu = ["", "X", "Y", "Z"],
        th = 0;

    function tc(t, e, i, s) {
        let {
            latestValues: n
        } = e;
        n[t] && (i[t] = n[t], e.setStaticValue(t, 0), s && (s[t] = 0))
    }

    function td({
        attachResizeListener: t,
        defaultParent: e,
        measureScroll: i,
        checkIsScrollRoot: s,
        resetTransform: a
    }) {
        return class {
            constructor(t = {}, i = e ? .()) {
                this.id = th++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                    x: 1,
                    y: 1
                }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                    this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
                }, this.updateProjection = () => {
                    this.projectionUpdateScheduled = !1, this.nodes.forEach(tf), this.nodes.forEach(tP), this.nodes.forEach(tM), this.nodes.forEach(tg)
                }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = t, this.root = i ? i.root || i : this, this.path = i ? [...i.path, i] : [], this.parent = i, this.depth = i ? i.depth + 1 : 0;
                for (let t = 0; t < this.path.length; t++) this.path[t].shouldResetTransform = !0;
                this.root === this && (this.nodes = new ta)
            }
            addEventListener(t, e) {
                return this.eventHandlers.has(t) || this.eventHandlers.set(t, new m.SubscriptionManager), this.eventHandlers.get(t).add(e)
            }
            notifyListeners(t, ...e) {
                let i = this.eventHandlers.get(t);
                i && i.notify(...e)
            }
            hasListeners(t) {
                return this.eventHandlers.has(t)
            }
            mount(e) {
                if (this.instance) return;
                this.isSVG = (0, M.isSVGElement)(e) && (!(0, M.isSVGElement)(e) || "svg" !== e.tagName), this.instance = e;
                let {
                    layoutId: i,
                    layout: s,
                    visualElement: o
                } = this.options;
                if (o && !o.current && o.mount(e), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (s || i) && (this.isLayoutDirty = !0), t) {
                    let i, s = 0,
                        o = () => this.root.updateBlockedByResize = !1;
                    r.frame.read(() => {
                        s = window.innerWidth
                    }), t(e, () => {
                        let t = window.innerWidth;
                        if (t !== s) {
                            let e, a;
                            s = t, this.root.updateBlockedByResize = !0, i && i(), e = T.time.now(), a = ({
                                timestamp: t
                            }) => {
                                let i = t - e;
                                i >= 250 && ((0, r.cancelFrame)(a), o())
                            }, r.frame.setup(a, !0), i = () => (0, r.cancelFrame)(a), n.globalProjectionState.hasAnimatedSinceResize && (n.globalProjectionState.hasAnimatedSinceResize = !1, this.nodes.forEach(tT))
                        }
                    })
                }
                i && this.root.registerSharedNode(i, this), !1 !== this.options.animate && o && (i || s) && this.addEventListener("didUpdate", ({
                    delta: t,
                    hasLayoutChanged: e,
                    hasRelativeLayoutChanged: i,
                    layout: s
                }) => {
                    if (this.isTreeAnimationBlocked()) {
                        this.target = void 0, this.relativeTarget = void 0;
                        return
                    }
                    let n = this.options.transition || o.getDefaultTransition() || tD,
                        {
                            onLayoutAnimationStart: r,
                            onLayoutAnimationComplete: a
                        } = o.getProps(),
                        l = !this.targetLayout || !tt(this.targetLayout, s),
                        u = !e && i;
                    if (this.options.layoutRoot || this.resumeFrom || u || e && (l || !this.currentAnimation)) {
                        this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                        let e = { ...(0, b.getValueTransition)(n, "layout"),
                            onPlay: r,
                            onComplete: a
                        };
                        (o.shouldReduceMotion || this.options.layoutRoot) && (e.delay = 0, e.type = !1), this.startAnimation(e), this.setAnimationOrigin(t, u, e.path)
                    } else e || tT(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                    this.targetLayout = s
                })
            }
            unmount() {
                this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
                let t = this.getStack();
                t && t.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), (0, r.cancelFrame)(this.updateProjection)
            }
            blockUpdate() {
                this.updateManuallyBlocked = !0
            }
            unblockUpdate() {
                this.updateManuallyBlocked = !1
            }
            isUpdateBlocked() {
                return this.updateManuallyBlocked || this.updateBlockedByResize
            }
            isTreeAnimationBlocked() {
                return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
            }
            startUpdate() {
                !this.isUpdateBlocked() && (this.isUpdating = !0, this.nodes && this.nodes.forEach(tE), this.animationId++)
            }
            getTransformTemplate() {
                let {
                    visualElement: t
                } = this.options;
                return t && t.getProps().transformTemplate
            }
            willUpdate(t = !0) {
                if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                    this.options.onExitComplete && this.options.onExitComplete();
                    return
                }
                if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && function t(e) {
                        if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
                        let {
                            visualElement: i
                        } = e.options;
                        if (!i) return;
                        let s = (0, S.getOptimisedAppearId)(i);
                        if (window.MotionHasOptimisedAnimation(s, "transform")) {
                            let {
                                layout: t,
                                layoutId: i
                            } = e.options;
                            window.MotionCancelOptimisedAnimation(s, "transform", r.frame, !(t || i))
                        }
                        let {
                            parent: n
                        } = e;
                        n && !n.hasCheckedOptimisedAppear && t(n)
                    }(this), this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty) return;
                this.isLayoutDirty = !0;
                for (let t = 0; t < this.path.length; t++) {
                    let e = this.path[t];
                    e.shouldResetTransform = !0, ("string" == typeof e.latestValues.x || "string" == typeof e.latestValues.y) && (e.isLayoutDirty = !0), e.updateScroll("snapshot"), e.options.layoutRoot && e.willUpdate(!1)
                }
                let {
                    layoutId: e,
                    layout: i
                } = this.options;
                if (void 0 === e && !i) return;
                let s = this.getTransformTemplate();
                this.prevTransformTemplateValue = s ? s(this.latestValues, "") : void 0, this.updateSnapshot(), t && this.notifyListeners("willUpdate")
            }
            update() {
                if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                    let t = this.updateBlockedByResize;
                    this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), t && this.nodes.forEach(tx), this.nodes.forEach(ty);
                    return
                }
                if (this.animationId <= this.animationCommitId) return void this.nodes.forEach(tw);
                this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(tS), this.nodes.forEach(tb), this.nodes.forEach(tp), this.nodes.forEach(tm)) : this.nodes.forEach(tw), this.clearAllSnapshots();
                let t = T.time.now();
                r.frameData.delta = (0, f.clamp)(0, 1e3 / 60, t - r.frameData.timestamp), r.frameData.timestamp = t, r.frameData.isProcessing = !0, r.frameSteps.update.process(r.frameData), r.frameSteps.preRender.process(r.frameData), r.frameSteps.render.process(r.frameData), r.frameData.isProcessing = !1
            }
            didUpdate() {
                this.updateScheduled || (this.updateScheduled = !0, o.microtask.read(this.scheduleUpdate))
            }
            clearAllSnapshots() {
                this.nodes.forEach(tv), this.sharedNodes.forEach(tV)
            }
            scheduleUpdateProjection() {
                this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, r.frame.preRender(this.updateProjection, !1, !0))
            }
            scheduleCheckAfterUnmount() {
                r.frame.postRender(() => {
                    this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
                })
            }
            updateSnapshot() {
                !this.snapshot && this.instance && (this.snapshot = this.measure(), !this.snapshot || (0, U.calcLength)(this.snapshot.measuredBox.x) || (0, U.calcLength)(this.snapshot.measuredBox.y) || (this.snapshot = void 0))
            }
            updateLayout() {
                if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
                if (this.resumeFrom && !this.resumeFrom.instance)
                    for (let t = 0; t < this.path.length; t++) this.path[t].updateScroll();
                let t = this.layout;
                this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = (0, q.createBox)()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
                let {
                    visualElement: e
                } = this.options;
                e && e.notify("LayoutMeasure", this.layout.layoutBox, t ? t.layoutBox : void 0)
            }
            updateScroll(t = "measure") {
                let e = !!(this.options.layoutScroll && this.instance);
                if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t && (e = !1), e && this.instance) {
                    let e = s(this.instance);
                    this.scroll = {
                        animationId: this.root.animationId,
                        phase: t,
                        isRoot: e,
                        offset: i(this.instance),
                        wasRoot: this.scroll ? this.scroll.isRoot : e
                    }
                }
            }
            resetTransform() {
                if (!a) return;
                let t = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                    e = this.projectionDelta && !Z(this.projectionDelta),
                    i = this.getTransformTemplate(),
                    s = i ? i(this.latestValues, "") : void 0,
                    n = s !== this.prevTransformTemplateValue;
                t && this.instance && (e || (0, tl.hasTransform)(this.latestValues) || n) && (a(this.instance, s), this.shouldResetTransform = !1, this.scheduleRender())
            }
            measure(t = !0) {
                var e;
                let i = this.measurePageBox(),
                    s = this.removeElementScroll(i);
                return t && (s = this.removeTransform(s)), tO((e = s).x), tO(e.y), {
                    animationId: this.root.animationId,
                    measuredBox: i,
                    layoutBox: s,
                    latestValues: {},
                    source: this.id
                }
            }
            measurePageBox() {
                let {
                    visualElement: t
                } = this.options;
                if (!t) return (0, q.createBox)();
                let e = t.measureViewportBox();
                if (!(this.scroll ? .wasRoot || this.path.some(tB))) {
                    let {
                        scroll: t
                    } = this.root;
                    t && ((0, W.translateAxis)(e.x, t.offset.x), (0, W.translateAxis)(e.y, t.offset.y))
                }
                return e
            }
            removeElementScroll(t) {
                let e = (0, q.createBox)();
                if (_(e, t), this.scroll ? .wasRoot) return e;
                for (let i = 0; i < this.path.length; i++) {
                    let s = this.path[i],
                        {
                            scroll: n,
                            options: r
                        } = s;
                    s !== this.root && n && r.layoutScroll && (n.wasRoot && _(e, t), (0, W.translateAxis)(e.x, n.offset.x), (0, W.translateAxis)(e.y, n.offset.y))
                }
                return e
            }
            applyTransform(t, e = !1, i) {
                let s = i || (0, q.createBox)();
                _(s, t);
                for (let t = 0; t < this.path.length; t++) {
                    let i = this.path[t];
                    !e && i.options.layoutScroll && i.scroll && i !== i.root && ((0, W.translateAxis)(s.x, -i.scroll.offset.x), (0, W.translateAxis)(s.y, -i.scroll.offset.y)), (0, tl.hasTransform)(i.latestValues) && (0, W.transformBox)(s, i.latestValues, i.layout ? .layoutBox)
                }
                return (0, tl.hasTransform)(this.latestValues) && (0, W.transformBox)(s, this.latestValues, this.layout ? .layoutBox), s
            }
            removeTransform(t) {
                let e = (0, q.createBox)();
                _(e, t);
                for (let t = 0; t < this.path.length; t++) {
                    let i, s = this.path[t];
                    (0, tl.hasTransform)(s.latestValues) && (s.instance && ((0, tl.hasScale)(s.latestValues) && s.updateSnapshot(), _(i = (0, q.createBox)(), s.measurePageBox())), Y(e, s.latestValues, s.snapshot ? .layoutBox, i))
                }
                return (0, tl.hasTransform)(this.latestValues) && Y(e, this.latestValues), e
            }
            setTargetDelta(t) {
                this.targetDelta = t, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
            }
            setOptions(t) {
                this.options = { ...this.options,
                    ...t,
                    crossfade: void 0 === t.crossfade || t.crossfade
                }
            }
            clearMeasurements() {
                this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
            }
            forceRelativeParentToResolveTarget() {
                this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== r.frameData.timestamp && this.relativeParent.resolveTargetDelta(!0)
            }
            resolveTargetDelta(t = !1) {
                let e = this.getLead();
                this.isProjectionDirty || (this.isProjectionDirty = e.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = e.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = e.isSharedProjectionDirty);
                let i = !!this.resumingFrom || this !== e;
                if (!(t || i && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent ? .isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
                let {
                    layout: s,
                    layoutId: n
                } = this.options;
                if (!this.layout || !(s || n)) return;
                this.resolvedRelativeTargetAt = r.frameData.timestamp;
                let o = this.getClosestProjectingParent();
                o && this.linkedParentVersion !== o.layoutVersion && !o.options.layoutRoot && this.removeRelativeTarget(), this.targetDelta || this.relativeTarget || (!1 !== this.options.layoutAnchor && o && o.layout ? this.createRelativeTarget(o, this.layout.layoutBox, o.layout.layoutBox) : this.removeRelativeTarget()), (this.relativeTarget || this.targetDelta) && (this.target || (this.target = (0, q.createBox)(), this.targetWithTransforms = (0, q.createBox)()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), (0, U.calcRelativeBox)(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : _(this.target, this.layout.layoutBox), (0, W.applyBoxDelta)(this.target, this.targetDelta)) : _(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, !1 !== this.options.layoutAnchor && o && !!o.resumingFrom == !!this.resumingFrom && !o.options.layoutScroll && o.target && 1 !== this.animationProgress ? this.createRelativeTarget(o, this.target, o.target) : this.relativeParent = this.relativeTarget = void 0))
            }
            getClosestProjectingParent() {
                if (!(!this.parent || (0, tl.hasScale)(this.parent.latestValues) || (0, tl.has2DTranslate)(this.parent.latestValues)))
                    if (this.parent.isProjecting()) return this.parent;
                    else return this.parent.getClosestProjectingParent()
            }
            isProjecting() {
                return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
            }
            createRelativeTarget(t, e, i) {
                this.relativeParent = t, this.linkedParentVersion = t.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = (0, q.createBox)(), this.relativeTargetOrigin = (0, q.createBox)(), (0, U.calcRelativePosition)(this.relativeTargetOrigin, e, i, this.options.layoutAnchor || void 0), _(this.relativeTarget, this.relativeTargetOrigin)
            }
            removeRelativeTarget() {
                this.relativeParent = this.relativeTarget = void 0
            }
            calcProjection() {
                let t = this.getLead(),
                    e = !!this.resumingFrom || this !== t,
                    i = !0;
                if ((this.isProjectionDirty || this.parent ? .isProjectionDirty) && (i = !1), e && (this.isSharedProjectionDirty || this.isTransformDirty) && (i = !1), this.resolvedRelativeTargetAt === r.frameData.timestamp && (i = !1), i) return;
                let {
                    layout: s,
                    layoutId: n
                } = this.options;
                if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(s || n)) return;
                _(this.layoutCorrected, this.layout.layoutBox);
                let o = this.treeScale.x,
                    a = this.treeScale.y;
                (0, W.applyTreeDeltas)(this.layoutCorrected, this.treeScale, this.path, e), t.layout && !t.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (t.target = t.layout.layoutBox, t.targetWithTransforms = (0, q.createBox)());
                let {
                    target: l
                } = t;
                if (!l) {
                    this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                    return
                }
                this.projectionDelta && this.prevProjectionDelta ? (z(this.prevProjectionDelta.x, this.projectionDelta.x), z(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), (0, U.calcBoxDelta)(this.projectionDelta, this.layoutCorrected, l, this.latestValues), this.treeScale.x === o && this.treeScale.y === a && ti(this.projectionDelta.x, this.prevProjectionDelta.x) && ti(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", l))
            }
            hide() {
                this.isVisible = !1
            }
            show() {
                this.isVisible = !0
            }
            scheduleRender(t = !0) {
                if (this.options.visualElement ? .scheduleRender(), t) {
                    let t = this.getStack();
                    t && t.scheduleRender()
                }
                this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
            }
            createProjectionDeltas() {
                this.prevProjectionDelta = (0, q.createDelta)(), this.projectionDelta = (0, q.createDelta)(), this.projectionDeltaWithTransform = (0, q.createDelta)()
            }
            setAnimationOrigin(t, e = !1, i) {
                let s, n = this.snapshot,
                    r = n ? n.latestValues : {},
                    o = { ...this.latestValues
                    },
                    a = (0, q.createDelta)();
                this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !e;
                let l = (0, q.createBox)(),
                    u = (n ? n.source : void 0) !== (this.layout ? this.layout.source : void 0),
                    h = this.getStack(),
                    c = !h || h.members.length <= 1,
                    d = !!(u && !c && !0 === this.options.crossfade && !this.path.some(tR));
                this.animationProgress = 0;
                let p = i ? .interpolateProjection(t);
                this.mixTargetDelta = e => {
                    let i = e / 1e3,
                        n = p ? .(i);
                    if (n ? (a.x.translate = n.x, a.x.scale = (0, E.mixNumber)(t.x.scale, 1, i), a.x.origin = t.x.origin, a.x.originPoint = t.x.originPoint, a.y.translate = n.y, a.y.scale = (0, E.mixNumber)(t.y.scale, 1, i), a.y.origin = t.y.origin, a.y.originPoint = t.y.originPoint) : (tC(a.x, t.x, i), tC(a.y, t.y, i)), this.setTargetDelta(a), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
                        var h, m, f, g, v, y;
                        (0, U.calcRelativePosition)(l, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), f = this.relativeTarget, g = this.relativeTargetOrigin, v = l, y = i, tA(f.x, g.x, v.x, y), tA(f.y, g.y, v.y, y), s && (h = this.relativeTarget, m = s, Q(h.x, m.x) && Q(h.y, m.y)) && (this.isProjectionDirty = !1), s || (s = (0, q.createBox)()), _(s, this.relativeTarget)
                    }
                    u && (this.animationValues = o, function(t, e, i, s, n, r) {
                        n ? (t.opacity = (0, E.mixNumber)(0, i.opacity ? ? 1, B(s)), t.opacityExit = (0, E.mixNumber)(e.opacity ? ? 1, 0, F(s))) : r && (t.opacity = (0, E.mixNumber)(e.opacity ? ? 1, i.opacity ? ? 1, s));
                        for (let n = 0; n < L; n++) {
                            let r = D.cornerRadiusProps[n],
                                o = j(e, r),
                                a = j(i, r);
                            (void 0 !== o || void 0 !== a) && (o || (o = 0), a || (a = 0), 0 === o || 0 === a || O(o) === O(a) ? (t[r] = Math.max((0, E.mixNumber)(k(o), k(a), s), 0), (C.percent.test(a) || C.percent.test(o)) && (t[r] += "%")) : t[r] = a)
                        }(e.rotate || i.rotate) && (t.rotate = (0, E.mixNumber)(e.rotate || 0, i.rotate || 0, s))
                    }(o, r, this.latestValues, i, d, c)), n && void 0 !== n.rotate && (this.animationValues || (this.animationValues = o), this.animationValues.pathRotation = n.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = i
                }, this.mixTargetDelta(1e3 * !!this.options.layoutRoot)
            }
            startAnimation(t) {
                this.notifyListeners("animationStart"), this.currentAnimation ? .stop(), this.resumingFrom ? .currentAnimation ? .stop(), this.pendingAnimation && ((0, r.cancelFrame)(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = r.frame.update(() => {
                    var e, i, s;
                    let r;
                    n.globalProjectionState.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = (0, y.motionValue)(0)), this.motionValue.jump(0, !1), this.currentAnimation = (e = this.motionValue, i = [0, 1e3], s = { ...t,
                        velocity: 0,
                        isSync: !0,
                        onUpdate: e => {
                            this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e)
                        },
                        onComplete: () => {
                            t.onComplete && t.onComplete(), this.completeAnimation()
                        }
                    }, (r = (0, x.isMotionValue)(e) ? e : (0, y.motionValue)(e)).start((0, v.animateMotionValue)("", r, i, s)), r.animation), (0, w.notifyLayoutAnimationStart)(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
                })
            }
            completeAnimation() {
                this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
                let t = this.getStack();
                t && t.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
            }
            finishAnimation() {
                this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation()
            }
            applyTransformsToTarget() {
                let t = this.getLead(),
                    {
                        targetWithTransforms: e,
                        layout: i,
                        latestValues: s
                    } = t,
                    {
                        target: n
                    } = t;
                if (e && n && i) {
                    if (this !== t && this.layout && i && tj(this.options.animationType, this.layout.layoutBox, i.layoutBox)) {
                        n = this.target || (0, q.createBox)();
                        let e = (0, U.calcLength)(this.layout.layoutBox.x);
                        n.x.min = t.target.x.min, n.x.max = n.x.min + e;
                        let i = (0, U.calcLength)(this.layout.layoutBox.y);
                        n.y.min = t.target.y.min, n.y.max = n.y.min + i
                    }
                    _(e, n), (0, W.transformBox)(e, s), (0, U.calcBoxDelta)(this.projectionDeltaWithTransform, this.layoutCorrected, e, s)
                }
            }
            registerSharedNode(t, e) {
                this.sharedNodes.has(t) || this.sharedNodes.set(t, new tn), this.sharedNodes.get(t).add(e);
                let i = e.options.initialPromotionConfig;
                e.promote({
                    transition: i ? i.transition : void 0,
                    preserveFollowOpacity: i && i.shouldPreserveFollowOpacity ? i.shouldPreserveFollowOpacity(e) : void 0
                })
            }
            isLead() {
                let t = this.getStack();
                return !t || t.lead === this
            }
            getLead() {
                let {
                    layoutId: t
                } = this.options;
                return t && this.getStack() ? .lead || this
            }
            getPrevLead() {
                let {
                    layoutId: t
                } = this.options;
                return t ? this.getStack() ? .prevLead : void 0
            }
            getStack() {
                let {
                    layoutId: t
                } = this.options;
                if (t) return this.root.sharedNodes.get(t)
            }
            promote({
                needsReset: t,
                transition: e,
                preserveFollowOpacity: i
            } = {}) {
                let s = this.getStack();
                s && s.promote(this, i), t && (this.projectionDelta = void 0, this.needsReset = !0), e && this.setOptions({
                    transition: e
                })
            }
            relegate() {
                let t = this.getStack();
                return !!t && t.relegate(this)
            }
            resetSkewAndRotation() {
                let {
                    visualElement: t
                } = this.options;
                if (!t) return;
                let e = !1,
                    {
                        latestValues: i
                    } = t;
                if ((i.z || i.rotate || i.rotateX || i.rotateY || i.rotateZ || i.skewX || i.skewY) && (e = !0), !e) return;
                let s = {};
                i.z && tc("z", t, s, this.animationValues);
                for (let e = 0; e < tu.length; e++) tc(`rotate${tu[e]}`, t, s, this.animationValues), tc(`skew${tu[e]}`, t, s, this.animationValues);
                for (let e in t.render(), s) t.setStaticValue(e, s[e]), this.animationValues && (this.animationValues[e] = s[e]);
                t.scheduleRender()
            }
            applyProjectionStyles(t, e) {
                if (!this.instance || this.isSVG) return;
                if (!this.isVisible) {
                    t.visibility = "hidden";
                    return
                }
                let i = this.getTransformTemplate();
                if (this.needsReset) {
                    this.needsReset = !1, t.visibility = "", t.opacity = "", t.pointerEvents = (0, V.resolveMotionValue)(e ? .pointerEvents) || "", t.transform = i ? i(this.latestValues, "") : "none";
                    return
                }
                let s = this.getLead();
                if (!this.projectionDelta || !this.layout || !s.target) {
                    this.options.layoutId && (t.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, t.pointerEvents = (0, V.resolveMotionValue)(e ? .pointerEvents) || ""), this.hasProjected && !(0, tl.hasTransform)(this.latestValues) && (t.transform = i ? i({}, "") : "none", this.hasProjected = !1);
                    return
                }
                t.visibility = "";
                let n = s.animationValues || s.latestValues;
                this.applyTransformsToTarget();
                let r = function(t, e, i) {
                    let s = "",
                        n = t.x.translate / e.x,
                        r = t.y.translate / e.y,
                        o = i ? .z || 0;
                    if ((n || r || o) && (s = `translate3d(${n}px, ${r}px, ${o}px) `), (1 !== e.x || 1 !== e.y) && (s += `scale(${1/e.x}, ${1/e.y}) `), i) {
                        let {
                            transformPerspective: t,
                            rotate: e,
                            pathRotation: n,
                            rotateX: r,
                            rotateY: o,
                            skewX: a,
                            skewY: l
                        } = i;
                        t && (s = `perspective(${t}px) ${s}`), e && (s += `rotate(${e}deg) `), n && (s += `rotate(${n}deg) `), r && (s += `rotateX(${r}deg) `), o && (s += `rotateY(${o}deg) `), a && (s += `skewX(${a}deg) `), l && (s += `skewY(${l}deg) `)
                    }
                    let a = t.x.scale * e.x,
                        l = t.y.scale * e.y;
                    return (1 !== a || 1 !== l) && (s += `scale(${a}, ${l})`), s || "none"
                }(this.projectionDeltaWithTransform, this.treeScale, n);
                i && (r = i(n, r)), t.transform = r;
                let {
                    x: o,
                    y: a
                } = this.projectionDelta;
                for (let e in t.transformOrigin = `${100*o.origin}% ${100*a.origin}% 0`, s.animationValues ? t.opacity = s === this ? n.opacity ? ? this.latestValues.opacity ? ? 1 : this.preserveOpacity ? this.latestValues.opacity : n.opacityExit : t.opacity = s === this ? void 0 !== n.opacity ? n.opacity : "" : void 0 !== n.opacityExit ? n.opacityExit : 0, P.scaleCorrectors) {
                    if (void 0 === n[e]) continue;
                    let {
                        correct: i,
                        applyTo: o,
                        isCSSVariable: a
                    } = P.scaleCorrectors[e], l = "none" === r ? n[e] : i(n[e], s);
                    if (o) {
                        let e = o.length;
                        for (let i = 0; i < e; i++) t[o[i]] = l
                    } else a ? this.options.visualElement.renderState.vars[e] = l : t[e] = l
                }
                this.options.layoutId && (t.pointerEvents = s === this ? (0, V.resolveMotionValue)(e ? .pointerEvents) || "" : "none")
            }
            clearSnapshot() {
                this.resumeFrom = this.snapshot = void 0
            }
            resetTree() {
                this.root.nodes.forEach(t => t.currentAnimation ? .stop()), this.root.nodes.forEach(ty), this.root.sharedNodes.clear()
            }
        }
    }

    function tp(t) {
        t.updateLayout()
    }

    function tm(t) {
        let e = t.resumeFrom ? .snapshot || t.snapshot;
        if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
            let {
                layoutBox: i,
                measuredBox: s
            } = t.layout, {
                animationType: n
            } = t.options, r = e.source !== t.layout.source;
            if ("size" === n)(0, tr.eachAxis)(t => {
                let s = r ? e.measuredBox[t] : e.layoutBox[t],
                    n = (0, U.calcLength)(s);
                s.min = i[t].min, s.max = s.min + n
            });
            else if ("x" === n || "y" === n) {
                let t = "x" === n ? "y" : "x";
                N(r ? e.measuredBox[t] : e.layoutBox[t], i[t])
            } else tj(n, e.layoutBox, i) && (0, tr.eachAxis)(s => {
                let n = r ? e.measuredBox[s] : e.layoutBox[s],
                    o = (0, U.calcLength)(i[s]);
                n.max = n.min + o, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[s].max = t.relativeTarget[s].min + o)
            });
            let o = (0, q.createDelta)();
            (0, U.calcBoxDelta)(o, i, e.layoutBox);
            let a = (0, q.createDelta)();
            r ? (0, U.calcBoxDelta)(a, t.applyTransform(s, !0), e.measuredBox) : (0, U.calcBoxDelta)(a, i, e.layoutBox);
            let l = !Z(o),
                u = !1;
            if (!t.resumeFrom) {
                let s = t.getClosestProjectingParent();
                if (s && !s.resumeFrom) {
                    let {
                        snapshot: n,
                        layout: r
                    } = s;
                    if (n && r) {
                        let o = t.options.layoutAnchor || void 0,
                            a = (0, q.createBox)();
                        (0, U.calcRelativePosition)(a, e.layoutBox, n.layoutBox, o);
                        let l = (0, q.createBox)();
                        (0, U.calcRelativePosition)(l, i, r.layoutBox, o), tt(a, l) || (u = !0), s.options.layoutRoot && (t.relativeTarget = l, t.relativeTargetOrigin = a, t.relativeParent = s)
                    }
                }
            }
            t.notifyListeners("didUpdate", {
                layout: i,
                snapshot: e,
                delta: a,
                layoutDelta: o,
                hasLayoutChanged: l,
                hasRelativeLayoutChanged: u
            })
        } else if (t.isLead()) {
            let {
                onExitComplete: e
            } = t.options;
            e && e()
        }
        t.options.transition = void 0
    }

    function tf(t) {
        t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty))
    }

    function tg(t) {
        t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1
    }

    function tv(t) {
        t.clearSnapshot()
    }

    function ty(t) {
        t.clearMeasurements()
    }

    function tx(t) {
        t.isLayoutDirty = !0, t.updateLayout()
    }

    function tw(t) {
        t.isLayoutDirty = !1
    }

    function tS(t) {
        t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0)
    }

    function tb(t) {
        let {
            visualElement: e
        } = t.options;
        e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform()
    }

    function tT(t) {
        t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0
    }

    function tP(t) {
        t.resolveTargetDelta()
    }

    function tM(t) {
        t.calcProjection()
    }

    function tE(t) {
        t.resetSkewAndRotation()
    }

    function tV(t) {
        t.removeLeadSnapshot()
    }

    function tC(t, e, i) {
        t.translate = (0, E.mixNumber)(e.translate, 0, i), t.scale = (0, E.mixNumber)(e.scale, 1, i), t.origin = e.origin, t.originPoint = e.originPoint
    }

    function tA(t, e, i, s) {
        t.min = (0, E.mixNumber)(e.min, i.min, s), t.max = (0, E.mixNumber)(e.max, i.max, s)
    }

    function tR(t) {
        return t.animationValues && void 0 !== t.animationValues.opacityExit
    }
    let tD = {
            duration: .45,
            ease: [.4, 0, .1, 1]
        },
        tL = t => "u" > typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t),
        tk = tL("applewebkit/") && !tL("chrome/") ? Math.round : g.noop;

    function tO(t) {
        t.min = tk(t.min), t.max = tk(t.max)
    }

    function tj(t, e, i) {
        return "position" === t || "preserve-aspect" === t && !(0, U.isNear)(te(e), te(i), .2)
    }

    function tB(t) {
        return t !== t.root && t.scroll ? .wasRoot
    }
    var tF = t.i(82774);
    let tI = td({
            attachResizeListener: (t, e) => (0, tF.addDomEvent)(t, "resize", e),
            measureScroll: () => ({
                x: document.documentElement.scrollLeft || document.body ? .scrollLeft || 0,
                y: document.documentElement.scrollTop || document.body ? .scrollTop || 0
            }),
            checkIsScrollRoot: () => !0
        }),
        tN = {
            current: void 0
        },
        t_ = td({
            measureScroll: t => ({
                x: t.scrollLeft,
                y: t.scrollTop
            }),
            defaultParent: () => {
                if (!tN.current) {
                    let t = new tI({});
                    t.mount(window), t.setOptions({
                        layoutScroll: !0
                    }), tN.current = t
                }
                return tN.current
            },
            resetTransform: (t, e) => {
                t.style.transform = void 0 !== e ? e : "none"
            },
            checkIsScrollRoot: t => "fixed" === window.getComputedStyle(t).position
        });
    t.s(["HTMLProjectionNode", 0, t_], 17871);
    let tz = {
        pan: {
            Feature: i.PanGesture
        },
        drag: {
            Feature: e.DragGesture,
            ProjectionNode: t_,
            MeasureLayout: p
        }
    };
    t.s(["drag", 0, tz], 46816);
    var tW = t.i(42098),
        tU = t.i(39676),
        t$ = t.i(49652);

    function tH(t, e) {
        let i = (0, t$.resolveElements)(t),
            s = new AbortController;
        return [i, {
            passive: !0,
            ...e,
            signal: s.signal
        }, () => s.abort()]
    }
    t.s(["setupGesture", 0, tH], 73089);
    var tG = t.i(65536);

    function tX(t, e, i) {
        let {
            props: s
        } = t;
        t.animationState && s.whileHover && t.animationState.setActive("whileHover", "Start" === i);
        let n = s["onHover" + i];
        n && r.frame.postRender(() => n(e, (0, tG.extractEventInfo)(e)))
    }
    class tY extends tW.Feature {
        mount() {
            let {
                current: t
            } = this.node;
            t && (this.unmount = function(t, e, i = {}) {
                let [s, n, r] = tH(t, i);
                return s.forEach(t => {
                    let i, s = !1,
                        r = !1,
                        o = e => {
                            i && (i(e), i = void 0), t.removeEventListener("pointerleave", l)
                        },
                        a = t => {
                            s = !1, window.removeEventListener("pointerup", a), window.removeEventListener("pointercancel", a), r && (r = !1, o(t))
                        },
                        l = t => {
                            if ("touch" !== t.pointerType) {
                                if (s) {
                                    r = !0;
                                    return
                                }
                                o(t)
                            }
                        };
                    t.addEventListener("pointerenter", s => {
                        if ("touch" === s.pointerType || (0, tU.isDragActive)()) return;
                        r = !1;
                        let o = e(t, s);
                        "function" == typeof o && (i = o, t.addEventListener("pointerleave", l, n))
                    }, n), t.addEventListener("pointerdown", () => {
                        s = !0, window.addEventListener("pointerup", a, n), window.addEventListener("pointercancel", a, n)
                    }, n)
                }), r
            }(t, (t, e) => (tX(this.node, e, "Start"), t => tX(this.node, t, "End"))))
        }
        unmount() {}
    }
    t.s(["HoverGesture", 0, tY], 57512);
    var tq = tW,
        tK = t.i(38638);
    class tZ extends tq.Feature {
        constructor() {
            super(...arguments), this.isActive = !1
        }
        onFocus() {
            let t = !1;
            try {
                t = this.node.current.matches(":focus-visible")
            } catch (e) {
                t = !0
            }
            t && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
        }
        onBlur() {
            this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
        }
        mount() {
            this.unmount = (0, tK.pipe)((0, tF.addDomEvent)(this.node.current, "focus", () => this.onFocus()), (0, tF.addDomEvent)(this.node.current, "blur", () => this.onBlur()))
        }
        unmount() {}
    }
    t.s(["FocusGesture", 0, tZ], 99642)
}, 7051, 42098, 87333, 47834, 80538, 16896, 38638, 91559, 83920, 44230, 68514, 12008, 44573, 39011, 76859, 23070, 55559, 82774, 39676, 37541, 52101, t => {
    "use strict";
    var e = t.i(43476),
        i = t.i(71645),
        s = t.i(31178),
        n = t.i(48070),
        r = t.i(37806),
        o = t.i(88291),
        a = t.i(82474),
        l = t.i(8576),
        u = t.i(44966),
        h = t.i(11805),
        c = t.i(1664),
        d = t.i(76948),
        p = t.i(13565),
        m = t.i(21967),
        f = t.i(83640),
        g = t.i(35043),
        v = t.i(21476),
        y = t.i(4035),
        x = t.i(25522),
        w = t.i(74008);

    function S(t, {
        forwardMotionProps: b = !1,
        type: T
    } = {}, P, M) {
        P && (0, p.loadFeatures)(P);
        let E = T ? "svg" === T : (0, u.isSVGComponent)(t),
            V = E ? c.useSVGVisualState : h.useHTMLVisualState;

        function C(u, h) {
            let c, p = { ...(0, i.useContext)(r.MotionConfigContext),
                    ...u,
                    layoutId: function({
                        layoutId: t
                    }) {
                        let e = (0, i.useContext)(s.LayoutGroupContext).id;
                        return e && void 0 !== t ? e + "-" + t : t
                    }(u)
                },
                {
                    isStatic: m,
                    isValidProp: S
                } = p,
                T = (0, a.useCreateMotionContext)(u),
                P = V(u, m);
            if (!m && "u" > typeof window) {
                (0, i.useContext)(n.LazyContext).strict;
                let e = function(t) {
                    let {
                        drag: e,
                        layout: i
                    } = (0, d.getInitializedFeatureDefinitions)();
                    if (!e && !i) return {};
                    let s = { ...e,
                        ...i
                    };
                    return {
                        MeasureLayout: e ? .isEnabled(t) || i ? .isEnabled(t) ? s.MeasureLayout : void 0,
                        ProjectionNode: s.ProjectionNode
                    }
                }(p);
                c = e.MeasureLayout, T.visualElement = function(t, e, s, a, l, u) {
                    let {
                        visualElement: h
                    } = (0, i.useContext)(o.MotionContext), c = (0, i.useContext)(n.LazyContext), d = (0, i.useContext)(v.PresenceContext), p = (0, i.useContext)(r.MotionConfigContext), m = p.reducedMotion, f = p.skipAnimations, S = (0, i.useRef)(null), b = (0, i.useRef)(!1);
                    a = a || c.renderer, !S.current && a && (S.current = a(t, {
                        visualState: e,
                        parent: h,
                        props: s,
                        presenceContext: d,
                        blockInitialAnimation: !!d && !1 === d.initial,
                        reducedMotionConfig: m,
                        skipAnimations: f,
                        isSVG: u
                    }), b.current && S.current && (S.current.manuallyAnimateOnMount = !0));
                    let T = S.current,
                        P = (0, i.useContext)(y.SwitchLayoutGroupContext);
                    T && !T.projection && l && ("html" === T.type || "svg" === T.type) && function(t, e, i, s) {
                        let {
                            layoutId: n,
                            layout: r,
                            drag: o,
                            dragConstraints: a,
                            layoutScroll: l,
                            layoutRoot: u,
                            layoutAnchor: h,
                            layoutCrossfade: c
                        } = e;
                        t.projection = new i(t.latestValues, e["data-framer-portal-id"] ? void 0 : function t(e) {
                            if (e) return !1 !== e.options.allowProjection ? e.projection : t(e.parent)
                        }(t.parent)), t.projection.setOptions({
                            layoutId: n,
                            layout: r,
                            alwaysMeasureLayout: !!o || a && (0, x.isRefObject)(a),
                            visualElement: t,
                            animationType: "string" == typeof r ? r : "both",
                            initialPromotionConfig: s,
                            crossfade: c,
                            layoutScroll: l,
                            layoutRoot: u,
                            layoutAnchor: h
                        })
                    }(S.current, s, l, P);
                    let M = (0, i.useRef)(!1);
                    (0, i.useInsertionEffect)(() => {
                        T && M.current && T.update(s, d)
                    });
                    let E = s[g.optimizedAppearDataAttribute],
                        V = (0, i.useRef)(!!E && "u" > typeof window && !window.MotionHandoffIsComplete ? .(E) && window.MotionHasOptimisedAnimation ? .(E));
                    return (0, w.useIsomorphicLayoutEffect)(() => {
                        b.current && T && (T.animationState ? .animateChanges(), T.enteringChildren = void 0)
                    }, []), (0, w.useIsomorphicLayoutEffect)(() => {
                        b.current = !0, T && (M.current = !0, window.MotionIsMounted = !0, T.updateFeatures(), T.scheduleRenderMicrotask(), V.current && T.animationState && T.animationState.animateChanges())
                    }), (0, i.useEffect)(() => {
                        T && (!V.current && T.animationState && T.animationState.animateChanges(), V.current && (queueMicrotask(() => {
                            window.MotionHandoffMarkAsComplete ? .(E)
                        }), V.current = !1), T.enteringChildren = void 0)
                    }), T
                }(t, P, p, M, e.ProjectionNode, E)
            }
            return (0, e.jsxs)(o.MotionContext.Provider, {
                value: T,
                children: [c && T.visualElement ? (0, e.jsx)(c, {
                    visualElement: T.visualElement,
                    ...p
                }) : null, (0, l.useRender)(t, u, (0, f.useMotionRef)(P, T.visualElement, h), P, m, b, E, S)]
            })
        }
        C.displayName = `motion.${"string"==typeof t?t:`create(${t.displayName??t.name??""})`}`;
        let A = (0, i.forwardRef)(C);
        return A[m.motionComponentSymbol] = t, A
    }
    t.s(["createMotionProxy", 0, function(t, e) {
        if ("u" < typeof Proxy) return S;
        let i = new Map,
            s = (i, s) => S(i, s, t, e);
        return new Proxy((t, e) => s(t, e), {
            get: (n, r) => "create" === r ? s : (i.has(r) || i.set(r, S(r, void 0, t, e)), i.get(r))
        })
    }], 7051);
    class b {
        constructor(t) {
            this.isMounted = !1, this.node = t
        }
        update() {}
    }
    t.s(["Feature", 0, b], 42098);
    var T = t.i(86579);

    function P(t, e, i) {
        let s = t.getProps();
        return (0, T.resolveVariantFromProps)(s, e, void 0 !== i ? i : s.custom, t)
    }

    function M(t, e) {
        if (t ? .inherit && e) {
            let {
                inherit: i,
                ...s
            } = t;
            return { ...e,
                ...s
            }
        }
        return t
    }

    function E(t, e) {
        let i = t ? .[e] ? ? t ? .default ? ? t;
        return i !== t ? M(i, t) : i
    }
    t.s(["getValueTransition", 0, E], 87333);
    var V = t.i(64440),
        C = t.i(86427);
    let A = t => Array.isArray(t);

    function R(t, e) {
        let {
            transitionEnd: i = {},
            transition: s = {},
            ...n
        } = P(t, e) || {};
        for (let e in n = { ...n,
                ...i
            }) {
            var r;
            let i = A(r = n[e]) ? r[r.length - 1] || 0 : r;
            t.hasValue(e) ? t.getValue(e).set(i) : t.addValue(e, (0, C.motionValue)(i))
        }
    }
    t.s(["setTarget", 0, R], 47834);
    var D = t.i(46791),
        L = t.i(83411);

    function k(t, e) {
        let i = t.getValue("willChange");
        if ((0, L.isMotionValue)(i) && i.add) return i.add(e);
        if (!i && D.MotionGlobalConfig.WillChange) {
            let i = new D.MotionGlobalConfig.WillChange("auto");
            t.addValue("willChange", i), i.add(e)
        }
    }

    function O(t) {
        return t.props[g.optimizedAppearDataAttribute]
    }
    t.s(["addValueToWillChange", 0, k], 80538), t.s(["getOptimisedAppearId", 0, O], 16896);
    var j = t.i(63074),
        B = t.i(96173);
    let F = (...t) => t.reduce((t, e) => i => e(t(i)));
    t.s(["pipe", 0, F], 38638);
    var I = t.i(76959),
        N = t.i(60720),
        _ = t.i(65566),
        z = t.i(19928),
        W = t.i(79444),
        U = t.i(69577),
        $ = t.i(63011),
        H = t.i(22660);

    function G(t, e, i) {
        return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6) ? t + (e - t) * 6 * i : i < .5 ? e : i < 2 / 3 ? t + (e - t) * (2 / 3 - i) * 6 : t
    }
    var X = t.i(66820);

    function Y(t, e) {
        return i => i > 0 ? e : t
    }
    var q = t.i(706);
    let K = (t, e, i) => {
            let s = t * t,
                n = i * (e * e - s) + s;
            return n < 0 ? 0 : Math.sqrt(n)
        },
        Z = [$.hex, X.rgba, H.hsla];

    function Q(t) {
        let e = Z.find(e => e.test(t));
        if (!e) return (0, _.warning)(!1, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !1;
        let i = e.parse(t);
        return e === H.hsla && (i = function({
            hue: t,
            saturation: e,
            lightness: i,
            alpha: s
        }) {
            t /= 360, i /= 100;
            let n = 0,
                r = 0,
                o = 0;
            if (e /= 100) {
                let s = i < .5 ? i * (1 + e) : i + e - i * e,
                    a = 2 * i - s;
                n = G(a, s, t + 1 / 3), r = G(a, s, t), o = G(a, s, t - 1 / 3)
            } else n = r = o = i;
            return {
                red: Math.round(255 * n),
                green: Math.round(255 * r),
                blue: Math.round(255 * o),
                alpha: s
            }
        }(i)), i
    }
    let J = (t, e) => {
            let i = Q(t),
                s = Q(e);
            if (!i || !s) return Y(t, e);
            let n = { ...i
            };
            return t => (n.red = K(i.red, s.red, t), n.green = K(i.green, s.green, t), n.blue = K(i.blue, s.blue, t), n.alpha = (0, q.mixNumber)(i.alpha, s.alpha, t), X.rgba.transform(n))
        },
        tt = new Set(["none", "hidden"]);

    function te(t, e) {
        return i => (0, q.mixNumber)(t, e, i)
    }

    function ti(t) {
        return "number" == typeof t ? te : "string" == typeof t ? (0, z.isCSSVariableToken)(t) ? Y : W.color.test(t) ? J : tr : Array.isArray(t) ? ts : "object" == typeof t ? W.color.test(t) ? J : tn : Y
    }

    function ts(t, e) {
        let i = [...t],
            s = i.length,
            n = t.map((t, i) => ti(t)(t, e[i]));
        return t => {
            for (let e = 0; e < s; e++) i[e] = n[e](t);
            return i
        }
    }

    function tn(t, e) {
        let i = { ...t,
                ...e
            },
            s = {};
        for (let n in i) void 0 !== t[n] && void 0 !== e[n] && (s[n] = ti(t[n])(t[n], e[n]));
        return t => {
            for (let e in s) i[e] = s[e](t);
            return i
        }
    }
    let tr = (t, e) => {
            let i = U.complex.createTransformer(e),
                s = (0, U.analyseComplexValue)(t),
                n = (0, U.analyseComplexValue)(e);
            if (!(s.indexes.var.length === n.indexes.var.length && s.indexes.color.length === n.indexes.color.length && s.indexes.number.length >= n.indexes.number.length)) return (0, _.warning)(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), Y(t, e);
            if (tt.has(t) && !n.values.length || tt.has(e) && !s.values.length) return tt.has(t) ? i => i <= 0 ? t : e : i => i >= 1 ? e : t;
            return F(ts(function(t, e) {
                let i = [],
                    s = {
                        color: 0,
                        var: 0,
                        number: 0
                    };
                for (let n = 0; n < e.values.length; n++) {
                    let r = e.types[n],
                        o = t.indexes[r][s[r]],
                        a = t.values[o] ? ? 0;
                    i[n] = a, s[r]++
                }
                return i
            }(s, n), n.values), i)
        },
        to = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;

    function ta(t, e, i) {
        if ("number" == typeof t && "number" == typeof e && "number" == typeof i) return (0, q.mixNumber)(t, e, i);
        if ("string" == typeof t && "string" == typeof e) {
            let i = function(t, e) {
                let i = to.exec(t);
                if (!i) return;
                let s = to.exec(e);
                if (!s || i[2] !== s[2]) return;
                let n = i[2],
                    r = parseFloat(i[1]),
                    o = parseFloat(s[1]);
                return t => (0, N.sanitize)((0, q.mixNumber)(r, o, t)) + n
            }(t, e);
            if (i) return i
        }
        return ti(t)(t, e)
    }
    var tl = t.i(87022);
    let tu = t => {
        let e = ({
            timestamp: e
        }) => t(e);
        return {
            start: (t = !0) => tl.frame.update(e, t),
            stop: () => (0, tl.cancelFrame)(e),
            now: () => tl.frameData.isProcessing ? tl.frameData.timestamp : B.time.now()
        }
    };
    var th = t.i(56512);

    function tc(t, e = 50, i = 2e4, s) {
        let n = 0,
            r = t.next(n);
        for (s ? .push(r.value); !r.done && n < i;) n += e, r = t.next(n), s ? .push(r.value);
        return n >= i ? 1 / 0 : n
    }
    let td = .01,
        tp = 2,
        tm = .005,
        tf = .5;

    function tg(t, e) {
        return t * Math.sqrt(1 - e * e)
    }
    let tv = ["duration", "bounce"],
        ty = (t, e) => (e ? t >= 0 : t > 0) && t < 1 / 0;

    function tx(t, e) {
        if (ty(t, e)) return t
    }

    function tw(t = .3, e = .3) {
        let i, s, n, r = "object" != typeof t ? {
                visualDuration: t,
                keyframes: [0, 1],
                bounce: e
            } : t,
            o = r.keyframes[0],
            a = r.keyframes[r.keyframes.length - 1],
            l = {
                done: !1,
                value: o
            },
            {
                stiffness: u,
                damping: h,
                mass: c,
                duration: d,
                velocity: p,
                isResolvedFromDuration: m,
                isTimeDefined: f
            } = function(t) {
                let e = tx(t.stiffness),
                    i = tx(t.damping, !0),
                    s = tx(t.mass),
                    n = { ...t,
                        stiffness: e ? ? 100,
                        damping: i ? ? 10,
                        mass: s ? ? 1,
                        isResolvedFromDuration: !1,
                        isTimeDefined: (e ? ? i ? ? s) === void 0 && tv.some(e => void 0 !== t[e])
                    };
                if (n.isTimeDefined) {
                    if (n.velocity = 0, t.visualDuration) {
                        let e = 2 * Math.PI / (1.2 * t.visualDuration),
                            i = e * e,
                            s = 2 * (0, I.clamp)(.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(i);
                        n = { ...n,
                            mass: 1,
                            stiffness: i,
                            damping: s
                        }
                    } else {
                        let t = function({
                            duration: t = 800,
                            bounce: e = .3,
                            velocity: i = 0,
                            mass: s = 1
                        }) {
                            let n, r;
                            (0, _.warning)(t <= (0, j.secondsToMilliseconds)(10), "Spring duration must be 10 seconds or less", "spring-duration-limit");
                            let o = 1 - e;
                            o = (0, I.clamp)(.05, 1, o), t = (0, I.clamp)(.01, 10, (0, j.millisecondsToSeconds)(t)), o < 1 ? (n = e => {
                                let s = e * o,
                                    n = s * t;
                                return .001 - (s - i) / tg(e, o) * Math.exp(-n)
                            }, r = e => {
                                let s = e * o * t,
                                    r = o * o * e * e * t,
                                    a = Math.exp(-s),
                                    l = tg(e * e, o);
                                return (s * i + i - r) * a * (-n(e) + .001 > 0 ? -1 : 1) / l
                            }) : (n = e => -.001 + Math.exp(-e * t) * ((e - i) * t + 1), r = e => t * t * (i - e) * Math.exp(-e * t));
                            let a = function(t, e, i) {
                                let s = i;
                                for (let i = 1; i < 12; i++) s -= t(s) / e(s);
                                return s
                            }(n, r, 5 / t);
                            if (t = (0, j.secondsToMilliseconds)(t), isNaN(a)) return {
                                stiffness: 100,
                                damping: 10,
                                duration: t
                            }; {
                                let e = a * a * s;
                                return {
                                    stiffness: e,
                                    damping: 2 * o * Math.sqrt(s * e),
                                    duration: t
                                }
                            }
                        }(n);
                        (n = { ...n,
                            ...t,
                            mass: 1
                        }).isResolvedFromDuration = !0
                    }
                    ty(n.stiffness) && ty(n.damping, !0) || (n.stiffness = 100, n.damping = 10)
                }
                return n
            }({ ...r,
                velocity: -(0, j.millisecondsToSeconds)(r.velocity || 0)
            }),
            g = h / (2 * Math.sqrt(u * c)),
            v = (0, j.millisecondsToSeconds)(Math.sqrt(u / c)),
            y = g * v,
            x = {
                target: a,
                delta: a - o,
                velocity: p || 0,
                restSpeed: 0,
                restDelta: 0
            },
            w = () => {
                let t = 5 > Math.abs(x.delta);
                x.restSpeed = r.restSpeed || (t ? td : tp), x.restDelta = r.restDelta || (t ? tm : tf)
            };
        if (w(), g < 1) {
            let t = tg(v, g),
                e = {
                    A: 0,
                    sinC: 0,
                    cosC: 0,
                    t: -1,
                    env: 0,
                    sin: 0,
                    cos: 0
                };
            n = () => {
                e.A = (x.velocity + y * x.delta) / t, e.sinC = y * e.A + x.delta * t, e.cosC = y * x.delta - e.A * t
            };
            let r = i => {
                i !== e.t && (e.t = i, e.env = Math.exp(-y * i), e.sin = Math.sin(t * i), e.cos = Math.cos(t * i))
            };
            i = t => (r(t), x.target - e.env * (e.A * e.sin + x.delta * e.cos)), s = t => (r(t), e.env * (e.sinC * e.sin + e.cosC * e.cos))
        } else if (1 === g) {
            i = t => x.target - Math.exp(-v * t) * (x.delta + (x.velocity + v * x.delta) * t);
            let t = {
                C: 0
            };
            n = () => {
                t.C = x.velocity + v * x.delta
            }, s = e => Math.exp(-v * e) * (v * t.C * e - x.velocity)
        } else {
            let t = v * Math.sqrt(g * g - 1);
            i = e => {
                let i = Math.exp(-y * e),
                    s = Math.min(t * e, 300);
                return x.target - i * ((x.velocity + y * x.delta) * Math.sinh(s) + t * x.delta * Math.cosh(s)) / t
            };
            let e = {
                P: 0,
                sinh: 0,
                cosh: 0
            };
            n = () => {
                e.P = (x.velocity + y * x.delta) / t, e.sinh = y * e.P - x.delta * t, e.cosh = y * x.delta - e.P * t
            }, s = i => {
                let s = Math.exp(-y * i),
                    n = Math.min(t * i, 300);
                return s * (e.sinh * Math.sinh(n) + e.cosh * Math.cosh(n))
            }
        }
        n();
        let S = m && d || null,
            b = {
                calculatedDuration: S,
                retarget: (t, e) => {
                    x.target = t[t.length - 1], x.delta = x.target - t[0], x.velocity = f ? 0 : -(0, j.millisecondsToSeconds)(e), r.restSpeed && r.restDelta || w(), b.calculatedDuration = S, l.done = !1, n()
                },
                velocity: t => (0, j.secondsToMilliseconds)(s(t)),
                next: t => {
                    let e = i(t);
                    return m ? l.done = t >= d : l.done = Math.abs((0, j.secondsToMilliseconds)(s(t))) <= x.restSpeed && Math.abs(x.target - e) <= x.restDelta, l.value = l.done ? x.target : e, l
                },
                toString: () => {
                    let t = Math.min(tc(b), 2e4),
                        e = (0, th.generateLinearEasing)(e => b.next(t * e).value, t, 30);
                    return t + "ms " + e
                },
                toTransition: () => {}
            };
        return b
    }

    function tS({
        keyframes: t,
        velocity: e = 0,
        power: i = .8,
        timeConstant: s = 325,
        bounceDamping: n = 10,
        bounceStiffness: r = 500,
        modifyTarget: o,
        min: a,
        max: l,
        restDelta: u = .5,
        restSpeed: h
    }) {
        let c, d, p = t[0],
            m = {
                done: !1,
                value: p
            },
            f = i * e,
            g = p + f,
            v = void 0 === o ? g : o(g);
        v !== g && (f = v - p);
        let y = t => -f * Math.exp(-t / s),
            x = t => {
                let e = y(t);
                m.done = Math.abs(e) <= u, m.value = m.done ? v : v + e
            },
            w = t => {
                let e;
                if ((e = m.value) < a || e > l) {
                    var i;
                    c = t, d = tw({
                        keyframes: [m.value, (i = m.value, void 0 === a ? l : void 0 === l || Math.abs(a - i) < Math.abs(l - i) ? a : l)],
                        velocity: -y(t) / s * 1e3,
                        damping: n,
                        stiffness: r,
                        restDelta: u,
                        restSpeed: h
                    })
                }
            };
        return w(0), {
            calculatedDuration: null,
            next: t => {
                let e = !1;
                return (d || void 0 !== c || (e = !0, x(t), w(t)), void 0 !== c && t >= c) ? d.next(t - c) : (e || x(t), m)
            }
        }
    }
    tw.applyToOptions = t => {
        let e = function(t, e = 100, i) {
            let s = i({ ...t,
                    keyframes: [0, e]
                }),
                n = Math.min(tc(s), 2e4);
            return {
                type: "keyframes",
                ease: t => s.next(n * t).value / e,
                duration: (0, j.millisecondsToSeconds)(n)
            }
        }(t, 100, tw);
        return t.ease = e.ease, t.duration = (0, j.secondsToMilliseconds)(e.duration), t.type = "keyframes", t
    };
    var tb = t.i(60830);
    let tT = (t, e, i) => (((1 - 3 * i + 3 * e) * t + (3 * i - 6 * e)) * t + 3 * e) * t;

    function tP(t, e, i, s) {
        return t === e && i === s ? tb.noop : n => 0 === n || 1 === n ? n : tT(function(t, e, i, s, n) {
            let r, o, a = 0;
            do(r = tT(o = e + (i - e) / 2, s, n) - t) > 0 ? i = o : e = o; while (Math.abs(r) > 1e-7 && ++a < 12) return o
        }(n, 0, 1, t, i), e, s)
    }
    let tM = tP(.42, 0, 1, 1),
        tE = tP(0, 0, .58, 1),
        tV = tP(.42, 0, .58, 1),
        tC = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2,
        tA = t => e => 1 - t(1 - e),
        tR = tP(.33, 1.53, .69, .99),
        tD = tA(tR),
        tL = tC(tD),
        tk = t => t >= 1 ? 1 : (t *= 2) < 1 ? .5 * tD(t) : .5 * (2 - Math.pow(2, -10 * (t - 1))),
        tO = t => 1 - Math.sin(Math.acos(t)),
        tj = tA(tO),
        tB = tC(tO);
    t.s(["circIn", 0, tO, "circInOut", 0, tB, "circOut", 0, tj], 91559);
    var tF = t.i(60855);
    let tI = {
            linear: tb.noop,
            easeIn: tM,
            easeInOut: tV,
            easeOut: tE,
            circIn: tO,
            circInOut: tB,
            circOut: tj,
            backIn: tD,
            backInOut: tL,
            backOut: tR,
            anticipate: tk
        },
        tN = t => {
            if ((0, tF.isBezierDefinition)(t)) {
                (0, _.invariant)(4 === t.length, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
                let [e, i, s, n] = t;
                return tP(e, i, s, n)
            }
            return "string" == typeof t ? ((0, _.invariant)(void 0 !== tI[t], `Invalid easing type '${t}'`, "invalid-easing-type"), tI[t]) : t
        },
        t_ = (t, e, i) => {
            let s = e - t;
            return s ? (i - t) / s : 1
        };

    function tz(t, e, {
        clamp: i = !0,
        ease: s,
        mixer: n
    } = {}) {
        let r = t.length;
        if ((0, _.invariant)(r === e.length, "Both input and output ranges must be the same length", "range-length"), 1 === r) return () => e[0];
        if (2 === r && e[0] === e[1]) return () => e[1];
        let o = t[0] === t[1];
        t[0] > t[r - 1] && (t = [...t].reverse(), e = [...e].reverse());
        let a = function(t, e, i) {
                let s = [],
                    n = i || D.MotionGlobalConfig.mix || ta,
                    r = t.length - 1;
                for (let i = 0; i < r; i++) {
                    let r = n(t[i], t[i + 1]);
                    e && (r = F(Array.isArray(e) ? e[i] || tb.noop : e, r)), s.push(r)
                }
                return s
            }(e, s, n),
            l = a.length,
            u = i => {
                if (o && i < t[0]) return e[0];
                let s = 0;
                if (l > 1)
                    for (; s < t.length - 2 && !(i < t[s + 1]); s++);
                let n = t_(t[s], t[s + 1], i);
                return a[s](n)
            };
        return i ? e => u((0, I.clamp)(t[0], t[r - 1], e)) : u
    }

    function tW({
        duration: t = 300,
        keyframes: e,
        times: i,
        ease: s = "easeInOut"
    }) {
        var n;
        let r, o = Array.isArray(s) && "number" != typeof s[0] ? s.map(tN) : tN(s) || tV,
            a = {
                done: !1,
                value: e[0]
            };
        if (2 === e.length && !Array.isArray(o) && (!i || 2 !== i.length || 0 === i[0] && 1 === i[1])) {
            let [i, s] = e, n = i === s ? void 0 : (D.MotionGlobalConfig.mix || ta)(i, s);
            return {
                calculatedDuration: t,
                next: e => (a.value = n ? n(o(t > 0 ? (0, I.clamp)(0, 1, e / t) : 1)) : s, a.done = e >= t, a)
            }
        }
        let l = tz((n = i && i.length === e.length ? i : (! function(t, e) {
            let i = t[t.length - 1];
            for (let s = 1; s <= e; s++) {
                let n = t_(0, e, s);
                t.push((0, q.mixNumber)(i, 1, n))
            }
        }(r = [0], e.length - 1), r), n.map(e => e * t)), e, {
            ease: Array.isArray(o) ? o : e.map(() => o || tV).splice(0, e.length - 1)
        });
        return {
            calculatedDuration: t,
            next: e => (a.value = l(e), a.done = e >= t, a)
        }
    }
    t.s(["progress", 0, t_], 83920), t.s(["interpolate", 0, tz], 44230), t.s(["keyframes", 0, tW], 68514);
    var tU = t.i(25791);

    function t$(t, e, i = 0) {
        var s, n;
        let r;
        return e <= 0 ? i : t.velocity ? t.velocity(e) : (s = e => t.next(e).value, n = t.next(e).value, r = Math.max(e - 5, 0), (0, tU.velocityPerSecond)(n - s(r), e - r))
    }
    t.s(["calcGeneratorVelocity", 0, t$], 12008);
    var tH = t.i(14229);
    let tG = {
        decay: tS,
        inertia: tS,
        tween: tW,
        keyframes: tW,
        spring: tw
    };

    function tX(t) {
        "string" == typeof t.type && (t.type = tG[t.type])
    }
    t.s(["replaceTransitionType", 0, tX], 44573);
    var tY = t.i(49404),
        tq = t.i(79294);
    let tK = t => t / 100;
    class tZ extends tq.WithPromise {
        constructor(t) {
            super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
                done: !1,
                value: void 0
            }, this.stop = () => {
                let {
                    motionValue: t
                } = this.options;
                t && t.updatedAt !== B.time.now() && this.tick(B.time.now()), this.isStopped = !0, "idle" !== this.state && (this.teardown(), this.options.onStop ? .())
            }, this.options = t, this.initAnimation(), this.play(), !1 === t.autoplay && this.pause(), (0, tY.notifyAnimationStart)(this, this.options)
        }
        initAnimation() {
            let {
                options: t
            } = this;
            tX(t);
            let {
                type: e = tW,
                repeat: i = 0,
                repeatDelay: s = 0,
                repeatType: n,
                velocity: r = 0
            } = t, {
                keyframes: o
            } = t, a = e || tW;
            a !== tW && "number" != typeof o[0] && (this.mixKeyframes = F(tK, ta(o[0], o[1])), o = [0, 100]);
            let l = a(o === t.keyframes ? t : { ...t,
                keyframes: o
            });
            "mirror" === n && (this.mirroredGenerator = a({ ...t,
                keyframes: [...o].reverse(),
                velocity: -r
            })), null === l.calculatedDuration && (l.calculatedDuration = tc(l));
            let {
                calculatedDuration: u
            } = l;
            this.calculatedDuration = u, this.resolvedDuration = u + s, this.totalDuration = this.resolvedDuration * (i + 1) - s, this.generator = l
        }
        updateTime(t) {
            let e = Math.round(t - this.startTime) * this.playbackSpeed;
            null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = e
        }
        tick(t, e = !1) {
            let i, {
                generator: s,
                totalDuration: n,
                mixKeyframes: r,
                mirroredGenerator: o,
                resolvedDuration: a,
                calculatedDuration: l
            } = this;
            if (null === this.startTime) return s.next(0);
            let {
                delay: u = 0,
                keyframes: h,
                repeat: c,
                repeatType: d,
                repeatDelay: p,
                type: m,
                onUpdate: f,
                finalKeyframe: g
            } = this.options;
            this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - n / this.speed, this.startTime)), e ? this.currentTime = t : this.updateTime(t);
            let v = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
                y = this.playbackSpeed >= 0 ? v < 0 : v > n;
            this.currentTime = Math.max(v, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = n);
            let x = this.currentTime,
                w = s;
            if (c) {
                let t = Math.min(this.currentTime, n) / a,
                    e = Math.floor(t),
                    i = t % 1;
                !i && t >= 1 && (i = 1), 1 === i && e--, (e = Math.min(e, c + 1)) % 2 && ("reverse" === d ? (i = 1 - i, p && (i -= p / a)) : "mirror" === d && (w = o)), x = (0, I.clamp)(0, 1, i) * a
            }
            y ? (this.delayState.value = h[0], i = this.delayState) : i = w.next(x), r && !y && (i.value = r(i.value));
            let {
                done: S
            } = i;
            y || null === l || (S = this.playbackSpeed >= 0 ? this.currentTime >= n : this.currentTime <= 0);
            let b = null === this.holdTime && ("finished" === this.state || "running" === this.state && S);
            return b && m !== tS && (i.value = (0, tH.getFinalKeyframe)(h, this.options, g, this.speed)), f && f(i.value), b && this.finish(), i
        }
        then(t, e) {
            return this.finished.then(t, e)
        }
        get duration() {
            return (0, j.millisecondsToSeconds)(this.calculatedDuration)
        }
        get iterationDuration() {
            let {
                delay: t = 0
            } = this.options || {};
            return this.duration + (0, j.millisecondsToSeconds)(t)
        }
        get time() {
            return (0, j.millisecondsToSeconds)(this.currentTime)
        }
        set time(t) {
            t = (0, j.secondsToMilliseconds)(t), this.currentTime = t, null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t))
        }
        getGeneratorVelocity() {
            return t$(this.generator, this.currentTime, this.options.velocity)
        }
        get speed() {
            return this.playbackSpeed
        }
        set speed(t) {
            let e = this.playbackSpeed !== t;
            e && this.driver && this.updateTime(B.time.now()), this.playbackSpeed = t, e && this.driver && (this.time = (0, j.millisecondsToSeconds)(this.currentTime))
        }
        play() {
            if (this.isStopped) return;
            let {
                driver: t = tu,
                startTime: e
            } = this.options;
            this.driver || (this.driver = t(t => this.tick(t))), this.options.onPlay ? .();
            let i = this.driver.now();
            "finished" === this.state ? (this.updateFinished(), this.startTime = i) : null !== this.holdTime ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = e ? ? i), "finished" === this.state && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
        }
        pause() {
            this.state = "paused", this.updateTime(B.time.now()), this.holdTime = this.currentTime
        }
        complete() {
            "running" !== this.state && this.play(), this.state = "finished", this.holdTime = null
        }
        finish() {
            this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete ? .()
        }
        cancel() {
            this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel ? .()
        }
        teardown() {
            this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null
        }
        stopDriver() {
            this.driver && (this.driver.stop(), this.driver = void 0)
        }
        sample(t) {
            return this.startTime = 0, this.tick(t, !0)
        }
        attachTimeline(t) {
            return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver ? .stop(), t.observe(this)
        }
    }
    var tQ = t.i(21012),
        tJ = t.i(94581),
        t0 = t.i(68e3);
    let t1 = {
        anticipate: tk,
        backInOut: tL,
        circInOut: tB
    };
    class t5 extends t0.NativeAnimation {
        constructor(t) {
            ! function(t) {
                "string" == typeof t.ease && t.ease in t1 && (t.ease = t1[t.ease])
            }(t), tX(t), super(t), void 0 !== t.startTime && !1 !== t.autoplay && (this.startTime = t.startTime), this.options = t
        }
        updateMotionValue(t) {
            let {
                motionValue: e,
                onUpdate: i,
                onComplete: s,
                element: n,
                ...r
            } = this.options;
            if (!e) return;
            if (void 0 !== t) return void e.set(t);
            let o = new tZ({ ...r,
                    autoplay: !1
                }),
                a = Math.max(10, B.time.now() - this.startTime),
                l = (0, I.clamp)(0, 10, a - 10),
                u = o.sample(a).value,
                {
                    name: h
                } = this.options;
            n && h && (0, tJ.setStyle)(n, h, u), e.setWithVelocity(o.sample(Math.max(0, a - l)).value, u, l), o.stop()
        }
    }
    var t6 = t.i(97307);
    let t4 = (t, e) => "zIndex" !== e && !!("number" == typeof t || Array.isArray(t) || "string" == typeof t && (U.complex.test(t) || "0" === t) && !t.startsWith("url("));

    function t7(t) {
        t.duration = 0, t.type = "keyframes"
    }
    var t2 = tq,
        t8 = t.i(60900),
        t3 = t.i(62118);
    let t9 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,
        et = new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]),
        ee = (0, t8.memo)(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
    class ei extends t2.WithPromise {
        constructor(t) {
            super(), this.stop = () => {
                this._animation && (this._animation.stop(), this.stopTimeline ? .()), this.keyframeResolver ? .cancel()
            }, this.createdAt = B.time.now();
            const {
                keyframes: e,
                name: i,
                motionValue: s,
                element: n
            } = t;
            t.autoplay ? ? (t.autoplay = !0), t.delay ? ? (t.delay = 0), t.type ? ? (t.type = "keyframes"), t.repeat ? ? (t.repeat = 0), t.repeatDelay ? ? (t.repeatDelay = 0), t.repeatType ? ? (t.repeatType = "loop");
            const r = n ? .KeyframeResolver || tQ.KeyframeResolver;
            this.keyframeResolver = new r(e, (e, i, s) => this.onKeyframesResolved(e, i, t, !s), i, s, n), this.keyframeResolver ? .scheduleResolve()
        }
        onKeyframesResolved(t, e, i, s) {
            let n;
            this.keyframeResolver = void 0;
            let {
                name: r,
                type: o,
                velocity: a,
                delay: l,
                isHandoff: u,
                onUpdate: h
            } = i;
            this.resolvedAt = B.time.now();
            let c = !0;
            ! function(t, e, i, s) {
                let n = t[0];
                if (null === n) return !1;
                if ("display" === e || "visibility" === e) return !0;
                let r = t[t.length - 1],
                    o = t4(n, e),
                    a = t4(r, e);
                return o && a ? function(t) {
                    let e = t[0];
                    if (1 === t.length) return !0;
                    for (let i = 0; i < t.length; i++)
                        if (t[i] !== e) return !0
                }(t) || ("spring" === i || (0, t6.isGenerator)(i)) && s : (o !== a && (0, _.warning)(!1, `You are trying to animate ${e} from "${n}" to "${r}". "${o?r:n}" is not an animatable value.`, "value-not-animatable"), !1)
            }(t, r, o, a) && (c = !1, (D.MotionGlobalConfig.instantAnimations || !l) && h ? .((0, tH.getFinalKeyframe)(t, i, e)), t[0] = t[t.length - 1], t7(i), i.repeat = 0);
            let d = s ? this.resolvedAt && this.resolvedAt - this.createdAt > 40 ? this.resolvedAt : this.createdAt : void 0,
                {
                    onComplete: p
                } = i;
            if (i.startTime ? ? (i.startTime = d), i.finalKeyframe = e, i.keyframes = t, i.onComplete = () => {
                    p ? .(), this.notifyFinished()
                }, c && !u && function(t) {
                    let {
                        motionValue: e,
                        name: i,
                        repeatDelay: s,
                        repeatType: n,
                        damping: r,
                        type: o,
                        keyframes: a
                    } = t;
                    if (!i || !(t3.acceleratedValues.has(i) || et.has(i))) return !1;
                    let l = e ? .owner ? .current;
                    if (!(l instanceof HTMLElement) && !(l instanceof SVGElement)) return !1;
                    let {
                        onUpdate: u,
                        transformTemplate: h
                    } = e.owner.getProps();
                    return ee() && (t3.acceleratedValues.has(i) || et.has(i) && function(t) {
                        for (let e = 0; e < t.length; e++)
                            if ("string" == typeof t[e] && t9.test(t[e])) return !0;
                        return !1
                    }(a)) && ("transform" !== i || !h) && !u && !s && "mirror" !== n && 0 !== r && "inertia" !== o
                }(i)) {
                i.element = i.motionValue ? .owner ? .current;
                try {
                    n = new t5(i)
                } catch {
                    n = new tZ(i)
                }
            } else n = new tZ(i);
            this.pendingTimeline && (this.stopTimeline = n.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = n
        }
        get finished() {
            return this._animation ? this._animation.finished : super.finished
        }
        then(t, e) {
            return this.finished.finally(t).then(() => {})
        }
        get animation() {
            return this._animation || (this.keyframeResolver ? .resume(), (0, tQ.flushKeyframeResolvers)()), this._animation
        }
        get duration() {
            return this.animation.duration
        }
        get iterationDuration() {
            return this.animation.iterationDuration
        }
        get time() {
            return this.animation.time
        }
        set time(t) {
            this.animation.time = t
        }
        get speed() {
            return this.animation.speed
        }
        get state() {
            return this.animation.state
        }
        set speed(t) {
            this.animation.speed = t
        }
        get startTime() {
            return this.animation.startTime
        }
        attachTimeline(t) {
            return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop()
        }
        play() {
            this.animation.play()
        }
        pause() {
            this.animation.pause()
        }
        complete() {
            this.animation.complete()
        }
        cancel() {
            this._animation && this.animation.cancel(), this.keyframeResolver ? .cancel()
        }
    }
    var es = t.i(57788);
    let en = {
            type: "spring",
            stiffness: 500,
            damping: 25,
            restSpeed: 10
        },
        er = {
            type: "keyframes",
            duration: .8
        },
        eo = {
            type: "keyframes",
            ease: [.25, .1, .35, 1],
            duration: .3
        },
        ea = new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]),
        el = (t, e, i, s = {}, n, r) => o => {
            let a = E(s, t) || {},
                l = a.delay || s.delay || 0,
                {
                    elapsed: u = 0
                } = s;
            u -= (0, j.secondsToMilliseconds)(l);
            let h = {
                keyframes: Array.isArray(i) ? i : [null, i],
                ease: "easeOut",
                velocity: e.getVelocity(),
                ...a,
                delay: -u,
                onUpdate: t => {
                    e.set(t), a.onUpdate && a.onUpdate(t)
                },
                onComplete: () => {
                    o(), a.onComplete && a.onComplete()
                },
                name: t,
                motionValue: e,
                element: r ? void 0 : n
            };
            ! function(t) {
                for (let e in t)
                    if (!ea.has(e)) return !0;
                return !1
            }(a) && Object.assign(h, ((t, {
                keyframes: e
            }) => e.length > 2 ? er : es.transformProps.has(t) ? t.startsWith("scale") ? {
                type: "spring",
                stiffness: 550,
                damping: 0 === e[1] ? 2 * Math.sqrt(550) : 30,
                restSpeed: 10
            } : en : eo)(t, h)), h.duration && (h.duration = (0, j.secondsToMilliseconds)(h.duration)), h.repeatDelay && (h.repeatDelay = (0, j.secondsToMilliseconds)(h.repeatDelay)), void 0 !== h.from && (h.keyframes[0] = h.from);
            let c = !1;
            if (!1 !== h.type && (0 !== h.duration || h.repeatDelay) || (t7(h), 0 === h.delay && (c = !0)), (D.MotionGlobalConfig.instantAnimations || D.MotionGlobalConfig.skipAnimations || n ? .shouldSkipAnimations || a.skipAnimations) && (c = !0, t7(h), h.delay = 0), h.allowFlatten = !a.type && !a.ease, c && !r && void 0 !== e.get()) {
                let t = (0, tH.getFinalKeyframe)(h.keyframes, a);
                if (void 0 !== t) return void tl.frame.update(() => {
                    h.onUpdate(t), h.onComplete()
                })
            }
            return a.isSync ? new tZ(h) : new ei(h)
        };
    t.s(["animateMotionValue", 0, el], 39011);
    let eu = "u" > typeof window;

    function eh(t, e, {
        delay: i = 0,
        transitionOverride: s,
        type: n
    } = {}) {
        let {
            transition: r,
            transitionEnd: o,
            ...a
        } = e, l = t.getDefaultTransition();
        r = r ? M(r, l) : l;
        let u = r ? .reduceMotion,
            h = r ? .skipAnimations;
        s && (r = s);
        let c = [],
            d = n && t.animationState && t.animationState.getState()[n],
            p = r ? .path;
        for (let e in p && p.animateVisualElement(t, a, r, i, c), a) {
            let s = t.getValue(e, t.latestValues[e] ? ? null),
                n = a[e];
            if (void 0 === n || d && function({
                    protectedKeys: t,
                    needsAnimating: e
                }, i) {
                    let s = t.hasOwnProperty(i) && !0 !== e[i];
                    return e[i] = !1, s
                }(d, e)) continue;
            let o = {
                delay: i,
                ...E(r || {}, e)
            };
            h && (o.skipAnimations = !0);
            let l = s.get();
            if (void 0 !== l && !s.isAnimating() && !Array.isArray(n) && n === l && !o.velocity) {
                tl.frame.update(() => s.set(n));
                continue
            }
            let p = !1;
            if (eu && window.MotionHandoffAnimation) {
                let i = O(t);
                if (i) {
                    let t = window.MotionHandoffAnimation(i, e, tl.frame);
                    null !== t && (o.startTime = t, p = !0)
                }
            }
            k(t, e);
            let m = u ? ? t.shouldReduceMotion;
            s.start(el(e, s, n, m && V.positionalKeys.has(e) ? {
                type: !1
            } : o, t, p));
            let f = s.animation;
            f && c.push(f)
        }
        if (o) {
            let e = () => tl.frame.update(() => {
                o && R(t, o)
            });
            c.length ? Promise.all(c).then(e) : e()
        }
        return c
    }

    function ec(t, e, i, s = 0, n = 1) {
        let r = Array.from(t).sort((t, e) => t.sortNodePosition(e)).indexOf(e),
            o = t.size,
            a = (o - 1) * s;
        return "function" == typeof i ? i(r, o) : 1 === n ? r * s : a - r * s
    }

    function ed(t, e, i = {}) {
        let s = P(t, e, "exit" === i.type ? t.presenceContext ? .custom : void 0),
            {
                transition: n = t.getDefaultTransition() || {}
            } = s || {};
        i.transitionOverride && (n = i.transitionOverride);
        let r = s ? () => Promise.all(eh(t, s, i)) : () => Promise.resolve(),
            o = t.variantChildren && t.variantChildren.size ? (s = 0) => {
                let {
                    delayChildren: r = 0,
                    staggerChildren: o,
                    staggerDirection: a
                } = n;
                return function(t, e, i = 0, s = 0, n = 0, r = 1, o) {
                    let a = [];
                    for (let l of t.variantChildren) l.notify("AnimationStart", e), a.push(ed(l, e, { ...o,
                        delay: i + ("function" == typeof s ? 0 : s) + ec(t.variantChildren, l, s, n, r)
                    }).then(() => l.notify("AnimationComplete", e)));
                    return Promise.all(a)
                }(t, e, s, r, o, a, i)
            } : () => Promise.resolve(),
            {
                when: a
            } = n;
        if (!a) return Promise.all([r(), o(i.delay)]); {
            let [t, e] = "beforeChildren" === a ? [r, o] : [o, r];
            return t().then(() => e())
        }
    }

    function ep(t, e, i = {}) {
        let s;
        if (t.notify("AnimationStart", e), Array.isArray(e)) s = Promise.all(e.map(e => ed(t, e, i)));
        else if ("string" == typeof e) s = ed(t, e, i);
        else {
            let n = "function" == typeof e ? P(t, e, i.custom) : e;
            s = Promise.all(eh(t, n, i))
        }
        return s.then(() => {
            t.notify("AnimationComplete", e)
        })
    }
    t.s(["animateVisualElement", 0, ep], 76859);
    var em = t.i(32525),
        ef = t.i(6840);
    let eg = ef.variantProps.length;
    var ev = t.i(85983);

    function ey(t, e) {
        if (!Array.isArray(e)) return !1;
        let i = e.length;
        if (i !== t.length) return !1;
        for (let s = 0; s < i; s++)
            if (e[s] !== t[s]) return !1;
        return !0
    }
    let ex = [...ef.variantPriorityOrder].reverse(),
        ew = ef.variantPriorityOrder.length;

    function eS(t = !1) {
        return {
            isActive: t,
            protectedKeys: {},
            needsAnimating: {},
            prevResolvedValues: {}
        }
    }

    function eb() {
        return {
            animate: eS(!0),
            whileInView: eS(),
            whileHover: eS(),
            whileTap: eS(),
            whileDrag: eS(),
            whileFocus: eS(),
            exit: eS()
        }
    }
    let eT = 0;
    t.s(["animations", 0, {
        animation: {
            Feature: class extends b {
                constructor(t) {
                    super(t), t.animationState || (t.animationState = function(t) {
                        let e = e => Promise.all(e.map(({
                                animation: e,
                                options: i
                            }) => ep(t, e, i))),
                            i = eb(),
                            s = !0,
                            n = !1,
                            r = e => (i, s) => {
                                let n = P(t, s, "exit" === e ? t.presenceContext ? .custom : void 0);
                                if (n) {
                                    let {
                                        transition: t,
                                        transitionEnd: e,
                                        ...s
                                    } = n;
                                    i = { ...i,
                                        ...s,
                                        ...e
                                    }
                                }
                                return i
                            };

                        function o(o) {
                            let {
                                props: a
                            } = t, l = function t(e) {
                                if (!e) return;
                                if (!e.isControllingVariants) {
                                    let i = e.parent && t(e.parent) || {};
                                    return void 0 !== e.props.initial && (i.initial = e.props.initial), i
                                }
                                let i = {};
                                for (let t = 0; t < eg; t++) {
                                    let s = ef.variantProps[t],
                                        n = e.props[s];
                                    ((0, em.isVariantLabel)(n) || !1 === n) && (i[s] = n)
                                }
                                return i
                            }(t.parent) || {}, u = [], h = new Set, c = {}, d = 1 / 0;
                            for (let e = 0; e < ew; e++) {
                                var p, m;
                                let f = ex[e],
                                    g = i[f],
                                    v = void 0 !== a[f] ? a[f] : l[f],
                                    y = (0, em.isVariantLabel)(v),
                                    x = f === o ? g.isActive : null;
                                !1 === x && (d = e);
                                let w = v === l[f] && v !== a[f] && y;
                                if (w && (s || n) && t.manuallyAnimateOnMount && (w = !1), g.protectedKeys = { ...c
                                    }, !g.isActive && null === x || !v && !g.prevProp || (0, ev.isAnimationControls)(v) || "boolean" == typeof v) continue;
                                if ("exit" === f && g.isActive && !0 !== x) {
                                    g.prevResolvedValues && (c = { ...c,
                                        ...g.prevResolvedValues
                                    });
                                    continue
                                }
                                let S = (p = g.prevProp, "string" == typeof(m = v) ? m !== p : !!Array.isArray(m) && !ey(m, p)),
                                    b = S || f === o && g.isActive && !w && y || e > d && y,
                                    T = !1,
                                    M = Array.isArray(v) ? v : [v],
                                    E = M.reduce(r(f), {});
                                !1 === x && (E = {});
                                let {
                                    prevResolvedValues: V = {}
                                } = g, C = { ...V,
                                    ...E
                                }, R = e => {
                                    b = !0, h.has(e) && (T = !0, h.delete(e)), g.needsAnimating[e] = !0;
                                    let i = t.getValue(e);
                                    i && (i.liveStyle = !1)
                                };
                                for (let t in C) {
                                    let e = E[t],
                                        i = V[t];
                                    if (!c.hasOwnProperty(t))(A(e) && A(i) ? !ey(e, i) || S : e !== i) ? null != e ? R(t) : h.add(t) : void 0 !== e && h.has(t) ? R(t) : g.protectedKeys[t] = !0
                                }
                                g.prevProp = v, g.prevResolvedValues = E, g.isActive && (c = { ...c,
                                    ...E
                                }), (s || n) && t.blockInitialAnimation && (b = !1);
                                let D = w && S,
                                    L = !D || T;
                                b && L && u.push(...M.map(e => {
                                    let i = {
                                        type: f
                                    };
                                    if ("string" == typeof e && (s || n) && !D && t.manuallyAnimateOnMount && t.parent) {
                                        let {
                                            parent: s
                                        } = t, n = P(s, e);
                                        if (s.enteringChildren && n) {
                                            let {
                                                delayChildren: e
                                            } = n.transition || {};
                                            i.delay = ec(s.enteringChildren, t, e)
                                        }
                                    }
                                    return {
                                        animation: e,
                                        options: i
                                    }
                                }))
                            }
                            if (h.size) {
                                let e = {};
                                if ("boolean" != typeof a.initial) {
                                    let i = P(t, Array.isArray(a.initial) ? a.initial[0] : a.initial);
                                    i && i.transition && (e.transition = i.transition)
                                }
                                h.forEach(i => {
                                    let s = t.getBaseTarget(i),
                                        n = t.getValue(i);
                                    n && (n.liveStyle = !0), e[i] = s ? ? null
                                }), u.push({
                                    animation: e
                                })
                            }
                            let f = !!u.length;
                            return s && (!1 === a.initial || a.initial === a.animate) && !t.manuallyAnimateOnMount && (f = !1), s = !1, n = !1, f ? e(u) : Promise.resolve()
                        }
                        return {
                            animateChanges: o,
                            setActive: function(e, s) {
                                if (i[e].isActive === s) return Promise.resolve();
                                t.variantChildren ? .forEach(t => t.animationState ? .setActive(e, s)), i[e].isActive = s;
                                let n = o(e);
                                for (let t in i) i[t].protectedKeys = {};
                                return n
                            },
                            setAnimateFunction: function(i) {
                                e = i(t)
                            },
                            getState: () => i,
                            reset: () => {
                                i = eb(), n = !0
                            }
                        }
                    }(t))
                }
                updateAnimationControlsSubscription() {
                    let {
                        animate: t
                    } = this.node.getProps();
                    (0, ev.isAnimationControls)(t) && (this.unmountControls = t.subscribe(this.node))
                }
                mount() {
                    this.updateAnimationControlsSubscription()
                }
                update() {
                    let {
                        animate: t
                    } = this.node.getProps(), {
                        animate: e
                    } = this.node.prevProps || {};
                    t !== e && this.updateAnimationControlsSubscription()
                }
                unmount() {
                    this.node.animationState.reset(), this.unmountControls ? .()
                }
            }
        },
        exit: {
            Feature: class extends b {
                constructor() {
                    super(...arguments), this.id = eT++, this.isExitComplete = !1
                }
                update() {
                    if (!this.node.presenceContext) return;
                    let {
                        isPresent: t,
                        onExitComplete: e
                    } = this.node.presenceContext, {
                        isPresent: i
                    } = this.node.prevPresenceContext || {};
                    if (!this.node.animationState || t === i) return;
                    if (t && !1 === i) {
                        if (this.isExitComplete) {
                            let {
                                initial: t,
                                custom: e
                            } = this.node.getProps();
                            if ("string" == typeof t || "object" == typeof t && null !== t && !Array.isArray(t)) {
                                let i = P(this.node, t, e);
                                if (i) {
                                    let {
                                        transition: t,
                                        transitionEnd: e,
                                        ...s
                                    } = i;
                                    for (let t in s) this.node.getValue(t) ? .jump(s[t])
                                }
                            }
                            this.node.blockInitialAnimation = !1, this.node.animationState.reset(), this.node.animationState.animateChanges()
                        } else this.node.animationState.setActive("exit", !1);
                        this.isExitComplete = !1, this.exitAnimation = void 0;
                        return
                    }
                    let s = this.exitAnimation = this.node.animationState.setActive("exit", !t);
                    e && !t && s.then(() => {
                        this.exitAnimation === s && (this.isExitComplete = !0, e(this.id))
                    })
                }
                mount() {
                    let {
                        register: t,
                        onExitComplete: e
                    } = this.node.presenceContext || {};
                    e && e(this.id), t && (this.unmount = t(this.id))
                }
                unmount() {}
            }
        }
    }], 23070), t.s(["eachAxis", 0, function(t) {
        return [t("x"), t("y")]
    }], 55559), t.s(["addDomEvent", 0, function(t, e, i, s = {
        passive: !0
    }) {
        return t.addEventListener(e, i, s), () => t.removeEventListener(e, i, s)
    }], 82774);
    let eP = {
        x: !1,
        y: !1
    };
    t.s(["isDragActive", 0, function() {
        return eP.x || eP.y
    }, "isDragging", 0, eP], 39676), t.s(["setDragLock", 0, function(t) {
        if ("x" === t || "y" === t)
            if (eP[t]) return null;
            else return eP[t] = !0, () => {
                eP[t] = !1
            };
        return eP.x || eP.y ? null : (eP.x = eP.y = !0, () => {
            eP.x = eP.y = !1
        })
    }], 37541);

    function eM(t) {
        return t.max - t.min
    }

    function eE(t, e, i, s = .5) {
        t.origin = s, t.originPoint = (0, q.mixNumber)(e.min, e.max, t.origin), t.scale = eM(i) / eM(e), t.translate = (0, q.mixNumber)(i.min, i.max, t.origin) - t.originPoint, (t.scale >= .9999 && t.scale <= 1.0001 || isNaN(t.scale)) && (t.scale = 1), (t.translate >= -.01 && t.translate <= .01 || isNaN(t.translate)) && (t.translate = 0)
    }

    function eV(t, e, i, s = 0) {
        t.min = (s ? (0, q.mixNumber)(i.min, i.max, s) : i.min) + e.min, t.max = t.min + eM(e)
    }

    function eC(t, e, i, s = 0) {
        let n = s ? (0, q.mixNumber)(i.min, i.max, s) : i.min;
        t.min = e.min - n, t.max = t.min + eM(e)
    }
    t.s(["calcBoxDelta", 0, function(t, e, i, s) {
        eE(t.x, e.x, i.x, s ? s.originX : void 0), eE(t.y, e.y, i.y, s ? s.originY : void 0)
    }, "calcLength", 0, eM, "calcRelativeBox", 0, function(t, e, i, s) {
        eV(t.x, e.x, i.x, s ? .x), eV(t.y, e.y, i.y, s ? .y)
    }, "calcRelativePosition", 0, function(t, e, i, s) {
        eC(t.x, e.x, i.x, s ? .x), eC(t.y, e.y, i.y, s ? .y)
    }, "isNear", 0, function(t, e, i) {
        return Math.abs(t - e) <= i
    }], 52101)
}, 54505, 86579, 17218, 93787, 44947, 81261, 99951, 95051, 706, 24463, 30789, 84049, 67926, 27677, 77777, 35636, 53689, 44966, t => {
    "use strict";
    var e = t.i(57788),
        i = t.i(3973),
        s = t.i(30162),
        n = t.i(83411),
        r = t.i(46436),
        o = t.i(63074),
        a = t.i(72590),
        l = t.i(47507),
        u = t.i(70596),
        h = t.i(21012),
        c = t.i(68e3),
        d = t.i(62118),
        p = t.i(60140),
        m = t.i(96173),
        f = t.i(86427),
        g = t.i(69577),
        v = t.i(75554),
        y = t.i(72094),
        x = t.i(87576),
        w = t.i(58163),
        S = t.i(38544);

    function b(t) {
        let e = [{}, {}];
        return t ? .values.forEach((t, i) => {
            e[0][i] = t.get(), e[1][i] = t.getVelocity()
        }), e
    }

    function T(t, e, i, s) {
        if ("function" == typeof e) {
            let [n, r] = b(s);
            e = e(void 0 !== i ? i : t.custom, n, r)
        }
        if ("string" == typeof e && (e = t.variants && t.variants[e]), "function" == typeof e) {
            let [n, r] = b(s);
            e = e(void 0 !== i ? i : t.custom, n, r)
        }
        return e
    }
    t.s(["resolveVariantFromProps", 0, T], 86579);
    var P = t.i(71164),
        M = t.i(87022);
    let E = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"],
        V = {};
    class C {
        scrapeMotionValuesFromProps(t, e, i) {
            return {}
        }
        constructor({
            parent: t,
            props: e,
            presenceContext: i,
            reducedMotionConfig: s,
            skipAnimations: r,
            blockInitialAnimation: o,
            visualState: a
        }, l = {}) {
            this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = new Map, this.KeyframeResolver = h.KeyframeResolver, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
                this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
            }, this.renderScheduledAt = 0, this.scheduleRender = () => {
                let t = m.time.now();
                this.renderScheduledAt < t && (this.renderScheduledAt = t, M.frame.render(this.render, !1, !0))
            };
            const {
                latestValues: u,
                renderState: c
            } = a;
            this.latestValues = u, this.baseTarget = { ...u
            }, this.initialValues = e.initial ? { ...u
            } : {}, this.renderState = c, this.parent = t, this.props = e, this.presenceContext = i, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = s, this.skipAnimationsConfig = r, this.options = l, this.blockInitialAnimation = !!o, this.isControllingVariants = (0, x.isControllingVariants)(e), this.isVariantNode = (0, x.isVariantNode)(e), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
            const {
                willChange: d,
                ...p
            } = this.scrapeMotionValuesFromProps(e, {}, this);
            for (const t in p) {
                const e = p[t];
                void 0 !== u[t] && (0, n.isMotionValue)(e) && e.set(u[t])
            }
        }
        mount(t) {
            if (this.hasBeenMounted)
                for (let t in this.initialValues) this.values.get(t) ? .jump(this.initialValues[t]), this.latestValues[t] = this.initialValues[t];
            this.current = t, y.visualElementStore.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t, e) => this.bindToMotionValue(e, t)), "never" === this.reducedMotionConfig ? this.shouldReduceMotion = !1 : "always" === this.reducedMotionConfig ? this.shouldReduceMotion = !0 : (P.hasReducedMotionListener.current || (0, S.initPrefersReducedMotion)(), this.shouldReduceMotion = P.prefersReducedMotion.current), this.shouldSkipAnimations = this.skipAnimationsConfig ? ? !1, this.parent ? .addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0
        }
        unmount() {
            for (let t in this.projection && this.projection.unmount(), (0, M.cancelFrame)(this.notifyUpdate), (0, M.cancelFrame)(this.render), this.valueSubscriptions.forEach(t => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent ? .removeChild(this), this.events) this.events[t].clear();
            for (let t in this.features) {
                let e = this.features[t];
                e && (e.unmount(), e.isMounted = !1)
            }
            this.current = null
        }
        addChild(t) {
            this.children.add(t), this.enteringChildren ? ? (this.enteringChildren = new Set), this.enteringChildren.add(t)
        }
        removeChild(t) {
            this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t)
        }
        bindToMotionValue(t, i) {
            let s;
            if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), i.accelerate && d.acceleratedValues.has(t) && this.current instanceof HTMLElement) {
                let {
                    factory: e,
                    keyframes: s,
                    times: n,
                    ease: r,
                    duration: a
                } = i.accelerate, l = new c.NativeAnimation({
                    element: this.current,
                    name: t,
                    keyframes: s,
                    times: n,
                    ease: r,
                    duration: (0, o.secondsToMilliseconds)(a)
                }), u = e(l);
                this.valueSubscriptions.set(t, () => {
                    u(), l.cancel()
                });
                return
            }
            let n = e.transformProps.has(t);
            n && this.onBindTransform && this.onBindTransform();
            let r = i.on("change", e => {
                this.latestValues[t] = e, this.props.onUpdate && M.frame.preRender(this.notifyUpdate), n && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
            });
            "u" > typeof window && window.MotionCheckAppearSync && (s = window.MotionCheckAppearSync(this, t, i)), this.valueSubscriptions.set(t, () => {
                r(), s && s()
            })
        }
        sortNodePosition(t) {
            return this.current && this.sortInstanceNodePosition && this.type === t.type ? this.sortInstanceNodePosition(this.current, t.current) : 0
        }
        updateFeatures() {
            let t = "animation";
            for (t in V) {
                let e = V[t];
                if (!e) continue;
                let {
                    isEnabled: i,
                    Feature: s
                } = e;
                if (!this.features[t] && s && i(this.props) && (this.features[t] = new s(this)), this.features[t]) {
                    let e = this.features[t];
                    e.isMounted ? e.update() : (e.mount(), e.isMounted = !0)
                }
            }
        }
        triggerBuild() {
            this.build(this.renderState, this.latestValues, this.props)
        }
        measureViewportBox() {
            return this.current ? this.measureInstanceViewportBox(this.current, this.props) : (0, s.createBox)()
        }
        getStaticValue(t) {
            return this.latestValues[t]
        }
        setStaticValue(t, e) {
            this.latestValues[t] = e
        }
        update(t, e) {
            (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = e;
            for (let e = 0; e < E.length; e++) {
                let i = E[e];
                this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
                let s = t["on" + i];
                s && (this.propEventSubscriptions[i] = this.on(i, s))
            }
            this.prevMotionValues = (0, w.updateMotionValuesFromProps)(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
        }
        getProps() {
            return this.props
        }
        getVariant(t) {
            return this.props.variants ? this.props.variants[t] : void 0
        }
        getDefaultTransition() {
            return this.props.transition
        }
        getTransformPagePoint() {
            return this.props.transformPagePoint
        }
        getClosestVariantNode() {
            return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
        }
        addVariantChild(t) {
            let e = this.getClosestVariantNode();
            if (e) return e.variantChildren && e.variantChildren.add(t), () => e.variantChildren.delete(t)
        }
        addValue(t, e) {
            let i = this.values.get(t);
            e !== i && (i && this.removeValue(t), this.bindToMotionValue(t, e), this.values.set(t, e), this.latestValues[t] = e.get())
        }
        removeValue(t) {
            this.values.delete(t);
            let e = this.valueSubscriptions.get(t);
            e && (e(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
        }
        hasValue(t) {
            return this.values.has(t)
        }
        getValue(t, e) {
            if (this.props.values && this.props.values[t]) return this.props.values[t];
            let i = this.values.get(t);
            return void 0 === i && void 0 !== e && (i = (0, f.motionValue)(null === e ? void 0 : e, {
                owner: this
            }), this.addValue(t, i)), i
        }
        readValue(t, e) {
            let i = void 0 === this.latestValues[t] && this.current ? this.getBaseTargetFromProps(this.props, t) ? ? this.readValueFromInstance(this.current, t, this.options) : this.latestValues[t];
            return null != i && ("string" == typeof i && ((0, a.isNumericalString)(i) || (0, l.isZeroValueString)(i)) ? i = parseFloat(i) : "number" != typeof i && !g.complex.test(i) && g.complex.test(e) && (i = (0, v.getAnimatableNone)(t, e)), this.setBaseTarget(t, (0, n.isMotionValue)(i) ? i.get() : i)), (0, n.isMotionValue)(i) ? i.get() : i
        }
        setBaseTarget(t, e) {
            this.baseTarget[t] = e
        }
        getBaseTarget(t) {
            let e, {
                initial: i
            } = this.props;
            if ("string" == typeof i || "object" == typeof i) {
                let s = T(this.props, i, this.presenceContext ? .custom);
                s && (e = s[t])
            }
            if (i && void 0 !== e) return e;
            let s = this.getBaseTargetFromProps(this.props, t);
            return void 0 === s || (0, n.isMotionValue)(s) ? void 0 !== this.initialValues[t] && void 0 === e ? void 0 : this.baseTarget[t] : s
        }
        on(t, e) {
            return this.events[t] || (this.events[t] = new u.SubscriptionManager), this.events[t].add(e)
        }
        notify(t, ...e) {
            this.events[t] && this.events[t].notify(...e)
        }
        scheduleRenderMicrotask() {
            p.microtask.render(this.render)
        }
    }
    t.s(["VisualElement", 0, C, "getFeatureDefinitions", 0, function() {
        return V
    }, "setFeatureDefinitions", 0, function(t) {
        V = t
    }], 17218);
    class A extends C {
        constructor() {
            super(...arguments), this.KeyframeResolver = r.DOMKeyframesResolver
        }
        sortInstanceNodePosition(t, e) {
            return 2 & t.compareDocumentPosition(e) ? 1 : -1
        }
        getBaseTargetFromProps(t, e) {
            let i = t.style;
            return i ? i[e] : void 0
        }
        removeValueFromRenderState(t, {
            vars: e,
            style: i
        }) {
            delete e[t], delete i[t]
        }
        handleChildMotionValue() {
            this.childSubscription && (this.childSubscription(), delete this.childSubscription);
            let {
                children: t
            } = this.props;
            (0, n.isMotionValue)(t) && (this.childSubscription = t.on("change", t => {
                this.current && (this.current.textContent = `${t}`)
            }))
        }
    }

    function R(t) {
        return t.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
    }
    t.s(["camelToDash", 0, R], 93787);
    let D = (t, e) => e && "number" == typeof t ? e.transform(t) : t;
    var L = t.i(34929),
        k = t.i(19928);
    let O = {
            x: "translateX",
            y: "translateY",
            z: "translateZ",
            transformPerspective: "perspective"
        },
        j = e.transformPropOrder.length;

    function B(t, i, s) {
        let {
            style: n,
            vars: r,
            transformOrigin: o
        } = t, a = !1, l = !1;
        for (let t in i) {
            let s = i[t];
            if (e.transformProps.has(t)) {
                a = !0;
                continue
            }
            if ((0, k.isCSSVariableName)(t)) {
                r[t] = s;
                continue
            } {
                let e = D(s, L.numberValueTypes[t]);
                t.startsWith("origin") ? (l = !0, o[t] = e) : n[t] = e
            }
        }
        if (!i.transform && (a || s ? n.transform = function(t, i, s) {
                let n = "",
                    r = !0;
                for (let o = 0; o < j; o++) {
                    let a = e.transformPropOrder[o],
                        l = t[a];
                    if (void 0 === l) continue;
                    let u = !0;
                    if ("number" == typeof l) u = l === +!!a.startsWith("scale");
                    else {
                        let t = parseFloat(l);
                        u = a.startsWith("scale") ? 1 === t : 0 === t
                    }
                    if (!u || s) {
                        let t = D(l, L.numberValueTypes[a]);
                        if (!u) {
                            r = !1;
                            let e = O[a] || a;
                            n += `${e}(${t}) `
                        }
                        s && (i[a] = t)
                    }
                }
                let o = t.pathRotation;
                return o && (r = !1, n += `rotate(${D(o,L.numberValueTypes.pathRotation)}) `), n = n.trim(), s ? n = s(i, r ? "" : n) : r && (n = "none"), n
            }(i, t.transform, s) : n.transform && (n.transform = "none")), l) {
            let {
                originX: t = "50%",
                originY: e = "50%",
                originZ: i = 0
            } = o;
            n.transformOrigin = `${t} ${e} ${i}`
        }
    }
    t.s(["buildHTMLStyles", 0, B], 44947);
    let F = {
            offset: "stroke-dashoffset",
            array: "stroke-dasharray"
        },
        I = {
            offset: "strokeDashoffset",
            array: "strokeDasharray"
        },
        N = ["transform", "opacity", "offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];

    function _(t, {
        attrX: e,
        attrY: i,
        attrScale: s,
        pathLength: n,
        pathSpacing: r = 1,
        pathOffset: o = 0,
        ...a
    }, l, u, h) {
        if (B(t, a, u), l) {
            t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
            return
        }
        t.attrs = t.style, t.style = {};
        let {
            attrs: c,
            style: d
        } = t;
        for (let t of N) void 0 !== c[t] && (d[t] = c[t], delete c[t]);
        (d.transform || c.transformOrigin) && (d.transformOrigin = c.transformOrigin ? ? "50% 50%", delete c.transformOrigin), d.transform && (d.transformBox = h ? .transformBox ? ? "fill-box", delete c.transformBox), void 0 !== e && (c.x = e), void 0 !== i && (c.y = i), void 0 !== s && (c.scale = s), void 0 !== n && function(t, e, i = 1, s = 0, n = !0) {
            t.pathLength = 1;
            let r = n ? F : I;
            t[r.offset] = `${-s}`, t[r.array] = `${e} ${i}`
        }(c, n, r, o, !1)
    }
    t.s(["buildSVGAttrs", 0, _, "cssStyleProperties", 0, N], 81261);
    let z = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
        W = t => "string" == typeof t && "svg" === t.toLowerCase();

    function U(t, {
        style: e,
        vars: i
    }, s, n) {
        let r, o = t.style;
        for (r in e) o[r] = e[r];
        for (r in n ? .applyProjectionStyles(o, s), i) o.setProperty(r, i[r])
    }
    t.s(["isSVGTag", 0, W], 99951);
    let $ = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomRightRadius", "borderBottomLeftRadius"];
    t.s(["cornerRadiusProps", 0, $], 95051);
    var H = t.i(65091);

    function G(t, e) {
        return e.max === e.min ? 0 : t / (e.max - e.min) * 100
    }
    let X = {
            correct: (t, e) => {
                if (!e.target) return t;
                if ("string" == typeof t)
                    if (!H.px.test(t)) return t;
                    else t = parseFloat(t);
                let i = G(t, e.target.x),
                    s = G(t, e.target.y);
                return `${i}% ${s}%`
            }
        },
        Y = (t, e, i) => t + (e - t) * i;
    t.s(["mixNumber", 0, Y], 706);
    let q = {
        borderRadius: { ...X,
            applyTo: [...$]
        },
        borderTopLeftRadius: X,
        borderTopRightRadius: X,
        borderBottomLeftRadius: X,
        borderBottomRightRadius: X,
        boxShadow: {
            correct: (t, {
                treeScale: e,
                projectionDelta: i
            }) => {
                let s = g.complex.parse(t);
                if (s.length > 5) return t;
                let n = g.complex.createTransformer(t),
                    r = +("number" != typeof s[0]),
                    o = i.x.scale * e.x,
                    a = i.y.scale * e.y;
                s[0 + r] /= o, s[1 + r] /= a;
                let l = Y(o, a, .5);
                return "number" == typeof s[2 + r] && (s[2 + r] /= l), "number" == typeof s[3 + r] && (s[3 + r] /= l), n(s)
            }
        }
    };

    function K(t, {
        layout: i,
        layoutId: s
    }) {
        return e.transformProps.has(t) || t.startsWith("origin") || (i || void 0 !== s) && (!!q[t] || "opacity" === t)
    }

    function Z(t, e, i) {
        let s = t.style,
            r = e ? .style,
            o = {};
        if (!s) return o;
        for (let e in s)((0, n.isMotionValue)(s[e]) || r && (0, n.isMotionValue)(r[e]) || K(e, t) || i ? .getValue(e) ? .liveStyle !== void 0) && (o[e] = s[e]);
        return o
    }

    function Q(t, i, s) {
        let r = Z(t, i, s);
        for (let s in t)((0, n.isMotionValue)(t[s]) || (0, n.isMotionValue)(i[s])) && (r[-1 !== e.transformPropOrder.indexOf(s) ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s] = t[s]);
        return r
    }
    t.s(["scaleCorrectors", 0, q], 24463), t.s(["isForcedMotionValue", 0, K], 30789), t.s(["scrapeMotionValuesFromProps", 0, Z], 84049), t.s(["scrapeMotionValuesFromProps", 0, Q], 67926);
    class J extends A {
        constructor() {
            super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = s.createBox
        }
        getBaseTargetFromProps(t, e) {
            return t[e]
        }
        readValueFromInstance(t, s) {
            if (e.transformProps.has(s)) {
                let t = (0, i.getDefaultValueType)(s);
                return t && t.default || 0
            }
            if (N.includes(s)) {
                let e = getComputedStyle(t)[s];
                if ("string" == typeof e && e) return e.trim()
            }
            return s = z.has(s) ? s : R(s), t.getAttribute(s)
        }
        scrapeMotionValuesFromProps(t, e, i) {
            return Q(t, e, i)
        }
        build(t, e, i) {
            _(t, e, this.isSVGTag, i.transformTemplate, i.style)
        }
        renderInstance(t, e, i, s) {
            for (let i in U(t, e, void 0, s), e.attrs) t.setAttribute(z.has(i) ? i : R(i), e.attrs[i])
        }
        mount(t) {
            this.isSVGTag = W(t.tagName), super.mount(t)
        }
    }
    var tt = t.i(65566),
        te = t.i(81296);

    function ti({
        top: t,
        left: e,
        right: i,
        bottom: s
    }) {
        return {
            x: {
                min: e,
                max: i
            },
            y: {
                min: t,
                max: s
            }
        }
    }

    function ts(t, e) {
        if (!e) return t;
        let i = e({
                x: t.left,
                y: t.top
            }),
            s = e({
                x: t.right,
                y: t.bottom
            });
        return {
            top: i.y,
            left: i.x,
            bottom: s.y,
            right: s.x
        }
    }

    function tn(t) {
        return void 0 === t || 1 === t
    }

    function tr({
        scale: t,
        scaleX: e,
        scaleY: i
    }) {
        return !tn(t) || !tn(e) || !tn(i)
    }

    function to(t) {
        return tr(t) || ta(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY
    }

    function ta(t) {
        var e, i;
        return (e = t.x) && "0%" !== e || (i = t.y) && "0%" !== i
    }

    function tl(t, e, i) {
        return i + e * (t - i)
    }

    function tu(t, e, i, s, n) {
        return void 0 !== n && (t = tl(t, n, s)), tl(t, i, s) + e
    }

    function th(t, e = 0, i = 1, s, n) {
        t.min = tu(t.min, e, i, s, n), t.max = tu(t.max, e, i, s, n)
    }

    function tc(t, {
        x: e,
        y: i
    }) {
        th(t.x, e.translate, e.scale, e.originPoint), th(t.y, i.translate, i.scale, i.originPoint)
    }

    function td(t, e) {
        t.min += e, t.max += e
    }

    function tp(t, e, i, s, n = .5) {
        let r = Y(t.min, t.max, n);
        th(t, e, i, r, s)
    }

    function tm(t, e) {
        return "string" == typeof t ? parseFloat(t) / 100 * (e.max - e.min) : t
    }

    function tf(t, e, i) {
        let s = i ? ? t;
        tp(t.x, tm(e.x, s.x), e.scaleX, e.scale, e.originX), tp(t.y, tm(e.y, s.y), e.scaleY, e.scale, e.originY)
    }

    function tg(t, e) {
        return ti(ts(t.getBoundingClientRect(), e))
    }
    t.s(["convertBoundingBoxToBox", 0, ti, "convertBoxToBoundingBox", 0, function({
        x: t,
        y: e
    }) {
        return {
            top: e.min,
            right: t.max,
            bottom: e.max,
            left: t.min
        }
    }, "transformBoxPoints", 0, ts], 27677), t.s(["has2DTranslate", 0, ta, "hasScale", 0, tr, "hasTransform", 0, to], 77777), t.s(["applyBoxDelta", 0, tc, "applyTreeDeltas", 0, function(t, e, i, s = !1) {
        let n, r, o = i.length;
        if (o) {
            e.x = e.y = 1;
            for (let a = 0; a < o; a++) {
                r = (n = i[a]).projectionDelta;
                let {
                    visualElement: o
                } = n.options;
                (!o || !o.props.style || "contents" !== o.props.style.display) && (s && n.options.layoutScroll && n.scroll && n !== n.root && (td(t.x, -n.scroll.offset.x), td(t.y, -n.scroll.offset.y)), r && (e.x *= r.x.scale, e.y *= r.y.scale, tc(t, r)), s && to(n.latestValues) && tf(t, n.latestValues, n.layout ? .layoutBox))
            }
            e.x < 1.0000000000001 && e.x > .999999999999 && (e.x = 1), e.y < 1.0000000000001 && e.y > .999999999999 && (e.y = 1)
        }
    }, "scalePoint", 0, tl, "transformBox", 0, tf, "translateAxis", 0, td], 35636), t.s(["measurePageBox", 0, function(t, e, i) {
        let s = tg(t, i),
            {
                scroll: n
            } = e;
        return n && (td(s.x, n.offset.x), td(s.y, n.offset.y)), s
    }, "measureViewportBox", 0, tg], 53689);
    class tv extends A {
        constructor() {
            super(...arguments), this.type = "html", this.renderInstance = U
        }
        mount(t) {
            (0, tt.invariant)(!!t.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(t)
        }
        readValueFromInstance(t, i) {
            if (e.transformProps.has(i)) return this.projection ? .isProjecting ? (0, te.defaultTransformValue)(i) : (0, te.readTransformValue)(t, i); {
                let e = window.getComputedStyle(t),
                    s = ((0, k.isCSSVariableName)(i) ? e.getPropertyValue(i) : e[i]) || 0;
                return "string" == typeof s ? s.trim() : s
            }
        }
        measureInstanceViewportBox(t, {
            transformPagePoint: e
        }) {
            return tg(t, e)
        }
        build(t, e, i) {
            B(t, e, i.transformTemplate)
        }
        scrapeMotionValuesFromProps(t, e, i) {
            return Z(t, e, i)
        }
    }
    var ty = t.i(71645);
    let tx = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

    function tw(t) {
        if ("string" != typeof t || t.includes("-"));
        else if (tx.indexOf(t) > -1 || /[A-Z]/u.test(t)) return !0;
        return !1
    }
    t.s(["isSVGComponent", 0, tw], 44966), t.s(["createDomVisualElement", 0, (t, e) => e.isSVG ? ? tw(t) ? new J(e) : new tv(e, {
        allowProjection: t !== ty.Fragment
    })], 54505)
}, 11805, 1664, 76948, 13565, 21967, 83640, 35043, 4035, 25522, t => {
    "use strict";
    var e = t.i(30665),
        i = t.i(33871),
        s = t.i(87576),
        n = t.i(85983),
        r = t.i(86579),
        o = t.i(71645),
        a = t.i(88291),
        l = t.i(21476),
        u = t.i(47414);
    let h = t => (e, h) => {
        let c = (0, o.useContext)(a.MotionContext),
            d = (0, o.useContext)(l.PresenceContext),
            p = () => (function({
                scrapeMotionValuesFromProps: t,
                createRenderState: e
            }, o, a, l) {
                return {
                    latestValues: function(t, e, o, a) {
                        let l = {},
                            u = a(t, {});
                        for (let t in u) l[t] = (0, i.resolveMotionValue)(u[t]);
                        let {
                            initial: h,
                            animate: c
                        } = t, d = (0, s.isControllingVariants)(t), p = (0, s.isVariantNode)(t);
                        e && p && !d && !1 !== t.inherit && (void 0 === h && (h = e.initial), void 0 === c && (c = e.animate));
                        let m = !!o && !1 === o.initial,
                            f = (m = m || !1 === h) ? c : h;
                        if (f && "boolean" != typeof f && !(0, n.isAnimationControls)(f)) {
                            let e = Array.isArray(f) ? f : [f];
                            for (let i = 0; i < e.length; i++) {
                                let s = (0, r.resolveVariantFromProps)(t, e[i]);
                                if (s) {
                                    let {
                                        transitionEnd: t,
                                        transition: e,
                                        ...i
                                    } = s;
                                    for (let t in i) {
                                        let e = i[t];
                                        if (Array.isArray(e)) {
                                            let t = m ? e.length - 1 : 0;
                                            e = e[t]
                                        }
                                        null !== e && (l[t] = e)
                                    }
                                    for (let e in t) l[e] = t[e]
                                }
                            }
                        }
                        return l
                    }(o, a, l, t),
                    renderState: e()
                }
            })(t, e, c, d);
        return h ? p() : (0, u.useConstant)(p)
    };
    var c = t.i(86549);
    let d = h({
        scrapeMotionValuesFromProps: e.scrapeHTMLMotionValuesFromProps,
        createRenderState: c.createHtmlRenderState
    });
    t.s(["useHTMLVisualState", 0, d], 11805);
    var p = t.i(67926),
        p = p,
        m = t.i(11587);
    let f = h({
        scrapeMotionValuesFromProps: p.scrapeMotionValuesFromProps,
        createRenderState: m.createSvgRenderState
    });
    t.s(["useSVGVisualState", 0, f], 1664);
    var g = t.i(17218);
    let v = {
            animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
            exit: ["exit"],
            drag: ["drag", "dragControls"],
            focus: ["whileFocus"],
            hover: ["whileHover", "onHoverStart", "onHoverEnd"],
            tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
            pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
            inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
            layout: ["layout", "layoutId"]
        },
        y = !1;

    function x() {
        return ! function() {
            if (y) return;
            let t = {};
            for (let e in v) t[e] = {
                isEnabled: t => v[e].some(e => !!t[e])
            };
            (0, g.setFeatureDefinitions)(t), y = !0
        }(), (0, g.getFeatureDefinitions)()
    }
    t.s(["getInitializedFeatureDefinitions", 0, x], 76948), t.s(["loadFeatures", 0, function(t) {
        let e = x();
        for (let i in t) e[i] = { ...e[i],
            ...t[i]
        };
        (0, g.setFeatureDefinitions)(e)
    }], 13565);
    let w = Symbol.for("motionComponentSymbol");
    t.s(["motionComponentSymbol", 0, w], 21967), t.s(["useMotionRef", 0, function(t, e, i) {
        let s = (0, o.useRef)(i);
        (0, o.useInsertionEffect)(() => {
            s.current = i
        });
        let n = (0, o.useRef)(null);
        return (0, o.useCallback)(i => {
            i && t.onMount ? .(i), e && (i ? e.mount(i) : e.unmount());
            let r = s.current;
            if ("function" == typeof r)
                if (i) {
                    let t = r(i);
                    "function" == typeof t && (n.current = t)
                } else n.current ? (n.current(), n.current = null) : r(i);
            else r && (r.current = i)
        }, [e])
    }], 83640);
    let S = "data-" + (0, t.i(93787).camelToDash)("framerAppearId");
    t.s(["optimizedAppearDataAttribute", 0, S], 35043);
    let b = (0, o.createContext)({});
    t.s(["SwitchLayoutGroupContext", 0, b], 4035), t.s(["isRefObject", 0, function(t) {
        return t && "object" == typeof t && Object.prototype.hasOwnProperty.call(t, "current")
    }], 25522)
}, 47414, t => {
    "use strict";
    var e = t.i(71645);
    t.s(["useConstant", 0, function(t) {
        let i = (0, e.useRef)(null);
        return null === i.current && (i.current = t()), i.current
    }])
}, 74008, t => {
    "use strict";
    var e = t.i(71645);
    let i = "u" > typeof window ? e.useLayoutEffect : e.useEffect;
    t.s(["useIsomorphicLayoutEffect", 0, i], 74008)
}, 35382, t => {
    "use strict";
    var e = t.i(86427),
        i = t.i(71645),
        s = t.i(37806),
        n = t.i(47414);
    t.s(["useMotionValue", 0, function(t) {
        let r = (0, n.useConstant)(() => (0, e.motionValue)(t)),
            {
                isStatic: o
            } = (0, i.useContext)(s.MotionConfigContext);
        if (o) {
            let [, e] = (0, i.useState)(t);
            (0, i.useEffect)(() => r.on("change", e), [])
        }
        return r
    }])
}, 95420, 12381, t => {
    "use strict";
    var e = t.i(58866),
        i = t.i(47414),
        s = t.i(87022),
        n = t.i(74008),
        r = t.i(35382);

    function o(t, e) {
        let i = (0, r.useMotionValue)(e()),
            o = () => i.set(e());
        return o(), (0, n.useIsomorphicLayoutEffect)(() => {
            let e = () => s.frame.preRender(o, !1, !0),
                i = t.map(t => t.on("change", e));
            return () => {
                i.forEach(t => t()), (0, s.cancelFrame)(o)
            }
        }), i
    }
    t.s(["useCombineMotionValues", 0, o], 12381);
    var a = t.i(86427);

    function l(t, e) {
        let s = (0, i.useConstant)(() => []);
        return o(t, () => {
            s.length = 0;
            let i = t.length;
            for (let e = 0; e < i; e++) s[e] = t[e].get();
            return e(s)
        })
    }
    t.s(["useTransform", 0, function t(s, n, r, u) {
        if ("function" == typeof s) {
            let t;
            return a.collectMotionValues.current = [], s(), t = o(a.collectMotionValues.current, s), a.collectMotionValues.current = void 0, t
        }
        if (void 0 !== r && !Array.isArray(r) && "function" != typeof n) {
            var h = s,
                c = n,
                d = r,
                p = u;
            let e = (0, i.useConstant)(() => Object.keys(d)),
                o = (0, i.useConstant)(() => ({}));
            for (let i of e) o[i] = t(h, c, d[i], p);
            return o
        }
        let m = "function" == typeof n ? n : (0, e.transform)(n, r, u),
            f = Array.isArray(s) ? l(s, m) : l([s], ([t]) => m(t)),
            g = Array.isArray(s) ? void 0 : s.accelerate;
        return g && !g.isTransformed && "function" != typeof n && Array.isArray(r) && u ? .clamp !== !1 && (f.accelerate = { ...g,
            times: n,
            keyframes: r,
            isTransformed: !0,
            ...u ? .ease ? {
                ease: u.ease
            } : {}
        }), f
    }], 95420)
}, 68e3, 49404, 60855, 56512, 97307, 62118, 60140, t => {
    "use strict";
    var e = t.i(65566),
        i = t.i(63074),
        s = t.i(60830),
        n = t.i(94581),
        r = t.i(30551),
        o = t.i(14229),
        a = t.i(79294),
        l = t.i(87022),
        u = t.i(96173);

    function h(t, e) {
        return {
            kind: t,
            animation: e,
            timestamp: u.time.now(),
            frameTimestamp: l.frameData.timestamp,
            frameIsProcessing: l.frameData.isProcessing
        }
    }

    function c(t, e, i) {
        let s = globalThis.__MOTION_INSPECT__;
        if (s) try {
            s({ ...h("animation-start", t),
                options: i ? { ...e,
                    ...i
                } : e
            })
        } catch {}
    }
    t.s(["notifyAnimationStart", 0, c, "notifyLayoutAnimationStart", 0, function(t, e) {
        let i = globalThis.__MOTION_INSPECT__;
        if (i) try {
            i({ ...h("layout-animation-start", t),
                node: e
            })
        } catch {}
    }], 49404);
    let d = t => Array.isArray(t) && "number" == typeof t[0];
    t.s(["isBezierDefinition", 0, d], 60855);
    let p = (0, t.i(86902).memoSupports)(() => {
            try {
                document.createElement("div").animate({
                    opacity: 0
                }, {
                    easing: "linear(0, 1)"
                })
            } catch (t) {
                return !1
            }
            return !0
        }, "linearEasing"),
        m = (t, e, i = 10) => {
            let s = "",
                n = Math.max(Math.round(e / i), 2);
            for (let e = 0; e < n; e++) s += Math.round(1e4 * t(e / (n - 1))) / 1e4 + ", ";
            return `linear(${s.substring(0,s.length-2)})`
        };
    t.s(["generateLinearEasing", 0, m], 56512);
    let f = ([t, e, i, s]) => `cubic-bezier(${t}, ${e}, ${i}, ${s})`,
        g = {
            linear: "linear",
            ease: "ease",
            easeIn: "ease-in",
            easeOut: "ease-out",
            easeInOut: "ease-in-out",
            circIn: f([0, .65, .55, 1]),
            circOut: f([.55, 0, 1, .45]),
            backIn: f([.31, .01, .66, -.59]),
            backOut: f([.33, 1.53, .69, .99])
        };

    function v(t) {
        return "function" == typeof t && "applyToOptions" in t
    }
    t.s(["isGenerator", 0, v], 97307);
    class y extends a.WithPromise {
        constructor(t) {
            if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t) return;
            const {
                element: i,
                name: s,
                keyframes: r,
                pseudoElement: a,
                allowFlatten: l = !1,
                finalKeyframe: u,
                onComplete: h
            } = t;
            this.isPseudoElement = !!a, this.allowFlatten = l, this.options = t, (0, e.invariant)("string" != typeof t.type, 'Mini animate() doesn\'t support "type" as a string.', "mini-spring");
            const y = function({
                type: t,
                ...e
            }) {
                return v(t) && p() ? t.applyToOptions(e) : (e.duration ? ? (e.duration = 300), e.ease ? ? (e.ease = "easeOut"), e)
            }(t);
            this.animation = function(t, e, i, {
                delay: s = 0,
                duration: n = 300,
                repeat: r = 0,
                repeatType: o = "loop",
                ease: a = "easeOut",
                times: l
            } = {}, u) {
                let h = {
                    [e]: i
                };
                l && (h.offset = l);
                let c = function t(e, i) {
                    if (e) return "function" == typeof e ? p() ? m(e, i) : "ease-out" : d(e) ? f(e) : Array.isArray(e) ? e.map(e => t(e, i) || g.easeOut) : g[e]
                }(a, n);
                Array.isArray(c) && (h.easing = c);
                let v = {
                    delay: s,
                    duration: n,
                    easing: Array.isArray(c) ? "linear" : c,
                    fill: "both",
                    iterations: r + 1,
                    direction: "reverse" === o ? "alternate" : "normal"
                };
                return u && (v.pseudoElement = u), t.animate(h, v)
            }(i, s, r, y, a), !1 === y.autoplay && this.animation.pause(), this.animation.onfinish = () => {
                if (this.finishedTime = this.time, !a) {
                    let t = (0, o.getFinalKeyframe)(r, this.options, u, this.speed);
                    this.updateMotionValue && this.updateMotionValue(t), (0, n.setStyle)(i, s, t), this.animation.cancel()
                }
                h ? .(), this.notifyFinished()
            }, c(this, t, y)
        }
        play() {
            this.isStopped || (this.manualStartTime = null, this.animation.play(), "finished" === this.state && this.updateFinished())
        }
        pause() {
            this.animation.pause()
        }
        complete() {
            this.animation.finish ? .()
        }
        cancel() {
            try {
                this.animation.cancel()
            } catch (t) {}
        }
        stop() {
            if (this.isStopped) return;
            this.isStopped = !0;
            let {
                state: t
            } = this;
            "idle" !== t && "finished" !== t && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
        }
        commitStyles() {
            let t = this.options ? .element;
            !this.isPseudoElement && t ? .isConnected && this.animation.commitStyles ? .()
        }
        get duration() {
            let t = this.animation.effect ? .getComputedTiming ? .().duration || 0;
            return (0, i.millisecondsToSeconds)(Number(t))
        }
        get iterationDuration() {
            let {
                delay: t = 0
            } = this.options || {};
            return this.duration + (0, i.millisecondsToSeconds)(t)
        }
        get time() {
            return (0, i.millisecondsToSeconds)(Number(this.animation.currentTime) || 0)
        }
        set time(t) {
            let e = null !== this.finishedTime;
            this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = (0, i.secondsToMilliseconds)(t), e && this.animation.pause()
        }
        get speed() {
            return this.animation.playbackRate
        }
        set speed(t) {
            t < 0 && (this.finishedTime = null), this.animation.playbackRate = t
        }
        get state() {
            return null !== this.finishedTime ? "finished" : this.animation.playState
        }
        get startTime() {
            return this.manualStartTime ? ? Number(this.animation.startTime)
        }
        set startTime(t) {
            this.manualStartTime = this.animation.startTime = t
        }
        attachTimeline({
            timeline: t,
            rangeStart: e,
            rangeEnd: i,
            observe: n
        }) {
            return (this.allowFlatten && this.animation.effect ? .updateTiming({
                easing: "linear"
            }), this.animation.onfinish = null, t && (0, r.supportsScrollTimeline)()) ? (this.animation.timeline = t, e && (this.animation.rangeStart = e), i && (this.animation.rangeEnd = i), s.noop) : n(this)
        }
    }
    t.s(["NativeAnimation", 0, y], 68e3);
    let x = new Set(["opacity", "clipPath", "filter", "transform", "backgroundColor"]);
    t.s(["acceleratedValues", 0, x], 62118);
    let {
        schedule: w,
        cancel: S
    } = (0, t.i(51571).createRenderBatcher)(queueMicrotask, !1);
    t.s(["cancelMicrotask", 0, S, "microtask", 0, w], 60140)
}, 46436, 21012, 63074, t => {
    "use strict";
    var e = t.i(64440),
        i = t.i(77942),
        s = t.i(84015),
        n = t.i(19928),
        r = t.i(72590),
        o = t.i(47507),
        a = t.i(69577),
        l = t.i(75554),
        u = t.i(11485),
        h = t.i(44493),
        c = t.i(87022);
    let d = new Set,
        p = !1,
        m = !1,
        f = !1;

    function g() {
        if (m) {
            let t = [],
                e = new Set,
                i = new Set;
            d.forEach(s => {
                s.needsMeasurement && (t.push(s), e.add(s.element), h.boxDependentValues.has(s.name) && i.add(s.element))
            });
            let s = new Map;
            i.forEach(t => {
                let e = (0, h.removeNonTranslationalTransform)(t);
                e.length && (s.set(t, e), t.render())
            }), t.forEach(t => t.measureInitialState()), e.forEach(t => {
                t.render();
                let e = s.get(t);
                e && e.forEach(([e, i]) => {
                    t.getValue(e) ? .set(i)
                })
            }), t.forEach(t => t.measureEndState()), t.forEach(t => {
                void 0 !== t.suspendedScrollY && window.scrollTo(0, t.suspendedScrollY)
            })
        }
        m = !1, p = !1, d.forEach(t => t.complete(f)), d.clear()
    }

    function v() {
        d.forEach(t => {
            t.readKeyframes(), t.needsMeasurement && (m = !0)
        })
    }
    class y {
        constructor(t, e, i, s, n, r = !1) {
            this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = e, this.name = i, this.motionValue = s, this.element = n, this.isAsync = r
        }
        scheduleResolve() {
            this.state = "scheduled", this.isAsync ? (d.add(this), p || (p = !0, c.frame.read(v), c.frame.resolveKeyframes(g))) : (this.readKeyframes(), this.complete())
        }
        readKeyframes() {
            let {
                unresolvedKeyframes: t,
                name: e,
                element: i,
                motionValue: s
            } = this;
            if (null === t[0]) {
                let n = s ? .get(),
                    u = t[t.length - 1];
                if (void 0 !== n) t[0] = n;
                else if (i && e) {
                    let s = function(t, e, i) {
                        if ("string" == typeof t) {
                            if ((0, r.isNumericalString)(t) || (0, o.isZeroValueString)(t)) return parseFloat(t);
                            else if (!a.complex.test(t) && a.complex.test(i)) return (0, l.getAnimatableNone)(e, i)
                        }
                        return t ? ? void 0
                    }(i.readValue(e, u), e, u);
                    void 0 !== s && (t[0] = s)
                }
                void 0 === t[0] && (t[0] = u), s && void 0 === n && s.set(t[0])
            }(0, u.fillWildcards)(t)
        }
        setFinalKeyframe() {}
        measureInitialState() {}
        renderEndStyles() {}
        measureEndState() {}
        complete(t = !1) {
            this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), d.delete(this)
        }
        cancel() {
            "scheduled" === this.state && (d.delete(this), this.state = "pending")
        }
        resume() {
            "pending" === this.state && this.scheduleResolve()
        }
    }
    t.s(["KeyframeResolver", 0, y, "flushKeyframeResolvers", 0, function() {
        f = !0, v(), g(), f = !1
    }], 21012);
    let x = new Set(["auto", "none", "0"]);
    t.s(["DOMKeyframesResolver", 0, class extends y {
        constructor(t, e, i, s, n) {
            super(t, e, i, s, n, !0)
        }
        readKeyframes() {
            let {
                unresolvedKeyframes: t,
                element: r,
                name: o
            } = this;
            if (!r || !r.current) return;
            super.readKeyframes();
            for (let e = 0; e < t.length; e++) {
                let i = t[e];
                if ("string" == typeof i && (i = i.trim(), (0, n.isCSSVariableToken)(i))) {
                    let n = (0, s.getVariableValue)(i, r.current);
                    void 0 !== n && (t[e] = n), e === t.length - 1 && (this.finalKeyframe = i)
                }
            }
            if (this.resolveNoneKeyframes(), !e.positionalKeys.has(o) || 2 !== t.length) return;
            let [a, l] = t;
            if ("number" == typeof a && "number" == typeof l) return;
            let u = (0, i.findDimensionValueType)(a),
                c = (0, i.findDimensionValueType)(l);
            if ((0, n.containsCSSVariable)(a) !== (0, n.containsCSSVariable)(l) && h.positionalValues[o]) {
                this.needsMeasurement = !0;
                return
            }
            if (u !== c)
                if ((0, h.isNumOrPxType)(u) && (0, h.isNumOrPxType)(c))
                    for (let e = 0; e < t.length; e++) {
                        let i = t[e];
                        "string" == typeof i && (t[e] = parseFloat(i))
                    } else h.positionalValues[o] && (this.needsMeasurement = !0)
        }
        resolveNoneKeyframes() {
            let {
                unresolvedKeyframes: t,
                name: e
            } = this, i = [];
            for (let e = 0; e < t.length; e++) {
                var s;
                (null === t[e] || ("number" == typeof(s = t[e]) ? 0 === s : null === s || "none" === s || "0" === s || (0, o.isZeroValueString)(s))) && i.push(e)
            }
            i.length && function(t, e, i) {
                let s, n = 0;
                for (; n < t.length && !s;) {
                    let e = t[n];
                    "string" == typeof e && !x.has(e) && (0, a.hasComplexValues)(e) && (s = t[n]), n++
                }
                if (s && i)
                    for (let n of e) t[n] !== s && (t[n] = (0, l.getAnimatableNone)(i, s))
            }(t, i, e)
        }
        measure() {
            let {
                element: t,
                name: e
            } = this;
            return h.positionalValues[e](window.getComputedStyle(t.current), () => t.measureViewportBox())
        }
        measureInitialState() {
            let {
                element: t,
                unresolvedKeyframes: e,
                name: i
            } = this;
            if (!t || !t.current) return;
            "height" === i && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), e[0] = this.measuredOrigin;
            let s = e[e.length - 1];
            void 0 !== s && this.motionValue ? .jump(s, !1)
        }
        measureEndState() {
            let {
                element: t,
                unresolvedKeyframes: e
            } = this;
            if (!t || !t.current) return;
            this.motionValue ? .jump(this.measuredOrigin, !1);
            let i = e.length - 1,
                s = e[i];
            e[i] = this.measure(), null !== s && void 0 === this.finalKeyframe && (this.finalKeyframe = s), this.removedTransforms ? .length && this.removedTransforms.forEach(([e, i]) => {
                t.getValue(e).set(i)
            }), this.resolveNoneKeyframes()
        }
    }], 46436), t.s(["millisecondsToSeconds", 0, t => t / 1e3, "secondsToMilliseconds", 0, t => 1e3 * t], 63074)
}, 87022, 51571, t => {
    "use strict";
    var e = t.i(60830),
        i = t.i(46791);
    let s = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];

    function n(t, e) {
        let n = !1,
            r = !0,
            o = {
                delta: 0,
                timestamp: 0,
                isProcessing: !1
            },
            a = () => n = !0,
            l = s.reduce((t, e) => (t[e] = function(t) {
                let e = new Set,
                    i = new Set,
                    s = !1,
                    n = !1,
                    r = new Set,
                    o = {
                        delta: 0,
                        timestamp: 0,
                        isProcessing: !1
                    };

                function a(e) {
                    r.has(e) && (i.add(e), t()), e(o)
                }
                let l = {
                    schedule: (t, n = !1, o = !1) => {
                        let a = o && s ? e : i;
                        return n && r.add(t), a.add(t), t
                    },
                    cancel: t => {
                        i.delete(t), r.delete(t)
                    },
                    process: t => {
                        if (o = t, s) {
                            n = !0;
                            return
                        }
                        s = !0;
                        let r = e;
                        e = i, i = r, e.forEach(a), e.clear(), s = !1, n && (n = !1, l.process(t))
                    }
                };
                return l
            }(a), t), {}),
            {
                setup: u,
                read: h,
                resolveKeyframes: c,
                preUpdate: d,
                update: p,
                preRender: m,
                render: f,
                postRender: g
            } = l,
            v = () => {
                let s = i.MotionGlobalConfig.useManualTiming,
                    a = s ? o.timestamp : performance.now();
                n = !1, s || (o.delta = r ? 1e3 / 60 : Math.max(Math.min(a - o.timestamp, 40), 1)), o.timestamp = a, o.isProcessing = !0, u.process(o), h.process(o), c.process(o), d.process(o), p.process(o), m.process(o), f.process(o), g.process(o), o.isProcessing = !1, n && e && (r = !1, t(v))
            };
        return {
            schedule: s.reduce((e, i) => {
                let s = l[i];
                return e[i] = (e, i = !1, a = !1) => (!n && (n = !0, r = !0, o.isProcessing || t(v)), s.schedule(e, i, a)), e
            }, {}),
            cancel: t => {
                for (let e = 0; e < s.length; e++) l[s[e]].cancel(t)
            },
            state: o,
            steps: l
        }
    }
    t.s(["createRenderBatcher", 0, n], 51571);
    let {
        schedule: r,
        cancel: o,
        state: a,
        steps: l
    } = n("u" > typeof requestAnimationFrame ? requestAnimationFrame : e.noop, !0);
    t.s(["cancelFrame", 0, o, "frame", 0, r, "frameData", 0, a, "frameSteps", 0, l], 87022)
}, 96173, t => {
    "use strict";
    let e;
    var i = t.i(46791),
        s = t.i(87022);

    function n() {
        e = void 0
    }
    let r = {
        now: () => (void 0 === e && r.set(s.frameData.isProcessing || i.MotionGlobalConfig.useManualTiming ? s.frameData.timestamp : performance.now()), e),
        set: t => {
            e = t, queueMicrotask(n)
        }
    };
    t.s(["time", 0, r])
}, 94581, 60900, 86902, 30551, 14229, 79294, t => {
    "use strict";

    function e(t) {
        let e;
        return () => (void 0 === e && (e = t()), e)
    }
    t.s(["setStyle", 0, function(t, e, i) {
        e.startsWith("--") ? t.style.setProperty(e, i) : t.style[e] = i
    }], 94581), t.s(["memo", 0, e], 60900);
    let i = {};

    function s(t, s) {
        let n = e(t);
        return () => i[s] ? ? n()
    }
    t.s(["memoSupports", 0, s], 86902);
    let n = s(() => void 0 !== window.ScrollTimeline, "scrollTimeline"),
        r = s(() => void 0 !== window.ViewTimeline, "viewTimeline");
    t.s(["supportsScrollTimeline", 0, n, "supportsViewTimeline", 0, r], 30551);
    let o = t => null !== t;
    t.s(["getFinalKeyframe", 0, function(t, {
        repeat: e,
        repeatType: i = "loop"
    }, s, n = 1) {
        let r = t.filter(o),
            a = n < 0 || e && "loop" !== i && e % 2 == 1 ? 0 : r.length - 1;
        return a && void 0 !== s ? s : r[a]
    }], 14229), t.s(["WithPromise", 0, class {
        constructor() {
            this.isResolved = !1
        }
        get finished() {
            return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise(t => {
                this._resolve = t
            })), this._finished
        }
        updateFinished() {
            this._finished = this._resolve = void 0, this.isResolved = !1
        }
        notifyFinished() {
            this.isResolved = !0, this._resolve ? .()
        }
        then(t, e) {
            return this.finished.then(t, e)
        }
    }], 79294)
}, 72094, 85983, 32525, 6840, 87576, 58163, t => {
    "use strict";
    let e = new WeakMap;

    function i(t) {
        return null !== t && "object" == typeof t && "function" == typeof t.start
    }

    function s(t) {
        return "string" == typeof t || Array.isArray(t)
    }
    t.s(["visualElementStore", 0, e], 72094), t.s(["isAnimationControls", 0, i], 85983), t.s(["isVariantLabel", 0, s], 32525);
    let n = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
        r = ["initial", ...n];

    function o(t) {
        if (i(t.animate)) return !0;
        for (let e = 0; e < r.length; e++)
            if (s(t[r[e]])) return !0;
        return !1
    }
    t.s(["variantPriorityOrder", 0, n, "variantProps", 0, r], 6840), t.s(["isControllingVariants", 0, o, "isVariantNode", 0, function(t) {
        return !!(o(t) || t.variants)
    }], 87576);
    var a = t.i(86427),
        l = t.i(83411);
    t.s(["updateMotionValuesFromProps", 0, function(t, e, i) {
        for (let s in e) {
            let n = e[s],
                r = i[s];
            if ((0, l.isMotionValue)(n)) t.addValue(s, n);
            else if ((0, l.isMotionValue)(r)) t.addValue(s, (0, a.motionValue)(n, {
                owner: t
            }));
            else if (r !== n)
                if (t.hasValue(s)) {
                    let e = t.getValue(s);
                    !0 === e.liveStyle ? e.jump(n) : e.hasAnimated || e.set(n)
                } else {
                    let e = t.getStaticValue(s);
                    t.addValue(s, (0, a.motionValue)(void 0 !== e ? e : n, {
                        owner: t
                    }))
                }
        }
        for (let s in i) void 0 === e[s] && t.removeValue(s);
        return e
    }], 58163)
}, 57788, 76959, 60720, 66820, 63011, 65091, 22660, 79444, 69577, 34929, 3973, 30162, 83411, 64440, 77942, 65566, 72590, 19928, 84015, 47507, 75554, 11485, 81296, 44493, t => {
    "use strict";
    let e = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
        i = new Set([...e, "pathRotation"]);
    t.s(["transformPropOrder", 0, e, "transformProps", 0, i], 57788);
    let s = (t, e, i) => i > e ? e : i < t ? t : i;
    t.s(["clamp", 0, s], 76959);
    let n = {
            test: t => "number" == typeof t,
            parse: parseFloat,
            transform: t => t
        },
        r = { ...n,
            transform: t => s(0, 1, t)
        },
        o = { ...n,
            default: 1
        },
        a = t => Math.round(1e5 * t) / 1e5;
    t.s(["sanitize", 0, a], 60720);
    let l = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
        u = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
        h = (t, e) => i => !!("string" == typeof i && u.test(i) && i.startsWith(t) || e && null != i && Object.prototype.hasOwnProperty.call(i, e)),
        c = (t, e, i) => s => {
            if ("string" != typeof s) return s;
            let [n, r, o, a] = s.match(l);
            return {
                [t]: parseFloat(n),
                [e]: parseFloat(r),
                [i]: parseFloat(o),
                alpha: void 0 !== a ? parseFloat(a) : 1
            }
        },
        d = { ...n,
            transform: t => Math.round(s(0, 255, t))
        },
        p = {
            test: h("rgb", "red"),
            parse: c("red", "green", "blue"),
            transform: ({
                red: t,
                green: e,
                blue: i,
                alpha: s = 1
            }) => "rgba(" + d.transform(t) + ", " + d.transform(e) + ", " + d.transform(i) + ", " + a(r.transform(s)) + ")"
        };
    t.s(["rgba", 0, p], 66820);
    let m = {
        test: h("#"),
        parse: function(t) {
            let e = "",
                i = "",
                s = "",
                n = "";
            return t.length > 5 ? (e = t.substring(1, 3), i = t.substring(3, 5), s = t.substring(5, 7), n = t.substring(7, 9)) : (e = t.substring(1, 2), i = t.substring(2, 3), s = t.substring(3, 4), n = t.substring(4, 5), e += e, i += i, s += s, n += n), {
                red: parseInt(e, 16),
                green: parseInt(i, 16),
                blue: parseInt(s, 16),
                alpha: n ? parseInt(n, 16) / 255 : 1
            }
        },
        transform: p.transform
    };
    t.s(["hex", 0, m], 63011);
    let f = t => ({
            test: e => "string" == typeof e && e.endsWith(t) && 1 === e.split(" ").length,
            parse: parseFloat,
            transform: e => `${e}${t}`
        }),
        g = f("deg"),
        v = f("%"),
        y = f("px"),
        x = f("vh"),
        w = f("vw"),
        S = { ...v,
            parse: t => v.parse(t) / 100,
            transform: t => v.transform(100 * t)
        };
    t.s(["degrees", 0, g, "percent", 0, v, "progressPercentage", 0, S, "px", 0, y, "vh", 0, x, "vw", 0, w], 65091);
    let b = {
        test: h("hsl", "hue"),
        parse: c("hue", "saturation", "lightness"),
        transform: ({
            hue: t,
            saturation: e,
            lightness: i,
            alpha: s = 1
        }) => "hsla(" + Math.round(t) + ", " + v.transform(a(e)) + ", " + v.transform(a(i)) + ", " + a(r.transform(s)) + ")"
    };
    t.s(["hsla", 0, b], 22660);
    let T = {
        test: t => p.test(t) || m.test(t) || b.test(t),
        parse: t => p.test(t) ? p.parse(t) : b.test(t) ? b.parse(t) : m.parse(t),
        transform: t => "string" == typeof t ? t : t.hasOwnProperty("red") ? p.transform(t) : b.transform(t),
        getAnimatableNone: t => {
            let e = T.parse(t);
            return e.alpha = 0, T.transform(e)
        }
    };
    t.s(["color", 0, T], 79444);
    let P = new RegExp(l.source),
        M = RegExp(/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu.source, "i"),
        E = "number",
        V = "color",
        C = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

    function A(t) {
        let e = t.toString(),
            i = [],
            s = {
                color: [],
                number: [],
                var: []
            },
            n = [],
            r = 0,
            o = e.replace(C, t => (T.test(t) ? (s.color.push(r), n.push(V), i.push(T.parse(t))) : t.startsWith("var(") ? (s.var.push(r), n.push("var"), i.push(t)) : (s.number.push(r), n.push(E), i.push(parseFloat(t))), ++r, "${}")).split("${}");
        return {
            values: i,
            split: o,
            indexes: s,
            types: n
        }
    }

    function R({
        split: t,
        types: e
    }) {
        let i = t.length;
        return s => {
            let n = "";
            for (let r = 0; r < i; r++)
                if (n += t[r], void 0 !== s[r]) {
                    let t = e[r];
                    t === E ? n += a(s[r]) : t === V ? n += T.transform(s[r]) : n += s[r]
                }
            return n
        }
    }
    let D = {
        test: function(t) {
            return isNaN(t) && "string" == typeof t && (P.test(t) || M.test(t))
        },
        parse: function(t) {
            return A(t).values
        },
        createTransformer: function(t) {
            return R(A(t))
        },
        getAnimatableNone: function(t) {
            let e = A(t);
            return R(e)(e.values.map((t, i) => ((t, e) => "number" == typeof t ? e ? .trim().endsWith("/") ? t : 0 : "number" == typeof t ? 0 : T.test(t) ? T.getAnimatableNone(t) : t)(t, e.split[i])))
        }
    };
    t.s(["analyseComplexValue", 0, A, "complex", 0, D, "hasComplexValues", 0, function(t) {
        let e = t.toString();
        return P.test(e) || M.test(e)
    }], 69577);
    let L = new Set(["brightness", "contrast", "saturate", "opacity"]);

    function k(t) {
        let [e, i] = t.slice(0, -1).split("(");
        if ("drop-shadow" === e) return t;
        let [s] = i.match(l) || [];
        if (!s) return t;
        let n = i.replace(s, ""),
            r = +!!L.has(e);
        return s !== i && (r *= 100), e + "(" + r + n + ")"
    }
    let O = /\b([a-z-]*)\(.*?\)/gu,
        j = { ...D,
            getAnimatableNone: t => {
                let e = t.match(O);
                return e ? e.map(k).join(" ") : t
            }
        },
        B = { ...D,
            getAnimatableNone: t => {
                let e = D.parse(t);
                return D.createTransformer(t)(e.map(t => "number" == typeof t ? 0 : "object" == typeof t ? { ...t,
                    alpha: 1
                } : t))
            }
        },
        F = { ...n,
            transform: Math.round
        },
        I = {
            borderWidth: y,
            borderTopWidth: y,
            borderRightWidth: y,
            borderBottomWidth: y,
            borderLeftWidth: y,
            borderRadius: y,
            borderTopLeftRadius: y,
            borderTopRightRadius: y,
            borderBottomRightRadius: y,
            borderBottomLeftRadius: y,
            width: y,
            maxWidth: y,
            height: y,
            maxHeight: y,
            top: y,
            right: y,
            bottom: y,
            left: y,
            inset: y,
            insetBlock: y,
            insetBlockStart: y,
            insetBlockEnd: y,
            insetInline: y,
            insetInlineStart: y,
            insetInlineEnd: y,
            padding: y,
            paddingTop: y,
            paddingRight: y,
            paddingBottom: y,
            paddingLeft: y,
            paddingBlock: y,
            paddingBlockStart: y,
            paddingBlockEnd: y,
            paddingInline: y,
            paddingInlineStart: y,
            paddingInlineEnd: y,
            margin: y,
            marginTop: y,
            marginRight: y,
            marginBottom: y,
            marginLeft: y,
            marginBlock: y,
            marginBlockStart: y,
            marginBlockEnd: y,
            marginInline: y,
            marginInlineStart: y,
            marginInlineEnd: y,
            fontSize: y,
            backgroundPositionX: y,
            backgroundPositionY: y,
            rotate: g,
            pathRotation: g,
            rotateX: g,
            rotateY: g,
            rotateZ: g,
            scale: o,
            scaleX: o,
            scaleY: o,
            scaleZ: o,
            skew: g,
            skewX: g,
            skewY: g,
            distance: y,
            translateX: y,
            translateY: y,
            translateZ: y,
            x: y,
            y: y,
            z: y,
            perspective: y,
            transformPerspective: y,
            opacity: r,
            originX: S,
            originY: S,
            originZ: y,
            zIndex: F,
            fillOpacity: r,
            strokeOpacity: r,
            numOctaves: F
        };
    t.s(["numberValueTypes", 0, I], 34929);
    let N = { ...I,
            color: T,
            backgroundColor: T,
            outlineColor: T,
            fill: T,
            stroke: T,
            borderColor: T,
            borderTopColor: T,
            borderRightColor: T,
            borderBottomColor: T,
            borderLeftColor: T,
            filter: j,
            WebkitFilter: j,
            mask: B,
            WebkitMask: B
        },
        _ = t => N[t];
    t.s(["getDefaultValueType", 0, _], 3973);
    let z = () => ({
            translate: 0,
            scale: 1,
            origin: 0,
            originPoint: 0
        }),
        W = () => ({
            min: 0,
            max: 0
        });
    t.s(["createBox", 0, () => ({
        x: W(),
        y: W()
    }), "createDelta", 0, () => ({
        x: z(),
        y: z()
    })], 30162), t.s(["isMotionValue", 0, t => !!(t && t.getVelocity)], 83411);
    let U = new Set(["width", "height", "top", "left", "right", "bottom", ...e]);
    t.s(["positionalKeys", 0, U], 64440);
    let $ = [n, y, v, g, w, x, {
        test: t => "auto" === t,
        parse: t => t
    }];
    t.s(["findDimensionValueType", 0, t => $.find(e => e.test(t))], 77942);
    var H = t.i(47167);
    let G = () => {};
    H.default, t.s(["invariant", 0, G, "warning", 0, () => {}], 65566);
    let X = t => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);
    t.s(["isNumericalString", 0, X], 72590);
    let Y = t => e => "string" == typeof e && e.startsWith(t),
        q = Y("--"),
        K = Y("var(--"),
        Z = t => !!K(t) && Q.test(t.split("/*")[0].trim()),
        Q = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
    t.s(["containsCSSVariable", 0, function(t) {
        return "string" == typeof t && t.split("/*")[0].includes("var(--")
    }, "isCSSVariableName", 0, q, "isCSSVariableToken", 0, Z], 19928);
    let J = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
    t.s(["getVariableValue", 0, function t(e, i, s = 1) {
        G(`Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`);
        let [n, r] = function(t) {
            let e = J.exec(t);
            if (!e) return [, ];
            let [, i, s, n] = e;
            return [`--${i??s}`, n]
        }(e);
        if (!n) return;
        let o = window.getComputedStyle(i).getPropertyValue(n);
        if (o) {
            let t = o.trim();
            return X(t) ? parseFloat(t) : t
        }
        return Z(r) ? t(r, i, s + 1) : r
    }], 84015), t.s(["isZeroValueString", 0, t => /^0[^.\s]+$/u.test(t)], 47507);
    let tt = new Set([j, B]);
    t.s(["getAnimatableNone", 0, function(t, e) {
        let i = _(t);
        return tt.has(i) || (i = D), i.getAnimatableNone ? i.getAnimatableNone(e) : void 0
    }], 75554), t.s(["fillWildcards", 0, function(t) {
        for (let e = 1; e < t.length; e++) t[e] ? ? (t[e] = t[e - 1])
    }], 11485);
    let te = t => 180 * t / Math.PI,
        ti = t => tn(te(Math.atan2(t[1], t[0]))),
        ts = {
            x: 4,
            y: 5,
            translateX: 4,
            translateY: 5,
            scaleX: 0,
            scaleY: 3,
            scale: t => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
            rotate: ti,
            rotateZ: ti,
            skewX: t => te(Math.atan(t[1])),
            skewY: t => te(Math.atan(t[2])),
            skew: t => (Math.abs(t[1]) + Math.abs(t[2])) / 2
        },
        tn = t => ((t %= 360) < 0 && (t += 360), t),
        tr = t => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
        to = t => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
        ta = {
            x: 12,
            y: 13,
            z: 14,
            translateX: 12,
            translateY: 13,
            translateZ: 14,
            scaleX: tr,
            scaleY: to,
            scale: t => (tr(t) + to(t)) / 2,
            rotateX: t => tn(te(Math.atan2(t[6], t[5]))),
            rotateY: t => tn(te(Math.atan2(-t[2], t[0]))),
            rotateZ: ti,
            rotate: ti,
            skewX: t => te(Math.atan(t[4])),
            skewY: t => te(Math.atan(t[1])),
            skew: t => (Math.abs(t[1]) + Math.abs(t[4])) / 2
        };

    function tl(t) {
        return +!!t.includes("scale")
    }

    function tu(t, e) {
        let i, s;
        if (!t || "none" === t) return tl(e);
        let n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
        if (n) i = ta, s = n;
        else {
            let e = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
            i = ts, s = e
        }
        if (!s) return tl(e);
        let r = i[e],
            o = s[1].split(",").map(th);
        return "function" == typeof r ? r(o) : o[r]
    }

    function th(t) {
        return parseFloat(t.trim())
    }
    t.s(["defaultTransformValue", 0, tl, "parseValueFromTransform", 0, tu, "readTransformValue", 0, (t, e) => {
        let {
            transform: i = "none"
        } = getComputedStyle(t);
        return tu(i, e)
    }], 81296);
    let tc = new Set(["x", "y", "z"]),
        td = e.filter(t => !tc.has(t)),
        tp = new Set(["bottom", "right"]);

    function tm(t, e, i, s, n, r) {
        let o = parseFloat(t);
        if (!isNaN(o)) return o;
        let {
            min: a,
            max: l
        } = e()[i], u = l - a;
        return "border-box" === r ? u : u - parseFloat(s) - parseFloat(n)
    }
    let tf = {
        width: ({
            width: t,
            paddingLeft: e = "0",
            paddingRight: i = "0",
            boxSizing: s
        }, n) => tm(t, n, "x", e, i, s),
        height: ({
            height: t,
            paddingTop: e = "0",
            paddingBottom: i = "0",
            boxSizing: s
        }, n) => tm(t, n, "y", e, i, s),
        top: ({
            top: t
        }) => parseFloat(t),
        left: ({
            left: t
        }) => parseFloat(t),
        bottom: ({
            top: t
        }, e) => {
            let {
                y: i
            } = e();
            return parseFloat(t) + (i.max - i.min)
        },
        right: ({
            left: t
        }, e) => {
            let {
                x: i
            } = e();
            return parseFloat(t) + (i.max - i.min)
        },
        x: ({
            transform: t
        }) => tu(t, "x"),
        y: ({
            transform: t
        }) => tu(t, "y")
    };
    tf.translateX = tf.x, tf.translateY = tf.y, t.s(["boxDependentValues", 0, tp, "isNumOrPxType", 0, t => t === n || t === y, "positionalValues", 0, tf, "removeNonTranslationalTransform", 0, function(t) {
        let e = [];
        return td.forEach(i => {
            let s = t.getValue(i);
            if (void 0 !== s) {
                let t = s.get(),
                    n = +!!i.startsWith("scale");
                if (t === n) return;
                e.push([i, t]), s.set(n)
            }
        }), e
    }], 44493)
}, 38544, 71164, t => {
    "use strict";
    let e = {
            current: null
        },
        i = {
            current: !1
        };
    t.s(["hasReducedMotionListener", 0, i, "prefersReducedMotion", 0, e], 71164);
    let s = "u" > typeof window;
    t.s(["initPrefersReducedMotion", 0, function() {
        if (i.current = !0, s)
            if (window.matchMedia) {
                let t = window.matchMedia("(prefers-reduced-motion)"),
                    i = () => e.current = t.matches;
                t.addEventListener("change", i), i()
            } else e.current = !1
    }], 38544)
}, 72846, t => {
    "use strict";
    var e = t.i(42824);
    t.s(["isHTMLElement", 0, function(t) {
        return (0, e.isObject)(t) && "offsetHeight" in t && !("ownerSVGElement" in t)
    }])
}, 89026, t => {
    "use strict";
    var e = t.i(42824);
    t.s(["isSVGElement", 0, function(t) {
        return (0, e.isObject)(t) && "ownerSVGElement" in t
    }])
}, 49652, t => {
    "use strict";
    t.s(["resolveElements", 0, function(t, e, i) {
        if (null == t) return [];
        if (t instanceof EventTarget) return [t];
        if ("string" == typeof t) {
            let s = document;
            e && (s = e.current);
            let n = i ? .[t] ? ? s.querySelectorAll(t);
            return n ? Array.from(n) : []
        }
        return Array.from(t).filter(t => null != t)
    }])
}, 58866, t => {
    "use strict";
    var e = t.i(44230);
    t.s(["transform", 0, function(...t) {
        let i = !Array.isArray(t[0]),
            s = i ? 0 : -1,
            n = t[0 + s],
            r = t[1 + s],
            o = t[2 + s],
            a = t[3 + s],
            l = (0, e.interpolate)(r, o, a);
        return i ? l(n) : l
    }])
}, 86427, t => {
    "use strict";
    t.i(47167);
    var e = t.i(70596),
        i = t.i(25791),
        s = t.i(96173),
        n = t.i(87022);
    let r = {
        current: void 0
    };
    class o {
        constructor(t, e = {}) {
            this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = t => {
                let e = s.time.now();
                if (this.updatedAt !== e && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(t), this.current !== this.prev && (this.notifyChange(), this.dependents))
                    for (let t of this.dependents) t.dirty()
            }, this.hasAnimated = !1, this.setCurrent(t), this.owner = e.owner
        }
        setCurrent(t) {
            this.current = t, this.updatedAt = s.time.now(), null === this.canTrackVelocity && void 0 !== t && (this.canTrackVelocity = !isNaN(parseFloat(this.current)))
        }
        setPrevFrameValue(t = this.current) {
            this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
        }
        onChange(t) {
            return this.on("change", t)
        }
        on(t, i) {
            var s;
            return "change" === t ? this.onChangeSubscribe(i) : ((s = this.events)[t] || (s[t] = new e.SubscriptionManager)).add(i)
        }
        onChangeSubscribe(t) {
            let {
                events: i
            } = this;
            return i.change || this.changeSubscriber ? (i.change || (i.change = new e.SubscriptionManager, i.change.add(this.changeSubscriber), this.changeSubscriber = void 0), i.change.add(t)) : this.changeSubscriber = t, () => {
                this.changeSubscriber === t ? this.changeSubscriber = void 0 : i.change ? .remove(t), this.stopIfUnobserved()
            }
        }
        stopIfUnobserved() {
            n.frame.read(() => {
                this.changeSubscriber || this.events.change ? .getSize() || this.stop()
            })
        }
        clearListeners() {
            for (let t in this.changeSubscriber = void 0, this.events) this.events[t].clear()
        }
        attach(t, e) {
            this.passiveEffect = t, this.stopPassiveEffect = e
        }
        set(t) {
            this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
        }
        setWithVelocity(t, e, i) {
            this.set(e), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - i
        }
        jump(t, e = !0) {
            this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, e && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
        }
        dirty() {
            this.notifyChange()
        }
        notifyChange() {
            let {
                current: t,
                changeSubscriber: e
            } = this;
            e ? e(t) : this.events.change ? .notify(t)
        }
        addDependent(t) {
            this.dependents || (this.dependents = new Set), this.dependents.add(t)
        }
        removeDependent(t) {
            this.dependents && this.dependents.delete(t)
        }
        get() {
            return r.current && r.current.push(this), this.current
        }
        getPrevious() {
            return this.prev
        }
        getVelocity() {
            let t = s.time.now();
            if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t - this.updatedAt > 30) return 0;
            let e = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
            return (0, i.velocityPerSecond)(parseFloat(this.current) - parseFloat(this.prevFrameValue), e)
        }
        start(t) {
            return this.stop(), new Promise(e => {
                let i;
                this.hasAnimated = !0;
                let s = !1;
                i = t(() => {
                    s = !0, this.events.animationComplete ? .notify(), this.animation === i && this.clearAnimation(), e()
                }), s || (this.animation = i), this.events.animationStart ? .notify()
            })
        }
        stop() {
            this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
        }
        isAnimating() {
            return !!this.animation
        }
        clearAnimation() {
            this.animation = void 0
        }
        destroy() {
            this.dependents ? .clear(), this.events.destroy ? .notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
        }
    }
    t.s(["collectMotionValues", 0, r, "motionValue", 0, function(t, e) {
        return new o(t, e)
    }])
}, 46791, t => {
    "use strict";
    t.s(["MotionGlobalConfig", 0, {}])
}, 42824, t => {
    "use strict";
    t.s(["isObject", 0, t => "object" == typeof t && null !== t])
}, 60830, t => {
    "use strict";
    t.s(["noop", 0, t => t])
}, 70596, 33887, t => {
    "use strict";

    function e(t, e) {
        -1 === t.indexOf(e) && t.push(e)
    }

    function i(t, e) {
        let i = t.indexOf(e);
        i > -1 && t.splice(i, 1)
    }
    t.s(["addUniqueItem", 0, e, "removeItem", 0, i], 33887), t.s(["SubscriptionManager", 0, class {
        constructor() {
            this.subscriptions = []
        }
        add(t) {
            return e(this.subscriptions, t), () => this.remove(t)
        }
        remove(t) {
            i(this.subscriptions, t)
        }
        notify(t, e, i) {
            let s = this.subscriptions.length;
            if (s)
                if (1 === s) this.subscriptions[0](t, e, i);
                else
                    for (let n = 0; n < s; n++) {
                        let s = this.subscriptions[n];
                        s && s(t, e, i)
                    }
        }
        getSize() {
            return this.subscriptions.length
        }
        clear() {
            this.subscriptions.length = 0
        }
    }], 70596)
}, 25791, t => {
    "use strict";
    t.s(["velocityPerSecond", 0, (t, e) => e ? 1e3 / e * t : 0])
}, 32181, t => {
    "use strict";
    var e = t.i(54505),
        i = t.i(7051),
        s = t.i(23070),
        n = t.i(46816),
        r = t.i(57512),
        o = t.i(99642),
        a = t.i(42098),
        l = t.i(72846),
        u = t.i(39676);
    let h = (t, e) => !!e && (t === e || h(t, e.parentElement));
    var c = t.i(41327),
        d = t.i(73089),
        p = t.i(19880);
    let m = new WeakSet;

    function f(t) {
        return e => {
            "Enter" === e.key && t(e)
        }
    }

    function g(t, e) {
        t.dispatchEvent(new PointerEvent("pointer" + e, {
            isPrimary: !0,
            bubbles: !0
        }))
    }

    function v(t) {
        return (0, c.isPrimaryPointer)(t) && !(0, u.isDragActive)()
    }
    let y = new WeakSet;
    var x = t.i(87022),
        w = t.i(65536);

    function S(t, e, i) {
        let {
            props: s
        } = t;
        if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
        t.animationState && s.whileTap && t.animationState.setActive("whileTap", "Start" === i);
        let n = s["onTap" + ("End" === i ? "" : i)];
        n && x.frame.postRender(() => n(e, (0, w.extractEventInfo)(e)))
    }
    class b extends a.Feature {
        mount() {
            let {
                current: t
            } = this.node;
            if (!t) return;
            let {
                globalTapTarget: e,
                propagate: i
            } = this.node.props;
            this.unmount = function(t, e, i = {}) {
                let [s, n, r] = (0, d.setupGesture)(t, i), o = t => {
                    let s = t.currentTarget;
                    if (!v(t) || y.has(t)) return;
                    m.add(s), i.stopPropagation && y.add(t);
                    let r = e(s, t),
                        o = { ...n,
                            capture: !0
                        },
                        a = (t, e) => {
                            window.removeEventListener("pointerup", l, o), window.removeEventListener("pointercancel", u, o), m.has(s) && m.delete(s), v(t) && "function" == typeof r && r(t, {
                                success: e
                            })
                        },
                        l = t => {
                            a(t, s === window || s === document || i.useGlobalTarget || h(s, t.target))
                        },
                        u = t => {
                            a(t, !1)
                        };
                    window.addEventListener("pointerup", l, o), window.addEventListener("pointercancel", u, o)
                };
                return s.forEach(t => {
                    (i.useGlobalTarget ? window : t).addEventListener("pointerdown", o, n), (0, l.isHTMLElement)(t) && (t.addEventListener("focus", t => ((t, e) => {
                        let i = t.currentTarget;
                        if (!i) return;
                        let s = f(() => {
                            if (m.has(i)) return;
                            g(i, "down");
                            let t = f(() => {
                                g(i, "up")
                            });
                            i.addEventListener("keyup", t, e), i.addEventListener("blur", () => g(i, "cancel"), e)
                        });
                        i.addEventListener("keydown", s, e), i.addEventListener("blur", () => i.removeEventListener("keydown", s), e)
                    })(t, n)), (0, p.isElementKeyboardAccessible)(t) || t.hasAttribute("tabindex") || (t.tabIndex = 0))
                }), r
            }(t, (t, e) => (S(this.node, e, "Start"), (t, {
                success: e
            }) => S(this.node, t, e ? "End" : "Cancel")), {
                useGlobalTarget: e,
                stopPropagation: i ? .tap === !1
            })
        }
        unmount() {}
    }
    var T = a;
    let P = new WeakMap,
        M = new WeakMap,
        E = t => {
            let e = P.get(t.target);
            e && e(t)
        },
        V = t => {
            t.forEach(E)
        },
        C = {
            some: 0,
            all: 1
        };
    class A extends T.Feature {
        constructor() {
            super(...arguments), this.hasEnteredView = !1, this.isInView = !1
        }
        startObserver() {
            var t;
            let e;
            this.stopObserver ? .();
            let {
                viewport: i = {}
            } = this.node.getProps(), {
                root: s,
                margin: n,
                amount: r = "some",
                once: o
            } = i, a = {
                root: s ? s.current : void 0,
                rootMargin: n,
                threshold: "number" == typeof r ? r : C[r]
            }, l = t => {
                let {
                    isIntersecting: e
                } = t;
                if (this.isInView === e || (this.isInView = e, o && !e && this.hasEnteredView)) return;
                e && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", e);
                let {
                    onViewportEnter: i,
                    onViewportLeave: s
                } = this.node.getProps(), n = e ? i : s;
                n && n(t)
            };
            this.stopObserver = (t = this.node.current, e = function({
                root: t,
                ...e
            }) {
                let i = t || document;
                M.has(i) || M.set(i, {});
                let s = M.get(i),
                    n = JSON.stringify(e);
                return s[n] || (s[n] = new IntersectionObserver(V, {
                    root: t,
                    ...e
                })), s[n]
            }(a), P.set(t, l), e.observe(t), () => {
                P.delete(t), e.unobserve(t)
            })
        }
        mount() {
            this.startObserver()
        }
        update() {
            if ("u" < typeof IntersectionObserver) return;
            let {
                props: t,
                prevProps: e
            } = this.node;
            ["amount", "margin", "root"].some(function({
                viewport: t = {}
            }, {
                viewport: e = {}
            } = {}) {
                return i => t[i] !== e[i]
            }(t, e)) && this.startObserver()
        }
        unmount() {
            this.stopObserver ? .(), this.hasEnteredView = !1, this.isInView = !1
        }
    }
    let R = {
        inView: {
            Feature: A
        },
        tap: {
            Feature: b
        },
        focus: {
            Feature: o.FocusGesture
        },
        hover: {
            Feature: r.HoverGesture
        }
    };
    var D = t.i(17871),
        L = t.i(77397);
    let k = {
            layout: {
                ProjectionNode: D.HTMLProjectionNode,
                MeasureLayout: L.MeasureLayout
            }
        },
        O = { ...s.animations,
            ...R,
            ...n.drag,
            ...k
        },
        j = (0, i.createMotionProxy)(O, e.createDomVisualElement);
    t.s(["motion", 0, j], 32181)
}, 85437, (t, e, i) => {
    "use strict";
    t.i(47167), Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "Image", {
        enumerable: !0,
        get: function() {
            return S
        }
    });
    let s = t.r(55682),
        n = t.r(90809),
        r = t.r(43476),
        o = n._(t.r(71645)),
        a = s._(t.r(74080)),
        l = s._(t.r(25633)),
        u = t.r(8927),
        h = t.r(87690),
        c = t.r(18556),
        d = t.r(65856),
        p = s._(t.r(1948)),
        m = t.r(18581),
        f = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            qualities: [75],
            path: "/_next/image",
            loader: "default",
            dangerouslyAllowSVG: !1,
            unoptimized: !1
        };

    function g(t, e, i, s, n, r, o) {
        let a = t ? .src;
        t && t["data-loaded-src"] !== a && (t["data-loaded-src"] = a, ("decode" in t ? t.decode() : Promise.resolve()).catch(() => {}).then(() => {
            if (t.parentElement && t.isConnected) {
                if ("empty" !== e && n(!0), i ? .current) {
                    let e = new Event("load");
                    Object.defineProperty(e, "target", {
                        writable: !1,
                        value: t
                    });
                    let s = !1,
                        n = !1;
                    i.current({ ...e,
                        nativeEvent: e,
                        currentTarget: t,
                        target: t,
                        isDefaultPrevented: () => s,
                        isPropagationStopped: () => n,
                        persist: () => {},
                        preventDefault: () => {
                            s = !0, e.preventDefault()
                        },
                        stopPropagation: () => {
                            n = !0, e.stopPropagation()
                        }
                    })
                }
                s ? .current && s.current(t)
            }
        }))
    }

    function v(t) {
        return o.use ? {
            fetchPriority: t
        } : {
            fetchpriority: t
        }
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let y = "u" < typeof window ? o.useEffect : o.useLayoutEffect,
        x = (0, o.forwardRef)(({
            src: t,
            srcSet: e,
            sizes: i,
            height: s,
            width: n,
            decoding: a,
            className: l,
            style: u,
            fetchPriority: h,
            placeholder: c,
            loading: d,
            unoptimized: p,
            fill: f,
            onLoadRef: x,
            onLoadingCompleteRef: w,
            setBlurComplete: S,
            setShowAltText: b,
            sizesInput: T,
            onLoad: P,
            onError: M,
            ...E
        }, V) => {
            let C = (0, o.useRef)(!1),
                A = (0, o.useRef)(null);
            y(() => {
                let {
                    current: t
                } = C, {
                    current: e
                } = A;
                t || null === e || (M && (e.src = e.src), e.complete && g(e, c, x, w, S, p, T), C.current = !0)
            }, [t, c, x, w, M, p, T]);
            let R = (0, m.useMergedRef)(V, A);
            return (0, r.jsx)("img", { ...E,
                ...v(h),
                loading: d,
                width: n,
                height: s,
                decoding: a,
                "data-nimg": f ? "fill" : "1",
                className: l,
                style: u,
                sizes: i,
                srcSet: e,
                src: t,
                ref: R,
                onLoad: t => {
                    g(t.currentTarget, c, x, w, S, p, T)
                },
                onError: t => {
                    b(!0), "empty" !== c && S(!0), M && M(t)
                }
            })
        });

    function w({
        isAppRouter: t,
        imgAttributes: e
    }) {
        let i = {
            as: "image",
            imageSrcSet: e.srcSet,
            imageSizes: e.sizes,
            crossOrigin: e.crossOrigin,
            referrerPolicy: e.referrerPolicy,
            ...v(e.fetchPriority)
        };
        return t && a.default.preload ? (a.default.preload(e.src, i), null) : (0, r.jsx)(l.default, {
            children: (0, r.jsx)("link", {
                rel: "preload",
                href: e.srcSet ? void 0 : e.src,
                ...i
            }, "__nimg-" + e.src + e.srcSet + e.sizes)
        })
    }
    let S = (0, o.forwardRef)((t, e) => {
        let i = (0, o.useContext)(d.RouterContext),
            s = (0, o.useContext)(c.ImageConfigContext),
            n = (0, o.useMemo)(() => {
                let t = f || s || h.imageConfigDefault,
                    e = [...t.deviceSizes, ...t.imageSizes].sort((t, e) => t - e),
                    i = t.deviceSizes.sort((t, e) => t - e),
                    n = t.qualities ? .sort((t, e) => t - e);
                return { ...t,
                    allSizes: e,
                    deviceSizes: i,
                    qualities: n,
                    localPatterns: "u" < typeof window ? s ? .localPatterns : t.localPatterns
                }
            }, [s]),
            {
                onLoad: a,
                onLoadingComplete: l
            } = t,
            m = (0, o.useRef)(a);
        (0, o.useEffect)(() => {
            m.current = a
        }, [a]);
        let g = (0, o.useRef)(l);
        (0, o.useEffect)(() => {
            g.current = l
        }, [l]);
        let [v, y] = (0, o.useState)(!1), [S, b] = (0, o.useState)(!1), {
            props: T,
            meta: P
        } = (0, u.getImgProps)(t, {
            defaultLoader: p.default,
            imgConf: n,
            blurComplete: v,
            showAltText: S
        });
        return (0, r.jsxs)(r.Fragment, {
            children: [(0, r.jsx)(x, { ...T,
                unoptimized: P.unoptimized,
                placeholder: P.placeholder,
                fill: P.fill,
                onLoadRef: m,
                onLoadingCompleteRef: g,
                setBlurComplete: y,
                setShowAltText: b,
                sizesInput: t.sizes,
                ref: e
            }), P.preload ? (0, r.jsx)(w, {
                isAppRouter: !i,
                imgAttributes: T
            }) : null]
        })
    });
    ("function" == typeof i.default || "object" == typeof i.default && null !== i.default) && void 0 === i.default.__esModule && (Object.defineProperty(i.default, "__esModule", {
        value: !0
    }), Object.assign(i.default, i), e.exports = i.default)
}, 94909, (t, e, i) => {
    "use strict";
    t.i(47167), Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var s = {
        default: function() {
            return h
        },
        getImageProps: function() {
            return u
        }
    };
    for (var n in s) Object.defineProperty(i, n, {
        enumerable: !0,
        get: s[n]
    });
    let r = t.r(55682),
        o = t.r(8927),
        a = t.r(85437),
        l = r._(t.r(1948));

    function u(t) {
        let {
            props: e
        } = (0, o.getImgProps)(t, {
            defaultLoader: l.default,
            imgConf: {
                deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
                imageSizes: [32, 48, 64, 96, 128, 256, 384],
                qualities: [75],
                path: "/_next/image",
                loader: "default",
                dangerouslyAllowSVG: !1,
                unoptimized: !1
            }
        });
        for (let [t, i] of Object.entries(e)) void 0 === i && delete e[t];
        return {
            props: e
        }
    }
    let h = a.Image
}, 57688, (t, e, i) => {
    e.exports = t.r(94909)
}, 18581, (t, e, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "useMergedRef", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let s = t.r(71645);

    function n(t, e) {
        let i = (0, s.useRef)(null),
            n = (0, s.useRef)(null);
        return (0, s.useCallback)(s => {
            if (null === s) {
                let t = i.current;
                t && (i.current = null, t());
                let e = n.current;
                e && (n.current = null, e())
            } else t && (i.current = r(t, s)), e && (n.current = r(e, s))
        }, [t, e])
    }

    function r(t, e) {
        if ("function" != typeof t) return t.current = e, () => {
            t.current = null
        }; {
            let i = t(e);
            return "function" == typeof i ? i : () => t(null)
        }
    }("function" == typeof i.default || "object" == typeof i.default && null !== i.default) && void 0 === i.default.__esModule && (Object.defineProperty(i.default, "__esModule", {
        value: !0
    }), Object.assign(i.default, i), e.exports = i.default)
}, 25633, (t, e, i) => {
    "use strict";
    t.i(47167), Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var s = {
        default: function() {
            return f
        },
        defaultHead: function() {
            return c
        }
    };
    for (var n in s) Object.defineProperty(i, n, {
        enumerable: !0,
        get: s[n]
    });
    let r = t.r(55682),
        o = t.r(90809),
        a = t.r(43476),
        l = o._(t.r(71645)),
        u = r._(t.r(98879)),
        h = t.r(42732);

    function c() {
        return [(0, a.jsx)("meta", {
            charSet: "utf-8"
        }, "charset"), (0, a.jsx)("meta", {
            name: "viewport",
            content: "width=device-width"
        }, "viewport")]
    }

    function d(t, e) {
        return "string" == typeof e || "number" == typeof e ? t : e.type === l.default.Fragment ? t.concat(l.default.Children.toArray(e.props.children).reduce((t, e) => "string" == typeof e || "number" == typeof e ? t : t.concat(e), [])) : t.concat(e)
    }
    let p = ["name", "httpEquiv", "charSet", "itemProp"];

    function m(t) {
        let e, i, s, n;
        return t.reduce(d, []).reverse().concat(c().reverse()).filter((e = new Set, i = new Set, s = new Set, n = {}, t => {
            let r = !0,
                o = !1;
            if (t.key && "number" != typeof t.key && t.key.indexOf("$") > 0) {
                o = !0;
                let i = t.key.slice(t.key.indexOf("$") + 1);
                e.has(i) ? r = !1 : e.add(i)
            }
            switch (t.type) {
                case "title":
                case "base":
                    i.has(t.type) ? r = !1 : i.add(t.type);
                    break;
                case "meta":
                    for (let e = 0, i = p.length; e < i; e++) {
                        let i = p[e];
                        if (t.props.hasOwnProperty(i))
                            if ("charSet" === i) s.has(i) ? r = !1 : s.add(i);
                            else {
                                let e = t.props[i],
                                    s = n[i] || new Set;
                                ("name" !== i || !o) && s.has(e) ? r = !1 : (s.add(e), n[i] = s)
                            }
                    }
            }
            return r
        })).reverse().map((t, e) => {
            let i = t.key || e;
            return l.default.cloneElement(t, {
                key: i
            })
        })
    }
    let f = function({
        children: t
    }) {
        let e = (0, l.useContext)(h.HeadManagerContext);
        return (0, a.jsx)(u.default, {
            reduceComponentsToState: m,
            headManager: e,
            children: t
        })
    };
    ("function" == typeof i.default || "object" == typeof i.default && null !== i.default) && void 0 === i.default.__esModule && (Object.defineProperty(i.default, "__esModule", {
        value: !0
    }), Object.assign(i.default, i), e.exports = i.default)
}, 18556, (t, e, i) => {
    "use strict";
    t.i(47167), Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "ImageConfigContext", {
        enumerable: !0,
        get: function() {
            return r
        }
    });
    let s = t.r(55682)._(t.r(71645)),
        n = t.r(87690),
        r = s.default.createContext(n.imageConfigDefault)
}, 65856, (t, e, i) => {
    "use strict";
    t.i(47167), Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "RouterContext", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let s = t.r(55682)._(t.r(71645)).default.createContext(null)
}, 70965, (t, e, i) => {
    "use strict";

    function s(t, e) {
        let i = t || 75;
        return e ? .qualities ? .length ? e.qualities.reduce((t, e) => Math.abs(e - i) < Math.abs(t - i) ? e : t, e.qualities[0]) : i
    }
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "findClosestQuality", {
        enumerable: !0,
        get: function() {
            return s
        }
    })
}, 1948, (t, e, i) => {
    "use strict";
    t.i(47167), Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "default", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let s = t.r(70965),
        n = t.r(43369);

    function r({
        config: t,
        src: e,
        width: i,
        quality: o
    }) {
        let a = (0, n.getDeploymentId)();
        if (e.startsWith("/") && !e.startsWith("//"))
            if (e.includes("/_next/static/immutable") && !(0, n.getAssetToken)()) a = void 0;
            else {
                let t = e.indexOf("?");
                if (-1 !== t) {
                    let i = new URLSearchParams(e.slice(t + 1)),
                        s = i.get("dpl");
                    if (s) {
                        a = s, i.delete("dpl");
                        let n = i.toString();
                        e = e.slice(0, t) + (n ? "?" + n : "")
                    }
                }
            }
        if (e.startsWith("/") && e.includes("?") && t.localPatterns ? .length === 1 && "**" === t.localPatterns[0].pathname && "" === t.localPatterns[0].search) throw Object.defineProperty(Error(`Image with src "${e}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`), "__NEXT_ERROR_CODE", {
            value: "E871",
            enumerable: !1,
            configurable: !0
        });
        let l = (0, s.findClosestQuality)(o, t);
        return `${t.path}?url=${encodeURIComponent(e)}&w=${i}&q=${l}${e.startsWith("/")&&a?`&dpl=${a}`:""}`
    }
    r.__next_img_default = !0;
    let o = r
}, 88143, (t, e, i) => {
    "use strict";

    function s({
        widthInt: t,
        heightInt: e,
        blurWidth: i,
        blurHeight: n,
        blurDataURL: r,
        objectFit: o
    }) {
        let a = i ? 40 * i : t,
            l = n ? 40 * n : e,
            u = a && l ? `viewBox='0 0 ${a} ${l}'` : "";
        return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${u}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${u?"none":"contain"===o?"xMidYMid":"cover"===o?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${r}'/%3E%3C/svg%3E`
    }
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "getImageBlurSvg", {
        enumerable: !0,
        get: function() {
            return s
        }
    })
}, 87690, (t, e, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var s = {
        VALID_LOADERS: function() {
            return r
        },
        imageConfigDefault: function() {
            return o
        }
    };
    for (var n in s) Object.defineProperty(i, n, {
        enumerable: !0,
        get: s[n]
    });
    let r = ["default", "imgix", "cloudinary", "akamai", "custom"],
        o = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            path: "/_next/image",
            loader: "default",
            loaderFile: "",
            domains: [],
            disableStaticImages: !1,
            minimumCacheTTL: 14400,
            formats: ["image/webp"],
            maximumDiskCacheSize: void 0,
            maximumRedirects: 3,
            maximumResponseBody: 5e7,
            dangerouslyAllowLocalIP: !1,
            dangerouslyAllowSVG: !1,
            contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
            contentDispositionType: "attachment",
            localPatterns: void 0,
            remotePatterns: [],
            qualities: [75],
            unoptimized: !1,
            customCacheHandler: !1
        }
}, 8927, (t, e, i) => {
    "use strict";
    t.i(47167), Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "getImgProps", {
        enumerable: !0,
        get: function() {
            return u
        }
    });
    let s = t.r(43369),
        n = t.r(88143),
        r = t.r(87690),
        o = ["-moz-initial", "fill", "none", "scale-down", void 0];

    function a(t) {
        return void 0 !== t.default
    }

    function l(t) {
        return void 0 === t ? t : "number" == typeof t ? Number.isFinite(t) ? t : NaN : "string" == typeof t && /^[0-9]+$/.test(t) ? parseInt(t, 10) : NaN
    }

    function u({
        src: t,
        sizes: e,
        unoptimized: i = !1,
        priority: h = !1,
        preload: c = !1,
        loading: d,
        className: p,
        quality: m,
        width: f,
        height: g,
        fill: v = !1,
        style: y,
        overrideSrc: x,
        onLoad: w,
        onLoadingComplete: S,
        placeholder: b = "empty",
        blurDataURL: T,
        fetchPriority: P,
        decoding: M = "async",
        layout: E,
        objectFit: V,
        objectPosition: C,
        lazyBoundary: A,
        lazyRoot: R,
        ...D
    }, L) {
        var k;
        let O, j, B, {
                imgConf: F,
                showAltText: I,
                blurComplete: N,
                defaultLoader: _
            } = L,
            z = F || r.imageConfigDefault;
        if ("allSizes" in z) O = z;
        else {
            let t = [...z.deviceSizes, ...z.imageSizes].sort((t, e) => t - e),
                e = z.deviceSizes.sort((t, e) => t - e),
                i = z.qualities ? .sort((t, e) => t - e);
            O = { ...z,
                allSizes: t,
                deviceSizes: e,
                qualities: i
            }
        }
        if (void 0 === _) throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"), "__NEXT_ERROR_CODE", {
            value: "E163",
            enumerable: !1,
            configurable: !0
        });
        let W = D.loader || _;
        delete D.loader, delete D.srcSet;
        let U = "__next_img_default" in W;
        if (U) {
            if ("custom" === O.loader) throw Object.defineProperty(Error(`Image with src "${t}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`), "__NEXT_ERROR_CODE", {
                value: "E252",
                enumerable: !1,
                configurable: !0
            })
        } else {
            let t = W;
            W = e => {
                let {
                    config: i,
                    ...s
                } = e;
                return t(s)
            }
        }
        if (E) {
            "fill" === E && (v = !0);
            let t = {
                intrinsic: {
                    maxWidth: "100%",
                    height: "auto"
                },
                responsive: {
                    width: "100%",
                    height: "auto"
                }
            }[E];
            t && (y = { ...y,
                ...t
            });
            let i = {
                responsive: "100vw",
                fill: "100vw"
            }[E];
            i && !e && (e = i)
        }
        let $ = "",
            H = l(f),
            G = l(g);
        if ((k = t) && "object" == typeof k && (a(k) || void 0 !== k.src)) {
            let e = a(t) ? t.default : t;
            if (!e.src) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(e)}`), "__NEXT_ERROR_CODE", {
                value: "E460",
                enumerable: !1,
                configurable: !0
            });
            if (!e.height || !e.width) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(e)}`), "__NEXT_ERROR_CODE", {
                value: "E48",
                enumerable: !1,
                configurable: !0
            });
            if (j = e.blurWidth, B = e.blurHeight, T = T || e.blurDataURL, $ = e.src, !v)
                if (H || G) {
                    if (H && !G) {
                        let t = H / e.width;
                        G = Math.round(e.height * t)
                    } else if (!H && G) {
                        let t = G / e.height;
                        H = Math.round(e.width * t)
                    }
                } else H = e.width, G = e.height
        }
        let X = !h && !c && ("lazy" === d || void 0 === d);
        (!(t = "string" == typeof t ? t : $) || t.startsWith("data:") || t.startsWith("blob:")) && (i = !0, X = !1), O.unoptimized && (i = !0), U && !O.dangerouslyAllowSVG && t.split("?", 1)[0].endsWith(".svg") && (i = !0);
        let Y = l(m),
            q = Object.assign(v ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: V,
                objectPosition: C
            } : {}, I ? {} : {
                color: "transparent"
            }, y),
            K = N || "empty" === b ? null : "blur" === b ? `url("data:image/svg+xml;charset=utf-8,${(0,n.getImageBlurSvg)({widthInt:H,heightInt:G,blurWidth:j,blurHeight:B,blurDataURL:T||"",objectFit:q.objectFit})}")` : `url("${b}")`,
            Z = o.includes(q.objectFit) ? "fill" === q.objectFit ? "100% 100%" : "cover" : q.objectFit,
            Q = K ? {
                backgroundSize: Z,
                backgroundPosition: q.objectPosition || "50% 50%",
                backgroundRepeat: "no-repeat",
                backgroundImage: K
            } : {},
            J = function({
                config: t,
                src: e,
                unoptimized: i,
                width: n,
                quality: r,
                sizes: o,
                loader: a
            }) {
                if (i) {
                    if (e.startsWith("/") && !e.startsWith("//")) {
                        let t = (0, s.getDeploymentId)();
                        if (e.includes("/_next/static/immutable") && !(0, s.getAssetToken)()) t = void 0;
                        else if (t) {
                            let i = e.indexOf("?");
                            if (-1 !== i) {
                                let s = new URLSearchParams(e.slice(i + 1));
                                s.get("dpl") || (s.append("dpl", t), e = e.slice(0, i) + "?" + s.toString())
                            } else e += `?dpl=${t}`
                        }
                    }
                    return {
                        src: e,
                        srcSet: void 0,
                        sizes: void 0
                    }
                }
                let {
                    widths: l,
                    kind: u
                } = function({
                    deviceSizes: t,
                    allSizes: e
                }, i, s) {
                    if (s) {
                        let i = /(^|\s)(1?\d?\d)vw/g,
                            n = [];
                        for (let t; t = i.exec(s);) n.push(parseInt(t[2]));
                        if (n.length) {
                            let i = .01 * Math.min(...n);
                            return {
                                widths: e.filter(e => e >= t[0] * i),
                                kind: "w"
                            }
                        }
                        return {
                            widths: e,
                            kind: "w"
                        }
                    }
                    return "number" != typeof i ? {
                        widths: t,
                        kind: "w"
                    } : {
                        widths: [...new Set([i, 2 * i].map(t => e.find(e => e >= t) || e[e.length - 1]))],
                        kind: "x"
                    }
                }(t, n, o), h = l.length - 1;
                return {
                    sizes: o || "w" !== u ? o : "100vw",
                    srcSet: l.map((i, s) => `${a({config:t,src:e,quality:r,width:i})} ${"w"===u?i:s+1}${u}`).join(", "),
                    src: a({
                        config: t,
                        src: e,
                        quality: r,
                        width: l[h]
                    })
                }
            }({
                config: O,
                src: t,
                unoptimized: i,
                width: H,
                quality: Y,
                sizes: e,
                loader: W
            }),
            tt = X ? "lazy" : d;
        return {
            props: { ...D,
                loading: tt,
                fetchPriority: P,
                width: H,
                height: G,
                decoding: M,
                className: p,
                style: { ...q,
                    ...Q
                },
                sizes: J.sizes,
                srcSet: J.srcSet,
                src: x || J.src
            },
            meta: {
                unoptimized: i,
                preload: c || h,
                placeholder: b,
                fill: v
            }
        }
    }
}, 98879, (t, e, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "default", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let s = t.r(71645),
        n = "u" < typeof window,
        r = n ? () => {} : s.useLayoutEffect,
        o = n ? () => {} : s.useEffect;

    function a(t) {
        let {
            headManager: e,
            reduceComponentsToState: i
        } = t;

        function a() {
            if (e && e.mountedInstances) {
                let t = s.Children.toArray(Array.from(e.mountedInstances).filter(Boolean));
                e.updateHead(i(t))
            }
        }
        return n && (e ? .mountedInstances ? .add(t.children), a()), r(() => (e ? .mountedInstances ? .add(t.children), () => {
            e ? .mountedInstances ? .delete(t.children)
        })), r(() => (e && (e._pendingUpdate = a), () => {
            e && (e._pendingUpdate = a)
        })), o(() => (e && e._pendingUpdate && (e._pendingUpdate(), e._pendingUpdate = null), () => {
            e && e._pendingUpdate && (e._pendingUpdate(), e._pendingUpdate = null)
        })), null
    }
}, 10210, 87652, 82325, 78303, t => {
    "use strict";
    var e = t.i(43476),
        i = t.i(71645),
        s = t.i(49652);
    let n = {
        some: 0,
        all: 1
    };

    function r(t, {
        root: e,
        margin: o,
        amount: a,
        once: l = !1,
        initial: u = !1
    } = {}) {
        let [h, c] = (0, i.useState)(u);
        return (0, i.useEffect)(() => {
            if (!t.current || l && h) return;
            let i = {
                root: e && e.current || void 0,
                margin: o,
                amount: a
            };
            return function(t, e, {
                root: i,
                margin: r,
                amount: o = "some"
            } = {}) {
                let a = (0, s.resolveElements)(t),
                    l = new WeakMap,
                    u = new IntersectionObserver(t => {
                        t.forEach(t => {
                            let i = l.get(t.target);
                            if (!!i !== t.isIntersecting)
                                if (t.isIntersecting) {
                                    let i = e(t.target, t);
                                    "function" == typeof i ? l.set(t.target, i) : u.unobserve(t.target)
                                } else "function" == typeof i && (i(t), l.delete(t.target))
                        })
                    }, {
                        root: i,
                        rootMargin: r,
                        threshold: "number" == typeof o ? o : n[o]
                    });
                return a.forEach(t => u.observe(t)), () => u.disconnect()
            }(t.current, () => (c(!0), l ? void 0 : () => c(!1)), i)
        }, [e, t, o, l, a]), h
    }
    t.s(["useInView", 0, r], 87652);
    var o = t.i(71164),
        a = t.i(38544);

    function l() {
        o.hasReducedMotionListener.current || (0, a.initPrefersReducedMotion)();
        let [t] = (0, i.useState)(o.prefersReducedMotion.current);
        return t
    }
    var u = "1.3.26";

    function h(t, e, i) {
        return Math.max(t, Math.min(e, i))
    }
    var c = class {
            isRunning = !1;
            value = 0;
            from = 0;
            to = 0;
            currentTime = 0;
            lerp;
            duration;
            easing;
            onUpdate;
            advance(t) {
                if (!this.isRunning) return;
                let e = !1;
                if (this.duration && this.easing) {
                    this.currentTime += t;
                    let i = h(0, this.currentTime / this.duration, 1),
                        s = (e = i >= 1) ? 1 : this.easing(i);
                    this.value = this.from + (this.to - this.from) * s
                } else if (this.lerp) {
                    var i, s, n, r;
                    this.value = (i = this.value, s = this.to, n = 60 * this.lerp, (1 - (r = 1 - Math.exp(-n * t))) * i + r * s), Math.round(this.value) === Math.round(this.to) && (this.value = this.to, e = !0)
                } else this.value = this.to, e = !0;
                e && this.stop(), this.onUpdate ? .(this.value, e)
            }
            stop() {
                this.isRunning = !1
            }
            fromTo(t, e, {
                lerp: i,
                duration: s,
                easing: n,
                onStart: r,
                onUpdate: o
            }) {
                this.from = this.value = t, this.to = e, this.lerp = i, this.duration = s, this.easing = n, this.currentTime = 0, this.isRunning = !0, r ? .(), this.onUpdate = o
            }
        },
        d = class {
            width = 0;
            height = 0;
            scrollHeight = 0;
            scrollWidth = 0;
            debouncedResize;
            wrapperResizeObserver;
            contentResizeObserver;
            constructor(t, e, {
                autoResize: i = !0,
                debounce: s = 250
            } = {}) {
                this.wrapper = t, this.content = e, i && (this.debouncedResize = function(t, e) {
                    let i;
                    return function(...s) {
                        clearTimeout(i), i = setTimeout(() => {
                            i = void 0, t.apply(this, s)
                        }, e)
                    }
                }(this.resize, s), this.wrapper instanceof Window ? window.addEventListener("resize", this.debouncedResize) : (this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize), this.wrapperResizeObserver.observe(this.wrapper)), this.contentResizeObserver = new ResizeObserver(this.debouncedResize), this.contentResizeObserver.observe(this.content)), this.resize()
            }
            destroy() {
                this.wrapperResizeObserver ? .disconnect(), this.contentResizeObserver ? .disconnect(), this.wrapper === window && this.debouncedResize && window.removeEventListener("resize", this.debouncedResize)
            }
            resize = () => {
                this.onWrapperResize(), this.onContentResize()
            };
            onWrapperResize = () => {
                this.wrapper instanceof Window ? (this.width = window.innerWidth, this.height = window.innerHeight) : (this.width = this.wrapper.clientWidth, this.height = this.wrapper.clientHeight)
            };
            onContentResize = () => {
                this.wrapper instanceof Window ? (this.scrollHeight = this.content.scrollHeight, this.scrollWidth = this.content.scrollWidth) : (this.scrollHeight = this.wrapper.scrollHeight, this.scrollWidth = this.wrapper.scrollWidth)
            };
            get limit() {
                return {
                    x: this.scrollWidth - this.width,
                    y: this.scrollHeight - this.height
                }
            }
        },
        p = class {
            events = {};
            emit(t, ...e) {
                let i = this.events[t] || [];
                for (let t = 0, s = i.length; t < s; t++) i[t] ? .(...e)
            }
            on(t, e) {
                return this.events[t] ? this.events[t].push(e) : this.events[t] = [e], () => {
                    this.events[t] = this.events[t] ? .filter(t => e !== t)
                }
            }
            off(t, e) {
                this.events[t] = this.events[t] ? .filter(t => e !== t)
            }
            destroy() {
                this.events = {}
            }
        };
    let m = 100 / 6,
        f = {
            passive: !1
        };

    function g(t, e) {
        return 1 === t ? m : 2 === t ? e : 1
    }
    var v = class {
        touchStart = {
            x: 0,
            y: 0
        };
        lastDelta = {
            x: 0,
            y: 0
        };
        window = {
            width: 0,
            height: 0
        };
        emitter = new p;
        constructor(t, e = {
            wheelMultiplier: 1,
            touchMultiplier: 1
        }) {
            this.element = t, this.options = e, window.addEventListener("resize", this.onWindowResize), this.onWindowResize(), this.element.addEventListener("wheel", this.onWheel, f), this.element.addEventListener("touchstart", this.onTouchStart, f), this.element.addEventListener("touchmove", this.onTouchMove, f), this.element.addEventListener("touchend", this.onTouchEnd, f)
        }
        on(t, e) {
            return this.emitter.on(t, e)
        }
        destroy() {
            this.emitter.destroy(), window.removeEventListener("resize", this.onWindowResize), this.element.removeEventListener("wheel", this.onWheel, f), this.element.removeEventListener("touchstart", this.onTouchStart, f), this.element.removeEventListener("touchmove", this.onTouchMove, f), this.element.removeEventListener("touchend", this.onTouchEnd, f)
        }
        onTouchStart = t => {
            let {
                clientX: e,
                clientY: i
            } = t.targetTouches ? t.targetTouches[0] : t;
            this.touchStart.x = e, this.touchStart.y = i, this.lastDelta = {
                x: 0,
                y: 0
            }, this.emitter.emit("scroll", {
                deltaX: 0,
                deltaY: 0,
                event: t
            })
        };
        onTouchMove = t => {
            let {
                clientX: e,
                clientY: i
            } = t.targetTouches ? t.targetTouches[0] : t, s = -(e - this.touchStart.x) * this.options.touchMultiplier, n = -(i - this.touchStart.y) * this.options.touchMultiplier;
            this.touchStart.x = e, this.touchStart.y = i, this.lastDelta = {
                x: s,
                y: n
            }, this.emitter.emit("scroll", {
                deltaX: s,
                deltaY: n,
                event: t
            })
        };
        onTouchEnd = t => {
            this.emitter.emit("scroll", {
                deltaX: this.lastDelta.x,
                deltaY: this.lastDelta.y,
                event: t
            })
        };
        onWheel = t => {
            let {
                deltaX: e,
                deltaY: i,
                deltaMode: s
            } = t, n = g(s, this.window.width), r = g(s, this.window.height);
            e *= n, i *= r, e *= this.options.wheelMultiplier, i *= this.options.wheelMultiplier, this.emitter.emit("scroll", {
                deltaX: e,
                deltaY: i,
                event: t
            })
        };
        onWindowResize = () => {
            this.window = {
                width: window.innerWidth,
                height: window.innerHeight
            }
        }
    };
    let y = t => Math.min(1, 1.001 - 2 ** (-10 * t));
    var x = class {
        _isScrolling = !1;
        _isStopped = !1;
        _isLocked = !1;
        _preventNextNativeScrollEvent = !1;
        _resetVelocityTimeout = null;
        _rafId = null;
        _isDraggingSelection = !1;
        reducedMotionMediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        isTouching;
        isIos;
        time = 0;
        userData = {};
        lastVelocity = 0;
        velocity = 0;
        direction = 0;
        options;
        targetScroll;
        animatedScroll;
        animate = new c;
        emitter = new p;
        dimensions;
        virtualScroll;
        constructor({
            wrapper: t = window,
            content: e = document.documentElement,
            eventsTarget: i = t,
            smoothWheel: s = !0,
            syncTouch: n = !1,
            syncTouchLerp: r = .075,
            touchInertiaExponent: o = 1.7,
            duration: a,
            easing: l,
            lerp: h = .1,
            infinite: c = !1,
            orientation: p = "vertical",
            gestureOrientation: m = "horizontal" === p ? "both" : "vertical",
            touchMultiplier: f = 1,
            wheelMultiplier: g = 1,
            autoResize: x = !0,
            prevent: w,
            virtualScroll: S,
            overscroll: b = !0,
            autoRaf: T = !1,
            anchors: P = !1,
            autoToggle: M = !1,
            allowNestedScroll: E = !1,
            __experimental__naiveDimensions: V = !1,
            naiveDimensions: C = V,
            stopInertiaOnNavigate: A = !1,
            respectReducedMotion: R = !0
        } = {}) {
            window.lenisVersion = u, window.lenis || (window.lenis = {}), window.lenis.version = u, "horizontal" === p && (window.lenis.horizontal = !0), !0 === n && (window.lenis.touch = !0), this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent), t && t !== document.documentElement || (t = window), "number" == typeof a && "function" != typeof l ? l = y : "function" == typeof l && "number" != typeof a && (a = 1), this.options = {
                wrapper: t,
                content: e,
                eventsTarget: i,
                smoothWheel: s,
                syncTouch: n,
                syncTouchLerp: r,
                touchInertiaExponent: o,
                duration: a,
                easing: l,
                lerp: h,
                infinite: c,
                gestureOrientation: m,
                orientation: p,
                touchMultiplier: f,
                wheelMultiplier: g,
                autoResize: x,
                prevent: w,
                virtualScroll: S,
                overscroll: b,
                autoRaf: T,
                anchors: P,
                autoToggle: M,
                allowNestedScroll: E,
                naiveDimensions: C,
                stopInertiaOnNavigate: A,
                respectReducedMotion: R
            }, this.dimensions = new d(t, e, {
                autoResize: x
            }), this.updateClassName(), this.targetScroll = this.animatedScroll = this.actualScroll, this.options.wrapper.addEventListener("scroll", this.onNativeScroll), this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
                capture: !0
            }), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.addEventListener("click", this.onClick), this.options.wrapper.addEventListener("pointerdown", this.onPointerDown), this.virtualScroll = new v(i, {
                touchMultiplier: f,
                wheelMultiplier: g
            }), this.virtualScroll.on("scroll", this.onVirtualScroll), this.options.autoToggle && (this.checkOverflow(), this.rootElement.addEventListener("transitionend", this.onTransitionEnd)), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
        }
        destroy() {
            this.emitter.destroy(), this.options.wrapper.removeEventListener("scroll", this.onNativeScroll), this.options.wrapper.removeEventListener("scrollend", this.onScrollEnd, {
                capture: !0
            }), this.options.wrapper.removeEventListener("pointerdown", this.onPointerDown), (this.options.anchors || this.options.stopInertiaOnNavigate) && this.options.wrapper.removeEventListener("click", this.onClick), this.virtualScroll.destroy(), this.dimensions.destroy(), this.cleanUpClassName(), this._rafId && cancelAnimationFrame(this._rafId)
        }
        on(t, e) {
            return this.emitter.on(t, e)
        }
        off(t, e) {
            return this.emitter.off(t, e)
        }
        onScrollEnd = t => {
            t instanceof CustomEvent || "smooth" !== this.isScrolling && !1 !== this.isScrolling || t.stopPropagation()
        };
        dispatchScrollendEvent = () => {
            this.options.wrapper.dispatchEvent(new CustomEvent("scrollend", {
                bubbles: this.options.wrapper === window,
                detail: {
                    lenisScrollEnd: !0
                }
            }))
        };
        get overflow() {
            let t = this.isHorizontal ? "overflow-x" : "overflow-y";
            return getComputedStyle(this.rootElement)[t]
        }
        checkOverflow() {
            ["hidden", "clip"].includes(this.overflow) ? this.internalStop() : this.internalStart()
        }
        onTransitionEnd = t => {
            t.propertyName ? .includes("overflow") && t.target === this.rootElement && this.checkOverflow()
        };
        setScroll(t) {
            this.isHorizontal ? this.options.wrapper.scrollTo({
                left: t,
                behavior: "instant"
            }) : this.options.wrapper.scrollTo({
                top: t,
                behavior: "instant"
            })
        }
        onClick = t => {
            let e = t.composedPath().filter(t => t instanceof HTMLAnchorElement && t.href).map(t => new URL(t.href)),
                i = new URL(window.location.href);
            if (this.options.anchors) {
                let t = e.find(t => i.host === t.host && i.pathname === t.pathname && t.hash);
                if (t) {
                    let e = "object" == typeof this.options.anchors && this.options.anchors ? this.options.anchors : void 0,
                        i = decodeURIComponent(t.hash);
                    this.scrollTo(i, e);
                    return
                }
            }
            if (this.options.stopInertiaOnNavigate && e.some(t => i.host === t.host && i.pathname !== t.pathname)) return void this.reset()
        };
        onPointerDown = t => {
            1 === t.button && this.reset()
        };
        isTouchOnSelectionHandle(t) {
            let e = window.getSelection();
            if (!e || e.isCollapsed || 0 === e.rangeCount) return !1;
            let i = t.targetTouches[0] ? ? t.changedTouches[0];
            if (!i) return !1;
            let s = e.getRangeAt(0).getClientRects();
            if (0 === s.length) return !1;
            let n = s[0],
                r = s[s.length - 1],
                o = 40 >= Math.hypot(i.clientX - n.left, i.clientY - n.top),
                a = 40 >= Math.hypot(i.clientX - r.right, i.clientY - r.bottom);
            return o || a
        }
        onVirtualScroll = t => {
            if ("function" == typeof this.options.virtualScroll && !1 === this.options.virtualScroll(t)) return;
            let {
                deltaX: e,
                deltaY: i,
                event: s
            } = t;
            if (this.emitter.emit("virtual-scroll", {
                    deltaX: e,
                    deltaY: i,
                    event: s
                }), s.ctrlKey || s.lenisStopPropagation) return;
            let n = s.type.includes("touch"),
                r = s.type.includes("wheel");
            if (n && this.isIos && ("touchstart" === s.type && (this._isDraggingSelection = this.isTouchOnSelectionHandle(s)), this._isDraggingSelection)) {
                "touchend" === s.type && (this._isDraggingSelection = !1);
                return
            }
            this.isTouching = "touchstart" === s.type || "touchmove" === s.type;
            let o = 0 === e && 0 === i;
            if (this.options.syncTouch && n && "touchstart" === s.type && o && !this.isStopped && !this.isLocked) return void this.reset();
            let a = "vertical" === this.options.gestureOrientation && 0 === i || "horizontal" === this.options.gestureOrientation && 0 === e;
            if (o || a) return;
            let l = s.composedPath();
            l = l.slice(0, l.indexOf(this.rootElement));
            let u = this.options.prevent,
                h = Math.abs(e) >= Math.abs(i) ? "horizontal" : "vertical";
            if (l.find(t => t instanceof HTMLElement && ("function" == typeof u && u ? .(t) || t.hasAttribute ? .("data-lenis-prevent") || "vertical" === h && t.hasAttribute ? .("data-lenis-prevent-vertical") || "horizontal" === h && t.hasAttribute ? .("data-lenis-prevent-horizontal") || n && t.hasAttribute ? .("data-lenis-prevent-touch") || r && t.hasAttribute ? .("data-lenis-prevent-wheel") || this.options.allowNestedScroll && this.hasNestedScroll(t, {
                    deltaX: e,
                    deltaY: i
                })))) return;
            if (this.isStopped || this.isLocked) {
                s.cancelable && s.preventDefault();
                return
            }
            if (!(this.options.syncTouch && n || this.options.smoothWheel && r)) {
                this.isScrolling = "native", this.animate.stop(), s.lenisStopPropagation = !0;
                return
            }
            let c = i;
            "both" === this.options.gestureOrientation ? c = Math.abs(i) > Math.abs(e) ? i : e : "horizontal" === this.options.gestureOrientation && (c = e), (!this.options.overscroll || this.options.infinite || this.options.wrapper !== window && this.limit > 0 && (this.animatedScroll > 0 && this.animatedScroll < this.limit || 0 === this.animatedScroll && i > 0 || this.animatedScroll === this.limit && i < 0)) && (s.lenisStopPropagation = !0), s.cancelable && s.preventDefault();
            let d = n && this.options.syncTouch,
                p = n && "touchend" === s.type;
            p && (c = Math.sign(c) * Math.abs(this.velocity) ** this.options.touchInertiaExponent), this.scrollTo(this.targetScroll + c, {
                programmatic: !1,
                ...d ? {
                    lerp: p ? this.options.syncTouchLerp : 1
                } : {
                    lerp: this.options.lerp,
                    duration: this.options.duration,
                    easing: this.options.easing
                }
            })
        };
        resize() {
            this.dimensions.resize(), this.animatedScroll = this.targetScroll = this.actualScroll, this.emit()
        }
        emit() {
            this.emitter.emit("scroll", this)
        }
        onNativeScroll = () => {
            if (null !== this._resetVelocityTimeout && (clearTimeout(this._resetVelocityTimeout), this._resetVelocityTimeout = null), this._preventNextNativeScrollEvent) {
                this._preventNextNativeScrollEvent = !1;
                return
            }
            if (!1 === this.isScrolling || "native" === this.isScrolling) {
                let t = this.animatedScroll;
                this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity, this.velocity = this.animatedScroll - t, this.direction = Math.sign(this.animatedScroll - t), this.isStopped || (this.isScrolling = "native"), this.emit(), 0 !== this.velocity && (this._resetVelocityTimeout = setTimeout(() => {
                    this.lastVelocity = this.velocity, this.velocity = 0, this.isScrolling = !1, this.emit()
                }, 400))
            }
        };
        reset() {
            this.isLocked = !1, this.isScrolling = !1, this.animatedScroll = this.targetScroll = this.actualScroll, this.lastVelocity = this.velocity = 0, this.animate.stop()
        }
        start() {
            if (this.isStopped) {
                if (this.options.autoToggle) return void this.rootElement.style.removeProperty("overflow");
                this.internalStart()
            }
        }
        internalStart() {
            this.isStopped && (this.reset(), this.isStopped = !1, this.emit())
        }
        stop() {
            if (!this.isStopped) {
                if (this.options.autoToggle) return void this.rootElement.style.setProperty("overflow", "clip");
                this.internalStop()
            }
        }
        internalStop() {
            this.isStopped || (this.reset(), this.isStopped = !0, this.emit())
        }
        raf = t => {
            let e = t - (this.time || t);
            this.time = t, this.animate.advance(.001 * e), this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf))
        };
        scrollTo(t, {
            offset: e = 0,
            immediate: i = !1,
            lock: s = !1,
            programmatic: n = !0,
            lerp: r = n ? this.options.lerp : void 0,
            duration: o = n ? this.options.duration : void 0,
            easing: a = n ? this.options.easing : void 0,
            onStart: l,
            onComplete: u,
            force: c = !1,
            userData: d
        } = {}) {
            if (this.prefersReducedMotion && (n ? i = !0 : (r = 1, o = void 0, a = void 0)), (this.isStopped || this.isLocked) && !c) return;
            let p = t,
                m = e;
            if ("string" == typeof p && ["top", "left", "start", "#"].includes(p)) p = 0;
            else if ("string" == typeof p && ["bottom", "right", "end"].includes(p)) p = this.limit;
            else {
                let t = null;
                if ("string" == typeof p ? (t = p.startsWith("#") ? document.getElementById(p.slice(1)) : document.querySelector(p)) || ("#top" === p ? p = 0 : console.warn("Lenis: Target not found", p)) : p instanceof HTMLElement && p ? .nodeType && (t = p), t) {
                    if (this.options.wrapper !== window) {
                        let t = this.rootElement.getBoundingClientRect();
                        m -= this.isHorizontal ? t.left : t.top
                    }
                    let e = t.getBoundingClientRect(),
                        i = getComputedStyle(t),
                        s = this.isHorizontal ? Number.parseFloat(i.scrollMarginLeft) : Number.parseFloat(i.scrollMarginTop),
                        n = getComputedStyle(this.rootElement),
                        r = this.isHorizontal ? Number.parseFloat(n.scrollPaddingLeft) : Number.parseFloat(n.scrollPaddingTop);
                    p = (this.isHorizontal ? e.left : e.top) + this.animatedScroll - (Number.isNaN(s) ? 0 : s) - (Number.isNaN(r) ? 0 : r)
                }
            }
            if ("number" == typeof p) {
                if (p += m, this.options.infinite) {
                    if (n) {
                        this.targetScroll = this.animatedScroll = this.scroll;
                        let t = p - this.animatedScroll;
                        t > this.limit / 2 ? p -= this.limit : t < -this.limit / 2 && (p += this.limit)
                    }
                } else p = h(0, p, this.limit);
                if (p === this.targetScroll) {
                    l ? .(this), u ? .(this);
                    return
                }
                if (this.userData = d ? ? {}, i) {
                    this.animatedScroll = this.targetScroll = p, this.setScroll(this.scroll), this.reset(), this.preventNextNativeScrollEvent(), this.emit(), u ? .(this), this.userData = {}, requestAnimationFrame(() => {
                        this.dispatchScrollendEvent()
                    });
                    return
                }
                n || (this.targetScroll = p), "number" == typeof o && "function" != typeof a ? a = y : "function" == typeof a && "number" != typeof o && (o = 1), this.animate.fromTo(this.animatedScroll, p, {
                    duration: o,
                    easing: a,
                    lerp: r,
                    onStart: () => {
                        s && (this.isLocked = !0), this.isScrolling = "smooth", l ? .(this)
                    },
                    onUpdate: (t, e) => {
                        this.isScrolling = "smooth", this.lastVelocity = this.velocity, this.velocity = t - this.animatedScroll, this.direction = Math.sign(this.velocity), this.animatedScroll = t, this.setScroll(this.scroll), n && (this.targetScroll = t), e || this.emit(), e && (this.reset(), this.emit(), u ? .(this), this.userData = {}, requestAnimationFrame(() => {
                            this.dispatchScrollendEvent()
                        }), this.preventNextNativeScrollEvent())
                    }
                })
            }
        }
        preventNextNativeScrollEvent() {
            this._preventNextNativeScrollEvent = !0, requestAnimationFrame(() => {
                this._preventNextNativeScrollEvent = !1
            })
        }
        hasNestedScroll(t, {
            deltaX: e,
            deltaY: i
        }) {
            let s, n, r, o, a, l, u, h, c, d, p, m, f, g, v, y, x = Date.now();
            t._lenis || (t._lenis = {});
            let w = t._lenis;
            if (x - (w.time ? ? 0) > 2e3) {
                w.time = Date.now();
                let e = window.getComputedStyle(t);
                if (w.computedStyle = e, s = ["auto", "overlay", "scroll"].includes(e.overflowX), n = ["auto", "overlay", "scroll"].includes(e.overflowY), a = ["auto"].includes(e.overscrollBehaviorX), l = ["auto"].includes(e.overscrollBehaviorY), w.hasOverflowX = s, w.hasOverflowY = n, !(s || n)) return !1;
                u = t.scrollWidth, h = t.scrollHeight, c = t.clientWidth, d = t.clientHeight, r = u > c, o = h > d, w.isScrollableX = r, w.isScrollableY = o, w.scrollWidth = u, w.scrollHeight = h, w.clientWidth = c, w.clientHeight = d, w.hasOverscrollBehaviorX = a, w.hasOverscrollBehaviorY = l
            } else r = w.isScrollableX, o = w.isScrollableY, s = w.hasOverflowX, n = w.hasOverflowY, u = w.scrollWidth, h = w.scrollHeight, c = w.clientWidth, d = w.clientHeight, a = w.hasOverscrollBehaviorX, l = w.hasOverscrollBehaviorY;
            if (!(s && r || n && o)) return !1;
            let S = Math.abs(e) >= Math.abs(i) ? "horizontal" : "vertical";
            if ("horizontal" === S) p = Math.round(t.scrollLeft), m = u - c, f = e, g = s, v = r, y = a;
            else {
                if ("vertical" !== S) return !1;
                p = Math.round(t.scrollTop), m = h - d, f = i, g = n, v = o, y = l
            }
            return !y && (p >= m || p <= 0) || (f > 0 ? p < m : p > 0) && g && v
        }
        get rootElement() {
            return this.options.wrapper === window ? document.documentElement : this.options.wrapper
        }
        get limit() {
            return this.options.naiveDimensions ? this.isHorizontal ? this.rootElement.scrollWidth - this.rootElement.clientWidth : this.rootElement.scrollHeight - this.rootElement.clientHeight : this.dimensions.limit[this.isHorizontal ? "x" : "y"]
        }
        get isHorizontal() {
            return "horizontal" === this.options.orientation
        }
        get actualScroll() {
            let t = this.options.wrapper;
            return this.isHorizontal ? t.scrollX ? ? t.scrollLeft : t.scrollY ? ? t.scrollTop
        }
        get scroll() {
            var t;
            return this.options.infinite ? (this.animatedScroll % (t = this.limit) + t) % t : this.animatedScroll
        }
        get progress() {
            return 0 === this.limit ? 1 : this.scroll / this.limit
        }
        get isScrolling() {
            return this._isScrolling
        }
        set isScrolling(t) {
            this._isScrolling !== t && (this._isScrolling = t, this.updateClassName())
        }
        get isStopped() {
            return this._isStopped
        }
        set isStopped(t) {
            this._isStopped !== t && (this._isStopped = t, this.updateClassName())
        }
        get isLocked() {
            return this._isLocked
        }
        set isLocked(t) {
            this._isLocked !== t && (this._isLocked = t, this.updateClassName())
        }
        get isSmooth() {
            return "smooth" === this.isScrolling
        }
        get prefersReducedMotion() {
            return this.options.respectReducedMotion && this.reducedMotionMediaQuery.matches
        }
        get className() {
            let t = "lenis";
            return this.options.autoToggle && (t += " lenis-autoToggle"), this.isStopped && (t += " lenis-stopped"), this.isLocked && (t += " lenis-locked"), this.isScrolling && (t += " lenis-scrolling"), "smooth" === this.isScrolling && (t += " lenis-smooth"), t
        }
        updateClassName() {
            this.cleanUpClassName(), this.className.split(" ").forEach(t => {
                this.rootElement.classList.add(t)
            })
        }
        cleanUpClassName() {
            for (let t of Array.from(this.rootElement.classList))("lenis" === t || t.startsWith("lenis-")) && this.rootElement.classList.remove(t)
        }
    };
    t.i(57688);
    var w = t.i(86427);
    let S = (0, w.motionValue)(0),
        b = (0, w.motionValue)(0),
        T = (0, w.motionValue)(1);

    function P(t) {
        S.set(t), b.set(Math.max(-1, Math.min(1, t / 160))), Math.abs(t) > .5 && T.set(t > 0 ? 1 : -1)
    }

    function M(t = "(min-width: 1024px)") {
        let [e, s] = (0, i.useState)(!1);
        return (0, i.useEffect)(() => {
            let e = window.matchMedia(t),
                i = () => s(e.matches),
                n = window.setTimeout(i, 0);
            return e.addEventListener("change", i), () => {
                window.clearTimeout(n), e.removeEventListener("change", i)
            }
        }, [t]), e
    }
    t.s(["publishVelocity", 0, P, "scrollPower", 0, b, "scrollVelocity", 0, S], 82325), t.s(["Counter", 0, function({
        to: t,
        suffix: s = "",
        prefix: n = "",
        decimals: o = 0,
        duration: a = 1.8,
        className: u
    }) {
        let h = (0, i.useRef)(null),
            c = l(),
            d = r(h, {
                once: !0,
                margin: "-20% 0px"
            });
        return (0, i.useEffect)(() => {
            let e = h.current;
            if (!e) return;
            let i = t => e.textContent = `${n}${t.toFixed(o)}${s}`;
            if (c || !d) {
                c && i(t);
                return
            }
            let r = 0,
                l = performance.now(),
                u = e => {
                    let s = Math.min(1, (e - l) / (1e3 * a));
                    i(t * (1 === s ? 1 : 1 - Math.pow(2, -10 * s))), s < 1 && (r = requestAnimationFrame(u))
                };
            r = requestAnimationFrame(u);
            let p = window.setTimeout(() => {
                cancelAnimationFrame(r), i(t)
            }, 1e3 * a + 400);
            return () => {
                cancelAnimationFrame(r), window.clearTimeout(p)
            }
        }, [d, t, s, n, o, a, c]), (0, e.jsx)("span", {
            ref: h,
            className: u,
            children: `${n}${t.toFixed(o)}${s}`
        })
    }, "Marquee", 0, function({
        children: t,
        duration: s = 42,
        reverse: n = !1,
        className: r,
        reactive: o = !0
    }) {
        let a = l(),
            u = (0, i.useRef)(null),
            h = (0, i.useRef)(null);
        return (0, i.useEffect)(() => {
            let t = u.current,
                e = h.current;
            if (!t || !e || a) return;
            let i = e.offsetWidth,
                r = new ResizeObserver(() => {
                    i = e.offsetWidth
                });
            r.observe(e);
            let l = 0,
                c = 1,
                d = 0,
                p = performance.now(),
                m = !1,
                f = () => m = !0,
                g = () => m = !1;
            t.addEventListener("pointerenter", f), t.addEventListener("pointerleave", g);
            let v = n ? -1 : 1,
                y = e => {
                    let n = Math.min(50, e - p) / 1e3;
                    if (p = e, !m && i > 0) {
                        let e = o ? 1 + Math.abs(b.get()) * (1.6 - 1) : 1;
                        c += (e - c) * Math.min(1, 4 * n), l += i / s * c * n * v, l = (l % i + i) % i, t.style.transform = `translate3d(${-l}px, 0, 0)`
                    }
                    d = requestAnimationFrame(y)
                };
            return d = requestAnimationFrame(y), () => {
                cancelAnimationFrame(d), r.disconnect(), t.removeEventListener("pointerenter", f), t.removeEventListener("pointerleave", g)
            }
        }, [a, o, s, n]), (0, e.jsx)("div", {
            className: `overflow-hidden ${r??""}`,
            "aria-hidden": !0,
            children: (0, e.jsxs)("div", {
                ref: u,
                className: "flex w-max will-change-transform",
                children: [(0, e.jsx)("div", {
                    ref: h,
                    className: "flex shrink-0 items-center",
                    children: t
                }), (0, e.jsx)("div", {
                    className: "flex shrink-0 items-center",
                    children: t
                })]
            })
        })
    }, "SmoothScroll", 0, function() {
        let t = l();
        return (0, i.useEffect)(() => {
            if (t || window.matchMedia("(pointer: coarse)").matches) return void P(0);
            let e = new x({
                duration: 1.15,
                easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                touchMultiplier: 1.6
            });
            e.on("scroll", ({
                velocity: t
            }) => {
                P(t)
            });
            let i = 0,
                s = 0,
                n = t => {
                    e.raf(t), (s = (s + 1) % 2) || P(.86 * S.get()), i = requestAnimationFrame(n)
                };
            i = requestAnimationFrame(n);
            let r = t => {
                let i = t.target ? .closest ? .('a[href^="#"]');
                if (!i) return;
                let s = i.getAttribute("href");
                if (!s || "#" === s) return;
                let n = document.querySelector(s);
                n && (t.preventDefault(), e.scrollTo(n, {
                    offset: -20
                }))
            };
            return document.addEventListener("click", r), () => {
                document.removeEventListener("click", r), cancelAnimationFrame(i), e.destroy()
            }
        }, [t]), null
    }, "useIsWide", 0, M], 78303), t.s(["useReduced", 0, function() {
        return M("(prefers-reduced-motion: reduce)")
    }], 10210)
}]);