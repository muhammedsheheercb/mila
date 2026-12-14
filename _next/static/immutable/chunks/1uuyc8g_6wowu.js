(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 99596, e => {
    e.v({
        aura: "dial-module__z7GKtq__aura",
        auraImg: "dial-module__z7GKtq__auraImg",
        blinds: "dial-module__z7GKtq__blinds",
        bob: "dial-module__z7GKtq__bob",
        cloud: "dial-module__z7GKtq__cloud",
        dapple: "dial-module__z7GKtq__dapple",
        dot: "dial-module__z7GKtq__dot",
        dust: "dial-module__z7GKtq__dust",
        "dust-fall": "dial-module__z7GKtq__dust-fall",
        fall: "dial-module__z7GKtq__fall",
        glint: "dial-module__z7GKtq__glint",
        glow: "dial-module__z7GKtq__glow",
        idle: "dial-module__z7GKtq__idle",
        layer: "dial-module__z7GKtq__layer",
        leaf: "dial-module__z7GKtq__leaf",
        "leaf-fall": "dial-module__z7GKtq__leaf-fall",
        lg: "dial-module__z7GKtq__lg",
        mote: "dial-module__z7GKtq__mote",
        paused: "dial-module__z7GKtq__paused",
        ray: "dial-module__z7GKtq__ray",
        "ray-sweep": "dial-module__z7GKtq__ray-sweep",
        rays: "dial-module__z7GKtq__rays",
        rim: "dial-module__z7GKtq__rim",
        rimOn: "dial-module__z7GKtq__rimOn",
        sheen: "dial-module__z7GKtq__sheen",
        sheenOn: "dial-module__z7GKtq__sheenOn",
        spark: "dial-module__z7GKtq__spark",
        steam: "dial-module__z7GKtq__steam",
        sway: "dial-module__z7GKtq__sway",
        twinkle: "dial-module__z7GKtq__twinkle",
        wisp: "dial-module__z7GKtq__wisp"
    })
}, 92224, e => {
    "use strict";
    var t = e.i(43476),
        a = e.i(78303),
        s = e.i(88653),
        r = e.i(32181),
        n = e.i(71645),
        l = e.i(91994),
        i = e.i(95420),
        o = e.i(82325);

    function d({
        drop: e,
        size: a = 1,
        className: s,
        still: n,
        seed: c = 0
    }) {
        let m = (0, l.useSpring)(o.scrollPower, {
                stiffness: 40,
                damping: 6,
                mass: 1.2
            }),
            h = (0, i.useTransform)(m, [-1, 0, 1], [9, 0, -9]),
            x = 56 * a;
        return (0, t.jsxs)(r.motion.div, {
            "aria-hidden": !0,
            className: `pointer-events-none absolute top-0 flex origin-top flex-col items-center will-change-transform ${s??""}`,
            style: n ? void 0 : {
                rotate: h
            },
            children: [(0, t.jsx)("span", {
                className: "block w-px bg-gold/60",
                style: {
                    height: e
                }
            }), (0, t.jsxs)("span", {
                className: "relative block",
                style: {
                    width: x,
                    height: 1.55 * x
                },
                children: [(0, t.jsx)("span", {
                    className: "rm-a absolute left-1/2 top-[60%] block -translate-x-1/2 -translate-y-1/2 rounded-full",
                    style: {
                        width: 5 * x,
                        height: 5 * x,
                        background: "radial-gradient(closest-side, rgb(255 184 92 / 0.42), rgb(255 150 60 / 0.14) 55%, transparent)",
                        animation: n ? void 0 : `rm-flicker ${(3.1+c%5*.37).toFixed(2)}s linear ${(-(.73*c)).toFixed(2)}s infinite`
                    }
                }), (0, t.jsxs)("svg", {
                    viewBox: "0 0 56 87",
                    className: "relative block h-full w-full",
                    children: [(0, t.jsx)("defs", {
                        children: (0, t.jsxs)("radialGradient", {
                            id: "lantern-core",
                            cx: "50%",
                            cy: "58%",
                            r: "60%",
                            children: [(0, t.jsx)("stop", {
                                offset: "0%",
                                stopColor: "#fff2c2"
                            }), (0, t.jsx)("stop", {
                                offset: "45%",
                                stopColor: "#f5a640"
                            }), (0, t.jsx)("stop", {
                                offset: "100%",
                                stopColor: "#8a4a14"
                            })]
                        })
                    }), (0, t.jsx)("rect", {
                        x: "24",
                        y: "0",
                        width: "8",
                        height: "5",
                        rx: "1",
                        fill: "#b98a43"
                    }), (0, t.jsx)("path", {
                        d: "M18 5h20l6 9H12z",
                        fill: "#c79a4b"
                    }), (0, t.jsx)("path", {
                        d: "M12 14h32l8 30-8 30H12L4 44z",
                        fill: "url(#lantern-core)"
                    }), (0, t.jsx)("path", {
                        d: "M12 14 28 44 12 74M44 14 28 44 44 74M4 44h48M20 14l8 30-8 30M36 14l-8 30 8 30",
                        stroke: "#6b4518",
                        strokeWidth: "1.3",
                        fill: "none",
                        opacity: "0.7"
                    }), (0, t.jsx)("path", {
                        d: "M12 74h32l-6 8H18z",
                        fill: "#c79a4b"
                    }), (0, t.jsx)("circle", {
                        cx: "28",
                        cy: "84",
                        r: "2.6",
                        fill: "#c79a4b"
                    })]
                })]
            })]
        })
    }
    var c = e.i(17230),
        m = e.i(93203),
        h = e.i(49142),
        x = e.i(10210);
    let u = [.16, 1, .3, 1],
        p = {
            table: {
                label: "Table",
                orbit: "25deg 64deg 122%"
            },
            above: {
                label: "Above",
                orbit: "0deg 0deg 118%"
            },
            close: {
                label: "Close",
                orbit: "35deg 52deg 78%"
            }
        },
        f = e => String(e).padStart(2, "0");

    function g({
        data: e
    }) {
        let [a, s] = (0, n.useState)(0);
        return e.ar.length ? (0, t.jsx)(b, {
            dishes: e.ar,
            index: a,
            setIndex: s
        }) : null
    }

    function b({
        dishes: e,
        index: a,
        setIndex: l
    }) {
        let i, o = (0, x.useReduced)(),
            d = e[a],
            g = (i = d.section, h.SIGNS.find(e => e.sections.test(i)) ? ? null),
            y = (0, n.useRef)(null),
            k = (0, n.useRef)(null),
            [$, M] = (0, n.useState)(!1),
            [T, z] = (0, n.useState)(!1),
            [S, O] = (0, n.useState)(0),
            [F, W] = (0, n.useState)("table"),
            [C, L] = (0, n.useState)(!1),
            K = (0, n.useRef)(null),
            P = (0, n.useCallback)(t => l((t + e.length) % e.length), [e.length, l]);
        (0, n.useEffect)(() => {
            let e = y.current;
            if (!e) return;
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && ((0, c.loadModelViewer)(), M(!0))
            }, {
                rootMargin: "60% 0px"
            });
            return t.observe(e), () => t.disconnect()
        }, []), (0, n.useEffect)(() => {
            let e = window.setTimeout(() => {
                z(!1), O(0), W("table")
            }, 0);
            return () => window.clearTimeout(e)
        }, [a]), (0, n.useEffect)(() => {
            let e = k.current ? .querySelector(`model-viewer[data-dish="${d.id}"]`);
            if (!e) return;
            e.loaded && z(!0);
            let t = () => z(!0),
                a = e => O(e.detail.totalProgress),
                s = e => "user-interaction" === e.detail.source && L(!0);
            return e.addEventListener("load", t), e.addEventListener("progress", a), e.addEventListener("camera-change", s), () => {
                e.removeEventListener("load", t), e.removeEventListener("progress", a), e.removeEventListener("camera-change", s)
            }
        }, [$, d.id]);
        let q = $ ? (0, n.createElement)("model-viewer", {
            "data-dish": d.id,
            src: d.model.glb,
            alt: `A 3D scan of ${d.name}. Drag to turn it.`,
            "camera-controls": !0,
            "camera-orbit": p[F].orbit,
            "min-camera-orbit": "auto 0deg 60%",
            "max-camera-orbit": "auto 82deg 150%",
            "field-of-view": "24deg",
            "interpolation-decay": "120",
            "auto-rotate": !o && "above" !== F || void 0,
            "auto-rotate-delay": "3000",
            "rotation-per-second": "12deg",
            "interaction-prompt": "none",
            "shadow-intensity": "1.6",
            "shadow-softness": "0.55",
            exposure: "1.12",
            "tone-mapping": "aces",
            "environment-image": "neutral",
            "touch-action": "pan-y",
            loading: "eager",
            style: {
                width: "100%",
                height: "100%",
                background: "transparent",
                "--poster-color": "transparent"
            }
        }) : null;
        return (0, t.jsxs)("section", {
            ref: y,
            id: "in-3d",
            "aria-label": "Mila's dishes in 3D",
            className: "relative overflow-clip bg-[#0b0908] text-cream",
            children: [(0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "grain pointer-events-none absolute inset-0"
            }), (0, t.jsxs)("div", {
                className: "relative mx-auto max-w-[1440px] px-3 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36",
                children: [(0, t.jsxs)("header", {
                    className: "flex flex-col gap-6 px-1 lg:flex-row lg:items-end lg:justify-between",
                    children: [(0, t.jsxs)("div", {
                        children: [(0, t.jsxs)("p", {
                            className: "mb-5 flex items-center gap-3 text-[0.8rem] font-bold uppercase tracking-[0.32em] text-gold-hi [font-stretch:120%]",
                            children: [(0, t.jsx)("span", {
                                className: "h-px w-8 bg-gold-hi/60"
                            }), "Mila in 3D · ", e.length, " ", 1 === e.length ? "dish" : "dishes"]
                        }), (0, t.jsxs)("h2", {
                            className: "font-display text-[clamp(2.8rem,7vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.03em] [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                            children: ["Turn the ", (0, t.jsx)("span", {
                                className: "foil italic",
                                children: "plate."
                            })]
                        })]
                    }), (0, t.jsx)("p", {
                        className: "max-w-md text-[1.05rem] leading-relaxed text-cream/70 lg:pb-3 lg:text-right",
                        children: "Every dish Mila has scanned, true to life. Turn it, look from above, or lean in close, then swipe to the next."
                    })]
                }), (0, t.jsxs)("div", {
                    tabIndex: 0,
                    onKeyDown: e => {
                        "ArrowRight" === e.key && P(a + 1), "ArrowLeft" === e.key && P(a - 1)
                    },
                    "aria-roledescription": "carousel",
                    "aria-label": "3D dishes. Use the arrow keys to change dish.",
                    className: "relative mt-10 h-[min(78svh,52rem)] min-h-[34rem] overflow-hidden rounded-[2rem] outline-none ring-1 ring-white/10 focus-visible:ring-2 focus-visible:ring-gold-hi/60 sm:mt-14 sm:rounded-[2.6rem]",
                    children: [(0, t.jsx)(w, {}), (0, t.jsxs)("div", {
                        ref: k,
                        onPointerDownCapture: e => K.current = {
                            x: e.clientX,
                            y: e.clientY,
                            t: performance.now()
                        },
                        onPointerUpCapture: e => {
                            let t = K.current;
                            if (K.current = null, !t) return;
                            let s = e.clientX - t.x,
                                r = e.clientY - t.y;
                            Math.abs(s) > 60 && Math.abs(s) > 1.5 * Math.abs(r) && performance.now() - t.t < 450 && P(a + (s < 0 ? 1 : -1))
                        },
                        className: "absolute inset-x-0 bottom-[2%] top-[24%] sm:bottom-[1%] sm:top-[24%]",
                        "data-lenis-prevent": !0,
                        "data-cursor": "view",
                        children: [(0, t.jsx)(_, {}), (0, t.jsx)(s.AnimatePresence, {
                            initial: !1,
                            mode: "popLayout",
                            children: (0, t.jsxs)(r.motion.div, {
                                className: "absolute inset-0",
                                initial: o ? {
                                    opacity: 0
                                } : {
                                    opacity: 0,
                                    y: -40,
                                    scale: .94
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0,
                                    scale: 1
                                },
                                exit: {
                                    opacity: 0,
                                    y: 30,
                                    scale: .96,
                                    transition: {
                                        duration: .35
                                    }
                                },
                                transition: {
                                    type: "spring",
                                    stiffness: 120,
                                    damping: 18
                                },
                                children: [(0, t.jsxs)(r.motion.div, {
                                    className: "absolute left-1/2 top-[58%] aspect-square w-[min(52%,17rem)] -translate-x-1/2 -translate-y-1/2 [perspective:900px] sm:top-[54%] sm:w-[min(34%,17rem)]",
                                    animate: {
                                        opacity: +!T
                                    },
                                    transition: {
                                        duration: .6
                                    },
                                    children: [(0, t.jsx)("span", {
                                        className: "absolute inset-[8%] translate-y-[12%] rounded-full bg-black/70 blur-xl [transform:rotateX(58deg)]"
                                    }), (0, t.jsx)("span", {
                                        className: "absolute inset-0 overflow-hidden rounded-full bg-cream p-[4%] shadow-[0_1.4rem_2rem_-1rem_rgb(0_0_0/0.8)] [transform:rotateX(52deg)]",
                                        children: (0, t.jsx)("span", {
                                            className: "relative block h-full w-full overflow-hidden rounded-full",
                                            children: (0, t.jsx)(m.DishPhoto, {
                                                photo: d.photo,
                                                name: d.name,
                                                round: !0,
                                                sizes: "(min-width: 640px) 272px, 52vw"
                                            })
                                        })
                                    })]
                                }), (0, t.jsx)(r.motion.div, {
                                    className: "absolute inset-0",
                                    animate: {
                                        opacity: +!!T
                                    },
                                    transition: {
                                        duration: .8
                                    },
                                    children: q
                                })]
                            }, d.id)
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4 sm:p-7",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-baseline gap-2",
                            children: [(0, t.jsx)(s.AnimatePresence, {
                                mode: "popLayout",
                                initial: !1,
                                children: (0, t.jsx)(r.motion.span, {
                                    initial: {
                                        y: "60%",
                                        opacity: 0
                                    },
                                    animate: {
                                        y: 0,
                                        opacity: 1
                                    },
                                    exit: {
                                        y: "-60%",
                                        opacity: 0
                                    },
                                    transition: {
                                        duration: .45,
                                        ease: u
                                    },
                                    className: "font-display text-[clamp(2.4rem,5vw,4rem)] leading-none tabular-nums text-transparent [-webkit-text-stroke:1.2px_var(--color-gold-hi)] [font-variation-settings:'SOFT'_80,'opsz'_144]",
                                    children: f(a + 1)
                                }, a)
                            }), (0, t.jsxs)("span", {
                                className: "text-[0.8rem] font-bold tracking-[0.2em] text-cream/50",
                                children: ["/ ", f(e.length)]
                            })]
                        }), (0, t.jsx)("div", {
                            role: "radiogroup",
                            "aria-label": "Camera",
                            className: "pointer-events-auto flex rounded-full bg-black/45 p-1 ring-1 ring-white/10 backdrop-blur-md",
                            children: Object.keys(p).map(e => (0, t.jsxs)("button", {
                                type: "button",
                                role: "radio",
                                "aria-checked": F === e,
                                onClick: () => W(e),
                                className: `relative min-h-10 rounded-full px-3.5 text-[0.72rem] font-bold uppercase tracking-[0.16em] transition-colors [font-stretch:115%] sm:px-4 ${F===e?"text-ink":"text-cream/75 hover:text-cream"}`,
                                children: [F === e && (0, t.jsx)(r.motion.span, {
                                    layoutId: "cam",
                                    className: "absolute inset-0 rounded-full bg-gold-hi",
                                    transition: {
                                        type: "spring",
                                        stiffness: 420,
                                        damping: 34
                                    }
                                }), (0, t.jsx)("span", {
                                    className: "relative",
                                    children: p[e].label
                                })]
                            }, e))
                        })]
                    }), (0, t.jsx)(s.AnimatePresence, {
                        children: T && !C && !o && (0, t.jsxs)(r.motion.div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            className: "pointer-events-none absolute left-1/2 top-[25%] flex -translate-x-1/2 flex-col items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.24em] text-cream/80 [font-stretch:115%]",
                            children: [(0, t.jsx)(r.motion.svg, {
                                viewBox: "0 0 48 24",
                                className: "h-6 w-12 text-gold-hi",
                                animate: {
                                    x: [-10, 10, -10]
                                },
                                transition: {
                                    duration: 2.4,
                                    repeat: 1 / 0,
                                    ease: "easeInOut"
                                },
                                "aria-hidden": !0,
                                children: (0, t.jsx)("path", {
                                    d: "M6 12h36M6 12l6-6M6 12l6 6M42 12l-6-6M42 12l-6 6",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })
                            }), "Drag to turn · swipe for the next"]
                        })
                    }), !T && $ && (0, t.jsx)("div", {
                        className: "pointer-events-none absolute inset-x-0 top-[34%] flex justify-center sm:top-[30%]",
                        children: (0, t.jsxs)("span", {
                            role: "status",
                            className: "rounded-full bg-black/60 px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-gold-hi [font-stretch:115%]",
                            children: ["Setting the table · ", Math.round(100 * S), "%"]
                        })
                    }), (0, t.jsx)("div", {
                        className: "pointer-events-none absolute inset-x-0 bottom-0 hidden items-end justify-between gap-3 p-7 sm:flex",
                        children: (0, t.jsx)(v, {
                            dish: d,
                            sign: g
                        })
                    })]
                }), (0, t.jsx)(j, {
                    count: e.length,
                    index: a,
                    onPick: P,
                    onPrev: () => P(a - 1),
                    onNext: () => P(a + 1)
                }), (0, t.jsx)("div", {
                    className: "mt-4 sm:hidden",
                    children: (0, t.jsx)(v, {
                        dish: d,
                        sign: g
                    })
                }), (0, t.jsx)(N, {
                    dishes: e,
                    index: a,
                    onPick: P
                })]
            })]
        })
    }

    function v({
        dish: e,
        sign: a
    }) {
        return (0, t.jsx)(s.AnimatePresence, {
            mode: "wait",
            initial: !1,
            children: (0, t.jsxs)(r.motion.div, {
                initial: {
                    opacity: 0,
                    y: 16
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                exit: {
                    opacity: 0,
                    y: 10
                },
                transition: {
                    duration: .45,
                    ease: u
                },
                className: "pointer-events-auto max-w-[26rem] rounded-[1.4rem] bg-black/50 p-4 ring-1 ring-white/10 backdrop-blur-md sm:p-5",
                children: [(0, t.jsxs)("div", {
                    className: "flex flex-wrap items-center gap-2",
                    children: [a && (0, t.jsx)("span", {
                        className: "sign px-2.5 py-1 text-[0.66rem]",
                        style: {
                            "--sign": a.tone
                        },
                        children: a.word.toLowerCase() === e.section.toLowerCase() ? a.word : `${a.word} \xb7 ${e.section}`
                    }), e.price && (0, t.jsx)("span", {
                        className: "font-display text-[1.2rem] text-gold-hi [font-variation-settings:'SOFT'_80,'opsz'_36]",
                        children: e.price
                    })]
                }), (0, t.jsx)("h3", {
                    className: "mt-2.5 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-[1.05] tracking-[-0.01em] [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                    children: e.name
                }), e.description && (0, t.jsx)("p", {
                    className: "mt-2 line-clamp-3 text-[0.92rem] leading-relaxed text-cream/70",
                    children: e.description
                })]
            }, e.id)
        })
    }

    function j({
        count: e,
        index: a,
        onPick: s,
        onPrev: r,
        onNext: n
    }) {
        return (0, t.jsxs)("div", {
            className: "mt-6 flex items-center justify-center gap-4 sm:mt-8 sm:gap-6",
            children: [(0, t.jsx)("button", {
                type: "button",
                onClick: r,
                "aria-label": "Previous dish",
                className: y,
                children: "←"
            }), e > 12 ? (0, t.jsxs)("p", {
                "aria-live": "polite",
                className: "min-w-20 text-center text-[0.85rem] font-bold tracking-[0.2em] tabular-nums text-cream/75",
                children: [String(a + 1).padStart(2, "0"), " / ", String(e).padStart(2, "0")]
            }) : (0, t.jsx)("div", {
                role: "tablist",
                "aria-label": "3D dishes",
                className: "flex items-center gap-1.5",
                children: Array.from({
                    length: e
                }, (r, n) => (0, t.jsx)("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": n === a,
                    "aria-label": `Dish ${n+1} of ${e}`,
                    onClick: () => s(n),
                    className: "grid h-11 place-items-center px-0.5",
                    children: (0, t.jsx)("span", {
                        className: `block h-1.5 rounded-full transition-all duration-500 ease-out-expo ${n===a?"w-8 bg-gold-hi":"w-1.5 bg-cream/30 hover:bg-cream/60"}`
                    })
                }, n))
            }), (0, t.jsx)("button", {
                type: "button",
                onClick: n,
                "aria-label": "Next dish",
                className: y,
                children: "→"
            })]
        })
    }
    let y = "grid size-12 place-items-center rounded-full bg-black/45 text-xl ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-gold-hi hover:text-ink";

    function w() {
        return (0, t.jsxs)("div", {
            "aria-hidden": !0,
            className: "absolute inset-0",
            children: [(0, t.jsx)("div", {
                className: "absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_30%,#2a1f17,#120e0c_60%,#070605)]"
            }), (0, t.jsx)("div", {
                className: "absolute left-1/2 top-[6%] h-[80%] w-[70%] -translate-x-1/2 bg-[radial-gradient(50%_60%_at_50%_0%,rgb(255_196_120/0.2),transparent_75%)] [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)]"
            }), (0, t.jsx)("div", {
                className: "absolute left-1/2 top-0",
                children: (0, t.jsx)(d, {
                    drop: 46,
                    size: .9,
                    className: "-translate-x-1/2",
                    seed: 3
                })
            }), (0, t.jsx)("div", {
                className: "absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgb(0_0_0/0.65))]"
            })]
        })
    }

    function _() {
        return (0, t.jsxs)("div", {
            "aria-hidden": !0,
            className: "pointer-events-none absolute left-1/2 top-[64%] aspect-[2.1/1] w-[min(124%,64rem)] -translate-x-1/2 -translate-y-1/2 sm:top-[58%] sm:aspect-[2.7/1] sm:w-[min(118%,64rem)]",
            children: [(0, t.jsx)("div", {
                className: "absolute inset-x-[-4%] bottom-[-18%] top-[20%] rounded-[50%] bg-[#060504] blur-2xl"
            }), (0, t.jsx)("div", {
                className: "absolute inset-0 translate-y-[5%] rounded-[50%] bg-[#0d0b0a] shadow-[0_1px_0_rgb(199_154_75/0.5)]"
            }), (0, t.jsxs)("div", {
                className: "absolute inset-0 rounded-[50%] bg-[radial-gradient(50%_55%_at_50%_45%,#3b3430,#221e1b_55%,#141210_80%)] shadow-[inset_0_2px_0_rgb(255_220_170/0.18),inset_0_-24px_60px_rgb(0_0_0/0.6)]",
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-0 rounded-[50%] bg-[repeating-linear-gradient(118deg,transparent_0_46px,rgb(255_255_255/0.14)_47px,transparent_49px_140px),repeating-linear-gradient(64deg,transparent_0_90px,rgb(255_255_255/0.08)_91px,transparent_93px_210px)] opacity-[0.22] mix-blend-screen"
                }), (0, t.jsx)("div", {
                    className: "absolute inset-0 rounded-[50%] bg-[radial-gradient(38%_50%_at_50%_50%,rgb(255_210_140/0.36),rgb(255_180_100/0.08)_60%,transparent_75%)]"
                }), (0, t.jsx)("div", {
                    className: "absolute inset-0 rounded-[50%] ring-1 ring-gold/45"
                })]
            })]
        })
    }

    function N({
        dishes: e,
        index: a,
        onPick: s
    }) {
        let r = (0, n.useRef)(null),
            l = (0, n.useRef)(null),
            [i, o] = (0, n.useState)(!1),
            d = (0, n.useRef)(!0);
        (0, n.useEffect)(() => {
            if (d.current) {
                d.current = !1;
                return
            }
            let e = r.current,
                t = e ? .children[a];
            e && t && e.scrollTo({
                left: t.offsetLeft - (e.clientWidth - t.clientWidth) / 2,
                behavior: "smooth"
            })
        }, [a]);
        let c = () => {
            o(!1), window.setTimeout(() => l.current = null, 0)
        };
        return (0, t.jsxs)("div", {
            className: "relative mt-10 sm:mt-14",
            children: [(0, t.jsxs)("div", {
                className: "mb-4 flex items-center justify-between gap-4 px-1",
                children: [(0, t.jsx)("p", {
                    className: "text-[0.8rem] font-bold uppercase tracking-[0.3em] text-cream/70 [font-stretch:120%]",
                    children: "All dishes in 3D"
                }), (0, t.jsx)("p", {
                    className: "text-[0.8rem] text-cream/50",
                    children: "Swipe or drag"
                })]
            }), (0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "pointer-events-none absolute inset-y-10 left-0 z-10 w-10 bg-gradient-to-r from-[#0b0908] to-transparent sm:w-16"
            }), (0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "pointer-events-none absolute inset-y-10 right-0 z-10 w-10 bg-gradient-to-l from-[#0b0908] to-transparent sm:w-16"
            }), (0, t.jsx)("ul", {
                ref: r,
                onPointerDown: e => {
                    "mouse" === e.pointerType && r.current && (l.current = {
                        x: e.clientX,
                        left: r.current.scrollLeft,
                        moved: !1
                    }, o(!0))
                },
                onPointerMove: e => {
                    let t = l.current;
                    if (!t || !r.current) return;
                    let a = e.clientX - t.x;
                    Math.abs(a) > 4 && (t.moved = !0), r.current.scrollLeft = t.left - a
                },
                onPointerUp: c,
                onPointerLeave: c,
                "data-lenis-prevent": !0,
                className: `-mx-3 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1rem,calc(50%-4.5rem))] pb-4 pt-3 [scrollbar-width:none] sm:-mx-8 sm:gap-7 [&::-webkit-scrollbar]:hidden ${i?"cursor-grabbing select-none":"cursor-grab"}`,
                children: e.map((e, r) => {
                    let n = r === a;
                    return (0, t.jsx)("li", {
                        className: "shrink-0 snap-center",
                        children: (0, t.jsxs)("button", {
                            type: "button",
                            onClick: () => !l.current ? .moved && s(r),
                            "aria-label": `${e.name}${n?", showing":""}`,
                            "aria-current": n,
                            className: "group flex w-[8.5rem] flex-col items-center gap-3 sm:w-[9.5rem]",
                            children: [(0, t.jsxs)("span", {
                                className: `relative block size-28 rounded-full transition-transform duration-500 ease-out-expo sm:size-32 ${n?"-translate-y-2 scale-105":"group-hover:-translate-y-1"}`,
                                children: [(0, t.jsx)("span", {
                                    "aria-hidden": !0,
                                    className: `absolute -inset-1.5 rounded-full border-2 transition-colors duration-500 ${n?"border-gold-hi shadow-[0_0_30px_-4px_rgb(236_200_119/0.6)]":"border-cream/15 group-hover:border-cream/40"}`
                                }), (0, t.jsx)("span", {
                                    className: "absolute inset-0 overflow-hidden rounded-full shadow-[0_1rem_1.6rem_-0.8rem_rgb(0_0_0/0.9)]",
                                    children: (0, t.jsx)(m.DishPhoto, {
                                        photo: e.photo,
                                        name: e.name,
                                        round: !0,
                                        sizes: "128px"
                                    })
                                }), (0, t.jsx)("span", {
                                    className: "absolute -right-1 -top-1 rounded-full bg-ink px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-gold-hi ring-1 ring-gold/50",
                                    children: "3D"
                                })]
                            }), (0, t.jsx)("span", {
                                className: `line-clamp-2 text-center font-display text-[0.98rem] leading-tight transition-colors [font-variation-settings:'SOFT'_80,'opsz'_36] ${n?"text-cream":"text-cream/60 group-hover:text-cream/85"}`,
                                children: e.name
                            })]
                        })
                    }, e.id)
                })
            })]
        })
    }
    var k = e.i(22016);
    let $ = .07 + .8,
        M = e => .07 + .2 * e + .2,
        T = Math.round(420 * .895),
        z = T + 100,
        S = e => (e - .10500000000000001) / .895;

    function O(e, t, a) {
        let s = [],
            r = [];
        return t.forEach((e, t) => {
            let n = Math.min(1, Math.max(0, e));
            s.length && n <= s[s.length - 1] && (n = s[s.length - 1] + 1e-4), n > 1 || (s.push(n), r.push(a[t]))
        }), s[0] > 0 && (s.unshift(0), r.unshift(r[0])), s[s.length - 1] < 1 && (s.push(1), r.push(r[r.length - 1])), (0, i.useTransform)(e, s, r)
    }
    let F = ["radial-gradient(90% 70% at 12% 0%, rgb(255 236 214 / 0.34), transparent 62%)", "radial-gradient(85% 60% at 50% -12%, rgb(255 250 236 / 0.32), transparent 66%)", "radial-gradient(90% 75% at 104% 18%, rgb(255 206 140 / 0.3), transparent 62%)", "radial-gradient(110% 62% at 50% 112%, rgb(236 200 119 / 0.42), transparent 62%), linear-gradient(to bottom, rgb(13 14 12 / 0.38), transparent 55%)"],
        W = e => `day-${e}`;

    function C({
        data: e,
        chapters: a
    }) {
        return (0, t.jsxs)("section", {
            id: "day",
            "data-dial": !0,
            "aria-label": "The day at Mila",
            className: "bg-paper",
            children: [a.map((a, s) => (0, t.jsx)("article", {
                id: W(a.key),
                className: "px-4 py-16 text-cream sm:px-8 lg:py-24",
                style: {
                    background: `${F[s]}, color-mix(in oklab, ${a.tone} 80%, black)`
                },
                children: (0, t.jsxs)("div", {
                    className: "mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-2 lg:items-center",
                    children: [(0, t.jsxs)("div", {
                        children: [(0, t.jsxs)("p", {
                            className: "mb-4 text-[0.75rem] font-bold uppercase tracking-[0.3em] text-cream/85",
                            children: [String(s + 1).padStart(2, "0"), " · ", a.moment]
                        }), (0, t.jsx)("h3", {
                            className: "sign px-[0.38em] py-[0.22em] text-[clamp(2.3rem,8vw,5.4rem)]",
                            style: {
                                "--sign": a.tone
                            },
                            children: a.word
                        }), (0, t.jsx)("p", {
                            className: "mt-6 max-w-xl font-display text-[1.15rem] leading-snug lg:text-[1.4rem]",
                            children: a.line
                        }), e.ok && a.count > 0 ? (0, t.jsxs)("p", {
                            className: "mt-4 text-[0.8rem] font-bold uppercase tracking-[0.22em] text-cream/85",
                            children: [a.count, " ", 1 === a.count ? "dish" : "dishes", a.from && (0, t.jsxs)("span", {
                                className: "text-gold-hi",
                                children: [" · from ", a.from]
                            }), " · ", (0, t.jsx)(k.default, {
                                href: `/menu#${a.key}`,
                                className: "inline-flex min-h-11 items-center underline underline-offset-4",
                                children: "See them all"
                            })]
                        }) : (0, t.jsx)("p", {
                            className: "mt-4 text-[0.8rem] font-bold uppercase tracking-[0.22em] text-cream/75",
                            children: e.ok ? "Coming to the menu soon" : "The menu is taking a breather. Ask us in the café."
                        })]
                    }), a.featured.length > 0 && (0, t.jsx)("ul", {
                        className: "flex flex-wrap gap-5",
                        children: a.featured.slice(0, 3).map(e => (0, t.jsxs)("li", {
                            className: "w-[calc(50%-0.7rem)] sm:w-44",
                            children: [(0, t.jsx)("span", {
                                className: "relative block aspect-square rounded-full bg-cream p-[4%] shadow-[0_1.4rem_2rem_-1rem_rgb(0_0_0/0.55)]",
                                children: (0, t.jsx)("span", {
                                    className: "relative block h-full w-full rounded-full",
                                    children: (0, t.jsx)(m.DishPhoto, {
                                        photo: e.photo,
                                        name: e.name,
                                        round: !0,
                                        sizes: "(min-width: 640px) 176px, 45vw",
                                        tone: a.tone,
                                        model: e.model
                                    })
                                })
                            }), (0, t.jsxs)("span", {
                                className: "mt-3 block text-center text-[0.85rem] leading-tight",
                                children: [e.name, e.price && (0, t.jsx)("span", {
                                    className: "block font-bold text-gold-hi",
                                    children: e.price
                                })]
                            })]
                        }, e.id))
                    })]
                })
            }, a.key)), (0, t.jsxs)("div", {
                className: "bg-ink px-4 py-16 text-center text-cream",
                children: [(0, t.jsx)("p", {
                    className: "mx-auto max-w-md text-cream/85",
                    children: e.ok && e.counts.dishes > 0 ? `${e.counts.dishes} dishes and drinks, straight from our kitchen's live menu.` : "Our live menu is resting for a moment. It will be back shortly."
                }), (0, t.jsx)(k.default, {
                    href: "/menu",
                    className: "sign mt-6 min-h-12 px-6",
                    style: {
                        "--sign": "var(--color-coral)"
                    },
                    children: "See the full menu"
                })]
            })]
        })
    }
    var L = e.i(87652),
        K = e.i(35382);

    function P(e, t, a) {
        (0, n.useInsertionEffect)(() => e.on(t, a), [e, t, a])
    }
    var q = e.i(10542),
        G = e.i(57688),
        I = e.i(99596);

    function A({
        p: e,
        i: a,
        chapter: s,
        playing: n,
        near: l,
        px: o,
        py: d
    }) {
        let c = .07 + .2 * a,
            m = 3 === a ? $ : M(a),
            h = O(e, [c - .035, m + .035], ["6%", "-6%"]),
            x = O(e, [c - .035, m + .035], [1.12, 1]),
            u = (0, i.useTransform)(o, e => -26 * e),
            p = (0, i.useTransform)(d, e => -18 * e),
            f = s.featured.find(e => e.photo);
        return (0, t.jsxs)("div", {
            "aria-hidden": !0,
            className: `${I.default.layer} ${n?"":I.default.paused} ${l?"":"hidden"}`,
            children: [f ? .photo && (0, t.jsx)(r.motion.div, {
                className: "absolute inset-0 will-change-transform",
                style: {
                    x: u,
                    y: p
                },
                children: (0, t.jsx)(r.motion.div, {
                    className: "absolute inset-0 will-change-transform",
                    style: {
                        y: h,
                        scale: x
                    },
                    children: (0, t.jsx)(R, {
                        photo: f.photo
                    })
                })
            }), "breakfast" === s.key && (0, t.jsx)(H, {}), "brunch" === s.key && (0, t.jsx)(ee, {}), "coffee" === s.key && (0, t.jsx)(es, {}), "dessert" === s.key && (0, t.jsx)(ei, {})]
        })
    }

    function R({
        photo: e
    }) {
        let [a, s] = (0, n.useState)(!1);
        return a ? null : (0, t.jsx)("div", {
            className: I.default.aura,
            children: (0, t.jsx)("div", {
                className: I.default.auraImg,
                children: (0, t.jsx)(G.default, {
                    src: e,
                    alt: "",
                    fill: !0,
                    sizes: "(min-width: 1024px) 22vw, 40vw",
                    className: "object-cover",
                    onError: () => s(!0)
                })
            })
        })
    }
    let D = (e, t = 2) => Number(e.toFixed(t));

    function B(e, t, a) {
        let s, r = (s = e >>> 0, () => (s = Math.imul(s, 1664525) + 0x3c6ef35f >>> 0) / 0x100000000);
        return Array.from({
            length: t
        }, (e, t) => a(r, t))
    }
    let E = (e, t) => e >= t ? I.default.lg : "",
        V = B(11, 6, (e, t) => ({
            "--a": `${D(10+9*t+5*e(),1)}deg`,
            "--w": `${D(4+9*e(),1)}vmax`,
            "--o": `${D(.2+.16*e())}`,
            "--d": `${D(9+7*e(),1)}s`,
            "--dl": `${D(-(12*e()),1)}s`
        })),
        X = B(23, 22, e => ({
            "--x": `${D(38+60*e(),1)}%`,
            "--y": `${D(18+78*e(),1)}%`,
            "--s": `${D(9+16*e(),1)}px`,
            "--dx": `${D(-4+12*e(),1)}vw`,
            "--d": `${D(9+9*e(),1)}s`,
            "--dl": `${D(-(18*e()),1)}s`
        }));

    function H() {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("div", {
                className: I.default.rays,
                children: V.map((e, a) => (0, t.jsx)("span", {
                    className: `${I.default.ray} ${E(a,4)}`,
                    style: e
                }, a))
            }), X.map((e, a) => (0, t.jsx)("span", {
                className: `${I.default.mote} ${E(a,10)}`,
                style: e
            }, a))]
        })
    }
    let U = "M12 1.5C18.6 5 21.4 12.4 12.6 22.5 3.4 13 5.6 5.2 12 1.5Z",
        Z = B(37, 7, e => ({
            "--x": `${D(-10+90*e(),1)}%`,
            "--y": `${D(-8+88*e(),1)}%`,
            "--s": `${D(16+20*e(),1)}vmax`,
            "--dx": `${D(-5+10*e(),1)}vw`,
            "--dy": `${D(-3+6*e(),1)}vh`,
            "--d": `${D(11+9*e(),1)}s`,
            "--dl": `${D(-(20*e()),1)}s`
        })),
        Y = B(41, 13, (e, t) => {
            let a = t % 3 == 2;
            return {
                "--x": a ? `${D(84+14*e(),1)}%` : `${D(-6+104*e(),1)}%`,
                "--y": a ? `${D(10+60*e(),1)}%` : `${D(-7+12*e(),1)}%`,
                "--s": `${D(6+9*e(),1)}vmax`,
                "--r": `${D(100+160*e(),0)}deg`,
                "--d": `${D(5+4*e(),1)}s`,
                "--dl": `${D(-(8*e()),1)}s`
            }
        }),
        Q = B(53, 3, e => ({
            "--x": `${D(8+70*e(),1)}%`,
            "--s": `${D(2.4+2*e(),1)}vmax`,
            "--d": `${D(17+9*e(),1)}s`,
            "--dl": `${D(-(26*e()),1)}s`
        }));

    function J() {
        return (0, t.jsx)("svg", {
            viewBox: "0 0 24 24",
            className: "h-full w-full overflow-visible",
            fill: "currentColor",
            children: (0, t.jsx)("path", {
                d: U,
                filter: "url(#dial-leaf-soft)"
            })
        })
    }

    function ee() {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("svg", {
                width: "0",
                height: "0",
                className: "absolute",
                children: (0, t.jsx)("filter", {
                    id: "dial-leaf-soft",
                    x: "-30%",
                    y: "-30%",
                    width: "160%",
                    height: "160%",
                    children: (0, t.jsx)("feGaussianBlur", {
                        stdDeviation: "0.7"
                    })
                })
            }), Z.map((e, a) => (0, t.jsx)("span", {
                className: `${I.default.dapple} ${E(a,4)}`,
                style: e
            }, a)), Y.map((e, a) => (0, t.jsx)("span", {
                className: `${I.default.leaf} ${E(a,8)}`,
                style: e,
                children: (0, t.jsx)(J, {})
            }, a)), Q.map((e, a) => (0, t.jsx)("span", {
                className: `${I.default.fall} ${E(a,1)}`,
                style: e,
                children: (0, t.jsxs)("svg", {
                    viewBox: "0 0 24 24",
                    className: "h-full w-full overflow-visible",
                    fill: "currentColor",
                    children: [(0, t.jsx)("path", {
                        d: U
                    }), (0, t.jsx)("path", {
                        d: "M12.2 3.5 12.5 21",
                        stroke: "rgb(255 255 255 / 0.12)",
                        strokeWidth: "0.6",
                        fill: "none"
                    })]
                })
            }, a))]
        })
    }
    let et = B(67, 5, e => ({
            "--x": `${D(-10+20*e(),1)}vmax`,
            "--s": `${D(10+12*e(),1)}vmax`,
            "--dx": `${D(-8+16*e(),1)}vw`,
            "--d": `${D(9+6*e(),1)}s`,
            "--dl": `${D(-(14*e()),1)}s`
        })),
        ea = B(71, 7, e => ({
            "--x": `${D(6+88*e(),1)}%`,
            "--y": `${D(8+80*e(),1)}%`,
            "--s": `${D(14+22*e(),0)}px`,
            "--d": `${D(4+4*e(),1)}s`,
            "--dl": `${D(-(8*e()),1)}s`
        }));

    function es() {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("div", {
                className: I.default.blinds
            }), et.map((e, a) => (0, t.jsx)("span", {
                className: `${I.default.cloud} ${E(a,3)}`,
                style: e
            }, a)), ea.map((e, a) => (0, t.jsx)("span", {
                className: `${I.default.glint} ${E(a,3)}`,
                style: e
            }, a))]
        })
    }
    let er = [{
        d: "M20 100 C 4 80, 34 66, 18 48 S 30 18, 16 0",
        x: "8%",
        dur: "3.8s",
        dl: "-0.4s"
    }, {
        d: "M18 100 C 34 82, 6 64, 22 44 S 8 16, 22 0",
        x: "34%",
        dur: "4.4s",
        dl: "-2.1s"
    }, {
        d: "M20 100 C 6 84, 30 62, 16 46 S 28 20, 18 0",
        x: "60%",
        dur: "4s",
        dl: "-1.2s"
    }];

    function en() {
        return (0, t.jsx)("span", {
            "aria-hidden": !0,
            className: I.default.steam,
            children: er.map((e, a) => (0, t.jsx)("svg", {
                viewBox: "0 0 40 100",
                preserveAspectRatio: "none",
                className: I.default.wisp,
                style: {
                    "--x": e.x,
                    "--d": e.dur,
                    "--dl": e.dl
                },
                children: (0, t.jsx)("path", {
                    d: e.d,
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "5",
                    strokeLinecap: "round"
                })
            }, a))
        })
    }
    let el = B(89, 36, (e, t) => ({
        "--x": `${D(100*e(),1)}%`,
        "--s": `${D(t%3==0?14+16*e():6+6*e(),1)}px`,
        "--dx": `${D(-4+8*e(),1)}vw`,
        "--d": `${D(13+12*e(),1)}s`,
        "--dl": `${D(-(25*e()),1)}s`,
        "--t": `${D(.9+1.6*e(),2)}s`
    }));

    function ei() {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("div", {
                className: I.default.glow
            }), el.map((e, a) => (0, t.jsx)("span", {
                className: `${I.default.dust} ${E(a,16)}`,
                style: e,
                children: (0, t.jsx)("span", {
                    className: `${I.default.spark} ${a%3==0?"":I.default.dot}`
                })
            }, a))]
        })
    }
    let eo = "-115 -115 230 230",
        ed = ["var(--color-bottle)", "var(--color-terracotta)", "#fff", "var(--color-leaf)", "var(--color-terracotta)", "#fff"],
        ec = e => (e - 90) * Math.PI / 180,
        em = (e, t) => `${(Math.cos(ec(t))*e).toFixed(2)},${(Math.sin(ec(t))*e).toFixed(2)}`,
        eh = (e, t, a) => `M ${em(e,t)} A ${e} ${e} 0 0 1 ${em(e,a)}`;

    function ex({
        p: e,
        chapters: a,
        rotate: s
    }) {
        let n = O(e, [.07, $, 1], [0, 360, 372]);
        return (0, t.jsxs)(r.motion.div, {
            "aria-hidden": !0,
            className: "absolute inset-0 will-change-transform",
            style: {
                rotate: s
            },
            children: [(0, t.jsxs)("svg", {
                viewBox: eo,
                className: "absolute inset-0 h-full w-full overflow-visible",
                children: [(0, t.jsx)("circle", {
                    r: "97.5",
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeWidth: "1.4"
                }), (0, t.jsx)("circle", {
                    r: "78.5",
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeWidth: "1.4"
                }), (0, t.jsx)("circle", {
                    r: "76",
                    fill: "none",
                    stroke: "var(--color-cream)",
                    strokeOpacity: "0.14",
                    strokeWidth: "0.5",
                    strokeDasharray: "0.6 2.4"
                }), Array.from({
                    length: 24
                }, (e, a) => (0, t.jsx)("path", {
                    d: `M ${em(99.5,15*a)} L ${em(a%6==0?106:102.5,15*a)}`,
                    stroke: "var(--color-gold)",
                    strokeWidth: a % 6 == 0 ? 1.4 : .7,
                    strokeLinecap: "round"
                }, a))]
            }), a.map((a, s) => (0, t.jsx)(eu, {
                p: e,
                i: s,
                moment: a.moment
            }, a.key)), (0, t.jsx)(r.motion.div, {
                className: "absolute inset-0 will-change-transform",
                style: {
                    rotate: n
                },
                children: (0, t.jsxs)("svg", {
                    viewBox: eo,
                    className: "absolute inset-0 h-full w-full overflow-visible",
                    children: [(0, t.jsxs)("defs", {
                        children: [(0, t.jsxs)("linearGradient", {
                            id: "dial-hand",
                            x1: "0",
                            y1: "0",
                            x2: "0",
                            y2: "-1",
                            gradientUnits: "objectBoundingBox",
                            children: [(0, t.jsx)("stop", {
                                offset: "0",
                                stopColor: "#9c7331"
                            }), (0, t.jsx)("stop", {
                                offset: "0.55",
                                stopColor: "#f3d994"
                            }), (0, t.jsx)("stop", {
                                offset: "1",
                                stopColor: "#c79a4b"
                            })]
                        }), (0, t.jsxs)("radialGradient", {
                            id: "dial-sun",
                            children: [(0, t.jsx)("stop", {
                                offset: "0",
                                stopColor: "#fff6dc"
                            }), (0, t.jsx)("stop", {
                                offset: "0.45",
                                stopColor: "#ecc877"
                            }), (0, t.jsx)("stop", {
                                offset: "1",
                                stopColor: "#ecc877",
                                stopOpacity: "0"
                            })]
                        })]
                    }), (0, t.jsx)("path", {
                        d: "M -1.6 0 L -0.7 -70 L 0 -73 L 0.7 -70 L 1.6 0 Z",
                        fill: "url(#dial-hand)"
                    }), (0, t.jsx)("circle", {
                        cy: "-73",
                        r: "9",
                        fill: "url(#dial-sun)",
                        opacity: "0.8"
                    }), (0, t.jsx)("circle", {
                        cy: "-73",
                        r: "3.2",
                        fill: "#fff3d0",
                        stroke: "#c79a4b",
                        strokeWidth: "0.8"
                    }), (0, t.jsx)("circle", {
                        r: "4",
                        fill: "#c79a4b"
                    })]
                })
            })]
        })
    }

    function eu({
        p: e,
        i: a,
        moment: s
    }) {
        let n = .07 + .2 * a,
            l = M(a),
            i = O(e, [n - .035, n + .035, l - .035, l + .035, $ + .02, $ + .07], [.26, 1, 1, 3 === a ? 1 : .26, 3 === a ? 1 : .26, 1]),
            o = O(e, [n - .035, n + .035, l - .035, l + .035], [0, 1, 1, 0]),
            d = 90 * a,
            c = Array.from({
                length: 12
            }, (e, t) => t);
        return (0, t.jsxs)(r.motion.div, {
            className: "absolute inset-0 will-change-[opacity]",
            style: {
                opacity: i
            },
            children: [(0, t.jsxs)("svg", {
                viewBox: eo,
                className: "absolute inset-0 h-full w-full overflow-visible",
                children: [(0, t.jsx)("defs", {
                    children: (0, t.jsx)("path", {
                        id: `dial-q${a}`,
                        d: eh(110, d + 4, d + 86)
                    })
                }), c.map(e => {
                    let s = d + 90 * e / 12,
                        r = d + (e + 1) * 90 / 12,
                        n = (s + r) / 2;
                    return (0, t.jsxs)("g", {
                        children: [(0, t.jsx)("polygon", {
                            points: `${em(80,s)} ${em(96,n)} ${em(80,r)}`,
                            fill: ed[(e + 2 * a) % ed.length]
                        }), (0, t.jsx)("polygon", {
                            points: `${em(96,s)} ${em(80,n)} ${em(96,r)}`,
                            fill: ed[(e + 2 * a + 2) % ed.length],
                            opacity: "0.85"
                        })]
                    }, e)
                }), (0, t.jsx)("text", {
                    className: "fill-cream font-sans text-[8.5px] font-bold uppercase tracking-[0.3em] lg:text-[6.4px]",
                    children: (0, t.jsx)("textPath", {
                        href: `#dial-q${a}`,
                        startOffset: "50%",
                        textAnchor: "middle",
                        children: s
                    })
                })]
            }), (0, t.jsx)(r.motion.svg, {
                viewBox: eo,
                className: "absolute inset-0 h-full w-full overflow-visible",
                style: {
                    opacity: o
                },
                children: (0, t.jsx)("path", {
                    d: eh(100.5, d + 1, d + 89),
                    fill: "none",
                    stroke: "var(--color-gold-hi)",
                    strokeWidth: "1.8",
                    strokeLinecap: "round"
                })
            })]
        })
    }
    var ep = e.i(86135);
    let ef = [
        [58, 19],
        [302, 15],
        [236, 12.5]
    ];

    function eg({
        p: e,
        chapter: a,
        i: s,
        live: r,
        pointer: n
    }) {
        let [l, ...i] = a.featured, o = l ? [l, ...i.filter(e => e.photo).slice(0, ef.length)] : [];
        if (!o.length) return (0, t.jsx)(e_, {
            p: e,
            i: s,
            moment: a.moment
        });
        let [d, ...c] = o;
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(ej, {
                p: e,
                i: s,
                dishes: c,
                tone: a.tone,
                live: r,
                pointer: n
            }), (0, t.jsx)(ev, {
                p: e,
                i: s,
                dish: d,
                tone: a.tone,
                live: r,
                pointer: n,
                steam: "coffee" === a.key
            })]
        })
    }

    function eb(e) {
        return {
            s: .07 + .2 * e,
            e: 3 === e ? $ : M(e)
        }
    }

    function ev({
        p: e,
        i: a,
        dish: s,
        tone: n,
        live: l,
        pointer: o,
        steam: d
    }) {
        let {
            s: c,
            e: h
        } = eb(a), x = [c, c + .035, h - .035, h], u = O(e, x, ["70%", "0%", "-4%", "-70%"]), p = O(e, x, [-38, 0, 6, 34]), f = O(e, x, [.7, 1, 1, .78]), g = O(e, [c, c + .015750000000000004, h - .015750000000000004, h], [0, 1, 1, 0]), b = (0, i.useTransform)(o.x, e => 9 * e), v = (0, i.useTransform)(o.y, e => -9 * e);
        return (0, t.jsxs)(r.motion.div, {
            className: "pointer-events-none absolute left-1/2 top-1/2 -ml-[23%] -mt-[23%] h-[46%] w-[46%] will-change-transform",
            style: {
                y: u,
                scale: f,
                opacity: g
            },
            children: [(0, t.jsx)(r.motion.div, {
                className: "absolute inset-0",
                style: {
                    rotateX: v,
                    rotateY: b,
                    transformPerspective: 1100
                },
                children: (0, t.jsxs)("div", {
                    className: `${I.default.idle} ${l?"":I.default.paused}`,
                    children: [(0, t.jsxs)(r.motion.div, {
                        className: "absolute inset-0 rounded-full bg-cream p-[3.2%] shadow-[0_2.4rem_3.4rem_-1.4rem_rgb(0_0_0/0.6),0_0.5rem_1rem_-0.4rem_rgb(0_0_0/0.35)]",
                        style: {
                            rotate: p
                        },
                        children: [(0, t.jsxs)("span", {
                            className: "relative block h-full w-full rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)]",
                            children: [(0, t.jsx)(m.DishPhoto, {
                                photo: s.photo,
                                name: s.name,
                                round: !0,
                                sizes: "(min-width: 1024px) 22vw, 40vw",
                                tone: n,
                                model: s.model,
                                spin: l
                            }), (0, t.jsx)("span", {
                                "aria-hidden": !0,
                                className: "pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(120%_90%_at_30%_12%,rgb(255_250_235/0.2),transparent_48%)]"
                            }), (0, t.jsx)("span", {
                                "aria-hidden": !0,
                                className: `${I.default.sheen} ${l?I.default.sheenOn:""}`,
                                style: {
                                    "--dl": "0.55s"
                                }
                            })]
                        }), (0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className: `${I.default.rim} ${l?I.default.rimOn:""}`
                        })]
                    }), d && l && (0, t.jsx)(en, {})]
                })
            }), (0, t.jsx)(ew, {
                dish: s,
                className: "absolute left-1/2 top-[94%] -translate-x-1/2"
            }), s.model && l && (0, t.jsx)(r.motion.div, {
                initial: {
                    opacity: 0,
                    y: 8
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .4,
                    delay: .25
                },
                className: "absolute left-1/2 top-[108%] z-10 -translate-x-1/2 !pointer-events-auto [&_*]:!pointer-events-auto",
                children: (0, t.jsx)(ep.ArChip, {
                    dish: s,
                    compact: !0,
                    className: "whitespace-nowrap"
                })
            })]
        })
    }

    function ej({
        p: e,
        i: a,
        dishes: s,
        tone: n,
        live: l,
        pointer: o
    }) {
        let {
            s: d,
            e: c
        } = eb(a), m = O(e, [d, d + .035, c - .035, c], [-70, 0, 22, 90]), h = O(e, [d, d + .014000000000000002, c - .0175, c], [0, 1, 1, 0]), x = (0, i.useTransform)(o.x, e => 22 * e), u = (0, i.useTransform)(o.y, e => 16 * e);
        return (0, t.jsx)(r.motion.div, {
            className: "absolute inset-0 will-change-transform",
            style: {
                x,
                y: u
            },
            children: (0, t.jsx)(r.motion.div, {
                className: `absolute inset-0 will-change-transform ${l?"":I.default.paused}`,
                style: {
                    rotate: m,
                    opacity: h
                },
                children: s.map((s, r) => (0, t.jsx)(ey, {
                    p: e,
                    i: a,
                    k: r,
                    dish: s,
                    tone: n
                }, s.id))
            })
        })
    }

    function ey({
        p: e,
        i: a,
        k: s,
        dish: n,
        tone: l
    }) {
        let {
            s: i,
            e: o
        } = eb(a), [d, c] = ef[s], h = .012 * s, x = O(e, [i + h, i + .035 + h, o - .035, o - h], [.2, 1, 1, .3]), u = (d - 90) * Math.PI / 180, p = {
            left: `${50+30*Math.cos(u)}%`,
            top: `${50+30*Math.sin(u)}%`,
            width: `${c}%`,
            height: `${c}%`,
            marginLeft: `${-c/2}%`,
            marginTop: `${-c/2}%`
        };
        return (0, t.jsx)(r.motion.div, {
            className: "absolute will-change-transform",
            style: { ...p,
                scale: x
            },
            children: (0, t.jsx)("span", {
                className: I.default.bob,
                style: {
                    "--d": `${5+1.3*s}s`,
                    "--dl": `${-(1.7*s)}s`
                },
                children: (0, t.jsx)("span", {
                    className: "absolute inset-0 rounded-full bg-cream p-[5%] shadow-[0_1.2rem_1.8rem_-0.8rem_rgb(0_0_0/0.6)]",
                    children: (0, t.jsxs)("span", {
                        className: "relative block h-full w-full rounded-full",
                        children: [(0, t.jsx)(m.DishPhoto, {
                            photo: n.photo,
                            name: n.name,
                            round: !0,
                            sizes: "(min-width: 1024px) 9vw, 18vw",
                            tone: l,
                            model: n.model,
                            lite: !0
                        }), (0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(120%_90%_at_30%_12%,rgb(255_250_235/0.18),transparent_50%)]"
                        })]
                    })
                })
            })
        })
    }

    function ew({
        dish: e,
        className: a
    }) {
        return (0, t.jsxs)("span", {
            className: `inline-flex max-w-[min(20rem,78vw)] items-baseline gap-2 whitespace-nowrap rounded-full bg-ink/85 px-3.5 py-1.5 text-[0.75rem] text-cream shadow-[0_0.6rem_1.2rem_-0.6rem_rgb(0_0_0/0.6)] ${a??""}`,
            children: [(0, t.jsx)("span", {
                className: "truncate font-display text-[0.9rem] leading-tight [font-variation-settings:'SOFT'_80,'opsz'_24]",
                children: e.name
            }), e.price && (0, t.jsx)("span", {
                className: "shrink-0 font-bold tracking-wide text-gold-hi",
                children: e.price
            })]
        })
    }

    function e_({
        p: e,
        i: a,
        moment: s
    }) {
        let {
            s: n,
            e: l
        } = eb(a), i = O(e, [n - .035, n + .035, l - .035, l + .035], [0, 1, 1, 0]), o = O(e, [n - .035, n + .035, l - .035, l + .035], [30, 0, 0, -30]);
        return (0, t.jsx)(r.motion.div, {
            className: "absolute inset-0 flex items-center justify-center will-change-transform",
            style: {
                opacity: i,
                y: o
            },
            children: (0, t.jsx)("span", {
                className: "max-w-[60%] text-center font-display text-[clamp(1.6rem,4.4cqmin,3.4rem)] italic leading-none text-cream/90 [font-variation-settings:'SOFT'_100,'WONK'_1,'opsz'_144]",
                children: s
            })
        })
    }

    function eN({
        data: e,
        chapters: s
    }) {
        let o = (0, n.useRef)(null),
            {
                scrollYProgress: d
            } = (0, q.useScroll)({
                target: o,
                offset: ["start start", "end end"]
            }),
            c = (0, i.useTransform)(d, e => .10500000000000001 + .895 * e),
            m = (0, l.useSpring)(c, {
                stiffness: 300,
                damping: 40,
                mass: .3
            }),
            h = (0, l.useSpring)(c, {
                stiffness: 220,
                damping: 22,
                mass: .45
            }),
            {
                scrollYProgress: x
            } = (0, q.useScroll)({
                target: o,
                offset: ["start end", "start start"]
            }),
            u = (0, i.useTransform)(x, e => e),
            p = (0, L.useInView)(o, {
                margin: "10% 0px 10% 0px"
            }),
            f = (0, a.useIsWide)("(hover: hover) and (pointer: fine) and (min-width: 1024px)"),
            g = (0, K.useMotionValue)(0),
            b = (0, K.useMotionValue)(0),
            v = {
                x: (0, l.useSpring)(g, {
                    stiffness: 90,
                    damping: 16,
                    mass: .6
                }),
                y: (0, l.useSpring)(b, {
                    stiffness: 90,
                    damping: 16,
                    mass: .6
                })
            },
            [j, y] = (0, n.useState)(0);
        P(m, "change", e => {
            let t = e >= $ ? 4 : Math.max(0, Math.min(3, Math.floor((e - .07) / .2)));
            y(e => e === t ? e : t)
        });
        let w = O(m, [0, .10500000000000001, M(0) - .035, .30500000000000005, M(1) - .035, .07 + .4 + .035, M(2) - .035, .07 + .6000000000000001 + .035, $, 1], [40, -45, -45, -135, -135, -225, -225, -315, -315, -345]),
            _ = O(m, [0, .10500000000000001, $, 1], [.78, 1, 1, .94]),
            N = O(m, [0, 1], ["4%", "-4%"]);
        return (0, t.jsxs)("section", {
            ref: o,
            id: "day",
            "data-dial": !0,
            "aria-label": "The day at Mila",
            className: "relative overflow-clip bg-paper",
            style: {
                height: `${z}svh`
            },
            children: [s.map((e, a) => (0, t.jsx)("span", {
                id: W(e.key),
                "aria-hidden": !0,
                className: "absolute left-0 h-px w-px",
                style: {
                    top: `calc(${S(.07+.2*a+.1).toFixed(4)} * ${T}svh)`
                }
            }, e.key)), (0, t.jsx)("span", {
                id: "day-menu",
                "aria-hidden": !0,
                className: "absolute left-0 h-px w-px",
                style: {
                    top: `calc(${S(.96).toFixed(4)} * ${T}svh)`
                }
            }), (0, t.jsxs)("div", {
                className: "sticky top-0 h-svh overflow-hidden text-cream [--cx:50%] [--cy:46%] lg:[--cx:73%] lg:[--cy:52%]",
                onPointerMove: e => {
                    f && "mouse" === e.pointerType && (g.set(Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - .5) * 2))), b.set(Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - .5) * 2))))
                },
                onPointerLeave: () => {
                    g.set(0), b.set(0)
                },
                children: [s.map((e, a) => (0, t.jsx)(ek, {
                    p: m,
                    i: a,
                    tone: e.tone,
                    children: (0, t.jsx)(A, {
                        p: m,
                        i: a,
                        chapter: e,
                        playing: p && j === a,
                        near: p && 1 >= Math.abs(j - a),
                        px: v.x,
                        py: v.y
                    })
                }, e.key)), (0, t.jsx)(e$, {
                    p: m
                }), (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute inset-0",
                    children: (0, t.jsx)("div", {
                        className: "grain h-full w-full"
                    })
                }), (0, t.jsxs)("div", {
                    className: "relative mx-auto grid h-full max-w-[1400px] grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto_auto] gap-y-3 px-4 pb-4 pt-[4.5rem] [grid-template-areas:'head'_'ring'_'body'_'chips'] sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:grid-rows-[minmax(0,1fr)_auto_auto_auto_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-0 lg:pb-10 lg:pt-24 lg:[grid-template-areas:'top_ring'_'head_ring'_'body_ring'_'chips_ring'_'foot_ring']",
                    children: [(0, t.jsxs)("div", {
                        className: "grid [grid-area:head]",
                        children: [s.map((e, a) => (0, t.jsx)(eT, {
                            p: 0 === a ? u : m,
                            i: a,
                            chapter: e,
                            live: j === a,
                            shine: p && j === a,
                            hour: m
                        }, e.key)), (0, t.jsx)(eW, {
                            p: m,
                            live: 4 === j
                        })]
                    }), (0, t.jsx)("div", {
                        className: "relative min-h-0 [container-type:size] [grid-area:ring]",
                        children: (0, t.jsxs)(r.motion.div, {
                            className: "absolute left-1/2 top-1/2 aspect-square [&_*]:pointer-events-none w-[min(100cqw,100cqh)] -translate-x-1/2 -translate-y-1/2 will-change-transform lg:w-[min(100cqw,92cqh)]",
                            style: {
                                scale: _,
                                y: N
                            },
                            children: [(0, t.jsx)(ex, {
                                p: m,
                                chapters: s,
                                rotate: w
                            }), s.map((e, a) => (0, t.jsx)(eg, {
                                p: h,
                                i: a,
                                chapter: e,
                                live: p && j === a,
                                pointer: v
                            }, e.key)), (0, t.jsx)(eL, {
                                p: m
                            })]
                        })
                    }), (0, t.jsxs)("div", {
                        className: "grid [grid-area:body]",
                        children: [s.map((a, s) => (0, t.jsx)(eO, {
                            p: m,
                            i: s,
                            chapter: a,
                            ok: e.ok,
                            live: j === s
                        }, a.key)), (0, t.jsx)(eC, {
                            p: m,
                            data: e,
                            live: 4 === j
                        })]
                    }), (0, t.jsx)(eK, {
                        p: m,
                        chapters: s,
                        active: j,
                        now: e.moment.now
                    })]
                })]
            })]
        })
    }

    function ek({
        p: e,
        i: a,
        tone: s,
        children: n
    }) {
        let l = .07 + .2 * a,
            o = O(e, 0 === a ? [0, 1] : [l - .035, l + .035], 0 === a ? [150, 150] : [0, 150]),
            d = (0, i.useTransform)(o, e => `circle(${e.toFixed(2)}vmax at var(--cx) var(--cy))`);
        return (0, t.jsx)(r.motion.div, {
            "aria-hidden": !0,
            className: "absolute inset-0",
            style: {
                clipPath: d,
                WebkitClipPath: d,
                background: `${F[a]}, color-mix(in oklab, ${s} 90%, black)`
            },
            children: n
        })
    }

    function e$({
        p: e
    }) {
        let a = O(e, [0, 1], ["-35vw", "45vw"]),
            s = O(e, [0, .5, 1], ["30svh", "-25svh", "35svh"]),
            n = O(e, [0, .10500000000000001, $, 1], [0, .55, .8, .6]);
        return (0, t.jsx)(r.motion.div, {
            "aria-hidden": !0,
            className: "pointer-events-none absolute left-1/2 top-1/2 -ml-[45vmax] -mt-[45vmax] h-[90vmax] w-[90vmax] rounded-full will-change-transform",
            style: {
                x: a,
                y: s,
                opacity: n,
                background: "radial-gradient(closest-side, rgb(255 226 170 / 0.28), rgb(255 226 170 / 0.08) 55%, transparent)"
            }
        })
    }

    function eM(e, t) {
        let a = .07 + .2 * t,
            s = 3 === t ? $ : M(t),
            r = [a - .035, a + .035, s - .035, s + .035];
        return {
            opacity: O(e, [a + .0017500000000000003, a + .0245, s - .0245, s - .0017500000000000003], [0, 1, 1, 0]),
            y: O(e, r, [70, 0, -18, -80]),
            rotateX: O(e, r, [-88, 0, 0, 55])
        }
    }

    function eT({
        p: e,
        hour: a,
        i: s,
        chapter: n,
        live: l,
        shine: i
    }) {
        let {
            opacity: o,
            y: d,
            rotateX: c
        } = eM(a, s);
        return (0, t.jsxs)(r.motion.div, {
            className: "col-start-1 row-start-1 will-change-transform",
            style: {
                opacity: o,
                y: d
            },
            "aria-hidden": !l,
            inert: !l,
            children: [(0, t.jsxs)("p", {
                className: "mb-3 flex items-center gap-3 text-[0.75rem] font-bold uppercase tracking-[0.3em] text-cream/85 [font-stretch:120%] lg:mb-6",
                children: [(0, t.jsx)("span", {
                    className: "font-display text-[1rem] font-medium normal-case tracking-normal text-gold-hi [font-variation-settings:'SOFT'_80,'WONK'_1]",
                    children: String(s + 1).padStart(2, "0")
                }), (0, t.jsx)("span", {
                    className: "h-px w-8 bg-cream/40"
                }), n.moment]
            }), (0, t.jsx)(r.motion.div, {
                style: {
                    rotateX: c,
                    transformPerspective: 900,
                    transformOrigin: "50% 100%"
                },
                className: "will-change-transform",
                children: (0, t.jsx)(ez, {
                    word: n.word,
                    tone: n.tone,
                    letters: {
                        p: e,
                        from: 0 === s ? .3 : .07 + .2 * s + .0017500000000000003,
                        span: 0 === s ? .6 : .07
                    },
                    shine: i
                })
            })]
        })
    }

    function ez({
        word: e,
        tone: a,
        letters: s,
        shine: r,
        as: n = "h3"
    }) {
        let l = e => `color-mix(in oklab, ${a} ${e}%, black)`,
            i = Array.from(e),
            o = .45 * s.span,
            d = i.length > 1 ? (s.span - o) / (i.length - 1) : 0;
        return (0, t.jsxs)(n, {
            "aria-label": e,
            className: "sign relative rounded-[0.14em] [perspective:900px] px-[0.38em] pb-[0.2em] pt-[0.24em] text-[clamp(1.9rem,9.6vw,3.4rem)] lg:text-[clamp(3rem,5.4vw,6.2rem)]",
            style: {
                "--sign": a,
                background: `linear-gradient(to bottom, rgb(255 255 255 / 0.2), rgb(255 255 255 / 0) 48%), ${a}`,
                boxShadow: `inset 0 0 0 0.03em rgb(255 255 255 / 0.35), inset 0 0.04em 0 rgb(255 255 255 / 0.35), 0 0.04em 0 ${l(72)}, 0 0.08em 0 ${l(64)}, 0 0.12em 0 ${l(56)}, 0 0.16em 0 ${l(48)}, 0 0.5em 0.9em -0.2em rgb(0 0 0 / 0.55), 0 1.2em 2em -0.6em rgb(0 0 0 / 0.35)`
            },
            children: [i.map((e, a) => (0, t.jsx)(eS, {
                p: s.p,
                a: s.from + a * d,
                b: s.from + a * d + o,
                children: " " === e ? " " : e
            }, a)), (0, t.jsx)("span", {
                "aria-hidden": !0,
                className: `${I.default.sheen} ${r?I.default.sheenOn:""}`,
                style: {
                    "--dl": "0.5s"
                }
            })]
        })
    }

    function eS({
        p: e,
        a,
        b: s,
        children: n
    }) {
        let l = O(e, [a, s], [0, 1]),
            o = (0, i.useTransform)(l, e => `${((1-e)*(1-e)*.62).toFixed(3)}em`),
            d = (0, i.useTransform)(l, e => -((1 - e) * (1 - e) * 96)),
            c = (0, i.useTransform)(l, e => Math.min(1, 2.2 * e));
        return (0, t.jsx)(r.motion.span, {
            "aria-hidden": !0,
            className: "inline-block origin-[50%_85%]",
            style: {
                y: o,
                rotateX: d,
                opacity: c
            },
            children: n
        })
    }

    function eO({
        p: e,
        i: a,
        chapter: s,
        ok: n,
        live: l
    }) {
        let {
            opacity: i,
            y: o
        } = eM(e, a), d = s.featured.slice(0, 4);
        return (0, t.jsxs)(r.motion.div, {
            className: "col-start-1 row-start-1 max-w-xl will-change-transform lg:mt-10",
            style: {
                opacity: i,
                y: o
            },
            "aria-hidden": !l,
            inert: !l,
            children: [(0, t.jsx)("p", {
                className: "line-clamp-3 font-display text-[1.02rem] leading-snug text-cream [font-variation-settings:'SOFT'_60,'opsz'_24] lg:line-clamp-none lg:text-[1.45rem] lg:leading-[1.3]",
                children: s.line
            }), n && s.count > 0 ? (0, t.jsxs)("div", {
                className: "mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 lg:mt-6",
                children: [(0, t.jsxs)("p", {
                    className: "text-[0.8rem] font-bold uppercase tracking-[0.22em] text-cream/85 [font-stretch:115%]",
                    children: [s.count, " ", 1 === s.count ? "dish" : "dishes", s.from && (0, t.jsxs)("span", {
                        className: "text-gold-hi",
                        children: [" · from ", s.from]
                    })]
                }), (0, t.jsxs)(k.default, {
                    href: `/menu#${s.key}`,
                    className: "group inline-flex min-h-11 items-center gap-2 text-[0.8rem] font-bold uppercase tracking-[0.22em] text-cream [font-stretch:115%]",
                    children: [(0, t.jsx)("span", {
                        className: "border-b border-cream/40 pb-0.5 transition-colors group-hover:border-gold-hi",
                        children: "See them all"
                    }), (0, t.jsx)("span", {
                        "aria-hidden": !0,
                        className: "transition-transform duration-300 group-hover:translate-x-1",
                        children: "→"
                    })]
                })]
            }) : (0, t.jsx)("p", {
                className: "mt-3 text-[0.8rem] font-bold uppercase tracking-[0.22em] text-cream/75 [font-stretch:115%] lg:mt-6",
                children: n ? "Coming to the menu soon" : "The menu is taking a breather. Ask us in the café."
            }), d.length > 0 && (0, t.jsx)("ol", {
                className: "mt-6 hidden max-w-md border-t border-cream/20 lg:block",
                children: d.map((e, a) => (0, t.jsxs)("li", {
                    className: "flex items-baseline gap-3 border-b border-cream/15 py-2 text-[0.9rem]",
                    children: [(0, t.jsx)("span", {
                        className: "w-5 shrink-0 font-display text-[0.8rem] text-gold-hi",
                        children: 0 === a ? "★" : String(a + 1).padStart(2, "0")
                    }), (0, t.jsx)("span", {
                        className: "min-w-0 flex-1 truncate",
                        children: e.name
                    }), e.price && (0, t.jsx)("span", {
                        className: "shrink-0 font-bold text-cream/80",
                        children: e.price
                    })]
                }, e.id))
            })]
        })
    }

    function eF(e) {
        return {
            opacity: O(e, [$ + .005, $ + .04], [0, 1]),
            y: O(e, [$, $ + .06, 1], [60, 0, -10])
        }
    }

    function eW({
        p: e,
        live: a
    }) {
        let {
            opacity: s,
            y: n
        } = eF(e);
        return (0, t.jsxs)(r.motion.div, {
            className: "col-start-1 row-start-1 will-change-transform",
            style: {
                opacity: s,
                y: n
            },
            "aria-hidden": !a,
            inert: !a,
            children: [(0, t.jsx)("p", {
                className: "mb-3 text-[0.75rem] font-bold uppercase tracking-[0.3em] text-cream/85 [font-stretch:120%] lg:mb-6",
                children: "First light to golden hour"
            }), (0, t.jsxs)("h3", {
                className: "font-display text-[clamp(2.2rem,9.6vw,3rem)] font-medium leading-[0.95] tracking-[-0.02em] text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144] lg:text-[clamp(3rem,5vw,5.4rem)]",
                children: ["The whole day, on ", (0, t.jsx)("span", {
                    className: "foil italic",
                    children: "one"
                }), " menu."]
            })]
        })
    }

    function eC({
        p: e,
        data: a,
        live: s
    }) {
        let {
            opacity: n,
            y: l
        } = eF(e);
        return (0, t.jsxs)(r.motion.div, {
            className: "col-start-1 row-start-1 will-change-transform lg:mt-10",
            style: {
                opacity: n,
                y: l
            },
            "aria-hidden": !s,
            inert: !s,
            children: [(0, t.jsx)("p", {
                className: "max-w-md text-[0.95rem] leading-relaxed text-cream/85 lg:text-[1.05rem]",
                children: a.ok && a.counts.dishes > 0 ? `${a.counts.dishes} dishes and drinks, straight from our kitchen's live menu.` : "Our live menu is resting for a moment. It will be back shortly."
            }), (0, t.jsx)(k.default, {
                href: "/menu",
                className: "sign mt-5 min-h-12 px-6 text-[0.95rem] transition-transform duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0.5 lg:mt-8 lg:px-8 lg:text-[1.15rem]",
                style: {
                    "--sign": "var(--color-coral)"
                },
                children: "See the full menu"
            })]
        })
    }

    function eL({
        p: e
    }) {
        let a = O(e, [$ + .01, $ + .06], [0, 1]),
            s = O(e, [$, $ + .08, 1], [.6, 1, 1.04]);
        return (0, t.jsxs)(r.motion.div, {
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center will-change-transform",
            style: {
                opacity: a,
                scale: s
            },
            children: [(0, t.jsx)("span", {
                className: "absolute inset-[16%] rounded-full bg-cream shadow-[inset_0_0_0_0.35rem_rgb(199_154_75/0.5),0_2rem_3rem_-1.5rem_rgb(0_0_0/0.55)]"
            }), (0, t.jsx)("span", {
                className: "foil relative font-display text-[22cqmin] font-semibold leading-none [font-variation-settings:'SOFT'_50,'opsz'_144]",
                children: "Mila"
            }), (0, t.jsx)("span", {
                className: "relative mt-[1.5cqmin] text-[4.4cqmin] font-bold uppercase tracking-[0.3em] text-gold",
                children: "Café"
            })]
        })
    }

    function eK({
        p: e,
        chapters: a,
        active: s,
        now: n
    }) {
        let l = O(e, [.07, $], [0, 1]);
        return (0, t.jsxs)("nav", {
            "aria-label": "Hours of the day",
            className: "relative [grid-area:chips] lg:mt-10",
            children: [(0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "absolute inset-x-0 top-0 h-[3px] rounded-full bg-cream/15 lg:hidden",
                children: (0, t.jsx)(r.motion.div, {
                    className: "h-full origin-left rounded-full bg-gold-hi will-change-transform",
                    style: {
                        scaleX: l
                    }
                })
            }), (0, t.jsx)("ul", {
                className: "flex gap-1 pt-1 lg:gap-3 lg:pt-0",
                children: a.map((e, a) => {
                    let r = s === a || 4 === s;
                    return (0, t.jsxs)("li", {
                        className: "relative flex-1 lg:flex-none",
                        children: [e.key === n && (0, t.jsxs)("span", {
                            className: "pointer-events-none absolute -top-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap text-[0.72rem] font-bold uppercase tracking-[0.14em] text-gold-hi lg:-top-6",
                            children: [(0, t.jsx)("span", {
                                className: "size-1.5 animate-pulse rounded-full bg-gold-hi"
                            }), "Now"]
                        }), (0, t.jsxs)("a", {
                            href: `#${W(e.key)}`,
                            "aria-current": s === a ? "step" : void 0,
                            className: "group flex min-h-11 flex-col items-center justify-center gap-1 lg:block",
                            children: [(0, t.jsx)("span", {
                                className: "h-1 w-full rounded-full transition-opacity duration-500 lg:hidden",
                                style: {
                                    background: e.tone,
                                    opacity: r ? 1 : .35,
                                    boxShadow: "0 0 0 1px rgb(248 239 221 / 0.35)"
                                }
                            }), (0, t.jsx)("span", {
                                className: `text-[0.75rem] font-bold uppercase tracking-[0.08em] transition-opacity duration-500 lg:hidden ${r?"opacity-100":"opacity-60"}`,
                                children: e.word
                            }), (0, t.jsx)("span", {
                                className: `sign hidden min-h-11 px-4 text-[0.8rem] transition-[transform,opacity] duration-500 ease-out-expo group-hover:-translate-y-1 lg:inline-flex ${r?"-translate-y-1 opacity-100":"opacity-55"}`,
                                style: {
                                    "--sign": e.tone,
                                    boxShadow: r ? "inset 0 0 0 1px rgb(255 255 255 / 0.5), 0 0.2em 0 rgb(0 0 0 / 0.25), 0 0.6em 1em -0.3em rgb(0 0 0 / 0.5)" : void 0
                                },
                                children: e.word
                            })]
                        })]
                    }, e.key)
                })
            })]
        })
    }

    function eP({
        data: e
    }) {
        let s = (0, a.useIsWide)("(prefers-reduced-motion: reduce)"),
            r = h.SIGNS.map(t => {
                let a = e.signs.find(e => e.key === t.key);
                return a || {
                    key: t.key,
                    word: t.word,
                    tone: t.tone,
                    moment: t.moment,
                    line: t.line,
                    sections: [],
                    count: 0,
                    from: null,
                    featured: []
                }
            });
        return s ? (0, t.jsx)(C, {
            data: e,
            chapters: r
        }) : (0, t.jsx)(eN, {
            data: e,
            chapters: r
        })
    }
    var eq = e.i(81469),
        eG = e.i(13012);
    let eI = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
        eA = e => (e / 1440 * 360 + 180) % 360;

    function eR(e, t) {
        let a = (t - 90) * Math.PI / 180,
            s = e => Math.round(1e3 * e) / 1e3;
        return [s(e * Math.cos(a)), s(e * Math.sin(a))]
    }

    function eD(e, t, a) {
        let s = Math.min(Math.max(a, .5), 359.9),
            [r, n] = eR(e, t),
            [l, i] = eR(e, t + s);
        return `M ${r.toFixed(3)} ${n.toFixed(3)} A ${e} ${e} 0 ${+(s>180)} 1 ${l.toFixed(3)} ${i.toFixed(3)}`
    }

    function eB(e) {
        if (!e || e.closed || null === e.openMin || null === e.closeMin) return null;
        let t = e.closeMin <= e.openMin ? e.closeMin + 1440 : e.closeMin;
        return {
            from: e.openMin,
            to: t
        }
    }
    var eE = e.i(42980);
    let eV = [0, 3, 6, 9, 12, 15, 18, 21];

    function eX({
        arcs: e,
        minutes: a,
        at: s,
        timezone: n,
        locale: l,
        day: o,
        lit: d,
        p: c
    }) {
        let m = (0, x.useReduced)(),
            h = (0, i.useTransform)(c, [0, 1], [-30, 30]),
            u = d || !!m,
            p = null === a ? null : eA(a);
        return (0, t.jsxs)("div", {
            className: "relative aspect-square w-full",
            children: [(0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,rgb(255_200_130/0.18),transparent)] mix-blend-screen"
            }), (0, t.jsxs)(r.motion.svg, {
                "aria-hidden": !0,
                viewBox: "-100 -100 200 200",
                className: "absolute inset-0 h-full w-full will-change-transform",
                style: {
                    rotate: m ? 0 : h
                },
                children: [(0, t.jsx)("circle", {
                    r: "99.5",
                    fill: "#0b0c0b"
                }), (0, t.jsx)(eE.RingTiles, {
                    r0: 86,
                    r1: 98,
                    n: 48
                }), (0, t.jsx)("circle", {
                    r: "98.5",
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeWidth: "1"
                })]
            }), (0, t.jsxs)("svg", {
                "aria-hidden": !0,
                viewBox: "-100 -100 200 200",
                className: "absolute inset-0 h-full w-full",
                children: [(0, t.jsxs)("defs", {
                    children: [(0, t.jsxs)("radialGradient", {
                        id: "dial-face",
                        cx: "50%",
                        cy: "38%",
                        r: "65%",
                        children: [(0, t.jsx)("stop", {
                            offset: "0",
                            stopColor: "#1d2640"
                        }), (0, t.jsx)("stop", {
                            offset: "0.7",
                            stopColor: "#10131d"
                        }), (0, t.jsx)("stop", {
                            offset: "1",
                            stopColor: "#0a0b0e"
                        })]
                    }), (0, t.jsxs)("linearGradient", {
                        id: "dial-arc",
                        x1: "0",
                        y1: "1",
                        x2: "1",
                        y2: "0",
                        children: [(0, t.jsx)("stop", {
                            offset: "0",
                            stopColor: "var(--color-gold)"
                        }), (0, t.jsx)("stop", {
                            offset: "0.5",
                            stopColor: "var(--color-gold-hi)"
                        }), (0, t.jsx)("stop", {
                            offset: "1",
                            stopColor: "#f6dfa5"
                        })]
                    })]
                }), (0, t.jsx)("circle", {
                    r: "85",
                    fill: "url(#dial-face)"
                }), (0, t.jsx)("circle", {
                    r: "85",
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeWidth: "1.4"
                }), (0, t.jsx)("circle", {
                    r: "81.5",
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeOpacity: "0.35",
                    strokeWidth: "0.5"
                }), Array.from({
                    length: 96
                }, (e, a) => {
                    let s = a / 96 * 360,
                        r = a % 4 == 0,
                        n = a % 12 == 0;
                    if (!r) {
                        let [e, r] = eR(79, s);
                        return (0, t.jsx)("circle", {
                            cx: e,
                            cy: r,
                            r: "0.45",
                            fill: "var(--color-cream)",
                            opacity: "0.3"
                        }, a)
                    }
                    let [l, i] = eR(n ? 72 : 75.5, s), [o, d] = eR(80, s);
                    return (0, t.jsx)("line", {
                        x1: l,
                        y1: i,
                        x2: o,
                        y2: d,
                        stroke: n ? "var(--color-gold-hi)" : "var(--color-cream)",
                        strokeOpacity: n ? .9 : .4,
                        strokeWidth: n ? 1.3 : .7,
                        strokeLinecap: "round"
                    }, a)
                }), (0, t.jsxs)("g", {
                    transform: "translate(0 -48)",
                    opacity: "0.55",
                    children: [(0, t.jsx)("circle", {
                        r: "3.2",
                        fill: "var(--color-gold-hi)"
                    }), Array.from({
                        length: 8
                    }, (e, a) => {
                        let [s, r] = eR(5, 45 * a), [n, l] = eR(7, 45 * a);
                        return (0, t.jsx)("line", {
                            x1: s,
                            y1: r,
                            x2: n,
                            y2: l,
                            stroke: "var(--color-gold-hi)",
                            strokeWidth: "0.8",
                            strokeLinecap: "round"
                        }, a)
                    })]
                }), (0, t.jsx)("path", {
                    transform: "translate(0 48)",
                    d: "M1.5 -4.2 A4.4 4.4 0 1 0 1.5 4.2 A3.4 3.4 0 1 1 1.5 -4.2 Z",
                    fill: "var(--color-cream)",
                    opacity: "0.4"
                }), (0, t.jsx)("circle", {
                    r: "60",
                    fill: "none",
                    stroke: "var(--color-cream)",
                    strokeOpacity: "0.07",
                    strokeWidth: "7"
                }), e.map((e, a) => (0, t.jsxs)("g", {
                    children: [(0, t.jsx)(r.motion.path, {
                        d: eD(60, eA(e.from), (e.to - e.from) / 1440 * 360),
                        fill: "none",
                        stroke: "var(--color-gold-hi)",
                        strokeOpacity: "0.35",
                        strokeWidth: "14",
                        strokeLinecap: "round",
                        style: {
                            filter: "blur(4px)"
                        },
                        initial: {
                            pathLength: +!!m
                        },
                        animate: {
                            pathLength: +!!u
                        },
                        transition: {
                            duration: 1.8,
                            delay: .25 + .2 * a,
                            ease: [.16, 1, .3, 1]
                        }
                    }), (0, t.jsx)(r.motion.path, {
                        d: eD(60, eA(e.from), (e.to - e.from) / 1440 * 360),
                        fill: "none",
                        stroke: "url(#dial-arc)",
                        strokeWidth: "7",
                        strokeLinecap: "round",
                        initial: {
                            pathLength: +!!m
                        },
                        animate: {
                            pathLength: +!!u
                        },
                        transition: {
                            duration: 1.8,
                            delay: .25 + .2 * a,
                            ease: [.16, 1, .3, 1]
                        }
                    })]
                }, `${e.from}-${e.to}-${a}`))]
            }), eV.map(e => {
                let [a, s] = eR(66.5, eA(60 * e));
                return (0, t.jsx)("span", {
                    "aria-hidden": !0,
                    className: `absolute -translate-x-1/2 -translate-y-1/2 font-sans text-[12px] font-semibold tabular-nums tracking-[0.06em] [font-stretch:110%] sm:text-[13px] ${e%6==0?"text-gold-hi":"text-cream/55"}`,
                    style: {
                        left: `${50+a/2}%`,
                        top: `${50+s/2}%`
                    },
                    children: String(e).padStart(2, "0")
                }, e)
            }), null !== p && (0, t.jsx)(r.motion.div, {
                "aria-hidden": !0,
                className: "absolute inset-0 will-change-transform",
                initial: {
                    rotate: m ? p : p - 220,
                    opacity: +!!m
                },
                animate: u ? {
                    rotate: p,
                    opacity: 1
                } : {
                    rotate: p - 220,
                    opacity: 0
                },
                transition: {
                    rotate: {
                        type: "spring",
                        stiffness: 38,
                        damping: 11,
                        mass: 1.1,
                        delay: .5
                    },
                    opacity: {
                        duration: .4,
                        delay: .5
                    }
                },
                children: (0, t.jsxs)("svg", {
                    viewBox: "-100 -100 200 200",
                    className: "h-full w-full overflow-visible",
                    children: [(0, t.jsx)("line", {
                        x1: "0",
                        y1: "10",
                        x2: "0",
                        y2: "-78",
                        stroke: "#000",
                        strokeOpacity: "0.5",
                        strokeWidth: "3.6",
                        strokeLinecap: "round",
                        transform: "translate(1.2 1.8)"
                    }), (0, t.jsx)("line", {
                        x1: "0",
                        y1: "10",
                        x2: "0",
                        y2: "-78",
                        stroke: "var(--color-gold-hi)",
                        strokeWidth: "2.2",
                        strokeLinecap: "round"
                    }), (0, t.jsx)("circle", {
                        cy: "-78",
                        r: "3.4",
                        fill: "#fff4d6"
                    }), (0, t.jsx)("circle", {
                        cy: "-78",
                        r: "8",
                        fill: "var(--color-gold-hi)",
                        opacity: "0.25"
                    })]
                })
            }), (0, t.jsx)("div", {
                className: "absolute inset-[31%] flex flex-col items-center justify-center rounded-full border border-gold/40 bg-ink/80 text-center shadow-[inset_0_2px_12px_rgb(0_0_0/0.8)]",
                children: s ? (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)("span", {
                        className: "font-display text-[clamp(1.9rem,6.4vw,3.6rem)] font-medium leading-none tabular-nums text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                        children: function(e, t, a) {
                            try {
                                return new Intl.DateTimeFormat(a, {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    timeZone: t
                                }).format(e)
                            } catch {
                                return new Intl.DateTimeFormat("en-GB", {
                                    hour: "2-digit",
                                    minute: "2-digit"
                                }).format(e)
                            }
                        }(s, n, l)
                    }), o && (0, t.jsx)("span", {
                        className: "mt-2 text-[12px] font-bold uppercase tracking-[0.26em] text-gold-hi [font-stretch:120%]",
                        children: o
                    })]
                }) : (0, t.jsx)("span", {
                    className: "foil font-display text-[clamp(1.9rem,6vw,3.4rem)] font-semibold leading-none [font-variation-settings:'SOFT'_100,'WONK'_1]",
                    children: "Mila"
                })
            })]
        })
    }
    let eH = (function(e = 7) {
        let t = e,
            a = () => ((t = 16807 * t % 0x7fffffff) - 1) / 0x7ffffffe;
        return Array.from({
            length: 40
        }, () => ({
            x: 100 * a(),
            y: 55 * a(),
            r: .6 + 1.4 * a(),
            d: 4 * a(),
            t: 2.6 + 3 * a()
        }))
    })().filter(e => !(e.y > 10 && e.y < 42 && e.x < 72)).slice(0, 24);

    function eU({
        p: e
    }) {
        let a = (0, x.useReduced)(),
            s = (0, i.useTransform)(e, [0, 1], [-40, 40]);
        return (0, t.jsxs)("div", {
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-0 z-0",
            children: [(0, t.jsx)("div", {
                className: "absolute inset-0 bg-[linear-gradient(180deg,#0c1a36_0%,#13213d_22%,#161a2a_52%,var(--color-ink)_88%)]"
            }), (0, t.jsx)("div", {
                className: "absolute inset-x-0 top-0 h-[45%] bg-[radial-gradient(70%_60%_at_20%_0%,rgb(96_120_190/0.35),transparent_70%)]"
            }), (0, t.jsx)(r.motion.div, {
                className: "absolute inset-0 will-change-transform",
                style: {
                    y: a ? 0 : s
                },
                children: eH.map((e, s) => (0, t.jsx)(r.motion.span, {
                    className: "absolute rounded-full bg-cream",
                    style: {
                        left: `${e.x}%`,
                        top: `${e.y}%`,
                        width: 2 * e.r,
                        height: 2 * e.r,
                        boxShadow: "0 0 6px rgb(248 239 221 / 0.8)"
                    },
                    initial: {
                        opacity: .5
                    },
                    animate: a ? void 0 : {
                        opacity: [.15, .9, .15]
                    },
                    transition: {
                        duration: e.t,
                        delay: e.d,
                        repeat: 1 / 0,
                        ease: "easeInOut"
                    }
                }, s))
            }), (0, t.jsx)("div", {
                className: "absolute right-[-10%] top-[-6%] h-[70%] w-[70%] mix-blend-screen bg-[radial-gradient(closest-side,rgb(255_214_150/0.28),rgb(255_190_120/0.08)_55%,transparent)] lg:right-[-4%] lg:w-[45%]"
            }), (0, t.jsx)(eZ, {
                reduce: !!a
            })]
        })
    }

    function eZ({
        reduce: e
    }) {
        return (0, t.jsx)(t.Fragment, {
            children: [{
                x: "78%",
                len: 70,
                s: 1,
                d: 0
            }, {
                x: "88%",
                len: 130,
                s: 1.25,
                d: .8
            }, {
                x: "96%",
                len: 40,
                s: .85,
                d: 1.6
            }].map((a, s) => (0, t.jsxs)(r.motion.div, {
                className: `absolute top-0 flex origin-top flex-col items-center will-change-transform ${2===s?"hidden sm:flex":""}`,
                style: {
                    left: a.x,
                    width: 34 * a.s,
                    marginLeft: -17 * a.s
                },
                initial: {
                    rotate: 0
                },
                animate: e ? void 0 : {
                    rotate: [-2.5, 2.5, -2.5]
                },
                transition: {
                    duration: 5 + s,
                    delay: a.d,
                    repeat: 1 / 0,
                    ease: "easeInOut"
                },
                children: [(0, t.jsx)("div", {
                    className: "w-px bg-gradient-to-b from-gold/10 to-gold/60",
                    style: {
                        height: a.len
                    }
                }), (0, t.jsx)(eY, {})]
            }, s))
        })
    }

    function eY() {
        return (0, t.jsxs)("div", {
            className: "relative w-full",
            children: [(0, t.jsx)("div", {
                className: "absolute left-1/2 top-[55%] h-[180%] w-[260%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_205_130/0.55),transparent)] mix-blend-screen"
            }), (0, t.jsxs)("svg", {
                viewBox: "0 0 34 58",
                className: "relative block w-full",
                children: [(0, t.jsx)("defs", {
                    children: (0, t.jsxs)("radialGradient", {
                        id: "lantern-glass",
                        cx: "50%",
                        cy: "55%",
                        r: "60%",
                        children: [(0, t.jsx)("stop", {
                            offset: "0",
                            stopColor: "#fff4d6"
                        }), (0, t.jsx)("stop", {
                            offset: "0.45",
                            stopColor: "#ffc36b"
                        }), (0, t.jsx)("stop", {
                            offset: "1",
                            stopColor: "#b8651f"
                        })]
                    })
                }), (0, t.jsx)("circle", {
                    cx: "17",
                    cy: "3",
                    r: "2.4",
                    fill: "none",
                    stroke: "var(--color-gold)",
                    strokeWidth: "1.2"
                }), (0, t.jsx)("path", {
                    d: "M9 6 L25 6 L28 12 L6 12 Z",
                    fill: "#1c1a16",
                    stroke: "var(--color-gold)",
                    strokeWidth: "0.8"
                }), (0, t.jsx)("rect", {
                    x: "7",
                    y: "12",
                    width: "20",
                    height: "34",
                    rx: "3",
                    fill: "url(#lantern-glass)"
                }), (0, t.jsx)("path", {
                    d: "M13.7 12 V46 M20.3 12 V46",
                    stroke: "#3b2a14",
                    strokeOpacity: "0.55",
                    strokeWidth: "1"
                }), (0, t.jsx)("rect", {
                    x: "7",
                    y: "12",
                    width: "20",
                    height: "34",
                    rx: "3",
                    fill: "none",
                    stroke: "#1c1a16",
                    strokeWidth: "1.6"
                }), (0, t.jsx)("path", {
                    d: "M5 46 H29 L26 52 H8 Z",
                    fill: "#1c1a16",
                    stroke: "var(--color-gold)",
                    strokeWidth: "0.8"
                }), (0, t.jsx)("circle", {
                    cx: "17",
                    cy: "55",
                    r: "1.8",
                    fill: "var(--color-gold)"
                })]
            })]
        })
    }
    var eQ = e.i(47133);

    function eJ({
        data: e
    }) {
        let a = (0, n.useRef)(null),
            s = (0, n.useRef)(null),
            r = (0, x.useReduced)(),
            l = (0, L.useInView)(a, {
                once: !0,
                margin: "0px 0px -30% 0px"
            }),
            {
                scrollYProgress: o
            } = (0, q.useScroll)({
                target: a,
                offset: ["start end", "end start"]
            }),
            d = (0, i.useTransform)(o, e => e),
            c = function(e = 3e4) {
                let [t, a] = (0, n.useState)(null);
                return (0, n.useEffect)(() => {
                    let t = () => a(new Date),
                        s = window.setTimeout(t, 0),
                        r = window.setInterval(t, e);
                    return () => {
                        window.clearTimeout(s), window.clearInterval(r)
                    }
                }, [e]), t
            }(2e4),
            m = e.hours,
            h = e.ok && m.some(e => eB(e)),
            u = c && h ? function(e, t, a) {
                let {
                    weekday: s,
                    minutes: r
                } = function(e, t = new Date) {
                    let a, s = {
                        weekday: "long",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: !1
                    };
                    try {
                        a = new Intl.DateTimeFormat("en-GB", { ...s,
                            timeZone: e
                        }).formatToParts(t)
                    } catch {
                        a = new Intl.DateTimeFormat("en-GB", s).formatToParts(t)
                    }
                    let r = e => a.find(t => t.type === e) ? .value ? ? "",
                        n = r("weekday").toLowerCase();
                    return {
                        weekday: eI.includes(n) ? n : "monday",
                        minutes: Number(r("hour")) % 24 * 60 + Number(r("minute"))
                    }
                }(t, a), n = Math.max(0, e.findIndex(e => e.weekday === s)), l = t => e[(n + t + 7) % 7], i = [], o = eB(l(-1));
                o && o.to > 1440 && i.push({
                    from: 0,
                    to: o.to - 1440
                });
                let d = eB(l(0));
                if (d && i.push(d), !e.length || e.every(e => !eB(e))) return {
                    index: n,
                    minutes: r,
                    status: {
                        kind: "unknown"
                    },
                    arcs: i
                };
                if (o && o.to > 1440 && r < o.to - 1440) return {
                    index: n,
                    minutes: r,
                    arcs: i,
                    status: {
                        kind: "open",
                        until: l(-1).close,
                        soon: o.to - 1440 - r <= 45
                    }
                };
                if (d && r >= d.from && r < d.to) return {
                    index: n,
                    minutes: r,
                    arcs: i,
                    status: {
                        kind: "open",
                        until: l(0).close,
                        soon: d.to - r <= 45
                    }
                };
                if (d && r < d.from) return {
                    index: n,
                    minutes: r,
                    arcs: i,
                    status: {
                        kind: "closed",
                        when: "today",
                        time: l(0).open
                    }
                };
                for (let e = 1; e <= 7; e += 1) {
                    let t = l(e);
                    if (eB(t)) return {
                        index: n,
                        minutes: r,
                        arcs: i,
                        status: {
                            kind: "closed",
                            when: 1 === e ? "tomorrow" : t.short,
                            time: t.open
                        }
                    }
                }
                return {
                    index: n,
                    minutes: r,
                    arcs: i,
                    status: {
                        kind: "unknown"
                    }
                }
            }(m, e.timezone, c) : null,
            p = u ? m[u.index] ? .label ? ? null : null;
        return (0, t.jsxs)("section", {
            ref: a,
            id: "hours",
            "aria-labelledby": "hours-title",
            className: "relative scroll-mt-14 overflow-clip bg-ink text-cream",
            children: [(0, t.jsx)(eU, {
                p: d
            }), (0, t.jsxs)("div", {
                className: "relative z-10 mx-auto grid max-w-[1400px] gap-12 px-4 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-40 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-x-20 lg:gap-y-12 lg:pb-28 lg:pt-36",
                children: [(0, t.jsxs)("div", {
                    className: "lg:col-start-2 lg:row-start-1 lg:self-end",
                    children: [(0, t.jsx)(e1, {
                        show: l || !!r,
                        delay: 0,
                        children: (0, t.jsxs)("p", {
                            className: "mb-5 flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.32em] text-gold-hi [font-stretch:120%]",
                            children: [(0, t.jsx)("span", {
                                className: "h-px w-8 bg-gold-hi/60"
                            }), "Hours & finding us"]
                        })
                    }), (0, t.jsxs)("h2", {
                        id: "hours-title",
                        className: "font-display text-[clamp(2.7rem,6.2vw,5.4rem)] font-medium leading-[0.92] tracking-[-0.02em] [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                        children: [(0, t.jsx)(e2, {
                            show: l || !!r,
                            delay: .05,
                            children: "Find us by"
                        }), (0, t.jsx)(e2, {
                            show: l || !!r,
                            delay: .13,
                            children: (0, t.jsx)("span", {
                                className: "foil italic",
                                children: "lantern light."
                            })
                        })]
                    }), (0, t.jsx)(e5, {
                        status: h ? u ? .status ? ? null : {
                            kind: "unknown"
                        },
                        show: l || !!r
                    })]
                }), (0, t.jsx)("div", {
                    ref: s,
                    className: "mx-auto w-full max-w-[26rem] sm:max-w-[34rem] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:-ml-6 lg:max-w-[40rem] lg:self-center",
                    children: (0, t.jsx)(eX, {
                        arcs: u ? .arcs ? ? [],
                        minutes: u ? u.minutes : null,
                        at: c,
                        timezone: e.timezone,
                        locale: e.locale,
                        day: p,
                        lit: l,
                        p: d
                    })
                }), (0, t.jsxs)("div", {
                    className: "lg:col-start-2 lg:row-start-2 lg:self-start",
                    children: [h && (0, t.jsx)(e4, {
                        rows: m,
                        todayIndex: u ? .index ? ? null,
                        show: l || !!r
                    }), (0, t.jsx)(e3, {
                        data: e,
                        show: l || !!r
                    })]
                })]
            })]
        })
    }
    let e0 = [.16, 1, .3, 1];

    function e1({
        show: e,
        delay: a,
        children: s,
        className: n
    }) {
        return (0, t.jsx)(r.motion.div, {
            className: n,
            initial: !1,
            animate: e ? {
                opacity: 1,
                y: 0
            } : {
                opacity: 0,
                y: 22
            },
            transition: {
                duration: .9,
                delay: a,
                ease: e0
            },
            children: s
        })
    }

    function e2({
        show: e,
        delay: a,
        children: s
    }) {
        return (0, t.jsx)("span", {
            className: "line-mask",
            children: (0, t.jsx)(r.motion.span, {
                className: "block",
                initial: !1,
                animate: {
                    y: e ? "0%" : "105%"
                },
                transition: {
                    duration: 1.1,
                    delay: a,
                    ease: e0
                },
                children: s
            })
        })
    }

    function e5({
        status: e,
        show: a
    }) {
        let s = "",
            n = "",
            l = "bg-gold-hi";
        return e ? .kind === "open" ? (s = e.soon ? "Closing soon" : "Open now", n = e.until ? `until ${e.until}` : "", l = e.soon ? "bg-coral" : "bg-[#7fd99a]") : e ? .kind === "closed" ? (s = "Closed", n = e.time ? `opens ${"today"===e.when?"today":e.when??""} ${e.time}`.replace(/\s+/g, " ") : "", l = "bg-coral") : e ? .kind === "unknown" && (s = "Hours unavailable right now", n = "You can still book online", l = "bg-cream/40"), (0, t.jsx)(r.motion.p, {
            "aria-live": "polite",
            className: "mt-8 flex min-h-[3.25rem] flex-wrap items-center gap-x-4 gap-y-1 border-y border-cream/15 py-3",
            initial: !1,
            animate: {
                opacity: e && a ? 1 : 0
            },
            transition: {
                duration: .8,
                delay: .35,
                ease: e0
            },
            children: e && (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsxs)("span", {
                    className: "relative flex h-3 w-3",
                    children: ["open" === e.kind && (0, t.jsx)("span", {
                        className: `absolute inset-0 animate-ping rounded-full opacity-60 ${l}`
                    }), (0, t.jsx)("span", {
                        className: `relative h-3 w-3 rounded-full ${l}`
                    })]
                }), (0, t.jsx)("span", {
                    className: "font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-tight [font-variation-settings:'SOFT'_80,'WONK'_1]",
                    children: s
                }), n && (0, t.jsx)("span", {
                    className: "text-[0.95rem] font-semibold uppercase tracking-[0.16em] text-cream/75 [font-stretch:115%]",
                    children: n
                })]
            })
        })
    }

    function e4({
        rows: e,
        todayIndex: a,
        show: s
    }) {
        return (0, t.jsx)("ul", {
            "aria-label": "Opening hours",
            className: "divide-y divide-cream/10",
            children: e.map((e, n) => {
                let l = n === a,
                    i = eB(e);
                return (0, t.jsxs)(r.motion.li, {
                    className: `grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-2 sm:grid-cols-[7.5rem_minmax(0,1fr)_auto] ${l?"text-gold-hi":e.closed?"text-cream/45":"text-cream/85"}`,
                    initial: !1,
                    animate: s ? {
                        opacity: 1,
                        x: 0
                    } : {
                        opacity: 0,
                        x: 18
                    },
                    transition: {
                        duration: .7,
                        delay: .5 + .07 * n,
                        ease: e0
                    },
                    children: [(0, t.jsxs)("span", {
                        className: "flex items-center gap-2.5 text-[0.95rem] font-semibold",
                        children: [e.label, l && (0, t.jsx)("span", {
                            className: "rounded-full border border-gold-hi/50 px-2 py-0.5 text-[12px] font-bold uppercase leading-none tracking-[0.18em]",
                            children: "Today"
                        })]
                    }), (0, t.jsx)("span", {
                        "aria-hidden": !0,
                        className: "relative hidden h-1.5 rounded-full bg-cream/10 sm:block",
                        children: i && (0, t.jsxs)(t.Fragment, {
                            children: [(0, t.jsx)(r.motion.span, {
                                className: `absolute inset-y-0 origin-left rounded-full ${l?"bg-gold-hi shadow-[0_0_10px_rgb(236_200_119/0.7)]":"bg-cream/45"}`,
                                style: {
                                    left: `${i.from/1440*100}%`,
                                    width: `${(Math.min(i.to,1440)-i.from)/14.4}%`
                                },
                                initial: !1,
                                animate: {
                                    scaleX: +!!s
                                },
                                transition: {
                                    duration: .9,
                                    delay: .6 + .07 * n,
                                    ease: e0
                                }
                            }), i.to > 1440 && (0, t.jsx)("span", {
                                className: `absolute inset-y-0 left-0 rounded-full ${l?"bg-gold-hi":"bg-cream/45"}`,
                                style: {
                                    width: `${(i.to-1440)/1440*100}%`
                                }
                            })]
                        })
                    }), (0, t.jsx)("span", {
                        className: "text-right text-[0.95rem] tabular-nums",
                        children: e.closed || !e.open ? "Closed" : `${e.open} – ${e.close}`
                    })]
                }, e.weekday)
            })
        })
    }

    function e3({
        data: e,
        show: a
    }) {
        return (0, t.jsxs)(e1, {
            show: a,
            delay: 1,
            className: "mt-10 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end",
            children: [(0, t.jsxs)("div", {
                children: [e.address && (0, t.jsx)("address", {
                    className: "whitespace-pre-line text-[1.05rem] not-italic leading-relaxed text-cream/85",
                    children: e.address
                }), (0, t.jsxs)("div", {
                    className: "mt-3 flex flex-wrap gap-x-6",
                    children: [e.mapsUrl && (0, t.jsxs)("a", {
                        href: e.mapsUrl,
                        target: "_blank",
                        rel: "noreferrer",
                        className: "group inline-flex min-h-11 items-center gap-2 text-[0.8rem] font-bold uppercase tracking-[0.2em] text-gold-hi [font-stretch:115%]",
                        children: [(0, t.jsx)("span", {
                            className: "border-b border-gold-hi/40 pb-0.5 transition-colors group-hover:border-gold-hi",
                            children: "Directions"
                        }), (0, t.jsx)("span", {
                            "aria-hidden": !0,
                            className: "transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-0.5",
                            children: "↗"
                        })]
                    }), e.phone && (0, t.jsx)("a", {
                        href: `tel:${e.phone.replace(/[^\d+]/g,"")}`,
                        className: "inline-flex min-h-11 items-center text-[0.8rem] font-bold uppercase tracking-[0.2em] text-gold-hi [font-stretch:115%]",
                        children: (0, t.jsx)("span", {
                            className: "border-b border-gold-hi/40 pb-0.5",
                            children: e.phone
                        })
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "flex flex-wrap gap-3 sm:flex-col sm:items-stretch",
                children: [(0, t.jsx)("a", {
                    href: eQ.BOOK_URL,
                    className: "sign min-h-12 px-6 py-3.5 text-[0.95rem] transition-transform duration-300 ease-out-expo hover:-translate-y-1 active:translate-y-0.5",
                    style: {
                        "--sign": "var(--color-coral)"
                    },
                    children: "Book a table"
                }), e.orderUrl && (0, t.jsx)("a", {
                    href: e.orderUrl,
                    className: "sign min-h-12 px-6 py-3.5 text-[0.95rem] transition-transform duration-300 ease-out-expo hover:-translate-y-1 active:translate-y-0.5",
                    style: {
                        "--sign": "var(--color-teal)"
                    },
                    children: "Order online"
                })]
            })]
        })
    }
    let e6 = e => Math.round(100 * e) / 100,
        e8 = e => Math.min(1, Math.max(0, e));

    function e7(e) {
        let t = e >>> 0;
        return () => {
            let e = Math.imul((t = t + 0x6d2b79f5 | 0) ^ t >>> 15, 1 | t);
            return (((e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e) ^ e >>> 14) >>> 0) / 0x100000000
        }
    }

    function e9() {
        return (0, t.jsx)("style", {
            children: `
.rm-off .rm-a, .rm-off.rm-a { animation-play-state: paused !important; }
@keyframes rm-drift {
  0% { transform: translate3d(0, 0, 0); }
  22% { transform: translate3d(26vw, 9vh, 0); }
  48% { transform: translate3d(58vw, 5vh, 0); }
  74% { transform: translate3d(88vw, 17vh, 0); }
  100% { transform: translate3d(122vw, 13vh, 0); }
}
@keyframes rm-spin { from { transform: rotate(0deg) rotateX(0deg); } to { transform: rotate(360deg) rotateX(720deg); } }
@keyframes rm-flicker {
  0%, 100% { opacity: 1; } 7% { opacity: .84; } 11% { opacity: .98; } 29% { opacity: .78; } 34% { opacity: 1; }
  55% { opacity: .9; } 61% { opacity: .7; } 66% { opacity: .96; } 81% { opacity: .86; }
}
@keyframes rm-mote {
  0% { transform: translate3d(0, 0, 0); opacity: 0; }
  20% { opacity: 1; } 50% { transform: translate3d(1.6vw, -7vh, 0); } 80% { opacity: .75; }
  100% { transform: translate3d(-0.6vw, -15vh, 0); opacity: 0; }
}
@keyframes rm-beam { from { opacity: .45; } to { opacity: 1; } }
@keyframes rm-kb { from { transform: scale(1) translate3d(0, 0, 0); } to { transform: scale(1.05) translate3d(-1.6%, -1.2%, 0); } }
@keyframes rm-rays { from { opacity: .6; transform: rotate(-2deg); } to { opacity: 1; transform: rotate(2deg); } }
`
        })
    }
    let te = [
        ["#ff8aa1", "#de4764"],
        ["#ff7a5c", "#e2553e"],
        ["#ffb35c", "#e97a1e"],
        ["#ffc0cc", "#f08aa0"],
        ["#f0404f", "#b81d2e"],
        ["#fff6ea", "#f2d6c4"]
    ];

    function tt({
        count: e,
        seed: a = 7,
        className: s
    }) {
        let r = (0, n.useMemo)(() => {
            let t = e7(a);
            return Array.from({
                length: e
            }, (e, a) => {
                let s = 13 + 12 * t(),
                    r = 7 + 9 * t();
                return {
                    i: a,
                    top: e6(-12 + 78 * t()),
                    dur: e6(s),
                    delay: e6(-t() * s),
                    spin: e6(3 + 5 * t()),
                    spinDelay: e6(-(6 * t())),
                    w: e6(r),
                    h: e6(r * (.62 + .25 * t())),
                    c: te[a % te.length],
                    o: e6(.7 + .3 * t())
                }
            })
        }, [e, a]);
        return (0, t.jsx)("div", {
            "aria-hidden": !0,
            className: `pointer-events-none absolute inset-0 overflow-hidden ${s??""}`,
            children: r.map(e => (0, t.jsx)("span", {
                className: "rm-a absolute left-[-8%] block",
                style: {
                    top: `${e.top}%`,
                    animation: `rm-drift ${e.dur}s ease-in-out ${e.delay}s infinite`
                },
                children: (0, t.jsx)("span", {
                    className: "rm-a block",
                    style: {
                        width: e.w,
                        height: e.h,
                        opacity: e.o,
                        borderRadius: "0 100% 0 100%",
                        background: `radial-gradient(circle at 30% 30%, ${e.c[0]}, ${e.c[1]})`,
                        animation: `rm-spin ${e.spin}s linear ${e.spinDelay}s infinite`
                    }
                })
            }, e.i))
        })
    }

    function ta({
        count: e,
        seed: a = 3,
        className: s
    }) {
        let r = (0, n.useMemo)(() => {
            let t = e7(a);
            return Array.from({
                length: e
            }, (e, a) => {
                let s = 7 + 8 * t(),
                    r = 1.6 + 2.6 * t();
                return {
                    i: a,
                    left: e6(100 * t()),
                    top: e6(18 + 80 * t()),
                    dur: e6(s),
                    delay: e6(-t() * s),
                    s: e6(r)
                }
            })
        }, [e, a]);
        return (0, t.jsx)("div", {
            "aria-hidden": !0,
            className: `pointer-events-none absolute inset-0 overflow-hidden ${s??""}`,
            children: r.map(e => (0, t.jsx)("span", {
                className: "rm-a absolute block rounded-full",
                style: {
                    left: `${e.left}%`,
                    top: `${e.top}%`,
                    width: e.s,
                    height: e.s,
                    background: "#ffe2ad",
                    boxShadow: `0 0 ${e6(2.5*e.s)}px ${e6(.8*e.s)}px rgb(255 186 100 / 0.55)`,
                    animation: `rm-mote ${e.dur}s ease-in-out ${e.delay}s infinite`
                }
            }, e.i))
        })
    }

    function ts({
        className: e
    }) {
        return (0, t.jsx)("div", {
            "aria-hidden": !0,
            className: `pointer-events-none absolute inset-0 overflow-hidden ${e??""}`,
            children: (0, t.jsx)("div", {
                className: "absolute -left-[10%] -top-[40%] h-[150%] w-[120%] origin-top-left rotate-[22deg]",
                style: {
                    WebkitMaskImage: "linear-gradient(180deg, black 10%, transparent 80%)",
                    maskImage: "linear-gradient(180deg, black 10%, transparent 80%)"
                },
                children: [{
                    left: 2,
                    w: 10,
                    d: 6.5,
                    delay: 0,
                    o: .5
                }, {
                    left: 18,
                    w: 16,
                    d: 8,
                    delay: -2,
                    o: .36
                }, {
                    left: 40,
                    w: 8,
                    d: 5.5,
                    delay: -4,
                    o: .5
                }, {
                    left: 55,
                    w: 20,
                    d: 9,
                    delay: -1,
                    o: .3
                }, {
                    left: 80,
                    w: 11,
                    d: 7,
                    delay: -3,
                    o: .42
                }].map(e => (0, t.jsx)("span", {
                    className: "rm-a absolute inset-y-0 block",
                    style: {
                        left: `${e.left}%`,
                        width: `${e.w}%`,
                        background: `linear-gradient(90deg, transparent, rgb(255 236 190 / ${e.o}) 50%, transparent)`,
                        animation: `rm-beam ${e.d}s ease-in-out ${e.delay}s infinite alternate`
                    }
                }, e.left))
            })
        })
    }

    function tr({
        x: e,
        y: a,
        size: s,
        seed: r,
        strength: n = .7,
        style: l
    }) {
        let i = e7(r),
            o = e6(2.8 + 2.4 * i()),
            d = e6(-(4 * i()));
        return (0, t.jsx)("span", {
            "aria-hidden": !0,
            className: "rm-a pointer-events-none absolute block -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen",
            style: {
                left: `${e}%`,
                top: `${a}%`,
                width: s,
                height: s,
                background: `radial-gradient(closest-side, rgb(255 214 140 / ${n}), rgb(255 160 70 / ${e6(.3*n)}) 50%, transparent)`,
                animation: `rm-flicker ${o}s linear ${d}s infinite`,
                ...l
            }
        })
    }
    let tn = [{
        x: 24.8,
        y: 8,
        s: 1
    }, {
        x: 27.2,
        y: 13.2,
        s: 1
    }, {
        x: 41.2,
        y: 13.6,
        s: .8
    }, {
        x: 55.1,
        y: 11.2,
        s: 1.4
    }, {
        x: 50.9,
        y: 15.6,
        s: .8
    }, {
        x: 78.7,
        y: 10.5,
        s: .8
    }, {
        x: 84.4,
        y: 12,
        s: 1.1
    }, {
        x: 5.1,
        y: 15.6,
        s: .9
    }, {
        x: 34.6,
        y: 15,
        s: .7
    }];

    function tl({
        amount: e,
        ox: a = 59,
        oy: s = 30
    }) {
        let l = (0, n.useMemo)(() => {
                let e = e7(11),
                    t = [],
                    r = 0;
                for (; r < 150;) {
                    let a = 4 + 9 * e(),
                        s = 2 + 5 * e(),
                        n = e6(.16 + .28 * e());
                    t.push(`transparent ${e6(r+a)}deg`, `rgb(255 214 150 / ${n}) ${e6(r+a+s/2)}deg`, `transparent ${e6(r+a+s)}deg`), r += a + s
                }
                return `conic-gradient(from 105deg at ${a}% ${s}%, transparent 0deg, ${t.join(", ")}, transparent 360deg)`
            }, [a, s]),
            o = (0, i.useTransform)(e, e => .75 + .35 * e);
        return (0, t.jsxs)(r.motion.div, {
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-0 will-change-[opacity]",
            style: {
                opacity: e
            },
            children: [(0, t.jsx)("div", {
                className: "absolute inset-0 mix-blend-screen",
                style: {
                    background: `radial-gradient(ellipse 26% 34% at ${a}% ${s+4}%, rgb(255 214 150 / 0.55), rgb(255 170 80 / 0.18) 55%, transparent)`
                }
            }), (0, t.jsx)(r.motion.div, {
                className: "absolute inset-0 will-change-transform",
                style: {
                    scale: o,
                    transformOrigin: `${a}% ${s}%`
                },
                children: (0, t.jsx)("div", {
                    className: "rm-a absolute inset-0 mix-blend-screen",
                    style: {
                        background: l,
                        transformOrigin: `${a}% ${s}%`,
                        WebkitMaskImage: `radial-gradient(ellipse 70% 80% at ${a}% ${s}%, black, transparent 78%)`,
                        maskImage: `radial-gradient(ellipse 70% 80% at ${a}% ${s}%, black, transparent 78%)`,
                        animation: "rm-rays 3.4s ease-in-out infinite alternate"
                    }
                })
            })]
        })
    }

    function ti({
        draw: e,
        inside: a,
        inset: s = 10
    }) {
        let n = (0, i.useTransform)(e, e => 1 - e8(e)),
            l = a ? "var(--color-gold-hi)" : "var(--color-bottle)",
            o = {
                fill: "none",
                stroke: l,
                strokeWidth: 1.25,
                vectorEffect: "non-scaling-stroke",
                pathLength: 1,
                strokeDasharray: "1 1"
            };
        return (0, t.jsxs)("svg", {
            "aria-hidden": !0,
            viewBox: "0 0 300 400",
            preserveAspectRatio: "none",
            className: "pointer-events-none absolute overflow-visible",
            style: {
                inset: -s,
                width: `calc(100% + ${2*s}px)`,
                height: `calc(100% + ${2*s}px)`
            },
            children: [(0, t.jsx)("path", {
                d: "M0 400V150A150 150 0 0 1 300 150V400Z",
                fill: "none",
                stroke: l,
                strokeOpacity: a ? .18 : .14,
                strokeWidth: 1,
                vectorEffect: "non-scaling-stroke"
            }), (0, t.jsx)(r.motion.path, {
                d: "M150 400H0V150A150 150 0 0 1 150 0",
                ...o,
                strokeOpacity: a ? .75 : .45,
                style: {
                    strokeDashoffset: n
                }
            }), (0, t.jsx)(r.motion.path, {
                d: "M150 400H300V150A150 150 0 0 0 150 0",
                ...o,
                strokeOpacity: a ? .75 : .45,
                style: {
                    strokeDashoffset: n
                }
            })]
        })
    }

    function to({
        open: e
    }) {
        let a = (0, i.useTransform)(e, e => `${e6(-120+360*e8((e-.5)/.5))}%`),
            s = (0, i.useTransform)(e, e => +(e > .5 && e < .995));
        return (0, t.jsx)(r.motion.span, {
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-y-0 left-0 block w-1/2 will-change-transform mix-blend-screen",
            style: {
                x: a,
                opacity: s,
                background: "linear-gradient(100deg, transparent 20%, rgb(255 240 210 / 0.38) 50%, transparent 80%)"
            }
        })
    }

    function td({
        open: e,
        from: a,
        children: s,
        className: n
    }) {
        let l = (0, i.useTransform)(e, e => `${e6((1-tc(e8((e-a)/.3)))*110)}%`);
        return (0, t.jsx)("span", {
            className: "block overflow-clip pb-[0.22em] -mb-[0.22em]",
            children: (0, t.jsx)(r.motion.span, {
                className: `block ${n??""}`,
                style: {
                    y: l
                },
                children: s
            })
        })
    }
    let tc = e => 1 - Math.pow(1 - e, 3);

    function tm({
        stop: e,
        n: a,
        open: s,
        max: r = 30,
        className: n,
        lineClass: l
    }) {
        let i = (0, K.useMotionValue)(1),
            o = s ? ? i,
            d = "in" === e.place,
            c = function(e, t) {
                let a = t => {
                        let a = [],
                            s = "";
                        for (let r of e.split(" ")) s && (s + " " + r).length > t ? (a.push(s), s = r) : s = s ? s + " " + r : r;
                        return s && a.push(s), a
                    },
                    s = a(t);
                for (let r = Math.ceil(e.length / s.length); r < t; r++) {
                    let e = a(r);
                    if (e.length <= s.length) return e
                }
                return s
            }(e.line, r);
        return (0, t.jsxs)("div", {
            className: n,
            children: [(0, t.jsx)("p", {
                className: `text-[0.75rem] font-bold uppercase tracking-[0.26em] [font-stretch:120%] ${d?"text-gold-hi":"text-bottle"}`,
                children: (0, t.jsxs)(td, {
                    open: o,
                    from: .45,
                    className: "flex items-baseline gap-3",
                    children: [(0, t.jsx)("span", {
                        className: "font-display text-[1.05rem] font-medium italic tracking-normal [font-stretch:100%] [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                        children: String(a).padStart(2, "0")
                    }), e.label]
                })
            }), (0, t.jsxs)("p", {
                className: `mt-2 font-display text-[1.15rem] leading-snug [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_36] ${d?"text-cream/85":"text-ink/80"} ${l??""}`,
                children: [(0, t.jsx)("span", {
                    className: "sr-only",
                    children: e.line
                }), (0, t.jsx)("span", {
                    "aria-hidden": !0,
                    className: "invisible block h-0 overflow-hidden whitespace-nowrap",
                    children: e.line
                }), (0, t.jsx)("span", {
                    "aria-hidden": !0,
                    children: c.map((e, a) => (0, t.jsx)(td, {
                        open: o,
                        from: .54 + .09 * a,
                        children: e
                    }, a))
                })]
            })]
        })
    }
    let th = ["#0c2819", "#133722", "#1b4a2e", "#0f301f"],
        tx = ["#c4622d", "#b8405a", "#d4543e", "#e0788c", "#e89a3c"];

    function tu(e, t, a, s, r) {
        return {
            d: `M0 0Q${e6(r)} ${e6(-(.45*a))} 0 ${e6(-a)}Q${e6(-r)} ${e6(-(.45*a))} 0 0Z`,
            t: `translate(${e6(e)} ${e6(t)}) rotate(${e6(s)})`
        }
    }

    function tp({
        x: e,
        y: a,
        r: s,
        c: r,
        k: n
    }) {
        return (0, t.jsxs)("g", {
            children: [
                [0, 72, 144, 216, 288].map(l => {
                    let i = (l + 17 * n) * Math.PI / 180;
                    return (0, t.jsx)("circle", {
                        cx: e6(e + Math.cos(i) * s * .62),
                        cy: e6(a + Math.sin(i) * s * .62),
                        r: e6(.55 * s),
                        fill: r
                    }, l)
                }), (0, t.jsx)("circle", {
                    cx: e6(e),
                    cy: e6(a),
                    r: e6(.32 * s),
                    fill: "#e7b04a"
                })
            ]
        })
    }

    function tf({
        kind: e,
        seed: a,
        className: s,
        style: r
    }) {
        let l = (0, n.useId)().replace(/:/g, ""),
            i = (0, n.useMemo)(() => {
                let t = e7(a),
                    s = [],
                    r = [],
                    n = "",
                    l = "0 0 100 300";
                if ("vine" === e) {
                    let e = 200 + 90 * t(),
                        l = 8 + 10 * t(),
                        i = [];
                    for (let t = 0; t <= e; t += 6) i.push([50 + Math.sin(t / 38 + a) * l * (t / e + .3), t]);
                    n = "M" + i.map(([e, t]) => `${e6(e)} ${e6(t)}`).join("L"), i.forEach(([a, n], l) => {
                        if (l % 2 || n < 6) return;
                        let i = l % 4 == 0 ? 1 : -1,
                            o = .6 + n / e * .2 + .35 * t();
                        s.push({ ...tu(a, n, 22 * o, i * (55 + 40 * t()) + 180, 9 * o),
                            c: th[Math.floor(t() * th.length)]
                        }), .2 > t() && r.push({
                            x: a + 8 * i,
                            y: n + 4,
                            r: 5 + 3 * t(),
                            c: tx[Math.floor(t() * tx.length)]
                        })
                    });
                    let [o, d] = i[i.length - 1];
                    for (let e = 0; e < 3; e++) r.push({
                        x: o + (e - 1) * 8,
                        y: d + 4 + e % 2 * 7,
                        r: 6 + 2 * t(),
                        c: tx[Math.floor(t() * tx.length)]
                    })
                } else if ("swag" === e) {
                    l = "0 0 400 120";
                    let e = 60 + 30 * t(),
                        a = [];
                    for (let t = 0; t <= 50; t++) {
                        let s = t / 50;
                        a.push([400 * s, 4 + 4 * e * s * (1 - s)])
                    }
                    n = "M" + a.map(([e, t]) => `${e6(e)} ${e6(t)}`).join("L"), a.forEach(([e, a], n) => {
                        let l = .7 + .5 * t();
                        s.push({ ...tu(e, a, 20 * l, 90 + (t() - .5) * 160, 8 * l),
                            c: th[Math.floor(t() * th.length)]
                        }), n % 3 == 1 && r.push({
                            x: e + (t() - .5) * 8,
                            y: a + (t() - .3) * 8,
                            r: 6 + 3.5 * t(),
                            c: tx[Math.floor(t() * tx.length)]
                        })
                    })
                } else {
                    l = "0 0 240 160";
                    for (let e = 0; e < 9; e++) {
                        let e = 30 + 180 * t(),
                            a = -60 + 120 * t(),
                            r = 60 + 90 * t();
                        s.push({ ...tu(e, 172, r, a, 14 + 12 * t()),
                            c: th[Math.floor(t() * th.length)]
                        })
                    }
                    if (.8 > t()) {
                        let e = 60 + 120 * t();
                        n = `M${e6(e)} 170Q${e6(e+10)} 100 ${e6(e-4)} 50`, r.push({
                            x: e - 4,
                            y: 46,
                            r: 9,
                            c: tx[Math.floor(t() * tx.length)]
                        }), r.push({
                            x: e + 8,
                            y: 58,
                            r: 7,
                            c: tx[Math.floor(t() * tx.length)]
                        })
                    }
                }
                return {
                    leaves: s,
                    flowers: r,
                    stem: n,
                    vb: l
                }
            }, [e, a]);
        return (0, t.jsxs)("svg", {
            "aria-hidden": !0,
            viewBox: i.vb,
            className: `pointer-events-none absolute overflow-visible ${s??""}`,
            style: r,
            children: [(0, t.jsx)("defs", {
                children: (0, t.jsx)("filter", {
                    id: `fg${l}`,
                    x: "-20%",
                    y: "-20%",
                    width: "140%",
                    height: "140%",
                    children: (0, t.jsx)("feGaussianBlur", {
                        stdDeviation: "swag" === e ? 2.2 : 1.6
                    })
                })
            }), (0, t.jsxs)("g", {
                filter: `url(#fg${l})`,
                children: [i.stem && (0, t.jsx)("path", {
                    d: i.stem,
                    stroke: "#0f2c1c",
                    strokeWidth: "swag" === e ? 3 : 2.2,
                    fill: "none"
                }), i.leaves.map((e, a) => (0, t.jsx)("path", {
                    d: e.d,
                    transform: e.t,
                    fill: e.c
                }, a)), i.flowers.map((e, a) => (0, t.jsx)(tp, {
                    x: e.x,
                    y: e.y,
                    r: e.r,
                    c: e.c,
                    k: a
                }, a))]
            })]
        })
    }
    let tg = [{
            src: "/images/room/terrace-planters.jpg",
            alt: "Mila's front terrace in daylight: long grey planters full of red, orange and pink flowers and a small conifer, black café chairs behind them, and the wave-tile fascia above.",
            place: "out",
            label: "Out front",
            line: "Flowers first. Follow the planters and you've found us.",
            size: .58,
            lift: -.05
        }, {
            src: "/images/room/terrace-tables.jpg",
            alt: "Tables on Mila's terrace in the sun, lined with flower planters, the open café front and hanging lights behind.",
            place: "out",
            label: "The terrace",
            line: "Tables in the sun, flowers at your elbow and the street drifting by.",
            size: .5,
            lift: .08
        }, {
            src: "/images/room/terrace-through-doors.jpg",
            alt: "Looking out from inside Mila through wide-open bi-fold doors to the terrace, under a ceiling edge strung with a garland of flowers and two glowing lanterns.",
            place: "in",
            label: "Look back",
            line: "On warm days the doors fold away and the terrace and the room become one.",
            size: .6,
            lift: -.04,
            glow: !0
        }, {
            src: "/images/room/room-wide.jpg",
            alt: "Mila's room from the counter: amber lanterns hanging from a flower-garland ceiling, marble floor, dark tables and green chairs by the windows.",
            place: "in",
            label: "Under the flowers",
            line: "Look up. The ceiling is strung with flowers and the lanterns hang low.",
            size: .5,
            lift: .07,
            glow: !0
        }, {
            src: "/images/room/counter-lanterns.jpg",
            alt: "The long dark counter at Mila with round trays and a till, brass lanterns overhead and a polished marble floor running to the windows.",
            place: "in",
            label: "The counter",
            line: "Marble underfoot, brass overhead. Come and say hello.",
            size: .56,
            lift: -.06,
            glow: !0
        }, {
            src: "/images/room/back-bar-badge.jpg",
            alt: "Mila's back bar: the round Mila badge in its green and terracotta tile ring on a dark marble wall, above the coffee machine, grinder and shelves of cups.",
            place: "in",
            label: "The back bar",
            line: "The badge from over the door hangs here too, above the grinder.",
            size: .62,
            lift: .03
        }, {
            src: "/images/room/stone-counter.jpg",
            alt: "A stacked-slate counter with a lit glass cabinet, the Mila badge on the back wall and green boucle chairs in the foreground.",
            place: "in",
            label: "Stone and glass",
            line: "Stacked slate, a lit cabinet and something sweet behind the glass.",
            size: .48,
            lift: .09,
            glow: !0
        }, {
            src: "/images/room/table-back-bar.jpg",
            alt: "A dark marble table laid with napkins, surrounded by olive boucle chairs, facing Mila's lit back bar and badge.",
            place: "in",
            label: "Your table",
            line: "Marble tables and soft green chairs. Stay for one coffee, or three.",
            size: .56,
            lift: -.05
        }, {
            src: "/images/room/arches-lanterns.jpg",
            alt: "Mila's arched alcoves: textured cream arches set into a sage wall, a brass lantern glowing overhead, and tables with olive boucle chairs.",
            place: "in",
            label: "The arches",
            line: "Our favourite corner: sage walls, cream arches and lantern light.",
            size: .66,
            lift: 0,
            glow: !0
        }],
        tb = "Mind the step.",
        tv = "Come in, it's warmer under the lanterns.",
        tj = "Stay until the lanterns come on.",
        ty = "When we're open",
        tw = "#0e271e";

    function t_({
        className: e
    }) {
        return (0, t.jsxs)("div", {
            className: e,
            children: [(0, t.jsx)("p", {
                className: "mb-5 text-[0.75rem] font-bold uppercase tracking-[0.32em] text-bottle [font-stretch:120%]",
                children: "The room · Pull up a chair"
            }), (0, t.jsxs)("h2", {
                className: "font-display text-[clamp(2.9rem,6.2vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.025em] text-ink [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                children: ["From the terrace to your ", (0, t.jsx)("span", {
                    className: "foil italic",
                    children: "table."
                })]
            }), (0, t.jsx)("p", {
                className: "mt-6 max-w-sm text-base leading-relaxed text-ink/70",
                children: "A short walk through Mila, from the flowers out front to the lanterns inside."
            })]
        })
    }

    function tN({
        still: e
    }) {
        let a = tg.filter(e => "out" === e.place),
            s = tg.filter(e => "in" === e.place),
            r = (0, n.useRef)(null),
            l = (0, n.useRef)(null),
            i = (0, L.useInView)(r, {
                margin: "80px 0px"
            }),
            o = (0, L.useInView)(l, {
                margin: "80px 0px"
            });
        return (0, t.jsxs)("section", {
            id: "room",
            "aria-label": "The room",
            className: "relative overflow-clip bg-cream",
            children: [!e && (0, t.jsx)(e9, {}), (0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "pointer-events-none absolute -left-[30vw] -top-[10vh] h-[90vw] w-[90vw] rounded-full",
                style: {
                    background: "radial-gradient(closest-side, rgb(255 214 130 / 0.45), transparent)"
                }
            }), (0, t.jsxs)("div", {
                ref: r,
                className: `relative ${i?"":"rm-off"}`,
                children: [!e && (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)(ts, {
                        className: "opacity-60"
                    }), (0, t.jsx)(tt, {
                        count: 11,
                        seed: 4,
                        className: "z-[2]"
                    })]
                }), (0, t.jsxs)("div", {
                    className: "relative mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 lg:pt-32",
                    children: [(0, t.jsx)(t_, {
                        className: "max-w-2xl"
                    }), (0, t.jsx)("ol", {
                        className: "mt-12 grid grid-cols-2 items-start gap-x-3 gap-y-10 sm:gap-x-6 lg:mt-16 lg:max-w-4xl lg:gap-12",
                        children: a.map(a => (0, t.jsx)(t$, {
                            stop: a,
                            n: tg.indexOf(a) + 1,
                            still: e
                        }, a.src))
                    })]
                })]
            }), (0, t.jsx)("div", {
                className: "relative px-2 sm:px-4",
                children: (0, t.jsxs)("div", {
                    ref: l,
                    className: `relative rounded-t-[999px] pb-24 ${o?"":"rm-off"}`,
                    style: {
                        background: tw
                    },
                    children: [!e && (0, t.jsx)(ta, {
                        count: 14,
                        seed: 6,
                        className: "rounded-t-[999px]"
                    }), (0, t.jsx)(tk, {
                        still: e
                    }), (0, t.jsx)("ol", {
                        className: "relative mx-auto mt-16 grid max-w-6xl grid-cols-2 items-start gap-x-3 gap-y-12 px-3 sm:gap-x-6 sm:px-8 lg:grid-cols-3 lg:gap-12",
                        children: s.map(a => (0, t.jsx)(t$, {
                            stop: a,
                            n: tg.indexOf(a) + 1,
                            still: e
                        }, a.src))
                    }), (0, t.jsxs)("div", {
                        className: "relative mx-auto mt-24 max-w-xl px-5 text-center",
                        children: [(0, t.jsxs)("p", {
                            className: "font-display text-[clamp(3rem,13vw,6rem)] font-medium leading-[0.9] tracking-[-0.03em] text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                            children: ["Pull up a ", (0, t.jsx)("span", {
                                className: "foil italic",
                                children: "chair."
                            })]
                        }), (0, t.jsx)("p", {
                            className: "mx-auto mt-5 max-w-xs text-base leading-relaxed text-cream/70",
                            children: tj
                        }), (0, t.jsxs)("a", {
                            href: "#hours",
                            className: "mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-gold/60 px-6 text-[0.75rem] font-bold uppercase tracking-[0.24em] text-gold-hi [font-stretch:120%]",
                            children: [ty, " ", (0, t.jsx)("span", {
                                "aria-hidden": !0,
                                children: "↓"
                            })]
                        })]
                    })]
                })
            })]
        })
    }

    function tk({
        still: e
    }) {
        let a = (0, n.useRef)(null),
            {
                scrollYProgress: s
            } = (0, q.useScroll)({
                target: a,
                offset: ["start end", "end start"]
            }),
            l = (0, i.useTransform)(s, [0, 1], [1, 1.16]),
            o = (0, i.useTransform)(s, e => Math.pow(Math.sin(Math.min(1, Math.max(0, (e - .05) / .8)) * Math.PI), 1.2));
        return (0, t.jsxs)("div", {
            ref: a,
            className: "relative mx-auto max-w-xl px-6 pt-[14vw] text-center sm:pt-24",
            children: [!e && (0, t.jsx)(r.motion.div, {
                "aria-hidden": !0,
                className: "pointer-events-none absolute -inset-x-6 bottom-[-12%] h-[70%] will-change-[opacity]",
                style: {
                    opacity: o,
                    background: "radial-gradient(closest-side, rgb(255 190 110 / 0.3), rgb(255 160 80 / 0.08) 60%, transparent)"
                }
            }), (0, t.jsxs)("div", {
                className: "relative aspect-[4/5] overflow-hidden rounded-t-[999px] shadow-[0_0_80px_-10px_rgb(255_176_84/0.35)]",
                children: [(0, t.jsx)(r.motion.div, {
                    className: "absolute inset-0",
                    style: {
                        scale: e ? 1 : l
                    },
                    children: (0, t.jsx)(G.default, {
                        src: "/images/room/doorway.jpg",
                        alt: "Mila's glass doors open at dusk: a ramp between flower planters leads into the lantern-lit room.",
                        fill: !0,
                        sizes: "(min-width: 640px) 36rem, 88vw",
                        className: "object-cover"
                    })
                }), (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#0e271e]/85 via-[#0e271e]/35 to-transparent"
                }), !e && (0, t.jsxs)(r.motion.div, {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute inset-0 will-change-transform",
                    style: {
                        scale: l
                    },
                    children: [tn.map((e, a) => (0, t.jsx)(tr, {
                        x: Math.round((e.x - 10) / .8 * 10) / 10,
                        y: e.y,
                        size: `${(11*e.s).toFixed(1)}%`,
                        seed: a + 20,
                        strength: .75
                    }, a)), (0, t.jsx)(tl, {
                        amount: o,
                        ox: 61,
                        oy: 30
                    })]
                }), (0, t.jsx)("p", {
                    className: "absolute inset-x-0 top-[17%] font-display text-[clamp(2.4rem,10vw,4.2rem)] font-medium leading-none tracking-[-0.02em] text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                    children: tb
                })]
            }), (0, t.jsx)("p", {
                className: "mx-auto mt-6 max-w-[20rem] font-display text-[1.1rem] italic leading-snug text-cream/85 [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_36]",
                children: tv
            })]
        })
    }

    function t$({
        stop: e,
        n: a,
        still: s
    }) {
        let l = (0, n.useRef)(null),
            {
                scrollYProgress: o
            } = (0, q.useScroll)({
                target: l,
                offset: ["start end", "center center"]
            }),
            {
                scrollYProgress: d
            } = (0, q.useScroll)({
                target: l,
                offset: ["start end", "end start"]
            }),
            c = (0, i.useTransform)(o, e => {
                let t = Math.min(1, Math.max(0, e)),
                    a = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
                    s = (1 - a) * 40;
                return `inset(${((1-a)*24).toFixed(2)}% ${s.toFixed(2)}% 0% ${s.toFixed(2)}% round 999px 999px 0 0)`
            }),
            m = (0, i.useTransform)(d, e => `${-((e-.5)*14)}%`),
            h = (0, i.useTransform)(o, e => 1.3 - .18 * Math.min(1, Math.max(0, e))),
            x = (0, i.useTransform)(o, e => Math.min(1, Math.max(0, e))),
            u = (0, i.useTransform)(o, () => 1),
            p = (0, i.useTransform)(o, e => Math.min(1, Math.max(0, 1.3 * e))),
            f = "in" === e.place,
            g = a % 2 == 1;
        return (0, t.jsxs)("li", {
            ref: l,
            className: `relative w-full ${g?"":"mt-14 lg:mt-0"}`,
            children: [(0, t.jsxs)("div", {
                className: "relative aspect-[3/4]",
                children: [(0, t.jsx)(ti, {
                    draw: s ? u : x,
                    inside: f,
                    inset: 7
                }), e.glow && (0, t.jsx)("span", {
                    "aria-hidden": !0,
                    className: "rm-a pointer-events-none absolute -top-[18%] left-1/2 h-[60%] w-[130%] -translate-x-1/2 rounded-full",
                    style: {
                        background: "radial-gradient(closest-side, rgb(255 180 90 / 0.28), transparent)",
                        animation: s ? void 0 : `rm-flicker ${(3.3+a%4*.41).toFixed(2)}s linear ${(-(.9*a)).toFixed(2)}s infinite`
                    }
                }), (0, t.jsxs)(r.motion.div, {
                    className: `absolute inset-0 overflow-hidden rounded-t-[999px] ${f?"bg-black/30":"bg-bottle/10"}`,
                    style: {
                        clipPath: s ? "none" : c,
                        WebkitClipPath: s ? "none" : c
                    },
                    children: [(0, t.jsx)(r.motion.div, {
                        className: `absolute -inset-y-[9%] inset-x-0 ${s?"":"will-change-transform"}`,
                        style: {
                            y: s ? "0%" : m,
                            scale: s ? 1 : h
                        },
                        children: (0, t.jsx)("div", {
                            className: "rm-a absolute inset-0",
                            style: s ? void 0 : {
                                animation: `rm-kb ${16+a%3*3}s ease-in-out ${-(2.3*a)}s infinite alternate`
                            },
                            children: (0, t.jsx)(G.default, {
                                src: e.src,
                                alt: e.alt,
                                fill: !0,
                                sizes: "(min-width: 1024px) 33vw, 48vw",
                                className: "object-cover"
                            })
                        })
                    }), !s && (0, t.jsx)(to, {
                        open: x
                    })]
                })]
            }), (0, t.jsx)(tm, {
                stop: e,
                n: a,
                open: s ? null : p,
                max: s ? 999 : 18,
                className: "mt-4 max-w-[20rem] lg:mt-6",
                lineClass: "text-[0.98rem]! lg:text-[1.15rem]!"
            })]
        })
    }
    let tM = e => Math.min(1, Math.max(0, e));

    function tT() {
        let e = (0, n.useRef)(null),
            a = (0, n.useRef)(null),
            s = (0, n.useRef)(null),
            [l, o] = (0, n.useState)({
                vw: 1440,
                vh: 900,
                track: 0,
                out: 0
            });
        (0, n.useLayoutEffect)(() => {
            let e = () => {
                let e = a.current;
                e && o({
                    vw: window.innerWidth,
                    vh: window.innerHeight,
                    track: e.scrollWidth,
                    out: s.current ? .offsetWidth ? ? 0
                })
            };
            e();
            let t = new ResizeObserver(e);
            return a.current && t.observe(a.current), window.addEventListener("resize", e), () => {
                t.disconnect(), window.removeEventListener("resize", e)
            }
        }, []);
        let c = Math.max(0, l.track - l.vw),
            {
                scrollYProgress: m
            } = (0, q.useScroll)({
                target: e,
                offset: ["start start", "end end"]
            }),
            h = (0, i.useTransform)(m, e => e),
            x = (0, i.useTransform)(h, e => -e * c),
            u = (0, i.useTransform)(h, e => -30 + 60 * e),
            p = (0, i.useTransform)(h, e => -e * c * 1.4),
            f = (0, i.useTransform)(h, e => e * c * .44999999999999996),
            g = l.vh,
            b = (0, i.useTransform)(h, e => Math.min(1, Math.max(0, (l.out - e * c) / (.55 * l.vw)))),
            v = (0, i.useTransform)(h, e => Math.min(1, Math.max(0, (l.out - e * c - .45 * l.vw) / (.45 * l.vw)))),
            j = (0, i.useTransform)(h, e => Math.min(1, Math.max(0, (.9 * l.vw - (l.out + g - e * c)) / (.5 * l.vw)))),
            y = (0, L.useInView)(e, {
                margin: "100px 0px"
            }),
            [w, _] = (0, n.useState)(!0),
            [N, k] = (0, n.useState)(!1);
        P(b, "change", e => _(e > .001)), P(j, "change", e => k(e > .001));
        let $ = (0, n.useMemo)(() => (function({
                vw: e,
                vh: t
            }, a) {
                if (!a) return [];
                let s = e7(42),
                    r = ["swag", "vine", "tip", "swag", "vine", "vine", "tip", "swag"],
                    n = [],
                    l = .8 * e,
                    i = 0,
                    o = 1.4 * a + .2 * e;
                for (; l < o && i < 40;) {
                    let a = r[i % r.length],
                        o = "swag" === a ? {
                            left: l,
                            top: -(.03 * t),
                            width: Math.round(e * (.34 + .12 * s())),
                            height: "auto"
                        } : "vine" === a ? {
                            left: l,
                            top: -(.03 * t),
                            height: Math.round(t * (.36 + .16 * s())),
                            width: "auto"
                        } : {
                            left: l,
                            bottom: -(.06 * t),
                            height: Math.round(t * (.15 + .05 * s())),
                            width: "auto"
                        };
                    n.push({
                        i,
                        kind: a,
                        seed: 7 * i + 3,
                        style: o
                    }), l += Math.round(e * (.26 + .2 * s())), i++
                }
                return n
            })(l, c), [l, c]),
            M = (0, n.useMemo)(() => (function({
                vw: e,
                vh: t,
                out: a
            }, s) {
                if (!s) return [];
                let r = e7(17),
                    n = a + t,
                    l = .55 * s - n + e,
                    i = [],
                    o = -.44999999999999996 * n - .55 * e,
                    d = 0;
                for (; o < l && d < 40;) i.push({
                    i: d,
                    left: Math.round(o),
                    top: Math.round(-18 + 40 * r()),
                    size: Math.round(48 + 30 * r()),
                    o: Math.round((.16 + .12 * r()) * 100) / 100,
                    d: Math.round((4.5 + 3 * r()) * 100) / 100,
                    delay: Math.round(-(100 * (5 * r()))) / 100
                }), o += e * (.28 + .16 * r()), d++;
                return i
            })(l, c), [l, c]),
            T = tg.filter(e => "out" === e.place),
            z = tg.filter(e => "in" === e.place);
        return (0, t.jsxs)("section", {
            ref: e,
            id: "room",
            "aria-label": "The room",
            className: `relative bg-cream ${y?"":"rm-off"}`,
            style: {
                height: l.track ? c + l.vh : "560svh"
            },
            children: [(0, t.jsx)(e9, {}), (0, t.jsxs)("div", {
                className: "sticky top-0 h-svh overflow-clip",
                children: [(0, t.jsxs)(r.motion.div, {
                    ref: a,
                    style: {
                        x
                    },
                    className: "flex h-full w-max will-change-transform",
                    children: [(0, t.jsxs)("div", {
                        ref: s,
                        className: "relative flex h-full items-center bg-cream pl-[7vw]",
                        children: [(0, t.jsx)("div", {
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute -left-[10vw] top-[-20svh] h-[80svh] w-[80svh] rounded-full",
                            style: {
                                background: "radial-gradient(closest-side, rgb(255 214 130 / 0.45), transparent)"
                            }
                        }), (0, t.jsxs)("div", {
                            className: "relative mr-[8vw] w-[min(40vw,620px)] shrink-0",
                            children: [(0, t.jsx)(t_, {}), (0, t.jsxs)("p", {
                                className: "mt-10 flex items-center gap-4 text-[0.75rem] font-bold uppercase tracking-[0.24em] text-bottle/80 [font-stretch:120%]",
                                children: [(0, t.jsx)("span", {
                                    "aria-hidden": !0,
                                    className: "relative block h-px w-16 overflow-hidden bg-bottle/20",
                                    children: (0, t.jsx)("span", {
                                        className: "absolute inset-y-0 left-0 w-1/2 animate-[room-cue_1.8s_cubic-bezier(0.83,0,0.17,1)_infinite] bg-bottle"
                                    })
                                }), "Keep scrolling, we’ll walk you in"]
                            }), (0, t.jsx)("style", {
                                children: "@keyframes room-cue { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } }"
                            })]
                        }), T.map(e => (0, t.jsx)(tS, {
                            stop: e,
                            n: tg.indexOf(e) + 1,
                            p: h,
                            ov: c,
                            dims: l,
                            track: a
                        }, e.src))]
                    }), (0, t.jsx)(tO, {
                        p: h,
                        ov: c,
                        dims: l,
                        track: a
                    }), (0, t.jsxs)("div", {
                        className: "relative flex h-full items-center pl-[4vw]",
                        style: {
                            background: tw
                        },
                        children: [(0, t.jsx)("div", {
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-0 overflow-clip",
                            children: (0, t.jsx)(r.motion.div, {
                                className: "absolute inset-y-0 left-0 w-full will-change-transform",
                                style: {
                                    x: f
                                },
                                children: M.map(e => (0, t.jsx)("span", {
                                    className: "rm-a absolute block rounded-full",
                                    style: {
                                        left: e.left,
                                        top: `${e.top}%`,
                                        width: `${e.size}svh`,
                                        height: `${e.size}svh`,
                                        background: `radial-gradient(closest-side, rgb(255 180 96 / ${e.o}), rgb(255 150 70 / ${(.35*e.o).toFixed(2)}) 50%, transparent)`,
                                        animation: `rm-flicker ${e.d}s linear ${e.delay}s infinite`
                                    }
                                }, e.i))
                            })
                        }), (0, t.jsx)("div", {
                            "aria-hidden": !0,
                            className: "pointer-events-none absolute inset-x-0 top-0 h-[40svh] bg-gradient-to-b from-black/30 to-transparent"
                        }), z.map((e, s) => (0, t.jsxs)("div", {
                            className: "relative flex h-full items-center",
                            children: [s % 2 == 0 && (0, t.jsx)(d, {
                                drop: l.vh * (.1 + s % 3 * .05),
                                size: .8,
                                seed: s + 1,
                                className: "left-[-2.5vw]"
                            }), (0, t.jsx)(tS, {
                                stop: e,
                                n: tg.indexOf(e) + 1,
                                p: h,
                                ov: c,
                                dims: l,
                                track: a
                            })]
                        }, e.src)), (0, t.jsx)(tF, {
                            ring: u
                        })]
                    })]
                }), (0, t.jsxs)(r.motion.div, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute inset-0 z-[3] will-change-[opacity] ${w?"":"rm-off invisible"}`,
                    style: {
                        opacity: b
                    },
                    children: [(0, t.jsx)(r.motion.div, {
                        className: "absolute inset-0 will-change-[opacity]",
                        style: {
                            opacity: v
                        },
                        children: (0, t.jsx)(ts, {
                            className: "opacity-80"
                        })
                    }), (0, t.jsx)(tt, {
                        count: 26,
                        seed: 5
                    })]
                }), (0, t.jsx)(r.motion.div, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute inset-0 z-[3] will-change-[opacity] ${N?"":"rm-off invisible"}`,
                    style: {
                        opacity: j
                    },
                    children: (0, t.jsx)(ta, {
                        count: 34,
                        seed: 9
                    })
                }), (0, t.jsx)(r.motion.div, {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute left-0 top-0 z-[5] h-full will-change-transform",
                    style: {
                        x: p,
                        width: 1.4 * c + l.vw
                    },
                    children: $.map(e => (0, t.jsx)(tf, {
                        kind: e.kind,
                        seed: e.seed,
                        style: e.style
                    }, e.i))
                }), (0, t.jsx)(tW, {
                    p: h
                })]
            })]
        })
    }

    function tz(e, t, a, s, r) {
        let [l, o] = (0, n.useState)({
            left: 0,
            width: 0
        });
        (0, n.useLayoutEffect)(() => {
            (() => {
                let a = e.current,
                    s = t.current;
                if (!a || !s) return;
                let r = a.getBoundingClientRect(),
                    n = s.getBoundingClientRect();
                o({
                    left: r.left - n.left,
                    width: r.width
                })
            })()
        }, [e, t, a]);
        let d = (0, i.useTransform)(r, e => l.left - e * s);
        return {
            spot: l,
            screen: d
        }
    }

    function tS({
        stop: e,
        n: a,
        p: s,
        ov: l,
        dims: o,
        track: d
    }) {
        let c = (0, n.useRef)(null),
            {
                spot: m,
                screen: h
            } = tz(c, d, o, l, s),
            {
                vw: x
            } = o,
            u = (0, i.useTransform)(h, e => {
                let t;
                return (t = tM((x - e) / (.62 * x))) < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
            }),
            p = (0, i.useTransform)(u, e => {
                let t = (1 - e) * 42;
                return `inset(${((1-e)*26).toFixed(2)}% ${t.toFixed(2)}% 0% ${t.toFixed(2)}% round 999px 999px 0 0)`
            }),
            f = (0, i.useTransform)(h, e => -((e + m.width / 2 - x / 2) / x) * m.width * .16),
            g = (0, i.useTransform)(u, e => 1.34 - .2 * e),
            b = "in" === e.place;
        return (0, t.jsxs)("figure", {
            className: "relative mx-[3.5vw] flex shrink-0 flex-col",
            style: {
                transform: `translateY(${100*e.lift}svh)`
            },
            children: [(0, t.jsxs)("div", {
                ref: c,
                className: "relative aspect-[3/4]",
                style: {
                    height: `${100*e.size}svh`
                },
                children: [(0, t.jsx)(ti, {
                    draw: u,
                    inside: b
                }), e.glow && (0, t.jsx)("span", {
                    "aria-hidden": !0,
                    className: "rm-a pointer-events-none absolute -top-[18%] left-1/2 h-[70%] w-[130%] -translate-x-1/2 rounded-full",
                    style: {
                        background: "radial-gradient(closest-side, rgb(255 180 90 / 0.3), transparent)",
                        animation: `rm-flicker ${(3.3+a%4*.41).toFixed(2)}s linear ${(-(.9*a)).toFixed(2)}s infinite`
                    }
                }), (0, t.jsxs)(r.motion.div, {
                    className: `absolute inset-0 overflow-hidden rounded-t-[999px] ${b?"bg-black/30":"bg-bottle/10"}`,
                    style: {
                        clipPath: p,
                        WebkitClipPath: p
                    },
                    children: [(0, t.jsx)(r.motion.div, {
                        className: "absolute inset-y-0 -left-[14%] -right-[14%] will-change-transform",
                        style: {
                            x: f,
                            scale: g
                        },
                        children: (0, t.jsx)("div", {
                            className: "rm-a absolute inset-0",
                            style: {
                                animation: `rm-kb ${16+a%3*3}s ease-in-out ${-(2.3*a)}s infinite alternate`
                            },
                            children: (0, t.jsx)(G.default, {
                                src: e.src,
                                alt: e.alt,
                                fill: !0,
                                sizes: "(min-width: 1024px) 40vw, 80vw",
                                className: "object-cover"
                            })
                        })
                    }), b && (0, t.jsx)("span", {
                        "aria-hidden": !0,
                        className: "absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-[rgb(255_170_80/0.12)]"
                    }), (0, t.jsx)(to, {
                        open: u
                    })]
                })]
            }), (0, t.jsx)("figcaption", {
                className: "mt-7 w-[min(19rem,100%)]",
                children: (0, t.jsx)(tm, {
                    stop: e,
                    n: a,
                    open: u
                })
            })]
        })
    }

    function tO({
        p: e,
        ov: a,
        dims: s,
        track: l
    }) {
        let o = (0, n.useRef)(null),
            {
                spot: d,
                screen: c
            } = tz(o, l, s, a, e),
            {
                vw: m
            } = s,
            h = (0, i.useTransform)(c, e => tM((m - e) / (m + d.width))),
            x = (0, i.useTransform)(h, [0, 1], [1, 1.22]),
            u = (0, i.useTransform)(c, e => tM((m - e) / (.7 * m))),
            p = (0, i.useTransform)(u, e => (1 - e) * 40),
            f = (0, i.useTransform)(h, e => Math.pow(Math.sin(tM((e - .08) / .84) * Math.PI), 1.4));
        return (0, t.jsxs)("div", {
            ref: o,
            className: "relative z-[2] h-full w-[100svh] shrink-0",
            children: [(0, t.jsx)(r.motion.div, {
                "aria-hidden": !0,
                className: "pointer-events-none absolute -inset-x-[45%] bottom-0 h-[55%] will-change-[opacity]",
                style: {
                    opacity: f,
                    background: "radial-gradient(ellipse 50% 60% at 50% 100%, rgb(255 190 110 / 0.34), rgb(255 160 80 / 0.1) 55%, transparent)"
                }
            }), (0, t.jsx)(r.motion.div, {
                "aria-hidden": !0,
                className: "pointer-events-none absolute -inset-y-[10%] -left-[30%] -right-[30%] will-change-[opacity]",
                style: {
                    opacity: f,
                    background: "radial-gradient(ellipse 45% 55% at 50% 40%, rgb(255 196 120 / 0.22), transparent 70%)"
                }
            }), (0, t.jsxs)("div", {
                className: "absolute inset-0 overflow-hidden",
                style: {
                    background: tw
                },
                children: [(0, t.jsx)(r.motion.div, {
                    className: "absolute inset-0 will-change-transform",
                    style: {
                        scale: x
                    },
                    children: (0, t.jsx)(G.default, {
                        src: "/images/room/doorway.jpg",
                        alt: "Mila's glass doors open at dusk: a ramp between flower planters leads into the lantern-lit room.",
                        fill: !0,
                        sizes: "100svh",
                        className: "object-cover"
                    })
                }), (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#0e271e]/90 via-[#0e271e]/40 to-transparent"
                }), (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#0e271e]/85 to-transparent"
                }), (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-gold-hi via-gold to-gold/40"
                }), (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "absolute inset-y-0 right-0 w-[12%] bg-gradient-to-l from-[#0e271e] to-transparent"
                }), (0, t.jsxs)(r.motion.div, {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute inset-0 will-change-transform",
                    style: {
                        scale: x
                    },
                    children: [tn.map((e, a) => (0, t.jsx)(tr, {
                        x: e.x,
                        y: e.y,
                        size: `${(9*e.s).toFixed(1)}%`,
                        seed: a + 20,
                        strength: .75
                    }, a)), (0, t.jsx)(tl, {
                        amount: f
                    })]
                }), (0, t.jsx)("p", {
                    className: "absolute inset-x-0 top-[12%] text-center font-display text-[clamp(2.6rem,6svh,4.6rem)] font-medium leading-none tracking-[-0.02em] text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                    children: tb
                }), (0, t.jsx)(r.motion.p, {
                    className: "absolute inset-x-0 bottom-[10%] mx-auto max-w-[46%] px-2 text-center font-display text-[clamp(1.1rem,1.6vw,1.4rem)] italic leading-snug text-cream/90 [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_36]",
                    style: {
                        opacity: u,
                        y: p
                    },
                    children: tv
                })]
            })]
        })
    }

    function tF({
        ring: e
    }) {
        return (0, t.jsxs)("div", {
            className: "relative flex h-full w-[76vw] shrink-0 items-center justify-center overflow-hidden",
            children: [(0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "absolute inset-0 flex scale-[0.62] items-center justify-center",
                children: (0, t.jsx)(eG.TileRing, {
                    rotate: e,
                    className: "!opacity-[0.12]"
                })
            }), (0, t.jsx)("div", {
                "aria-hidden": !0,
                className: "pointer-events-none absolute left-1/2 top-1/2 h-[90svh] w-[90svh] -translate-x-1/2 -translate-y-1/2 rounded-full",
                style: {
                    background: "radial-gradient(closest-side, rgb(255 180 90 / 0.2), transparent)"
                }
            }), (0, t.jsxs)("div", {
                className: "relative max-w-3xl px-8 text-center",
                children: [(0, t.jsxs)("p", {
                    className: "font-display text-[clamp(3.4rem,7.6vw,8rem)] font-medium leading-[0.9] tracking-[-0.03em] text-cream [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                    children: ["Pull up a ", (0, t.jsx)("span", {
                        className: "foil italic",
                        children: "chair."
                    })]
                }), (0, t.jsx)("p", {
                    className: "mx-auto mt-6 max-w-sm text-base leading-relaxed text-cream/70",
                    children: tj
                }), (0, t.jsxs)("a", {
                    href: "#hours",
                    className: "mt-8 inline-flex min-h-11 items-center gap-3 rounded-full border border-gold/60 px-6 text-[0.75rem] font-bold uppercase tracking-[0.24em] text-gold-hi transition-colors [font-stretch:120%] hover:bg-gold-hi hover:text-ink",
                    children: [ty, " ", (0, t.jsx)("span", {
                        "aria-hidden": !0,
                        children: "↓"
                    })]
                })]
            })]
        })
    }

    function tW({
        p: e
    }) {
        let a = (0, i.useTransform)(e, e => 160 * e);
        return (0, t.jsxs)("div", {
            className: "pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4 rounded-full bg-ink/85 px-5 py-2.5 text-[0.75rem] font-bold uppercase tracking-[0.24em] text-cream/80 [font-stretch:120%]",
            children: [(0, t.jsx)("span", {
                children: "Terrace"
            }), (0, t.jsxs)("span", {
                className: "relative block h-px w-40 bg-cream/25",
                children: [(0, t.jsx)(r.motion.span, {
                    className: "absolute origin-left inset-0 block bg-gold-hi/70 will-change-transform",
                    style: {
                        scaleX: e
                    }
                }), (0, t.jsx)(r.motion.span, {
                    className: "absolute -left-1 -top-1 block h-2 w-2 rounded-full bg-gold-hi shadow-[0_0_10px_rgb(255_190_100)] will-change-transform",
                    style: {
                        x: a
                    }
                })]
            }), (0, t.jsx)("span", {
                children: "Table"
            })]
        })
    }

    function tC({
        data: e
    }) {
        let s = (0, a.useIsWide)(),
            r = (0, a.useIsWide)("(prefers-reduced-motion: reduce)");
        return s && !r ? (0, t.jsx)(tT, {}) : (0, t.jsx)(tN, {
            still: r
        })
    }
    var tL = e.i(49409),
        tK = e.i(58833);

    function tP({
        color: e
    }) {
        return (0, t.jsxs)("div", {
            "aria-hidden": !0,
            className: "pointer-events-none relative z-20 -mt-[clamp(44px,7vw,120px)] h-[clamp(44px,7vw,120px)]",
            children: [(0, t.jsx)("div", {
                className: "absolute inset-0 rounded-t-[50%_100%]",
                style: {
                    background: e
                }
            }), (0, t.jsx)("div", {
                className: "absolute inset-0 rounded-t-[50%_100%] border-t border-gold/60"
            })]
        })
    }
    e.s(["Site", 0, function({
        data: e
    }) {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(a.SmoothScroll, {}), (0, t.jsx)(tK.PreviewNotice, {
                data: e
            }), (0, t.jsx)(tL.Nav, {}), (0, t.jsxs)("main", {
                children: [(0, t.jsx)(eG.Hero, {
                    moment: e.moment,
                    signs: e.signs
                }), (0, t.jsx)(eP, {
                    data: e
                }), e.ar.length > 0 && (0, t.jsx)(tP, {
                    color: "var(--color-ink)"
                }), (0, t.jsx)(g, {
                    data: e
                }), (0, t.jsx)(tP, {
                    color: "var(--color-cream)"
                }), (0, t.jsx)(tC, {
                    data: e
                }), (0, t.jsx)(tP, {
                    color: "#0c1a36"
                }), (0, t.jsx)(eJ, {
                    data: e
                })]
            }), (0, t.jsx)(eq.Footer, {
                data: e
            })]
        })
    }], 92224)
}]);