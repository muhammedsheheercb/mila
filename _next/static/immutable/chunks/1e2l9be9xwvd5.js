(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 81293, e => {
    e.v({
        allergy: "house-menu-module__vALl1q__allergy",
        badge3d: "house-menu-module__vALl1q__badge3d",
        chipbar: "house-menu-module__vALl1q__chipbar",
        clear: "house-menu-module__vALl1q__clear",
        close: "house-menu-module__vALl1q__close",
        content: "house-menu-module__vALl1q__content",
        count: "house-menu-module__vALl1q__count",
        diet: "house-menu-module__vALl1q__diet",
        dot: "house-menu-module__vALl1q__dot",
        empty: "house-menu-module__vALl1q__empty",
        extras: "house-menu-module__vALl1q__extras",
        extrasPrice: "house-menu-module__vALl1q__extrasPrice",
        group: "house-menu-module__vALl1q__group",
        layout: "house-menu-module__vALl1q__layout",
        media: "house-menu-module__vALl1q__media",
        name: "house-menu-module__vALl1q__name",
        note: "house-menu-module__vALl1q__note",
        on: "house-menu-module__vALl1q__on",
        open: "house-menu-module__vALl1q__open",
        photo: "house-menu-module__vALl1q__photo",
        price: "house-menu-module__vALl1q__price",
        primary: "house-menu-module__vALl1q__primary",
        rail: "house-menu-module__vALl1q__rail",
        railNav: "house-menu-module__vALl1q__railNav",
        root: "house-menu-module__vALl1q__root",
        row: "house-menu-module__vALl1q__row",
        rowText: "house-menu-module__vALl1q__rowText",
        rows: "house-menu-module__vALl1q__rows",
        scrim: "house-menu-module__vALl1q__scrim",
        search: "house-menu-module__vALl1q__search",
        searchIcon: "house-menu-module__vALl1q__searchIcon",
        searchInput: "house-menu-module__vALl1q__searchInput",
        secondary: "house-menu-module__vALl1q__secondary",
        section: "house-menu-module__vALl1q__section",
        sectionHead: "house-menu-module__vALl1q__sectionHead",
        sheet: "house-menu-module__vALl1q__sheet",
        sheetActions: "house-menu-module__vALl1q__sheetActions",
        sheetBody: "house-menu-module__vALl1q__sheetBody",
        sheetFacts: "house-menu-module__vALl1q__sheetFacts",
        sheetMedia: "house-menu-module__vALl1q__sheetMedia",
        sheetName: "house-menu-module__vALl1q__sheetName",
        sheetNote: "house-menu-module__vALl1q__sheetNote",
        sheetPrice: "house-menu-module__vALl1q__sheetPrice",
        sheetTop: "house-menu-module__vALl1q__sheetTop",
        sheetType: "house-menu-module__vALl1q__sheetType",
        sold: "house-menu-module__vALl1q__sold",
        srOnly: "house-menu-module__vALl1q__srOnly",
        tabs: "house-menu-module__vALl1q__tabs",
        tile: "house-menu-module__vALl1q__tile",
        tileArt: "house-menu-module__vALl1q__tileArt"
    })
}, 65569, e => {
    e.v({
        tokens: "tokens-module__CAgB4G__tokens"
    })
}, 77258, e => {
    "use strict";
    var t = e.i(43476),
        s = e.i(32181),
        l = e.i(71645);
    let a = "Search the menu",
        n = "Search the menu",
        i = "Clear search",
        r = "Food or drinks",
        o = {
            label: "Show only",
            vegetarian: "Veg",
            egg: "Egg",
            "non-veg": "Non-veg"
        },
        d = "Menu sections",
        u = "Extras",
        c = "Sold out";
    var m = e.i(74080);
    let h = {
            key: "vegetarian",
            label: "Vegetarian",
            short: "Vegetarian",
            dot: "#9fc187"
        },
        p = {
            key: "egg",
            label: "Contains egg",
            short: "Egg",
            dot: "#f0cf6b"
        },
        x = {
            key: "non-veg",
            label: "Contains meat or fish",
            short: "Meat or fish",
            dot: "#e8826a"
        },
        f = {
            key: "alcohol-free",
            label: "Alcohol-free",
            short: "Alcohol-free",
            dot: "#9fb6d6"
        };

    function g(e) {
        let t = e.foodType ? .trim().toLowerCase().replace(/[\s_]+/g, "-");
        return t ? "veg" === t || "vegetarian" === t || "veggie" === t ? h : "egg" === t || "eggetarian" === t ? p : "non-veg" === t || "nonveg" === t || "non-vegetarian" === t ? x : "non-alcoholic" === t || "nonalcoholic" === t || "alcohol-free" === t ? f : null : null
    }
    let _ = {
            veg: "vegetarian",
            veggie: "vegetarian",
            glutenfree: "gluten-free",
            gf: "gluten-free"
        },
        v = {
            α: "a",
            β: "b",
            ε: "e",
            η: "n",
            ι: "i",
            κ: "k",
            ν: "v",
            ο: "o",
            ρ: "p",
            τ: "t",
            υ: "u",
            χ: "x",
            ζ: "z",
            μ: "m",
            а: "a",
            в: "b",
            е: "e",
            к: "k",
            м: "m",
            н: "h",
            о: "o",
            р: "p",
            с: "c",
            т: "t",
            у: "y",
            х: "x",
            і: "i"
        };

    function y(e) {
        return e.toLowerCase().replace(/ı/g, "i").replace(/[αβεηικνορτυχζμавекмнорстухі]/g, e => v[e] ? ? e).normalize("NFKD").replace(/\p{M}+/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    }

    function b(e, t) {
        return ` ${y(`${e.name} ${e.note??""} ${t}`)} `
    }
    var w = e.i(57688),
        j = e.i(81293),
        N = e.i(86135);

    function k({
        tile: e
    }) {
        return (0, t.jsxs)("span", {
            "aria-hidden": !0,
            className: j.default.tile,
            style: {
                background: e.tone,
                position: "relative",
                overflow: "hidden"
            },
            children: [(0, t.jsx)("span", {
                style: {
                    position: "absolute",
                    inset: 0,
                    opacity: .22,
                    backgroundImage: "conic-gradient(from 45deg, rgb(255 255 255 / 0.5) 0 25%, transparent 0 50%, rgb(0 0 0 / 0.3) 0 75%, transparent 0)",
                    backgroundSize: "24px 24px"
                }
            }), (0, t.jsx)("span", {
                style: {
                    position: "relative",
                    width: "46%",
                    aspectRatio: "1",
                    borderRadius: "50%",
                    border: "2px solid rgb(248 239 221 / 0.85)",
                    boxShadow: "inset 0 0 0 5px rgb(13 14 12 / 0.18)"
                }
            })]
        })
    }

    function A({
        dish: e
    }) {
        return (0, t.jsx)(N.ArChip, {
            dish: e
        })
    }

    function L({
        dish: e,
        tile: s,
        variant: a,
        eager: n = !1
    }) {
        let [i, r] = (0, l.useState)(!1), [o, d] = (0, l.useState)(!1), u = e.placeholder && !o ? e.placeholder : null, c = e.photo && !i ? e.photo : null, m = c ? ? (u ? "row" === a ? u.small : u.src : null), h = "row" === a ? "" : c ? e.name : u ? .alt ? ? "";
        return (0, t.jsxs)("span", {
            className: "row" === a ? j.default.media : j.default.sheetMedia,
            "data-photo": m ? "" : void 0,
            children: [m ? (0, t.jsx)(w.default, {
                src: m,
                alt: h,
                fill: !0,
                unoptimized: !0,
                sizes: "row" === a ? "112px" : "520px",
                loading: n || "sheet" === a ? "eager" : "lazy",
                onError: () => c ? r(!0) : d(!0),
                className: j.default.photo
            }) : (0, t.jsx)(k, {
                tile: s
            }), "row" === a && e.model ? (0, t.jsx)("span", {
                className: j.default.badge3d,
                children: "3D"
            }) : null]
        })
    }

    function q({
        dish: e
    }) {
        let s = g(e);
        return s && "alcohol-free" !== s.key ? (0, t.jsx)("i", {
            className: j.default.dot,
            style: {
                color: s.dot
            },
            role: "img",
            "aria-label": s.label
        }) : null
    }
    let M = (0, l.memo)(function({
        dish: e,
        tile: s,
        onOpen: l,
        eager: a
    }) {
        return (0, t.jsxs)("button", {
            type: "button",
            className: `${j.default.row} ${e.available?"":j.default.sold}`,
            "aria-haspopup": "dialog",
            onClick: t => l(e, s, t.currentTarget),
            children: [(0, t.jsxs)("span", {
                className: j.default.rowText,
                children: [(0, t.jsxs)("span", {
                    className: j.default.name,
                    children: [(0, t.jsx)(q, {
                        dish: e
                    }), (0, t.jsx)("span", {
                        children: e.name
                    })]
                }), (0, t.jsx)("span", {
                    className: j.default.price,
                    children: e.available ? e.priceLabel : c
                }), e.note ? (0, t.jsx)("span", {
                    className: j.default.note,
                    children: e.note
                }) : null]
            }), (0, t.jsx)(L, {
                dish: e,
                tile: s,
                variant: "row",
                eager: a
            })]
        })
    });
    var C = e.i(65569);

    function E({
        dish: e,
        tile: s,
        where: a,
        orderHref: n,
        onClose: i
    }) {
        let [r, o] = (0, l.useState)(!1), d = (0, l.useRef)(null), u = (0, l.useCallback)(() => {
            o(!1), window.matchMedia("(prefers-reduced-motion: reduce)").matches ? i() : window.setTimeout(i, 260)
        }, [i]);
        (0, l.useEffect)(() => {
            let e = requestAnimationFrame(() => {
                    o(!0), d.current ? .focus({
                        preventScroll: !0
                    })
                }),
                t = document.documentElement,
                s = t.style.overflow;
            t.style.overflow = "hidden";
            let l = e => {
                "Escape" !== e.key || document.querySelector("[data-ar-sheet]") || u()
            };
            return window.addEventListener("keydown", l), () => {
                cancelAnimationFrame(e), t.style.overflow = s, window.removeEventListener("keydown", l)
            }
        }, [u]);
        let c = g(e),
            m = [c && "alcohol-free" !== c.key ? c.label : null, ...e.tags].filter(Boolean).join(" · "),
            h = [e.dietary.length ? `Dietary: ${e.dietary.join(", ")}` : null, e.allergens.length ? `Allergens: ${e.allergens.join(", ")}` : "Ask our team about allergens before you order."].filter(Boolean);
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("div", {
                className: `${C.default.tokens} ${j.default.scrim} ${r?j.default.open:""}`,
                onClick: u,
                "aria-hidden": !0
            }), (0, t.jsxs)("div", {
                className: `${C.default.tokens} ${j.default.sheet} ${r?j.default.open:""}`,
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": "house-dish-title",
                children: [(0, t.jsxs)("div", {
                    className: j.default.sheetTop,
                    children: [(0, t.jsx)(L, {
                        dish: e,
                        tile: s,
                        variant: "sheet"
                    }), (0, t.jsx)("button", {
                        ref: d,
                        type: "button",
                        className: j.default.close,
                        onClick: u,
                        "aria-label": "Close",
                        children: (0, t.jsx)("svg", {
                            viewBox: "0 0 24 24",
                            "aria-hidden": !0,
                            children: (0, t.jsx)("path", {
                                d: "M6 6l12 12M18 6 6 18"
                            })
                        })
                    })]
                }), (0, t.jsxs)("div", {
                    className: j.default.sheetBody,
                    children: [m ? (0, t.jsxs)("span", {
                        className: j.default.sheetType,
                        children: [(0, t.jsx)(q, {
                            dish: e
                        }), m]
                    }) : null, (0, t.jsx)("h2", {
                        id: "house-dish-title",
                        className: j.default.sheetName,
                        children: e.name
                    }), (0, t.jsx)("span", {
                        className: j.default.sheetPrice,
                        children: e.available ? e.priceLabel : "Sold out today"
                    }), e.note ? (0, t.jsx)("p", {
                        className: j.default.sheetNote,
                        children: e.note
                    }) : null, h.map(e => (0, t.jsx)("p", {
                        className: j.default.sheetFacts,
                        children: e
                    }, e)), (0, t.jsxs)("div", {
                        className: j.default.sheetActions,
                        children: [e.model ? (0, t.jsx)(A, {
                            dish: e,
                            where: a
                        }) : null, n && e.available ? (0, t.jsx)("a", {
                            className: j.default.primary,
                            href: n,
                            children: "Order online"
                        }) : null]
                    })]
                })]
            })]
        })
    }
    let S = "extras",
        R = ["vegetarian", "egg", "non-veg"];

    function $({
        data: e,
        orderHref: s
    }) {
        let h, p = e.sections,
            x = (0, l.useMemo)(() => e.tabs.filter(t => e.sections.some(e => e.tab === t.id)), [e]),
            [f, v] = (0, l.useState)(x[0] ? .id ? ? ""),
            [w, N] = (0, l.useState)(""),
            [k, A] = (0, l.useState)(null),
            [L, q] = (0, l.useState)(null),
            [T, z] = (0, l.useState)(null),
            B = (0, l.useRef)(null),
            I = (0, l.useRef)(null),
            F = (0, l.useMemo)(() => y(w).split(" ").filter(Boolean), [w]),
            O = F.length > 0,
            P = (0, l.useMemo)(() => {
                let e = new Map;
                for (let t of p) {
                    for (let s of t.items) e.set(s.id, b(s, t.title));
                    for (let s of t.groups)
                        for (let l of s.items) e.set(l.id, b(l, `${t.title} ${s.title}`))
                }
                return e
            }, [p]),
            K = (0, l.useMemo)(() => {
                let e = e => {
                    var t;
                    return (!O || (t = P.get(e.id) ? ? "", F.every(e => e.length <= 3 ? t.includes(` ${e}`) : t.includes(e)))) && (!k || (function(e) {
                        let t = new Set,
                            s = g(e);
                        for (let l of (s && t.add(s.key), e.dietary)) l.trim() && t.add(function(e) {
                            let t = e.trim().toLowerCase().replace(/[\s_]+/g, "-");
                            return _[t] ? ? _[t.replace(/-/g, "")] ? ? t
                        }(l));
                        return t.has("vegan") && t.add("vegetarian"), [...t]
                    })(e).includes(k))
                };
                return p.filter(e => O || e.tab === f).map(t => {
                    let s = t.items.filter(e),
                        l = t.groups.map(t => ({ ...t,
                            items: t.items.filter(e)
                        })).filter(e => e.items.length);
                    return { ...t,
                        items: s,
                        groups: l,
                        count: s.length + l.reduce((e, t) => e + t.items.length, 0)
                    }
                }).filter(e => e.count > 0)
            }, [p, O, F, P, k, f]),
            H = K.filter(e => "dishes" === e.kind),
            W = K.filter(e => "extras" === e.kind),
            V = [...H.map(e => ({
                id: e.id,
                title: e.title
            })), ...W.length ? [{
                id: S,
                title: u
            }] : []],
            D = (0, l.useMemo)(() => {
                let e = p.filter(e => e.tab === f).flatMap(e => [...e.items, ...e.groups.flatMap(e => e.items)]),
                    t = R.map(t => ({
                        key: t,
                        n: e.filter(e => g(e) ? .key === t).length
                    })).filter(e => e.n);
                return t.length > 1 ? t : []
            }, [p, f]);
        (0, l.useEffect)(() => {
            let e = 0,
                t = () => {
                    e = 0;
                    let t = [...document.querySelectorAll("[data-house-sec]")];
                    if (!t.length) return;
                    let s = B.current,
                        l = (s && "none" !== getComputedStyle(s).display ? s.getBoundingClientRect().bottom : 96) + 24,
                        a = t[0];
                    for (let e of t) e.getBoundingClientRect().top <= l && (a = e);
                    q(a.dataset.houseSec ? ? null)
                },
                s = () => {
                    e || (e = requestAnimationFrame(t))
                };
            return s(), window.addEventListener("scroll", s, {
                passive: !0
            }), window.addEventListener("resize", s), () => {
                window.removeEventListener("scroll", s), window.removeEventListener("resize", s), e && cancelAnimationFrame(e)
            }
        }, [K]), (0, l.useEffect)(() => {
            let e = B.current,
                t = L ? e ? .querySelector(`[data-go="${L}"]`) : null;
            e && t && "none" !== getComputedStyle(e).display && e.scrollTo({
                left: t.offsetLeft - e.clientWidth / 2 + t.clientWidth / 2,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
            })
        }, [L]), (0, l.useEffect)(() => {
            let e = 0,
                t = () => {
                    let t = decodeURIComponent(window.location.hash.slice(1));
                    if (!t) return;
                    let s = p.find(e => e.id === t || e.groups.some(e => e.id === t));
                    e = requestAnimationFrame(() => {
                        s && v(s.tab), e = requestAnimationFrame(() => document.getElementById(t) ? .scrollIntoView({
                            block: "start"
                        }))
                    })
                };
            return t(), window.addEventListener("hashchange", t), () => {
                window.removeEventListener("hashchange", t), cancelAnimationFrame(e)
            }
        }, [p]);
        let U = e => {
                document.getElementById(e) ? .scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                    block: "start"
                }), window.history.replaceState(null, "", `#${e}`)
            },
            X = (0, l.useCallback)((e, t, s) => {
                I.current = s, z({
                    dish: e,
                    tile: t,
                    where: s.closest("[data-house-sec]") ? .dataset.title ? ? ""
                })
            }, []),
            G = (0, l.useCallback)(() => {
                z(null), I.current ? .focus({
                    preventScroll: !0
                })
            }, []),
            Y = new Set(H.flatMap(e => [...e.items, ...e.groups.flatMap(e => e.items)]).slice(0, 4).map(e => e.id));
        return (0, t.jsxs)("div", {
            id: "menu-sheets",
            className: `${C.default.tokens} ${j.default.root}`,
            children: [(0, t.jsxs)("div", {
                className: j.default.layout,
                children: [(0, t.jsxs)("div", {
                    className: j.default.rail,
                    children: [(0, t.jsxs)("label", {
                        className: j.default.search,
                        children: [(0, t.jsxs)("svg", {
                            viewBox: "0 0 24 24",
                            "aria-hidden": !0,
                            className: j.default.searchIcon,
                            children: [(0, t.jsx)("circle", {
                                cx: "11",
                                cy: "11",
                                r: "7"
                            }), (0, t.jsx)("path", {
                                d: "m20 20-3.5-3.5"
                            })]
                        }), (0, t.jsx)("span", {
                            className: j.default.srOnly,
                            children: a
                        }), (0, t.jsx)("input", {
                            type: "search",
                            value: w,
                            onChange: e => N(e.target.value),
                            onKeyDown: e => {
                                "Escape" === e.key && N("")
                            },
                            placeholder: n,
                            autoComplete: "off",
                            enterKeyHint: "search",
                            className: j.default.searchInput
                        }), w ? (0, t.jsx)("button", {
                            type: "button",
                            className: j.default.clear,
                            onClick: () => N(""),
                            "aria-label": i,
                            children: (0, t.jsx)("svg", {
                                viewBox: "0 0 24 24",
                                "aria-hidden": !0,
                                children: (0, t.jsx)("path", {
                                    d: "M7 7l10 10M17 7 7 17"
                                })
                            })
                        }) : null]
                    }), x.length > 1 ? (0, t.jsx)("div", {
                        className: j.default.tabs,
                        role: "group",
                        "aria-label": r,
                        children: x.map(e => {
                            let s;
                            return (0, t.jsxs)("button", {
                                type: "button",
                                "aria-pressed": e.id === f && !O,
                                onClick: () => {
                                    let t;
                                    return v(e.id), A(null), N(""), void((t = document.getElementById("menu-sheets")) && t.getBoundingClientRect().top < 0 && t.scrollIntoView({
                                        block: "start",
                                        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
                                    }))
                                },
                                children: [e.label, x.length <= 3 ? (0, t.jsx)("span", {
                                    className: j.default.count,
                                    children: (s = e.id, p.filter(e => e.tab === s && "dishes" === e.kind).reduce((e, t) => e + t.count, 0))
                                }) : null]
                            }, e.id)
                        })
                    }) : null, D.length && !O ? (0, t.jsx)("div", {
                        className: j.default.diet,
                        role: "group",
                        "aria-label": o.label,
                        children: D.map(e => (0, t.jsxs)("button", {
                            type: "button",
                            "aria-pressed": k === e.key,
                            onClick: () => A(k === e.key ? null : e.key),
                            children: [(0, t.jsx)("i", {
                                className: j.default.dot,
                                style: {
                                    color: g({
                                        foodType: e.key
                                    }) ? .dot
                                },
                                "aria-hidden": !0
                            }), o[e.key], (0, t.jsx)("span", {
                                className: j.default.count,
                                children: e.n
                            })]
                        }, e.key))
                    }) : null, (0, t.jsx)("nav", {
                        className: j.default.railNav,
                        "aria-label": d,
                        children: V.map(e => (0, t.jsx)("button", {
                            type: "button",
                            "data-go": e.id,
                            className: L === e.id ? j.default.on : "",
                            onClick: () => U(e.id),
                            children: e.title
                        }, e.id))
                    })]
                }), (0, t.jsx)("nav", {
                    ref: B,
                    className: j.default.chipbar,
                    "aria-label": d,
                    hidden: !V.length,
                    children: V.map(e => (0, t.jsx)("button", {
                        type: "button",
                        "data-go": e.id,
                        className: L === e.id ? j.default.on : "",
                        onClick: () => U(e.id),
                        children: e.title
                    }, e.id))
                }), (0, t.jsxs)("div", {
                    className: j.default.content,
                    children: [H.map(e => (0, t.jsxs)("section", {
                        id: e.id,
                        "data-house-sec": e.id,
                        "data-title": e.title,
                        className: j.default.section,
                        "aria-labelledby": `${e.id}-h`,
                        children: [(0, t.jsxs)("div", {
                            className: j.default.sectionHead,
                            children: [(0, t.jsx)("h2", {
                                id: `${e.id}-h`,
                                children: e.title
                            }), (0, t.jsx)("span", {
                                className: j.default.count,
                                children: e.count
                            })]
                        }), e.items.length ? (0, t.jsx)("div", {
                            className: j.default.rows,
                            children: e.items.map(s => (0, t.jsx)(M, {
                                dish: s,
                                tile: e.tile,
                                onOpen: X,
                                eager: Y.has(s.id)
                            }, s.id))
                        }) : null, e.groups.map(e => (0, t.jsxs)("div", {
                            id: e.id,
                            className: j.default.group,
                            children: [(0, t.jsx)("h3", {
                                children: e.title
                            }), (0, t.jsx)("div", {
                                className: j.default.rows,
                                children: e.items.map(s => (0, t.jsx)(M, {
                                    dish: s,
                                    tile: e.tile,
                                    onOpen: X,
                                    eager: Y.has(s.id)
                                }, s.id))
                            })]
                        }, e.id))]
                    }, e.id)), W.length ? (0, t.jsxs)("section", {
                        id: S,
                        "data-house-sec": S,
                        "data-title": u,
                        className: j.default.section,
                        "aria-labelledby": "extras-h",
                        children: [(0, t.jsx)("div", {
                            className: j.default.sectionHead,
                            children: (0, t.jsx)("h2", {
                                id: "extras-h",
                                children: u
                            })
                        }), W.map(e => (0, t.jsxs)("div", {
                            id: e.id,
                            className: j.default.extras,
                            children: [(0, t.jsx)("h3", {
                                children: e.title
                            }), (0, t.jsx)("ul", {
                                children: [...e.items, ...e.groups.flatMap(e => e.items)].map(e => (0, t.jsxs)("li", {
                                    className: e.available ? "" : j.default.sold,
                                    children: [(0, t.jsx)("span", {
                                        children: e.name
                                    }), (0, t.jsx)("span", {
                                        className: j.default.extrasPrice,
                                        children: e.available ? e.priceLabel : c
                                    })]
                                }, e.id))
                            })]
                        }, e.id))]
                    }) : null, K.length ? null : (0, t.jsxs)("div", {
                        className: j.default.empty,
                        children: [(0, t.jsx)("p", {
                            children: (h = w.trim()) ? `No dishes match “${h}”.` : "No dishes match this filter."
                        }), (0, t.jsx)("button", {
                            type: "button",
                            className: j.default.secondary,
                            onClick: () => {
                                N(""), A(null)
                            },
                            children: "Show the whole menu"
                        })]
                    }), (0, t.jsx)("p", {
                        className: j.default.allergy,
                        children: "Allergies or intolerances? Please tell our team before you order."
                    })]
                })]
            }), T ? (0, m.createPortal)((0, t.jsx)(E, {
                dish: T.dish,
                tile: T.tile,
                where: T.where || null,
                orderHref: s,
                onClose: G
            }), document.body) : null]
        })
    }
    var T = e.i(81469),
        z = e.i(13012),
        B = e.i(49409),
        I = e.i(58833),
        F = e.i(47133),
        O = e.i(10210),
        P = e.i(78303),
        K = e.i(93203);

    function H(e, t, s) {
        let a = (0, l.useRef)(t);
        (0, l.useEffect)(() => {
            a.current = t
        }), (0, l.useEffect)(() => {
            let t = e.current;
            if (!t || !s) return;
            let l = 0,
                n = !1,
                i = 0,
                r = 0,
                o = e => {
                    i += Math.min(e - (r || e), 50) / 1e3, r = e, a.current(i), l = requestAnimationFrame(o)
                },
                d = () => {
                    n = !1, cancelAnimationFrame(l)
                },
                u = new IntersectionObserver(([e]) => e.isIntersecting ? void(!n && (n = !0, r = 0, l = requestAnimationFrame(o))) : d(), {
                    rootMargin: "80px 0px"
                });
            return u.observe(t), () => {
                u.disconnect(), d()
            }
        }, [e, s])
    }
    let W = e => Math.round(100 * e) / 100,
        V = [{
            x: 9,
            y: 24,
            s: 1,
            d: .95
        }, {
            x: 90,
            y: 20,
            s: .72,
            d: .55
        }, {
            x: 16,
            y: 82,
            s: .62,
            d: .4
        }, {
            x: 85,
            y: 78,
            s: 1.12,
            d: 1
        }, {
            x: 32,
            y: 9,
            s: .46,
            d: .2
        }, {
            x: 67,
            y: 92,
            s: .5,
            d: .25
        }],
        D = [{
            x: 6,
            y: 9,
            s: .95,
            d: .9
        }, {
            x: 95,
            y: 13,
            s: .7,
            d: .5
        }, {
            x: 7,
            y: 91,
            s: .7,
            d: .45
        }, {
            x: 93,
            y: 88,
            s: 1,
            d: 1
        }];

    function U({
        plates: e
    }) {
        let s = (0, O.useReduced)(),
            a = (0, P.useIsWide)("(min-width: 768px)"),
            n = (0, l.useRef)(null),
            i = (0, l.useRef)([]),
            r = a ? V : D,
            o = e.slice(0, r.length);
        return H(n, e => {
            let t = n.current ? .parentElement;
            if (!t) return;
            let s = t.getBoundingClientRect(),
                l = s.top + s.height / 2 - window.innerHeight / 2,
                a = Math.min(1, e / 1.4);
            o.forEach((t, s) => {
                let n = i.current[s],
                    o = r[s];
                if (!n || !o) return;
                let d = 12 * Math.cos(.33 * e + 1.1 * s) * o.d,
                    u = 16 * Math.sin(.5 * e + 1.3 * s) * o.d - .22 * l * o.d;
                n.style.transform = `translate3d(-50%,-50%,0) translate3d(${W(d)}px,${W(u)}px,0) scale(${o.s}) rotate(${W(5*e*(s%2?-1:1)+50*s)}deg)`, n.style.opacity = String(W(a * (.35 + .55 * o.d)))
            })
        }, o.length > 0 && !s), (0, t.jsx)("div", {
            ref: n,
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-0",
            children: o.map((e, l) => {
                let a = r[l];
                return (0, t.jsxs)("div", {
                    ref: e => {
                        i.current[l] = e
                    },
                    className: "absolute size-[104px] will-change-transform sm:size-[150px] lg:size-[180px]",
                    style: {
                        left: `${a.x}%`,
                        top: `${a.y}%`,
                        transform: `translate3d(-50%,-50%,0) scale(${a.s}) rotate(${50*l}deg)`,
                        opacity: s ? .35 + .55 * a.d : 0
                    },
                    children: [(0, t.jsx)("span", {
                        className: "absolute inset-[6%] translate-y-[12%] rounded-full bg-black blur-xl"
                    }), (0, t.jsx)("span", {
                        className: "absolute -inset-[5px] rounded-full border border-gold/40"
                    }), (0, t.jsx)("span", {
                        className: "absolute inset-0 overflow-hidden rounded-full",
                        children: (0, t.jsx)(K.DishPhoto, {
                            photo: e.photo,
                            name: e.name,
                            round: !0,
                            sizes: "(min-width: 1024px) 200px, (min-width: 640px) 170px, 110px"
                        })
                    })]
                }, e.id)
            })
        })
    }
    var X = e.i(10542),
        G = e.i(95420);
    let Y = [.16, 1, .3, 1];

    function J({
        data: e,
        window: a
    }) {
        let n = (0, O.useReduced)(),
            i = (0, l.useRef)(null),
            {
                scrollYProgress: r
            } = (0, X.useScroll)({
                target: i,
                offset: ["start start", "end start"]
            }),
            o = (0, G.useTransform)(r, [0, 1], [0, 70]),
            d = (0, G.useTransform)(r, [0, 1], [0, 110]),
            u = (0, l.useRef)(null);
        return (0, t.jsx)("header", {
            ref: i,
            className: "grain relative overflow-clip bg-ink text-cream",
            children: (0, t.jsxs)("div", {
                className: "relative flex min-h-[min(70svh,580px)] flex-col items-center justify-center px-4 pb-12 pt-24 sm:min-h-[min(82svh,760px)] sm:pt-28 lg:min-h-[min(92svh,900px)]",
                children: [(0, t.jsx)("span", {
                    "aria-hidden": !0,
                    className: "pointer-events-none absolute left-1/2 top-[54%] size-[min(120vw,1100px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60",
                    style: {
                        background: "radial-gradient(closest-side, rgb(199 154 75 / 0.22), rgb(199 154 75 / 0.06) 55%, transparent)"
                    }
                }), (0, t.jsx)("div", {
                    className: "pointer-events-none absolute left-1/2 top-[54%] size-[min(118vw,980px)] -translate-x-1/2 -translate-y-1/2 [&>svg]:inset-0 [&>svg]:size-full [&>svg]:opacity-[0.14]",
                    children: (0, t.jsx)(z.TileRing, {
                        rotate: n ? void 0 : o
                    })
                }), a.length > 0 && (0, t.jsx)(Z, {
                    plates: a,
                    stage: i,
                    title: u,
                    progress: r
                }), (0, t.jsxs)(s.motion.div, {
                    style: n ? void 0 : {
                        y: d
                    },
                    className: "relative z-20 flex flex-col items-center text-center will-change-transform",
                    children: [(0, t.jsxs)(s.motion.p, {
                        initial: !n && {
                            opacity: 0,
                            y: 10
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .8,
                            delay: .1,
                            ease: Y
                        },
                        className: "mb-3 text-[0.72rem] font-bold uppercase tracking-[0.32em] text-gold-hi [font-stretch:120%] sm:mb-5 sm:text-[0.75rem]",
                        children: [e.name, " · the whole day"]
                    }), (0, t.jsxs)("h1", {
                        ref: u,
                        className: "font-display whitespace-nowrap text-[clamp(4.2rem,19vw,11.5rem)] font-medium leading-[0.9] tracking-[-0.035em] [font-variation-settings:'SOFT'_70,'WONK'_1,'opsz'_144] [text-shadow:0_10px_40px_rgb(0_0_0/0.55)]",
                        children: [(0, t.jsx)(es, {
                            delay: .15,
                            children: (0, t.jsx)("span", {
                                className: "pr-[0.1em] italic text-cream",
                                children: "The"
                            })
                        }), " ", (0, t.jsx)(es, {
                            delay: .27,
                            children: (0, t.jsx)("span", {
                                className: "foil pr-[0.04em]",
                                children: "menu"
                            })
                        })]
                    })]
                }), e.ok && (0, t.jsx)(s.motion.div, {
                    style: n ? void 0 : {
                        y: d
                    },
                    className: "relative z-40 will-change-transform",
                    children: (0, t.jsxs)(s.motion.dl, {
                        initial: !n && {
                            opacity: 0,
                            y: 14
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .9,
                            delay: .55,
                            ease: Y
                        },
                        className: "mt-5 grid grid-cols-3 gap-x-5 rounded-2xl bg-ink/75 px-4 py-3 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)] ring-1 ring-gold/25 sm:mt-10 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10 sm:gap-y-2 sm:rounded-full sm:px-9 sm:py-4",
                        children: [(0, t.jsx)(Q, {
                            n: e.counts.dishes,
                            label: "dishes & drinks"
                        }), (0, t.jsx)(Q, {
                            n: e.counts.sections,
                            label: "sections"
                        }), e.counts.photos > 0 && (0, t.jsx)(Q, {
                            n: e.counts.photos,
                            label: "photographed"
                        })]
                    })
                })]
            })
        })
    }

    function Q({
        n: e,
        label: s
    }) {
        return (0, t.jsxs)("div", {
            className: "flex flex-col items-center gap-1.5 sm:flex-row sm:items-baseline sm:gap-2",
            children: [(0, t.jsx)("dt", {
                className: "sr-only",
                children: s
            }), (0, t.jsx)("dd", {
                className: "font-display text-[1.45rem] font-medium leading-none text-gold-hi sm:text-[2.4rem]",
                children: (0, t.jsx)(P.Counter, {
                    to: e,
                    duration: 1.6
                })
            }), (0, t.jsx)("dd", {
                "aria-hidden": !0,
                className: "whitespace-nowrap text-[0.7rem] font-bold uppercase tracking-[0.12em] text-cream/75 [font-stretch:105%] sm:text-[0.75rem] sm:tracking-[0.22em]",
                children: s
            })]
        })
    }

    function Z({
        plates: e,
        stage: s,
        title: a,
        progress: n
    }) {
        let i = (0, O.useReduced)(),
            r = (0, P.useIsWide)("(min-width: 768px)"),
            o = function() {
                let [e, t] = (0, l.useState)(!1);
                return (0, l.useEffect)(() => {
                    let e = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)"),
                        s = () => t(e.matches),
                        l = window.setTimeout(s, 0);
                    return e.addEventListener("change", s), () => {
                        window.clearTimeout(l), e.removeEventListener("change", s)
                    }
                }, []), e
            }(),
            d = (0, l.useRef)(null),
            u = (0, l.useRef)([]),
            c = (0, l.useRef)([]),
            m = (0, l.useRef)([]),
            h = (0, l.useRef)(null),
            p = (0, l.useRef)({
                x: 0,
                y: 0,
                sx: 0,
                sy: 0
            }),
            x = (0, l.useRef)([]),
            f = e.slice(0, r ? 10 : 6),
            g = f.length,
            _ = r ? [{
                rx: .43,
                ry: .35,
                speed: .07,
                scale: [.5, 1.12]
            }, {
                rx: .29,
                ry: .2,
                speed: -.045,
                scale: [.4, .74]
            }] : [{
                rx: .6,
                ry: .36,
                speed: .08,
                scale: [.52, 1.02]
            }];

        function v(e) {
            let t = h.current;
            if (!t) return;
            let s = p.current;
            s.sx += (s.x - s.sx) * .05, s.sy += (s.y - s.sy) * .05;
            let l = i ? 0 : n.get();
            for (let a = 0; a < g; a += 1) {
                let n = u.current[a];
                if (!n) continue;
                let o = _.length > 1 ? a % 2 : 0,
                    d = _[o],
                    h = (_.length > 1 ? Math.floor(a / 2) : a) / (_.length > 1 ? Math.ceil((g - o) / 2) : g) * Math.PI * 2 + .6 * o + e * d.speed,
                    p = 1 + .05 * Math.sin(.35 * e + 1.7 * a),
                    f = i ? 1 : et(ee((e - .25 - .07 * a) / 1.6)),
                    v = t.w * d.rx * p * (.35 + .65 * f),
                    y = t.h * d.ry * p * (.35 + .65 * f) * (1 - .35 * l),
                    b = Math.sin(h),
                    w = (b + 1) / 2,
                    j = d.scale[0] + (d.scale[1] - d.scale[0]) * w,
                    N = .4 + w,
                    k = t.cx + Math.cos(h) * v + 46 * s.sx * N - t.plate / 2,
                    A = t.cy + b * y + 26 * s.sy * N - 260 * l * N - t.plate / 2 + 6 * Math.sin(.6 * e + a);
                n.style.transform = `translate3d(${W(k)}px,${W(A)}px,0) scale(${W(j)})`, n.style.opacity = String(W(f));
                let L = r && 0 === o && w > .5 ? 30 : 10;
                x.current[a] !== L && (x.current[a] = L, n.style.zIndex = String(L));
                let q = c.current[a];
                q && (q.style.transform = `rotate(${W((a%2?-1:1)*e*6+40*a)}deg)`);
                let M = m.current[a];
                M && (M.style.opacity = String(W((1 - w) * .6 + .2 * (1 === o))))
            }
        }
        return (0, l.useEffect)(() => {
            let e = s.current,
                t = a.current,
                l = d.current;
            if (!e || !t || !l) return;
            let r = () => {
                    let s = e.getBoundingClientRect(),
                        l = t.getBoundingClientRect(),
                        a = u.current.find(Boolean);
                    h.current = {
                        w: s.width,
                        h: s.height,
                        cx: s.width / 2,
                        cy: l.top - s.top + l.height / 2 - (i ? 0 : 110 * n.get()),
                        plate: a ? .offsetWidth ? ? 120
                    }, i && v(99)
                },
                o = new ResizeObserver(r);
            return o.observe(e), r(), () => o.disconnect()
        }, [s, a, i, g]), (0, l.useEffect)(() => {
            if (!o || i) return;
            let e = e => {
                p.current.x = e.clientX / window.innerWidth * 2 - 1, p.current.y = e.clientY / window.innerHeight * 2 - 1
            };
            return window.addEventListener("pointermove", e, {
                passive: !0
            }), () => window.removeEventListener("pointermove", e)
        }, [o, i]), H(d, v, !i && g > 0), (0, t.jsx)("div", {
            ref: d,
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-0",
            children: f.map((e, s) => (0, t.jsxs)("div", {
                ref: e => {
                    u.current[s] = e
                },
                className: "absolute left-0 top-0 size-[112px] opacity-0 will-change-transform sm:size-[150px] lg:size-[188px]",
                children: [(0, t.jsx)("span", {
                    className: "absolute inset-[6%] translate-y-[14%] rounded-full bg-black/80 blur-xl"
                }), (0, t.jsx)("span", {
                    className: "absolute -inset-[4px] rounded-full border border-gold/50 lg:-inset-[6px]"
                }), (0, t.jsx)("span", {
                    ref: e => {
                        c.current[s] = e
                    },
                    className: "absolute inset-0 overflow-hidden rounded-full shadow-[0_24px_50px_-18px_rgb(0_0_0/0.95)]",
                    children: (0, t.jsx)(K.DishPhoto, {
                        photo: e.photo,
                        name: e.name,
                        round: !0,
                        model: e.model,
                        lite: !0,
                        priority: s < 4,
                        sizes: "(min-width: 1024px) 212px, (min-width: 640px) 170px, 120px"
                    })
                }), (0, t.jsx)("span", {
                    ref: e => {
                        m.current[s] = e
                    },
                    className: "absolute inset-0 rounded-full bg-ink opacity-0"
                })]
            }, e.id))
        })
    }
    let ee = e => Math.min(1, Math.max(0, e)),
        et = e => 1 - Math.pow(1 - e, 3);

    function es({
        children: e,
        delay: l
    }) {
        let a = (0, O.useReduced)();
        return (0, t.jsx)("span", {
            className: "inline-block overflow-hidden pb-[0.1em] align-bottom",
            children: (0, t.jsx)(s.motion.span, {
                className: "inline-block",
                initial: !a && {
                    y: "105%"
                },
                animate: {
                    y: "0%"
                },
                transition: {
                    duration: 1.1,
                    delay: l,
                    ease: Y
                },
                children: e
            })
        })
    }
    let el = [.16, 1, .3, 1];

    function ea({
        plates: e
    }) {
        let l = (0, O.useReduced)();
        return (0, t.jsxs)("section", {
            "aria-label": "Book a table",
            className: "grain relative overflow-clip bg-ink px-4 py-28 text-center text-cream sm:py-40",
            children: [(0, t.jsx)("div", {
                className: "absolute left-1/2 top-1/2 size-[min(130vw,900px)] -translate-x-1/2 -translate-y-1/2 [&>svg]:inset-0 [&>svg]:size-full [&>svg]:opacity-25",
                children: (0, t.jsx)(z.TileRing, {})
            }), e.length > 0 && (0, t.jsx)(U, {
                plates: e
            }), (0, t.jsxs)(s.motion.div, {
                initial: !l && {
                    opacity: 0,
                    y: 30
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0,
                    margin: "-15% 0px"
                },
                transition: {
                    duration: 1,
                    ease: el
                },
                className: "relative z-10 mx-auto max-w-2xl",
                children: [(0, t.jsx)("p", {
                    className: "text-[0.75rem] font-bold uppercase tracking-[0.32em] text-gold-hi [font-stretch:120%]",
                    children: "Seen something you like?"
                }), (0, t.jsxs)("h2", {
                    className: "mt-5 font-display text-[clamp(2.4rem,7vw,5rem)] font-medium leading-[0.95] tracking-[-0.02em] [font-variation-settings:'SOFT'_80,'WONK'_1,'opsz'_144]",
                    children: ["Keep a table by the ", (0, t.jsx)("span", {
                        className: "foil pr-[0.08em] italic",
                        children: "round window"
                    }), "."]
                }), (0, t.jsx)(s.motion.a, {
                    href: F.BOOK_URL,
                    initial: !l && {
                        rotateX: -80,
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        rotateX: 0,
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        type: "spring",
                        stiffness: 140,
                        damping: 13,
                        delay: .35
                    },
                    whileHover: l ? void 0 : {
                        y: -4
                    },
                    whileTap: {
                        y: 2
                    },
                    style: {
                        "--sign": "var(--color-coral)",
                        transformPerspective: 600
                    },
                    className: "sign mt-10 min-h-14 px-8 text-[1.05rem] sm:px-10 sm:text-[1.3rem]",
                    children: "Book a table"
                })]
            })]
        })
    }

    function en({
        data: e
    }) {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(J, {
                data: e,
                window: []
            }), (0, t.jsxs)("section", {
                className: "mx-auto max-w-2xl px-4 py-24 text-center sm:py-32",
                children: [(0, t.jsx)("h2", {
                    className: "font-display text-[clamp(2rem,6vw,3.6rem)] font-medium leading-tight tracking-[-0.02em]",
                    children: "The menu is unavailable right now."
                }), (0, t.jsx)("p", {
                    className: "mx-auto mt-4 max-w-md text-ink/65",
                    children: "Please try again in a minute, or book a table and the team will talk you through it."
                }), (0, t.jsx)("a", {
                    href: F.BOOK_URL,
                    className: "sign mt-10 min-h-12 px-7 text-base",
                    style: {
                        "--sign": "var(--color-coral)"
                    },
                    children: "Book a table"
                })]
            })]
        })
    }
    e.s(["MenuPage", 0, function({
        data: e,
        menu: s,
        plates: a
    }) {
        return (0, l.useEffect)(() => {
            let e = e => {
                let t = e.target ? .closest ? .('a[href^="/menu#"]');
                if (!t || e.defaultPrevented || 0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                let l = t.getAttribute("href").slice(5),
                    a = decodeURIComponent(l.slice(1)),
                    n = s ? .sections.find(e => e.id === a || e.groups.some(e => e.id === a)) ? .tab,
                    i = s ? .tabs.find(e => e.id === n) ? .label,
                    o = i ? [...document.querySelectorAll(`#menu-sheets [aria-label="${r}"] button`)].find(e => e.textContent ? .startsWith(i)) : null;
                o && "true" !== o.getAttribute("aria-pressed") && o.click(), window.location.hash === l ? window.dispatchEvent(new HashChangeEvent("hashchange")) : window.location.hash = l
            };
            return document.addEventListener("click", e, !0), () => document.removeEventListener("click", e, !0)
        }, [s]), (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(I.PreviewNotice, {
                data: e
            }), (0, t.jsx)(B.Nav, {}), (0, t.jsx)("main", {
                className: "bg-paper text-ink",
                children: s ? (0, t.jsxs)(t.Fragment, {
                    children: [(0, t.jsx)(J, {
                        data: e,
                        window: a
                    }), (0, t.jsx)("div", {
                        className: "pt-6 sm:pt-12",
                        children: (0, t.jsx)($, {
                            data: s,
                            orderHref: e.orderUrl
                        })
                    }), (0, t.jsx)(ea, {
                        plates: [...a.slice(6), ...a].slice(0, 6)
                    })]
                }) : (0, t.jsx)(en, {
                    data: e
                })
            }), (0, t.jsx)(T.Footer, {
                data: e
            })]
        })
    }], 77258)
}]);