(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 86135, 65468, e => {
    "use strict";
    var t = e.i(43476),
        s = e.i(25070);

    function a() {
        return (0, t.jsxs)("svg", {
            viewBox: "0 0 24 24",
            "aria-hidden": !0,
            className: "size-4 transition-transform duration-500 group-hover/ar:rotate-[30deg]",
            children: [(0, t.jsx)("path", {
                d: "M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2z",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.6",
                strokeLinejoin: "round"
            }), (0, t.jsx)("path", {
                d: "M4 7.2 12 11.6l8-4.4M12 11.6v9.6",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.6",
                strokeLinejoin: "round"
            })]
        })
    }
    e.s(["ArChip", 0, function({
        dish: e,
        className: i,
        compact: n = !1
    }) {
        return e.model ? (0, t.jsxs)("button", {
            type: "button",
            onClick: t => {
                t.stopPropagation(), (0, s.openAr)(e)
            },
            "aria-label": `See ${e.name} in 3D${n?"":" and on your table"}`,
            className: `group/ar inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-3.5 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-gold-hi shadow-[0_0.6rem_1.2rem_-0.6rem_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(236_200_119/0.45)] transition-[transform,box-shadow] duration-300 ease-out-expo [font-stretch:115%] hover:-translate-y-0.5 hover:shadow-[0_0.8rem_1.4rem_-0.6rem_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(236_200_119/0.9)] ${i??""}`,
            children: [(0, t.jsx)(a, {}), n ? "See it in 3D" : "3D · View on your table"]
        }) : null
    }], 86135);
    var i = e.i(83411),
        n = e.i(12381);
    e.s(["useMotionTemplate", 0, function(e, ...t) {
        let s = e.length;
        return (0, n.useCombineMotionValues)(t.filter(i.isMotionValue), function() {
            let a = "";
            for (let n = 0; n < s; n++) {
                a += e[n];
                let s = t[n];
                s && (a += (0, i.isMotionValue)(s) ? s.get() : s)
            }
            return a
        })
    }], 65468)
}, 13012, e => {
    "use strict";
    var t = e.i(43476),
        s = e.i(57688),
        a = e.i(32181),
        i = e.i(65468),
        n = e.i(10542),
        r = e.i(91994),
        o = e.i(95420),
        l = e.i(71645),
        c = e.i(78303),
        m = e.i(49142),
        d = e.i(93203);
    let p = (e, t) => `/images/scenes/${e}-${t}.jpg`;

    function u({
        frame: e,
        moment: s,
        signs: c
    }) {
        let {
            scene: d
        } = s, p = m.COPY.scenes[d], h = (0, l.useRef)(null), {
            scrollYProgress: f
        } = (0, n.useScroll)({
            target: h,
            offset: ["start start", "end end"]
        }), g = (0, r.useSpring)(f, {
            stiffness: 320,
            damping: 42,
            mass: .3
        }), b = e ? .full ? ? 20, v = e ? .br ? ? 0, y = e ? .bx ? ? 0, j = e ? .by ? ? 0, N = (0, o.useTransform)(g, [0, .4, 1], [1, 1.12, 1.12]), T = (0, o.useTransform)(g, e => {
            let t = 1 + .12 * Math.min(1, e / .4);
            return t + (b - t) * Math.pow(Math.min(1, Math.max(0, (e - .05) / .35000000000000003)), 2.4)
        }), S = (0, o.useTransform)(T, e => `${(v*e).toFixed(1)}px`), M = i.useMotionTemplate `circle(${S} at ${y}px ${j}px)`, z = (0, o.useTransform)(g, [0, .03, .08, 1], [0, 0, 1, 1]), P = (0, o.useTransform)(g, [0, .1, 1], [1, 0, 0]), E = (0, o.useTransform)(g, [0, .12, 1], [0, 60, 60]), C = (0, o.useTransform)(g, [0, .08, .4, 1], [0, .1, .55, .55]);
        return (0, t.jsx)("section", {
            ref: h,
            "aria-label": "Welcome to Mila",
            className: "relative h-[190svh] bg-ink",
            children: (0, t.jsxs)("div", {
                className: "sticky top-0 h-svh overflow-hidden",
                children: [(0, t.jsxs)(a.motion.div, {
                    className: "absolute inset-0 will-change-transform",
                    style: e ? {
                        scale: N,
                        transformOrigin: `${e.bx}px ${e.by}px`
                    } : void 0,
                    children: [(0, t.jsx)(w, {
                        children: (0, t.jsx)(_, {
                            p: g,
                            alt: "Guests walking into Mila Café, a black-and-white Tudor corner house in Didsbury, then breakfast and brunch at the tables inside under brass lanterns."
                        })
                    }), (0, t.jsx)(a.motion.div, {
                        "aria-hidden": !0,
                        className: "absolute inset-0 bg-ink",
                        style: {
                            opacity: C
                        }
                    })]
                }), (0, t.jsx)(a.motion.div, {
                    className: "pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent px-4 pb-8 pt-40 sm:px-8 sm:pb-12",
                    style: {
                        opacity: P,
                        y: E
                    },
                    children: (0, t.jsxs)("div", {
                        className: "mx-auto flex max-w-[1400px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between",
                        children: [(0, t.jsxs)("div", {
                            className: "max-w-3xl",
                            children: [(0, t.jsx)(a.motion.p, {
                                initial: {
                                    opacity: 0,
                                    y: 12
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: 1.4,
                                    duration: .9,
                                    ease: [.16, 1, .3, 1]
                                },
                                className: "mb-4 text-[0.75rem] font-bold uppercase tracking-[0.3em] text-gold-hi [font-stretch:120%]",
                                children: p.eyebrow
                            }), (0, t.jsx)("h1", {
                                className: "font-display text-[clamp(2.6rem,7.4vw,6.6rem)] font-medium leading-[0.92] tracking-[-0.02em] text-cream [font-variation-settings:'SOFT'_60,'WONK'_1,'opsz'_144]",
                                children: (0, t.jsx)($, {
                                    text: m.COPY.hero.title,
                                    delay: 1.1
                                })
                            })]
                        }), (0, t.jsxs)(a.motion.div, {
                            initial: {
                                opacity: 0,
                                y: 12
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: 1.9,
                                duration: .9,
                                ease: [.16, 1, .3, 1]
                            },
                            className: "max-w-sm text-[0.95rem] leading-relaxed text-cream/80 sm:pb-3 sm:text-right",
                            children: [(0, t.jsx)(k, {
                                moment: s
                            }), (0, t.jsx)("p", {
                                children: m.COPY.hero.sub
                            }), (0, t.jsxs)("p", {
                                className: "mt-5 inline-flex items-center gap-3 text-[0.75rem] font-bold uppercase tracking-[0.28em] text-gold-hi [font-stretch:120%]",
                                children: [(0, t.jsx)("span", {
                                    className: "relative block h-9 w-[1px] overflow-hidden bg-cream/20",
                                    children: (0, t.jsx)("span", {
                                        className: "absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_cubic-bezier(0.83,0,0.17,1)_infinite] bg-gold-hi"
                                    })
                                }), m.COPY.hero.scroll]
                            })]
                        })]
                    })
                }), (0, t.jsx)(a.motion.div, {
                    className: "absolute inset-0 z-20 grain bg-paper",
                    style: {
                        clipPath: M,
                        WebkitClipPath: M,
                        opacity: z
                    },
                    children: (0, t.jsx)(x, {
                        p: g,
                        iris: T,
                        frame: e,
                        now: s.now,
                        signs: c
                    })
                })]
            })
        })
    }

    function x({
        p: e,
        iris: s,
        frame: i,
        now: n,
        signs: r
    }) {
        let l = (0, o.useTransform)(e, [0, .04, .09, .26, .36, 1], [0, 0, 1, 1, 0, 0]),
            c = (0, o.useTransform)(e, [0, .34, .56, 1], [.86, .86, 1, 1]),
            d = (0, o.useTransform)(e, [0, .34, .52, 1], [0, 0, 1, 1]),
            p = (0, o.useTransform)(e, [0, 1], [-40, 40]);
        return (0, t.jsxs)("div", {
            className: "absolute inset-0 flex items-center justify-center overflow-hidden px-5",
            children: [(0, t.jsx)(y, {
                rotate: p
            }), (0, t.jsx)(f, {
                p: e,
                signs: r,
                now: n
            }), i && (0, t.jsxs)(a.motion.div, {
                "aria-hidden": !0,
                className: "absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center",
                style: {
                    left: i.bx,
                    top: i.by,
                    scale: s,
                    opacity: l
                },
                children: [(0, t.jsx)("span", {
                    className: "foil font-display font-semibold leading-none",
                    style: {
                        fontSize: .78 * i.br
                    },
                    children: "Mila"
                }), (0, t.jsx)("span", {
                    className: "font-bold uppercase text-gold",
                    style: {
                        fontSize: .24 * i.br,
                        letterSpacing: "0.18em",
                        marginTop: .08 * i.br
                    },
                    children: "Café"
                })]
            }), (0, t.jsxs)(a.motion.div, {
                style: {
                    scale: c,
                    opacity: d
                },
                className: "relative max-w-6xl text-center sm:max-w-[min(72rem,68vw)]",
                children: [(0, t.jsxs)("p", {
                    className: "mb-6 inline-flex items-center gap-3 text-[0.8rem] font-bold uppercase tracking-[0.32em] text-bottle [font-stretch:120%]",
                    children: [(0, t.jsx)("span", {
                        className: "h-px w-8 bg-bottle/40"
                    }), "Inside Mila", (0, t.jsx)("span", {
                        className: "h-px w-8 bg-bottle/40"
                    })]
                }), (0, t.jsxs)("h2", {
                    className: "font-display text-[clamp(2.9rem,8.6vw,8.4rem)] font-medium leading-[0.9] tracking-[-0.03em] text-ink [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                    children: ["Every hour at ", (0, t.jsx)("span", {
                        className: "foil pr-[0.05em] italic",
                        children: "Mila"
                    }), " tastes different."]
                }), (0, t.jsx)("p", {
                    className: "mx-auto mt-7 max-w-lg text-[1.05rem] leading-relaxed text-ink/80 sm:text-lg",
                    children: m.COPY.portal.sub
                }), (0, t.jsx)(b, {
                    p: e,
                    now: n
                })]
            })]
        })
    }
    let h = [{
        box: "left-[-9%] top-[9%] w-[44vw] sm:left-[3%] sm:top-[11%] sm:w-[min(17vmax,30svh)]",
        tag: "left-[94%] top-[16%]",
        r: -8,
        depth: -70
    }, {
        box: "left-[-6%] bottom-[-4%] w-[40vw] sm:left-[2%] sm:bottom-[-5%] sm:w-[min(14vmax,25svh)]",
        tag: "left-[60%] top-[62%]",
        r: 10,
        depth: 40
    }, {
        box: "right-[-9%] top-[8%] w-[40vw] sm:right-[4%] sm:top-[9%] sm:w-[min(14vmax,26svh)]",
        tag: "right-[94%] top-[16%]",
        r: 12,
        depth: -40
    }, {
        box: "right-[-7%] bottom-[-3%] w-[44vw] sm:right-[2%] sm:bottom-[-6%] sm:w-[min(18vmax,27svh)]",
        tag: "right-[60%] top-[62%]",
        r: -12,
        depth: 70
    }];

    function f({
        p: e,
        signs: s,
        now: a
    }) {
        return (0, t.jsx)("div", {
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-0",
            children: m.SIGNS.map((i, n) => {
                let r = s.find(e => e.key === i.key) ? .featured.find(e => e.photo);
                return r ? (0, t.jsx)(g, {
                    p: e,
                    i: n,
                    dish: r,
                    tone: i.tone,
                    live: i.key === a
                }, i.key) : null
            })
        })
    }

    function g({
        p: e,
        i: s,
        dish: i,
        tone: n,
        live: r
    }) {
        let l = h[s],
            c = .3 + .035 * s,
            m = (0, o.useTransform)(e, [0, c, c + .06, 1], [0, 0, 1, 1]),
            p = (0, o.useTransform)(e, [0, c, c + .14, 1], [.55, .55, 1, 1]),
            u = (0, o.useTransform)(e, [0, c, c + .16, 1], [l.r - 34, l.r - 34, l.r, l.r + 6]),
            x = (0, o.useTransform)(e, [0, c, c + .14, 1], [1.6 * l.depth, 1.6 * l.depth, 0, -(.5 * l.depth)]);
        return (0, t.jsxs)(a.motion.div, {
            className: `absolute aspect-square will-change-transform ${l.box}`,
            style: {
                opacity: m,
                scale: p,
                y: x
            },
            children: [(0, t.jsx)("span", {
                className: "absolute inset-[6%] translate-x-[5%] translate-y-[9%] rounded-full bg-ink/35 blur-2xl"
            }), (0, t.jsx)(a.motion.span, {
                className: "absolute inset-0 rounded-full bg-cream p-[4%] shadow-[0_1.6rem_2.4rem_-1.2rem_rgb(0_0_0/0.45),inset_0_0_0_1px_rgb(0_0_0/0.06)]",
                style: {
                    rotate: u
                },
                children: (0, t.jsx)("span", {
                    className: "relative block h-full w-full overflow-hidden rounded-full",
                    children: (0, t.jsx)(d.DishPhoto, {
                        photo: i.photo,
                        name: i.name,
                        round: !0,
                        sizes: "(min-width: 640px) 18vmax, 44vw",
                        tone: n,
                        model: i.model
                    })
                })
            }), (0, t.jsxs)("span", {
                className: `absolute hidden items-baseline gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-cream shadow-[0_0.6rem_1.2rem_-0.6rem_rgb(0_0_0/0.5)] sm:inline-flex ${l.tag}`,
                style: {
                    background: n
                },
                children: [(0, t.jsx)("span", {
                    className: "font-display text-[0.95rem] leading-tight [font-variation-settings:'SOFT'_80,'opsz'_24]",
                    children: i.name
                }), i.price && (0, t.jsx)("span", {
                    className: "text-[0.8rem] font-bold tracking-wide text-cream/90",
                    children: i.price
                }), r && (0, t.jsx)("span", {
                    className: "size-1.5 animate-pulse rounded-full bg-gold-hi"
                })]
            })]
        })
    }

    function b({
        p: e,
        now: s
    }) {
        return (0, t.jsx)("ul", {
            className: "mt-14 flex flex-wrap items-center justify-center gap-x-3 gap-y-11 sm:gap-x-5",
            children: m.SIGNS.map((a, i) => (0, t.jsx)(v, {
                p: e,
                i: i,
                word: a.word,
                tone: a.tone,
                live: a.key === s
            }, a.key))
        })
    }

    function v({
        p: e,
        i: s,
        word: i,
        tone: n,
        live: r
    }) {
        let l = .44 + .04 * s,
            c = (0, o.useTransform)(e, [0, l, l + .08, 1], [40, 40, 0, 0]),
            m = (0, o.useTransform)(e, [0, l, l + .08, 1], [-80, -80, 0, 0]),
            d = (0, o.useTransform)(e, [0, l, l + .04, 1], [0, 0, 1, 1]);
        return (0, t.jsxs)(a.motion.li, {
            style: {
                y: c,
                rotateX: m,
                opacity: d,
                transformPerspective: 600
            },
            className: "relative",
            children: [(0, t.jsx)("span", {
                className: `sign px-4 py-3 text-[0.95rem] sm:px-7 sm:py-4 sm:text-xl ${r?"ring-2 ring-gold ring-offset-[3px] ring-offset-paper":""}`,
                style: {
                    "--sign": n
                },
                children: i
            }), r && (0, t.jsxs)("span", {
                className: "absolute bottom-[calc(100%+10px)] left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-gold-hi",
                children: [(0, t.jsx)("span", {
                    className: "size-1.5 animate-pulse rounded-full bg-gold-hi"
                }), "Serving now"]
            })]
        })
    }

    function y({
        rotate: e,
        className: s
    }) {
        let i = Array.from({
                length: 36
            }, (e, t) => t),
            n = ["var(--color-bottle)", "var(--color-terracotta)", "#fff", "var(--color-leaf)", "var(--color-terracotta)", "#fff"];
        return (0, t.jsxs)(a.motion.svg, {
            "aria-hidden": !0,
            viewBox: "-100 -100 200 200",
            style: {
                rotate: e
            },
            className: `pointer-events-none absolute aspect-square w-[min(150vmin,1300px)] opacity-[0.16] ${s??""}`,
            children: [(0, t.jsx)("circle", {
                r: "97",
                fill: "none",
                stroke: "var(--color-gold)",
                strokeWidth: "1.2"
            }), (0, t.jsx)("circle", {
                r: "79",
                fill: "none",
                stroke: "var(--color-gold)",
                strokeWidth: "1.2"
            }), i.map(e => {
                let s = e / 36 * Math.PI * 2,
                    a = (e + 1) / 36 * Math.PI * 2,
                    i = (s + a) / 2,
                    r = (e, t) => `${(Math.cos(t)*e).toFixed(2)},${(Math.sin(t)*e).toFixed(2)}`;
                return (0, t.jsxs)("g", {
                    children: [(0, t.jsx)("polygon", {
                        points: `${r(80,s)} ${r(96,i)} ${r(80,a)}`,
                        fill: n[e % n.length]
                    }), (0, t.jsx)("polygon", {
                        points: `${r(96,s)} ${r(80,i)} ${r(96,a)}`,
                        fill: n[(e + 2) % n.length],
                        opacity: "0.85"
                    })]
                }, e)
            })]
        })
    }

    function w({
        children: e
    }) {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(a.motion.div, {
                className: "absolute inset-0",
                initial: {
                    scale: 1.06
                },
                animate: {
                    scale: 1
                },
                transition: {
                    duration: 2.6,
                    ease: [.16, 1, .3, 1]
                },
                children: e
            }), (0, t.jsx)(a.motion.div, {
                "aria-hidden": !0,
                className: "absolute inset-0 bg-[#0b0d14]",
                initial: {
                    opacity: .5
                },
                animate: {
                    opacity: 0
                },
                transition: {
                    duration: 2.2,
                    ease: [.16, 1, .3, 1]
                }
            })]
        })
    }

    function j({
        alt: e
    }) {
        let a = {
                alt: e,
                fill: !0,
                priority: !0,
                sizes: "100vw"
            },
            {
                props: i
            } = (0, s.getImageProps)({ ...a,
                src: "/images/scenes/hero-film-phone.jpg"
            }),
            {
                props: n
            } = (0, s.getImageProps)({ ...a,
                src: "/images/scenes/hero-film.jpg"
            });
        return (0, t.jsxs)("picture", {
            children: [(0, t.jsx)("source", {
                media: "(max-aspect-ratio: 3/4)",
                srcSet: i.srcSet,
                sizes: i.sizes
            }), (0, t.jsx)("img", { ...n,
                alt: e,
                className: "object-cover"
            })]
        })
    }
    let N = '<video muted autoplay loop playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><source src="/video/hero-film-v3-1080.mp4" type="video/mp4" media="(min-width: 1200px) and (min-height: 600px)"><source src="/video/hero-film-v3-phone.mp4" type="video/mp4" media="(max-aspect-ratio: 3/4)"><source src="/video/hero-film-v3-720.mp4" type="video/mp4"></video>';

    function _({
        p: e,
        alt: s
    }) {
        let a = (0, l.useRef)(null),
            [i, n] = (0, l.useState)(!1);
        return (0, l.useEffect)(() => {
            let t = a.current ? .querySelector("video");
            if (!t) return;
            let s = navigator.connection;
            if (s ? .saveData) {
                t.pause(), t.removeAttribute("autoplay"), t.querySelectorAll("source").forEach(e => e.remove()), t.load();
                return
            }
            t.muted = !0, t.defaultMuted = !0;
            let i = () => n(!0);
            t.addEventListener("playing", i), !t.paused && t.currentTime > 0 && n(!0);
            let r = () => {
                .42 >= e.get() && t.play().catch(() => {})
            };
            r();
            let o = ["touchstart", "pointerdown", "keydown"],
                l = () => {
                    r(), o.forEach(e => window.removeEventListener(e, l))
                };
            o.forEach(e => window.addEventListener(e, l, {
                passive: !0
            }));
            let c = e.on("change", e => {
                e > .42 && !t.paused ? t.pause() : e <= .42 && t.paused && r()
            });
            return () => {
                c(), t.removeEventListener("playing", i), o.forEach(e => window.removeEventListener(e, l))
            }
        }, [e]), (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(j, {
                alt: s
            }), (0, t.jsx)("div", {
                ref: a,
                "aria-hidden": !0,
                className: "absolute inset-0 transition-opacity duration-700",
                style: {
                    opacity: +!!i
                },
                suppressHydrationWarning: !0,
                dangerouslySetInnerHTML: {
                    __html: N
                }
            })]
        })
    }

    function k({
        moment: e
    }) {
        let s = e.status;
        return "unknown" === s.kind ? null : (0, t.jsxs)("p", {
            className: "mb-3 inline-flex items-center gap-2 text-[0.75rem] font-bold uppercase tracking-[0.2em] text-cream [font-stretch:115%]",
            children: [(0, t.jsx)("span", {
                className: `size-2 rounded-full ${"open"===s.kind?"bg-[#5fd08a] shadow-[0_0_10px_#5fd08a]":"bg-cream/40"}`
            }), "open" === s.kind ? `Open now${s.until?` \xb7 until ${s.until}`:""}` : `Closed${s.time?` \xb7 opens ${"today"===s.when?"today":"tomorrow"===s.when?"tomorrow":s.when} ${s.time}`:""}`]
        })
    }

    function $({
        text: e,
        delay: s = 0
    }) {
        return (0, t.jsx)(t.Fragment, {
            children: e.split(" ").map((e, i) => (0, t.jsx)("span", {
                className: "inline-block overflow-hidden pb-[0.08em] align-bottom",
                children: (0, t.jsxs)(a.motion.span, {
                    className: "inline-block",
                    initial: {
                        y: "105%"
                    },
                    animate: {
                        y: "0%"
                    },
                    transition: {
                        duration: 1.1,
                        delay: s + .07 * i,
                        ease: [.16, 1, .3, 1]
                    },
                    children: [e, " "]
                })
            }, i))
        })
    }

    function T({
        moment: e
    }) {
        let {
            scene: s
        } = e;
        return (0, t.jsxs)("section", {
            "aria-label": "Welcome to Mila",
            className: "bg-ink",
            children: [(0, t.jsxs)("div", {
                className: "relative h-[88svh] min-h-[560px]",
                children: [(0, t.jsxs)("picture", {
                    children: [(0, t.jsx)("source", {
                        media: "(max-aspect-ratio: 2/3)",
                        srcSet: p(s, "phone")
                    }), (0, t.jsx)("source", {
                        media: "(max-aspect-ratio: 9/10)",
                        srcSet: p(s, "tall")
                    }), (0, t.jsx)("img", {
                        src: p(s, "wide"),
                        alt: `Mila Caf\xe9's shopfront ${m.COPY.scenes[s].alt}.`,
                        className: "absolute inset-0 h-full w-full object-cover"
                    })]
                }), (0, t.jsxs)("div", {
                    className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-4 pb-10 pt-40 sm:px-8",
                    children: [(0, t.jsx)("p", {
                        className: "mb-4 text-[0.75rem] font-bold uppercase tracking-[0.3em] text-gold-hi",
                        children: m.COPY.scenes[s].eyebrow
                    }), (0, t.jsx)("h1", {
                        className: "max-w-3xl font-display text-[clamp(2.6rem,7.4vw,6.6rem)] font-medium leading-[0.92] text-cream",
                        children: m.COPY.hero.title
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "bg-paper px-5 py-24 text-center",
                children: [(0, t.jsxs)("h2", {
                    className: "font-display text-[clamp(2.4rem,6.6vw,5.8rem)] font-medium leading-[0.95] text-ink",
                    children: ["Every hour at ", (0, t.jsx)("span", {
                        className: "foil italic",
                        children: "Mila"
                    }), " tastes different."]
                }), (0, t.jsx)("p", {
                    className: "mx-auto mt-6 max-w-md text-ink/70",
                    children: m.COPY.portal.sub
                }), (0, t.jsx)("ul", {
                    className: "mt-9 flex flex-wrap justify-center gap-3",
                    children: m.SIGNS.map(e => (0, t.jsx)("li", {
                        children: (0, t.jsx)("span", {
                            className: "sign px-5 py-2.5",
                            style: {
                                "--sign": e.tone
                            },
                            children: e.word
                        })
                    }, e.key))
                })]
            })]
        })
    }
    e.s(["Hero", 0, function({
        moment: e,
        signs: s
    }) {
        let a = (0, c.useIsWide)("(prefers-reduced-motion: reduce)"),
            [i, n] = (0, l.useState)(null);
        return ((0, l.useLayoutEffect)(() => {
            let e = -1,
                t = () => {
                    if (window.innerWidth !== e) {
                        var t, s;
                        let a, i, r, o;
                        e = window.innerWidth, n((t = window.innerWidth, s = window.innerHeight, a = t / 2, i = .46 * s, r = .05 * Math.min(t, s), o = Math.hypot(a, Math.max(i, s - i)), {
                            bx: a,
                            by: i,
                            br: r,
                            full: o / r * 1.04
                        }))
                    }
                };
            return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t)
        }, []), a) ? (0, t.jsx)(T, {
            moment: e
        }) : (0, t.jsx)(u, {
            frame: i,
            moment: e,
            signs: s
        })
    }, "TileRing", 0, y])
}, 58833, e => {
    "use strict";
    var t = e.i(43476);
    e.s(["PreviewNotice", 0, function({
        data: e
    }) {
        return e.ok && null !== e.status && "live" !== e.status ? (0, t.jsx)("p", {
            role: "status",
            className: "fixed inset-x-0 bottom-0 z-[60] bg-gold px-4 py-2 text-center text-xs font-bold uppercase tracking-[0.2em] text-ink",
            children: "Preview: this menu isn't live on Swiftt yet"
        }) : null
    }])
}, 93203, e => {
    "use strict";
    var t = e.i(43476),
        s = e.i(57688),
        a = e.i(71645),
        i = e.i(10210),
        n = e.i(17230);

    function r({
        model: e,
        spin: s = !1,
        lite: o = !1
    }) {
        let l = (0, i.useReduced)(),
            c = (0, a.useRef)(null),
            [m, d] = (0, a.useState)(!1),
            [p, u] = (0, a.useState)(!1);
        return ((0, a.useEffect)(() => {
            let e = navigator.connection,
                t = window.matchMedia("(pointer: coarse), (max-width: 1023px)").matches || o && window.matchMedia("(max-width: 767px)").matches,
                s = window.setTimeout(() => u(!e ? .saveData && !t), 0);
            return () => window.clearTimeout(s)
        }, [o]), (0, a.useEffect)(() => {
            p && (0, n.loadModelViewer)();
            let e = c.current ? .querySelector("model-viewer");
            if (!e) return;
            let t = () => d(!0);
            return e.addEventListener("load", t), () => e.removeEventListener("load", t)
        }, [p]), p) ? (0, t.jsxs)("div", {
            ref: c,
            "aria-hidden": !0,
            className: "absolute inset-0 transition-opacity duration-700",
            style: {
                opacity: +!!m
            },
            children: [(0, t.jsx)("span", {
                className: "absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#2c2927,#141211_72%)]"
            }), (0, a.createElement)("model-viewer", {
                src: e.glb,
                "camera-orbit": "0deg 0deg 112%",
                "min-camera-orbit": "auto 0deg auto",
                "max-camera-orbit": "auto 0deg auto",
                "field-of-view": "18deg",
                "auto-rotate": !!s && !l || void 0,
                "auto-rotate-delay": "0",
                "rotation-per-second": "10deg",
                "interaction-prompt": "none",
                "disable-zoom": !0,
                "disable-pan": !0,
                "disable-tap": !0,
                exposure: "1.1",
                "environment-image": "neutral",
                loading: "lazy",
                style: {
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    background: "transparent",
                    pointerEvents: "none"
                }
            })]
        }) : null
    }
    e.s(["DishPhoto", 0, function({
        photo: e,
        name: i,
        sizes: n,
        round: o = !1,
        out: l = !1,
        tone: c = "var(--color-bottle)",
        priority: m,
        className: d,
        model: p,
        spin: u,
        lite: x
    }) {
        let h = o ? "rounded-full" : "rounded-[inherit]",
            [f, g] = (0, a.useState)(!1);
        return e && !f ? (0, t.jsxs)("span", {
            className: `absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#3a3432,#171514_70%)] ${h} ${d??""}`,
            children: [(0, t.jsx)(s.default, {
                src: e,
                alt: i,
                fill: !0,
                sizes: n,
                priority: m,
                unoptimized: e.startsWith("/dish-photo/"),
                onError: () => g(!0),
                className: `object-cover ${l?"grayscale opacity-60":""}`
            }), p && !l && (0, t.jsx)(r, {
                model: p,
                spin: u,
                lite: x
            })]
        }) : (0, t.jsxs)("span", {
            role: "img",
            "aria-label": `${i} (no photo yet)`,
            className: `absolute inset-0 flex items-center justify-center overflow-hidden ${h} ${l?"grayscale opacity-60":""} ${d??""}`,
            style: {
                background: c
            },
            children: [(0, t.jsx)("span", {
                "aria-hidden": !0,
                className: "absolute inset-0 opacity-25",
                style: {
                    backgroundImage: "conic-gradient(from 45deg, rgb(255 255 255 / 0.5) 0 25%, transparent 0 50%, rgb(0 0 0 / 0.3) 0 75%, transparent 0)",
                    backgroundSize: "28px 28px"
                }
            }), (0, t.jsx)("span", {
                className: "relative px-[12%] text-center font-display text-[clamp(0.9rem,2.2cqi,1.6rem)] font-medium leading-tight text-cream [container-type:inline-size]",
                children: i
            })]
        })
    }], 93203)
}]);