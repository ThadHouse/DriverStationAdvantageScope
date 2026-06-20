function e(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var s = Object.getOwnPropertySymbols(e);
		t && (s = s.filter((function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		}))), n.push.apply(n, s);
	}
	return n;
}
function t(t) {
	for (var s = 1; s < arguments.length; s++) {
		var r = null != arguments[s] ? arguments[s] : {};
		s % 2 ? e(Object(r), !0).forEach((function(e) {
			n(t, e, r[e]);
		})) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : e(Object(r)).forEach((function(e) {
			Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(r, e));
		}));
	}
	return t;
}
function n(e, t, n) {
	return (t = function(e) {
		var t = function(e, t) {
			if ("object" != typeof e || !e) return e;
			var n = e[Symbol.toPrimitive];
			if (void 0 !== n) {
				var s = n.call(e, t || "default");
				if ("object" != typeof s) return s;
				throw new TypeError("@@toPrimitive must return a primitive value.");
			}
			return ("string" === t ? String : Number)(e);
		}(e, "string");
		return "symbol" == typeof t ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
var s, r, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), i = o(((e, t) => {
	function n() {}
	n.prototype = {
		on: function(e, t, n) {
			var s = this.e || (this.e = {});
			return (s[e] || (s[e] = [])).push({
				fn: t,
				ctx: n
			}), this;
		},
		once: function(e, t, n) {
			var s = this;
			function r() {
				s.off(e, r), t.apply(n, arguments);
			}
			return r._ = t, this.on(e, r, n);
		},
		emit: function(e) {
			for (var t = [].slice.call(arguments, 1), n = ((this.e || (this.e = {}))[e] || []).slice(), s = 0, r = n.length; s < r; s++) n[s].fn.apply(n[s].ctx, t);
			return this;
		},
		off: function(e, t) {
			var n = this.e || (this.e = {}), s = n[e], r = [];
			if (s && t) for (var o = 0, i = s.length; o < i; o++) s[o].fn !== t && s[o].fn._ !== t && r.push(s[o]);
			return r.length ? n[e] = r : delete n[e], this;
		}
	}, t.exports = n, t.exports.TinyEmitter = n;
}))();
/*!
* tiny-popup-menu - v1.0.10
* https://github.com/GastonZalba/tiny-popup-menu#readme
* Built: Sat Aug 03 2024 15:18:36 GMT-0300 (Argentina Standard Time)
*/
function a(e) {
	let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
	for (var n = arguments.length, s = new Array(n > 2 ? n - 2 : 0), r = 2; r < n; r++) s[r - 2] = arguments[r];
	if ("function" == typeof e) return e(t, s);
	const o = null === e ? new DocumentFragment() : document.createElement(e);
	Object.entries(t || {}).forEach(((e) => {
		let [t, n] = e;
		null != n && (t.startsWith("on") && t.toLowerCase() in window ? o.addEventListener(t.toLowerCase().substr(2), n) : "className" === t ? o.setAttribute("class", n.toString()) : "htmlFor" === t ? o.setAttribute("for", n.toString()) : o.setAttribute(t, n.toString()));
	}));
	for (const e of s) e && (Array.isArray(e) ? o.append(...e) : void 0 === e.nodeType ? o.innerHTML += e : o.appendChild(e));
	return o;
}
(function(e) {
	e.Top = "top", e.Bottom = "bottom";
})(s || (s = {})), function(e) {
	e.Left = "left", e.Right = "right";
}(r || (r = {}));
const c = {
	position: s.Bottom,
	className: "",
	autoClose: !0,
	arrow: !0,
	margin: void 0,
	offset: {
		x: 0,
		y: 0
	},
	menuItems: [],
	stopClick: !0
};
const l = "popup-menu", d = l + "--container", u = l + "--active", p = l + "--show-arrow", f = l + "--show-arrow-top", h = l + "--show-arrow-bottom", m = l + "--item", g = l + "--submenu", b = l + "--submenu-arrow", y = l + "--submenu-content", v = l + "--item-separator";
let w = 1;
const x = function(e) {
	for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), s = 1; s < t; s++) n[s - 1] = arguments[s];
	return n.forEach(((t) => {
		Object.keys(t).forEach(((n) => {
			const s = t[n], r = e[n];
			e[n] = r && s && "object" == typeof r && "object" == typeof s && !Array.isArray(r) ? x(r, s) : s;
		}));
	})), e;
};
var k, S = class extends i.TinyEmitter {
	constructor() {
		let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
		super(), this._isOpen = !1, this._containerMenu = a("div", { id: "".concat(l, "-").concat(w) }), this._instanceOptions = e, w++;
	}
	open(e) {
		if (this._options = this._parseOptions(e), this.isOpen() && (this.close(), e.event.currentTarget === this._toggler)) return void (this._options.stopClick && (e.event.preventDefault(), e.event.stopPropagation()));
		const { event: t, menuItems: n, autoClose: s, stopClick: r } = this._options;
		this._toggler = t.currentTarget;
		let o = !1;
		this._menuItemsList = n.map(((e) => "-" === e ? a("span", { className: v }) : "items" in e ? (o = !0, this._processSubMenu(e, s)) : this._processMenuItem(e, s))), this._isOpen = !0, this.updatePosition(), o && this._updateSubmenusPosition(), setTimeout((() => {
			this.addEventListeners();
		})), this.emit("open"), r && (t.preventDefault(), t.stopPropagation());
	}
	close() {
		this.isOpen() && (this._containerMenu.innerHTML = "", this._containerMenu.remove(), this._toggler.classList.remove(u), this.removeEventListeners(), this._isOpen = !1, this.emit("close"));
	}
	updatePosition() {
		let e = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
		if (!this.isOpen()) return;
		const { offset: t, className: n, arrow: r, position: o, margin: i } = this._options;
		this._containerMenu.style.position = "fixed", this._containerMenu.className = n, this._containerMenu.classList.add(l), r && this._containerMenu.classList.add(p), this._containerMenu.innerHTML = "", this._containerMenu.append(a("div", { className: d }, ...this._menuItemsList)), document.body.append(this._containerMenu);
		const c = this._toggler.getBoundingClientRect(), f = this._toggler.offsetHeight, h = this._toggler.offsetWidth, m = (null == t ? void 0 : t.x) || 0, g = (null == t ? void 0 : t.y) || 0, b = this._containerMenu.offsetHeight, y = this._containerMenu.offsetWidth, v = (() => {
			if (o === s.Top) {
				if (c.top - b - g - i <= 0) return s.Bottom;
			} else if (o === s.Bottom && c.top + b + g + f + i >= document.documentElement.offsetHeight) return s.Top;
			return o;
		})();
		let w = 0;
		switch (v) {
			case s.Bottom:
				w = g + f + i;
				break;
			case s.Top: w = -b - i;
		}
		const x = -y / 2 + h / 2, k = window.innerWidth, S = c.left + m + x;
		let M = 0;
		if (S < 0 ? M = 0 - S + i : S + y > k && (M = k - (S + y) - i), this._containerMenu.style.left = S + M + "px", this._containerMenu.style.top = c.top + w + "px", this._toggler.classList.add(u), r) {
			const e = 8, t = 3;
			M = M > 0 ? Math.min(y / 2 - e - t, M) : Math.max(-(y / 2 - 2 * (e + t)), M), this._containerMenu.style.setProperty("--ofx", "".concat(M + e, "px")), this._evaluateArrowPosition(v);
		}
		e || this.emit("updateposition");
	}
	addToggler(e) {
		let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
		"contextmenu" === (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "click") ? e.addEventListener("contextmenu", ((e) => this.open(Object.assign(Object.assign({}, t), { event: e })))) : e.addEventListener("click", ((e) => this.open(Object.assign(Object.assign({}, t), { event: e }))));
	}
	isOpen() {
		return this._isOpen;
	}
	_parseOptions(e) {
		const t = x({}, c, this._instanceOptions || {}, e || {});
		return void 0 === t.margin && (t.margin = !("arrow" in t) || t.arrow ? 10 : 2), t;
	}
	_processSubMenu(e, t) {
		return a("div", {
			className: g + " " + (e.className || ""),
			id: e.id,
			style: e.style,
			"data-position": e.position || r.Right
		}, a("span", null, e.content), a("div", { className: b }), a("div", { className: y }, e.items.map(((e) => this._processMenuItem(e, t)))));
	}
	_processMenuItem(e, t) {
		return a("div", {
			className: m + " " + (e.className || ""),
			onClick: e.callback ? (n) => {
				e.callback(n), t && this.close();
			} : null,
			id: e.id,
			style: e.style
		}, e.content);
	}
	_updateSubmenusPosition() {
		this._containerMenu.querySelectorAll("." + g).forEach(((e) => {
			const t = e.dataset.position, n = e.querySelector("." + y), s = n.getBoundingClientRect(), o = n.offsetWidth, i = (() => {
				if (t === r.Left) {
					if (s.right - o <= 0) return r.Right;
				} else if (t === r.Right && s.right + o >= document.documentElement.offsetWidth) return r.Left;
				return t;
			})();
			e.classList.add(g + "-" + i);
			const a = e.querySelector("." + b);
			a.innerHTML = "", i === r.Left ? a.append(new DOMParser().parseFromString("<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" width=\"768\" height=\"768\" viewBox=\"0 0 768 768\">\r\n<path d=\"M493.5 531l-45 45-192-192 192-192 45 45-147 147z\"></path>\r\n</svg>\r\n", "image/svg+xml").firstChild) : t === r.Right && a.append(new DOMParser().parseFromString("<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" width=\"768\" height=\"768\" viewBox=\"0 0 768 768\">\r\n<path d=\"M274.5 531l147-147-147-147 45-45 192 192-192 192z\"></path>\r\n</svg>\r\n", "image/svg+xml").firstChild);
		}));
	}
	_evaluateArrowPosition(e) {
		let t = "";
		switch (e) {
			case s.Bottom:
				t = f;
				break;
			case s.Top: t = h;
		}
		this._containerMenu.classList.add(t);
	}
	addEventListeners() {
		this._closeListener = (e) => {
			this._containerMenu.contains(e.target) || this.close();
		}, this._resizeListener = () => {
			this.isOpen() && this.updatePosition(!1);
		}, this._scrollListener = (e) => {
			this.isOpen() && e.target.contains(this._toggler) && this.updatePosition(!1);
		}, document.addEventListener("click", this._closeListener), window.addEventListener("resize", this._resizeListener), window.addEventListener("scroll", this._scrollListener, !0);
	}
	removeEventListeners() {
		document.removeEventListener("click", this._closeListener), window.removeEventListener("resize", this._resizeListener), window.removeEventListener("scroll", this._scrollListener);
	}
};
(function(e) {
	e[e.FRC6328 = 0] = "FRC6328", e[e.WPILib = 1] = "WPILib", e[e.Lite = 2] = "Lite", e[e.LiteDS = 3] = "LiteDS";
})(k || (k = {}));
const M = k.LiteDS, A = (M === k.Lite || k.LiteDS, "27.0.0-dev"), L = "6/19/2026, 23:19:44 UTC", I = "Copyright © 2021-2026 Littleton Robotics";
var P = o(((e, t) => {
	t.exports = {
		aliceblue: [
			240,
			248,
			255
		],
		antiquewhite: [
			250,
			235,
			215
		],
		aqua: [
			0,
			255,
			255
		],
		aquamarine: [
			127,
			255,
			212
		],
		azure: [
			240,
			255,
			255
		],
		beige: [
			245,
			245,
			220
		],
		bisque: [
			255,
			228,
			196
		],
		black: [
			0,
			0,
			0
		],
		blanchedalmond: [
			255,
			235,
			205
		],
		blue: [
			0,
			0,
			255
		],
		blueviolet: [
			138,
			43,
			226
		],
		brown: [
			165,
			42,
			42
		],
		burlywood: [
			222,
			184,
			135
		],
		cadetblue: [
			95,
			158,
			160
		],
		chartreuse: [
			127,
			255,
			0
		],
		chocolate: [
			210,
			105,
			30
		],
		coral: [
			255,
			127,
			80
		],
		cornflowerblue: [
			100,
			149,
			237
		],
		cornsilk: [
			255,
			248,
			220
		],
		crimson: [
			220,
			20,
			60
		],
		cyan: [
			0,
			255,
			255
		],
		darkblue: [
			0,
			0,
			139
		],
		darkcyan: [
			0,
			139,
			139
		],
		darkgoldenrod: [
			184,
			134,
			11
		],
		darkgray: [
			169,
			169,
			169
		],
		darkgreen: [
			0,
			100,
			0
		],
		darkgrey: [
			169,
			169,
			169
		],
		darkkhaki: [
			189,
			183,
			107
		],
		darkmagenta: [
			139,
			0,
			139
		],
		darkolivegreen: [
			85,
			107,
			47
		],
		darkorange: [
			255,
			140,
			0
		],
		darkorchid: [
			153,
			50,
			204
		],
		darkred: [
			139,
			0,
			0
		],
		darksalmon: [
			233,
			150,
			122
		],
		darkseagreen: [
			143,
			188,
			143
		],
		darkslateblue: [
			72,
			61,
			139
		],
		darkslategray: [
			47,
			79,
			79
		],
		darkslategrey: [
			47,
			79,
			79
		],
		darkturquoise: [
			0,
			206,
			209
		],
		darkviolet: [
			148,
			0,
			211
		],
		deeppink: [
			255,
			20,
			147
		],
		deepskyblue: [
			0,
			191,
			255
		],
		dimgray: [
			105,
			105,
			105
		],
		dimgrey: [
			105,
			105,
			105
		],
		dodgerblue: [
			30,
			144,
			255
		],
		firebrick: [
			178,
			34,
			34
		],
		floralwhite: [
			255,
			250,
			240
		],
		forestgreen: [
			34,
			139,
			34
		],
		fuchsia: [
			255,
			0,
			255
		],
		gainsboro: [
			220,
			220,
			220
		],
		ghostwhite: [
			248,
			248,
			255
		],
		gold: [
			255,
			215,
			0
		],
		goldenrod: [
			218,
			165,
			32
		],
		gray: [
			128,
			128,
			128
		],
		green: [
			0,
			128,
			0
		],
		greenyellow: [
			173,
			255,
			47
		],
		grey: [
			128,
			128,
			128
		],
		honeydew: [
			240,
			255,
			240
		],
		hotpink: [
			255,
			105,
			180
		],
		indianred: [
			205,
			92,
			92
		],
		indigo: [
			75,
			0,
			130
		],
		ivory: [
			255,
			255,
			240
		],
		khaki: [
			240,
			230,
			140
		],
		lavender: [
			230,
			230,
			250
		],
		lavenderblush: [
			255,
			240,
			245
		],
		lawngreen: [
			124,
			252,
			0
		],
		lemonchiffon: [
			255,
			250,
			205
		],
		lightblue: [
			173,
			216,
			230
		],
		lightcoral: [
			240,
			128,
			128
		],
		lightcyan: [
			224,
			255,
			255
		],
		lightgoldenrodyellow: [
			250,
			250,
			210
		],
		lightgray: [
			211,
			211,
			211
		],
		lightgreen: [
			144,
			238,
			144
		],
		lightgrey: [
			211,
			211,
			211
		],
		lightpink: [
			255,
			182,
			193
		],
		lightsalmon: [
			255,
			160,
			122
		],
		lightseagreen: [
			32,
			178,
			170
		],
		lightskyblue: [
			135,
			206,
			250
		],
		lightslategray: [
			119,
			136,
			153
		],
		lightslategrey: [
			119,
			136,
			153
		],
		lightsteelblue: [
			176,
			196,
			222
		],
		lightyellow: [
			255,
			255,
			224
		],
		lime: [
			0,
			255,
			0
		],
		limegreen: [
			50,
			205,
			50
		],
		linen: [
			250,
			240,
			230
		],
		magenta: [
			255,
			0,
			255
		],
		maroon: [
			128,
			0,
			0
		],
		mediumaquamarine: [
			102,
			205,
			170
		],
		mediumblue: [
			0,
			0,
			205
		],
		mediumorchid: [
			186,
			85,
			211
		],
		mediumpurple: [
			147,
			112,
			219
		],
		mediumseagreen: [
			60,
			179,
			113
		],
		mediumslateblue: [
			123,
			104,
			238
		],
		mediumspringgreen: [
			0,
			250,
			154
		],
		mediumturquoise: [
			72,
			209,
			204
		],
		mediumvioletred: [
			199,
			21,
			133
		],
		midnightblue: [
			25,
			25,
			112
		],
		mintcream: [
			245,
			255,
			250
		],
		mistyrose: [
			255,
			228,
			225
		],
		moccasin: [
			255,
			228,
			181
		],
		navajowhite: [
			255,
			222,
			173
		],
		navy: [
			0,
			0,
			128
		],
		oldlace: [
			253,
			245,
			230
		],
		olive: [
			128,
			128,
			0
		],
		olivedrab: [
			107,
			142,
			35
		],
		orange: [
			255,
			165,
			0
		],
		orangered: [
			255,
			69,
			0
		],
		orchid: [
			218,
			112,
			214
		],
		palegoldenrod: [
			238,
			232,
			170
		],
		palegreen: [
			152,
			251,
			152
		],
		paleturquoise: [
			175,
			238,
			238
		],
		palevioletred: [
			219,
			112,
			147
		],
		papayawhip: [
			255,
			239,
			213
		],
		peachpuff: [
			255,
			218,
			185
		],
		peru: [
			205,
			133,
			63
		],
		pink: [
			255,
			192,
			203
		],
		plum: [
			221,
			160,
			221
		],
		powderblue: [
			176,
			224,
			230
		],
		purple: [
			128,
			0,
			128
		],
		rebeccapurple: [
			102,
			51,
			153
		],
		red: [
			255,
			0,
			0
		],
		rosybrown: [
			188,
			143,
			143
		],
		royalblue: [
			65,
			105,
			225
		],
		saddlebrown: [
			139,
			69,
			19
		],
		salmon: [
			250,
			128,
			114
		],
		sandybrown: [
			244,
			164,
			96
		],
		seagreen: [
			46,
			139,
			87
		],
		seashell: [
			255,
			245,
			238
		],
		sienna: [
			160,
			82,
			45
		],
		silver: [
			192,
			192,
			192
		],
		skyblue: [
			135,
			206,
			235
		],
		slateblue: [
			106,
			90,
			205
		],
		slategray: [
			112,
			128,
			144
		],
		slategrey: [
			112,
			128,
			144
		],
		snow: [
			255,
			250,
			250
		],
		springgreen: [
			0,
			255,
			127
		],
		steelblue: [
			70,
			130,
			180
		],
		tan: [
			210,
			180,
			140
		],
		teal: [
			0,
			128,
			128
		],
		thistle: [
			216,
			191,
			216
		],
		tomato: [
			255,
			99,
			71
		],
		turquoise: [
			64,
			224,
			208
		],
		violet: [
			238,
			130,
			238
		],
		wheat: [
			245,
			222,
			179
		],
		white: [
			255,
			255,
			255
		],
		whitesmoke: [
			245,
			245,
			245
		],
		yellow: [
			255,
			255,
			0
		],
		yellowgreen: [
			154,
			205,
			50
		]
	};
})), T = o(((e, t) => {
	const n = P(), s = {};
	for (const e of Object.keys(n)) s[n[e]] = e;
	const r = {
		rgb: {
			channels: 3,
			labels: "rgb"
		},
		hsl: {
			channels: 3,
			labels: "hsl"
		},
		hsv: {
			channels: 3,
			labels: "hsv"
		},
		hwb: {
			channels: 3,
			labels: "hwb"
		},
		cmyk: {
			channels: 4,
			labels: "cmyk"
		},
		xyz: {
			channels: 3,
			labels: "xyz"
		},
		lab: {
			channels: 3,
			labels: "lab"
		},
		lch: {
			channels: 3,
			labels: "lch"
		},
		hex: {
			channels: 1,
			labels: ["hex"]
		},
		keyword: {
			channels: 1,
			labels: ["keyword"]
		},
		ansi16: {
			channels: 1,
			labels: ["ansi16"]
		},
		ansi256: {
			channels: 1,
			labels: ["ansi256"]
		},
		hcg: {
			channels: 3,
			labels: [
				"h",
				"c",
				"g"
			]
		},
		apple: {
			channels: 3,
			labels: [
				"r16",
				"g16",
				"b16"
			]
		},
		gray: {
			channels: 1,
			labels: ["gray"]
		}
	};
	t.exports = r;
	for (const e of Object.keys(r)) {
		if (!("channels" in r[e])) throw new Error("missing channels property: " + e);
		if (!("labels" in r[e])) throw new Error("missing channel labels property: " + e);
		if (r[e].labels.length !== r[e].channels) throw new Error("channel and label counts mismatch: " + e);
		const { channels: t, labels: n } = r[e];
		delete r[e].channels, delete r[e].labels, Object.defineProperty(r[e], "channels", { value: t }), Object.defineProperty(r[e], "labels", { value: n });
	}
	r.rgb.hsl = function(e) {
		const t = e[0] / 255, n = e[1] / 255, s = e[2] / 255, r = Math.min(t, n, s), o = Math.max(t, n, s), i = o - r;
		let a, c;
		o === r ? a = 0 : t === o ? a = (n - s) / i : n === o ? a = 2 + (s - t) / i : s === o && (a = 4 + (t - n) / i), a = Math.min(60 * a, 360), a < 0 && (a += 360);
		const l = (r + o) / 2;
		return c = o === r ? 0 : l <= .5 ? i / (o + r) : i / (2 - o - r), [
			a,
			100 * c,
			100 * l
		];
	}, r.rgb.hsv = function(e) {
		let t, n, s, r, o;
		const i = e[0] / 255, a = e[1] / 255, c = e[2] / 255, l = Math.max(i, a, c), d = l - Math.min(i, a, c), u = function(e) {
			return (l - e) / 6 / d + .5;
		};
		return 0 === d ? (r = 0, o = 0) : (o = d / l, t = u(i), n = u(a), s = u(c), i === l ? r = s - n : a === l ? r = 1 / 3 + t - s : c === l && (r = 2 / 3 + n - t), r < 0 ? r += 1 : r > 1 && (r -= 1)), [
			360 * r,
			100 * o,
			100 * l
		];
	}, r.rgb.hwb = function(e) {
		const t = e[0], n = e[1];
		let s = e[2];
		const o = r.rgb.hsl(e)[0], i = 1 / 255 * Math.min(t, Math.min(n, s));
		return s = 1 - 1 / 255 * Math.max(t, Math.max(n, s)), [
			o,
			100 * i,
			100 * s
		];
	}, r.rgb.cmyk = function(e) {
		const t = e[0] / 255, n = e[1] / 255, s = e[2] / 255, r = Math.min(1 - t, 1 - n, 1 - s);
		return [
			100 * ((1 - t - r) / (1 - r) || 0),
			100 * ((1 - n - r) / (1 - r) || 0),
			100 * ((1 - s - r) / (1 - r) || 0),
			100 * r
		];
	}, r.rgb.keyword = function(e) {
		const t = s[e];
		if (t) return t;
		let r, o = Infinity;
		for (const t of Object.keys(n)) {
			const c = (a = n[t], ((i = e)[0] - a[0]) ** 2 + (i[1] - a[1]) ** 2 + (i[2] - a[2]) ** 2);
			c < o && (o = c, r = t);
		}
		var i, a;
		return r;
	}, r.keyword.rgb = function(e) {
		return n[e];
	}, r.rgb.xyz = function(e) {
		let t = e[0] / 255, n = e[1] / 255, s = e[2] / 255;
		t = t > .04045 ? ((t + .055) / 1.055) ** 2.4 : t / 12.92, n = n > .04045 ? ((n + .055) / 1.055) ** 2.4 : n / 12.92, s = s > .04045 ? ((s + .055) / 1.055) ** 2.4 : s / 12.92;
		return [
			100 * (.4124 * t + .3576 * n + .1805 * s),
			100 * (.2126 * t + .7152 * n + .0722 * s),
			100 * (.0193 * t + .1192 * n + .9505 * s)
		];
	}, r.rgb.lab = function(e) {
		const t = r.rgb.xyz(e);
		let n = t[0], s = t[1], o = t[2];
		return n /= 95.047, s /= 100, o /= 108.883, n = n > .008856 ? n ** (1 / 3) : 7.787 * n + 16 / 116, s = s > .008856 ? s ** (1 / 3) : 7.787 * s + 16 / 116, o = o > .008856 ? o ** (1 / 3) : 7.787 * o + 16 / 116, [
			116 * s - 16,
			500 * (n - s),
			200 * (s - o)
		];
	}, r.hsl.rgb = function(e) {
		const t = e[0] / 360, n = e[1] / 100, s = e[2] / 100;
		let r, o, i;
		if (0 === n) return i = 255 * s, [
			i,
			i,
			i
		];
		r = s < .5 ? s * (1 + n) : s + n - s * n;
		const a = 2 * s - r, c = [
			0,
			0,
			0
		];
		for (let e = 0; e < 3; e++) o = t + 1 / 3 * -(e - 1), o < 0 && o++, o > 1 && o--, i = 6 * o < 1 ? a + 6 * (r - a) * o : 2 * o < 1 ? r : 3 * o < 2 ? a + (r - a) * (2 / 3 - o) * 6 : a, c[e] = 255 * i;
		return c;
	}, r.hsl.hsv = function(e) {
		const t = e[0];
		let n = e[1] / 100, s = e[2] / 100, r = n;
		const o = Math.max(s, .01);
		s *= 2, n *= s <= 1 ? s : 2 - s, r *= o <= 1 ? o : 2 - o;
		return [
			t,
			100 * (0 === s ? 2 * r / (o + r) : 2 * n / (s + n)),
			100 * ((s + n) / 2)
		];
	}, r.hsv.rgb = function(e) {
		const t = e[0] / 60, n = e[1] / 100;
		let s = e[2] / 100;
		const r = Math.floor(t) % 6, o = t - Math.floor(t), i = 255 * s * (1 - n), a = 255 * s * (1 - n * o), c = 255 * s * (1 - n * (1 - o));
		switch (s *= 255, r) {
			case 0: return [
				s,
				c,
				i
			];
			case 1: return [
				a,
				s,
				i
			];
			case 2: return [
				i,
				s,
				c
			];
			case 3: return [
				i,
				a,
				s
			];
			case 4: return [
				c,
				i,
				s
			];
			case 5: return [
				s,
				i,
				a
			];
		}
	}, r.hsv.hsl = function(e) {
		const t = e[0], n = e[1] / 100, s = e[2] / 100, r = Math.max(s, .01);
		let o, i;
		i = (2 - n) * s;
		const a = (2 - n) * r;
		return o = n * r, o /= a <= 1 ? a : 2 - a, o = o || 0, i /= 2, [
			t,
			100 * o,
			100 * i
		];
	}, r.hwb.rgb = function(e) {
		const t = e[0] / 360;
		let n = e[1] / 100, s = e[2] / 100;
		const r = n + s;
		let o;
		r > 1 && (n /= r, s /= r);
		const i = Math.floor(6 * t), a = 1 - s;
		o = 6 * t - i, 1 & i && (o = 1 - o);
		const c = n + o * (a - n);
		let l, d, u;
		switch (i) {
			default:
			case 6:
			case 0:
				l = a, d = c, u = n;
				break;
			case 1:
				l = c, d = a, u = n;
				break;
			case 2:
				l = n, d = a, u = c;
				break;
			case 3:
				l = n, d = c, u = a;
				break;
			case 4:
				l = c, d = n, u = a;
				break;
			case 5: l = a, d = n, u = c;
		}
		return [
			255 * l,
			255 * d,
			255 * u
		];
	}, r.cmyk.rgb = function(e) {
		const t = e[0] / 100, n = e[1] / 100, s = e[2] / 100, r = e[3] / 100;
		return [
			255 * (1 - Math.min(1, t * (1 - r) + r)),
			255 * (1 - Math.min(1, n * (1 - r) + r)),
			255 * (1 - Math.min(1, s * (1 - r) + r))
		];
	}, r.xyz.rgb = function(e) {
		const t = e[0] / 100, n = e[1] / 100, s = e[2] / 100;
		let r, o, i;
		return r = 3.2406 * t + -1.5372 * n + -.4986 * s, o = -.9689 * t + 1.8758 * n + .0415 * s, i = .0557 * t + -.204 * n + 1.057 * s, r = r > .0031308 ? 1.055 * r ** (1 / 2.4) - .055 : 12.92 * r, o = o > .0031308 ? 1.055 * o ** (1 / 2.4) - .055 : 12.92 * o, i = i > .0031308 ? 1.055 * i ** (1 / 2.4) - .055 : 12.92 * i, r = Math.min(Math.max(0, r), 1), o = Math.min(Math.max(0, o), 1), i = Math.min(Math.max(0, i), 1), [
			255 * r,
			255 * o,
			255 * i
		];
	}, r.xyz.lab = function(e) {
		let t = e[0], n = e[1], s = e[2];
		return t /= 95.047, n /= 100, s /= 108.883, t = t > .008856 ? t ** (1 / 3) : 7.787 * t + 16 / 116, n = n > .008856 ? n ** (1 / 3) : 7.787 * n + 16 / 116, s = s > .008856 ? s ** (1 / 3) : 7.787 * s + 16 / 116, [
			116 * n - 16,
			500 * (t - n),
			200 * (n - s)
		];
	}, r.lab.xyz = function(e) {
		let t, n, s;
		n = (e[0] + 16) / 116, t = e[1] / 500 + n, s = n - e[2] / 200;
		const r = n ** 3, o = t ** 3, i = s ** 3;
		return n = r > .008856 ? r : (n - 16 / 116) / 7.787, t = o > .008856 ? o : (t - 16 / 116) / 7.787, s = i > .008856 ? i : (s - 16 / 116) / 7.787, t *= 95.047, n *= 100, s *= 108.883, [
			t,
			n,
			s
		];
	}, r.lab.lch = function(e) {
		const t = e[0], n = e[1], s = e[2];
		let r;
		return r = 360 * Math.atan2(s, n) / 2 / Math.PI, r < 0 && (r += 360), [
			t,
			Math.sqrt(n * n + s * s),
			r
		];
	}, r.lch.lab = function(e) {
		const t = e[0], n = e[1], s = e[2] / 360 * 2 * Math.PI;
		return [
			t,
			n * Math.cos(s),
			n * Math.sin(s)
		];
	}, r.rgb.ansi16 = function(e) {
		let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
		const [n, s, o] = e;
		let i = null === t ? r.rgb.hsv(e)[2] : t;
		if (i = Math.round(i / 50), 0 === i) return 30;
		let a = 30 + (Math.round(o / 255) << 2 | Math.round(s / 255) << 1 | Math.round(n / 255));
		return 2 === i && (a += 60), a;
	}, r.hsv.ansi16 = function(e) {
		return r.rgb.ansi16(r.hsv.rgb(e), e[2]);
	}, r.rgb.ansi256 = function(e) {
		const t = e[0], n = e[1], s = e[2];
		return t === n && n === s ? t < 8 ? 16 : t > 248 ? 231 : Math.round((t - 8) / 247 * 24) + 232 : 16 + 36 * Math.round(t / 255 * 5) + 6 * Math.round(n / 255 * 5) + Math.round(s / 255 * 5);
	}, r.ansi16.rgb = function(e) {
		let t = e % 10;
		if (0 === t || 7 === t) return e > 50 && (t += 3.5), t = t / 10.5 * 255, [
			t,
			t,
			t
		];
		const n = .5 * (1 + ~~(e > 50));
		return [
			(1 & t) * n * 255,
			(t >> 1 & 1) * n * 255,
			(t >> 2 & 1) * n * 255
		];
	}, r.ansi256.rgb = function(e) {
		if (e >= 232) {
			const t = 10 * (e - 232) + 8;
			return [
				t,
				t,
				t
			];
		}
		let t;
		return e -= 16, [
			Math.floor(e / 36) / 5 * 255,
			Math.floor((t = e % 36) / 6) / 5 * 255,
			t % 6 / 5 * 255
		];
	}, r.rgb.hex = function(e) {
		const t = (((255 & Math.round(e[0])) << 16) + ((255 & Math.round(e[1])) << 8) + (255 & Math.round(e[2]))).toString(16).toUpperCase();
		return "000000".substring(t.length) + t;
	}, r.hex.rgb = function(e) {
		const t = e.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);
		if (!t) return [
			0,
			0,
			0
		];
		let n = t[0];
		3 === t[0].length && (n = n.split("").map(((e) => e + e)).join(""));
		const s = parseInt(n, 16);
		return [
			s >> 16 & 255,
			s >> 8 & 255,
			255 & s
		];
	}, r.rgb.hcg = function(e) {
		const t = e[0] / 255, n = e[1] / 255, s = e[2] / 255, r = Math.max(Math.max(t, n), s), o = Math.min(Math.min(t, n), s), i = r - o;
		let a, c;
		return a = i < 1 ? o / (1 - i) : 0, c = i <= 0 ? 0 : r === t ? (n - s) / i % 6 : r === n ? 2 + (s - t) / i : 4 + (t - n) / i, c /= 6, c %= 1, [
			360 * c,
			100 * i,
			100 * a
		];
	}, r.hsl.hcg = function(e) {
		const t = e[1] / 100, n = e[2] / 100, s = n < .5 ? 2 * t * n : 2 * t * (1 - n);
		let r = 0;
		return s < 1 && (r = (n - .5 * s) / (1 - s)), [
			e[0],
			100 * s,
			100 * r
		];
	}, r.hsv.hcg = function(e) {
		const t = e[1] / 100, n = e[2] / 100, s = t * n;
		let r = 0;
		return s < 1 && (r = (n - s) / (1 - s)), [
			e[0],
			100 * s,
			100 * r
		];
	}, r.hcg.rgb = function(e) {
		const t = e[0] / 360, n = e[1] / 100, s = e[2] / 100;
		if (0 === n) return [
			255 * s,
			255 * s,
			255 * s
		];
		const r = [
			0,
			0,
			0
		], o = t % 1 * 6, i = o % 1, a = 1 - i;
		let c = 0;
		switch (Math.floor(o)) {
			case 0:
				r[0] = 1, r[1] = i, r[2] = 0;
				break;
			case 1:
				r[0] = a, r[1] = 1, r[2] = 0;
				break;
			case 2:
				r[0] = 0, r[1] = 1, r[2] = i;
				break;
			case 3:
				r[0] = 0, r[1] = a, r[2] = 1;
				break;
			case 4:
				r[0] = i, r[1] = 0, r[2] = 1;
				break;
			default: r[0] = 1, r[1] = 0, r[2] = a;
		}
		return c = (1 - n) * s, [
			255 * (n * r[0] + c),
			255 * (n * r[1] + c),
			255 * (n * r[2] + c)
		];
	}, r.hcg.hsv = function(e) {
		const t = e[1] / 100, n = t + e[2] / 100 * (1 - t);
		let s = 0;
		return n > 0 && (s = t / n), [
			e[0],
			100 * s,
			100 * n
		];
	}, r.hcg.hsl = function(e) {
		const t = e[1] / 100, n = e[2] / 100 * (1 - t) + .5 * t;
		let s = 0;
		return n > 0 && n < .5 ? s = t / (2 * n) : n >= .5 && n < 1 && (s = t / (2 * (1 - n))), [
			e[0],
			100 * s,
			100 * n
		];
	}, r.hcg.hwb = function(e) {
		const t = e[1] / 100, n = t + e[2] / 100 * (1 - t);
		return [
			e[0],
			100 * (n - t),
			100 * (1 - n)
		];
	}, r.hwb.hcg = function(e) {
		const t = e[1] / 100, n = 1 - e[2] / 100, s = n - t;
		let r = 0;
		return s < 1 && (r = (n - s) / (1 - s)), [
			e[0],
			100 * s,
			100 * r
		];
	}, r.apple.rgb = function(e) {
		return [
			e[0] / 65535 * 255,
			e[1] / 65535 * 255,
			e[2] / 65535 * 255
		];
	}, r.rgb.apple = function(e) {
		return [
			e[0] / 255 * 65535,
			e[1] / 255 * 65535,
			e[2] / 255 * 65535
		];
	}, r.gray.rgb = function(e) {
		return [
			e[0] / 100 * 255,
			e[0] / 100 * 255,
			e[0] / 100 * 255
		];
	}, r.gray.hsl = function(e) {
		return [
			0,
			0,
			e[0]
		];
	}, r.gray.hsv = r.gray.hsl, r.gray.hwb = function(e) {
		return [
			0,
			100,
			e[0]
		];
	}, r.gray.cmyk = function(e) {
		return [
			0,
			0,
			0,
			e[0]
		];
	}, r.gray.lab = function(e) {
		return [
			e[0],
			0,
			0
		];
	}, r.gray.hex = function(e) {
		const t = 255 & Math.round(e[0] / 100 * 255), n = ((t << 16) + (t << 8) + t).toString(16).toUpperCase();
		return "000000".substring(n.length) + n;
	}, r.rgb.gray = function(e) {
		return [(e[0] + e[1] + e[2]) / 3 / 255 * 100];
	};
})), E = o(((e, t) => {
	const n = T();
	function s(e) {
		const t = function() {
			const e = {}, t = Object.keys(n);
			for (let n = t.length, s = 0; s < n; s++) e[t[s]] = {
				distance: -1,
				parent: null
			};
			return e;
		}(), s = [e];
		for (t[e].distance = 0; s.length;) {
			const e = s.pop(), r = Object.keys(n[e]);
			for (let n = r.length, o = 0; o < n; o++) {
				const n = r[o], i = t[n];
				-1 === i.distance && (i.distance = t[e].distance + 1, i.parent = e, s.unshift(n));
			}
		}
		return t;
	}
	function r(e, t) {
		return function(n) {
			return t(e(n));
		};
	}
	function o(e, t) {
		const s = [t[e].parent, e];
		let o = n[t[e].parent][e], i = t[e].parent;
		for (; t[i].parent;) s.unshift(t[i].parent), o = r(n[t[i].parent][i], o), i = t[i].parent;
		return o.conversion = s, o;
	}
	t.exports = function(e) {
		const t = s(e), n = {}, r = Object.keys(t);
		for (let e = r.length, s = 0; s < e; s++) {
			const e = r[s];
			null !== t[e].parent && (n[e] = o(e, t));
		}
		return n;
	};
})), z = o(((e, t) => {
	const n = T(), s = E(), r = {};
	Object.keys(n).forEach(((e) => {
		r[e] = {}, Object.defineProperty(r[e], "channels", { value: n[e].channels }), Object.defineProperty(r[e], "labels", { value: n[e].labels });
		const t = s(e);
		Object.keys(t).forEach(((n) => {
			const s = t[n];
			r[e][n] = function(e) {
				const t = function() {
					for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++) n[s] = arguments[s];
					const r = n[0];
					if (null == r) return r;
					r.length > 1 && (n = r);
					const o = e(n);
					if ("object" == typeof o) for (let e = o.length, t = 0; t < e; t++) o[t] = Math.round(o[t]);
					return o;
				};
				return "conversion" in e && (t.conversion = e.conversion), t;
			}(s), r[e][n].raw = function(e) {
				const t = function() {
					for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++) n[s] = arguments[s];
					const r = n[0];
					return null == r ? r : (r.length > 1 && (n = r), e(n));
				};
				return "conversion" in e && (t.conversion = e.conversion), t;
			}(s);
		}));
	})), t.exports = r;
}))();
var C;
(function(e) {
	e[e.None = 0] = "None", e[e.Differentiate = 1] = "Differentiate", e[e.Integrate = 2] = "Integrate";
})(C || (C = {}));
var _ = C;
const O = {
	theme: "system",
	robotAddress: "10.00.00.2",
	remotePath: "/U/logs",
	liveMode: "nt4",
	liveSubscribeMode: "low-bandwidth",
	liveDiscard: 1200,
	publishFilter: "",
	rlogPort: 5800,
	coordinateSystem: "automatic",
	field3dModeAc: "standard",
	field3dModeBattery: "",
	field3dAntialiasing: !0,
	tbaApiKey: "",
	userAssetsFolder: null,
	skipHootNonProWarning: !1,
	skipFrcLogFolderDefault: !1,
	ctreLicenseAccepted: !1,
	systemcoreStaticAddress: ""
}, F = Object.assign({}, O, { liveSubscribeMode: "logging" });
function N(e) {
	switch (e) {
		case "nt4": return "NetworkTables";
		case "nt4-akit": return "NetworkTables (AdvantageKit)";
		case "nt4-systemcore": return "Systemcore Diagnostics";
		case "phoenix": return "Phoenix Diagnostics";
		case "rlog": return "RLOG Server";
		case "ftcdashboard": return "FTC Dashboard";
	}
}
const R = [
	"nt4",
	"nt4-akit",
	"nt4-systemcore",
	"ftcdashboard"
];
function D(e, t) {
	!("theme" in t) || "light" !== t.theme && "dark" !== t.theme && "system" !== t.theme || (e.theme = t.theme), "address" in t && "string" == typeof t.address && (e.robotAddress = t.address), "rioAddress" in t && "string" == typeof t.rioAddress && (e.robotAddress = t.rioAddress), "robotAddress" in t && "string" == typeof t.robotAddress && (e.robotAddress = t.robotAddress), "rioPath" in t && "string" == typeof t.rioPath && (e.remotePath = t.rioPath), "remotePath" in t && "string" == typeof t.remotePath && (e.remotePath = t.remotePath), !("liveMode" in t) || "nt4" !== t.liveMode && "nt4-akit" !== t.liveMode && "nt4-systemcore" !== t.liveMode && "phoenix" !== t.liveMode && "rlog" !== t.liveMode && "ftcdashboard" !== t.liveMode || (e.liveMode = t.liveMode), !("liveSubscribeMode" in t) || "low-bandwidth" !== t.liveSubscribeMode && "logging" !== t.liveSubscribeMode || (e.liveSubscribeMode = t.liveSubscribeMode), "liveDiscard" in t && "number" == typeof t.liveDiscard && (e.liveDiscard = t.liveDiscard), "publishFilter" in t && "string" == typeof t.publishFilter && (e.publishFilter = t.publishFilter), "rlogPort" in t && "number" == typeof t.rlogPort && (e.rlogPort = t.rlogPort), !("coordinateSystem" in t) || "automatic" !== t.coordinateSystem && "wall-alliance" !== t.coordinateSystem && "wall-blue" !== t.coordinateSystem && "center-rotated" !== t.coordinateSystem && "center-red" !== t.coordinateSystem || (e.coordinateSystem = t.coordinateSystem), !("threeDimensionModeAc" in t) || "cinematic" !== t.threeDimensionModeAc && "standard" !== t.threeDimensionModeAc && "low-power" !== t.threeDimensionModeAc || (e.field3dModeAc = t.threeDimensionModeAc), !("threeDimensionModeBattery" in t) || "" !== t.threeDimensionModeBattery && "cinematic" !== t.threeDimensionModeBattery && "standard" !== t.threeDimensionModeBattery && "low-power" !== t.threeDimensionModeBattery || (e.field3dModeBattery = t.threeDimensionModeBattery), !("field3dModeAc" in t) || "cinematic" !== t.field3dModeAc && "standard" !== t.field3dModeAc && "low-power" !== t.field3dModeAc || (e.field3dModeAc = t.field3dModeAc), !("field3dModeBattery" in t) || "" !== t.field3dModeBattery && "cinematic" !== t.field3dModeBattery && "standard" !== t.field3dModeBattery && "low-power" !== t.field3dModeBattery || (e.field3dModeBattery = t.field3dModeBattery), "field3dAntialiasing" in t && "boolean" == typeof t.field3dAntialiasing && (e.field3dAntialiasing = t.field3dAntialiasing), "tbaApiKey" in t && "string" == typeof t.tbaApiKey && (e.tbaApiKey = t.tbaApiKey), "userAssetsFolder" in t && "string" == typeof t.userAssetsFolder && (e.userAssetsFolder = t.userAssetsFolder), "skipHootNonProWarning" in t && "boolean" == typeof t.skipHootNonProWarning && (e.skipHootNonProWarning = t.skipHootNonProWarning), "skipFrcLogFolderDefault" in t && "boolean" == typeof t.skipFrcLogFolderDefault && (e.skipFrcLogFolderDefault = t.skipFrcLogFolderDefault), "ctreLicenseAccepted" in t && "boolean" == typeof t.ctreLicenseAccepted && (e.ctreLicenseAccepted = t.ctreLicenseAccepted), !("systemcoreStaticAddress" in t) || "" !== t.systemcoreStaticAddress && "usb" !== t.systemcoreStaticAddress && "wifi" !== t.systemcoreStaticAddress || (e.systemcoreStaticAddress = t.systemcoreStaticAddress);
}
var j;
function U() {
	return Object.values(j).filter(((e) => "number" == typeof e));
}
(function(e) {
	e[e.Documentation = 0] = "Documentation", e[e.LineGraph = 1] = "LineGraph", e[e.Field2d = 2] = "Field2d", e[e.Field3d = 3] = "Field3d", e[e.Table = 4] = "Table", e[e.Console = 5] = "Console", e[e.Statistics = 6] = "Statistics", e[e.Video = 7] = "Video", e[e.Joysticks = 8] = "Joysticks", e[e.Swerve = 9] = "Swerve", e[e.Mechanism = 10] = "Mechanism", e[e.Points = 11] = "Points", e[e.Metadata = 12] = "Metadata";
})(j || (j = {}));
const B = M === k.Lite ? [
	j.Documentation,
	j.LineGraph,
	j.Field2d,
	j.Field3d,
	j.Table,
	j.Console,
	j.Statistics,
	j.Joysticks,
	j.Swerve,
	j.Mechanism,
	j.Points,
	j.Metadata
] : [
	j.LineGraph,
	j.Table,
	j.Console,
	j.Statistics,
	j.Joysticks
];
function q(e) {
	switch (e) {
		case j.Documentation: return "";
		case j.LineGraph: return "Line Graph";
		case j.Field2d: return "2D Field";
		case j.Field3d: return "3D Field";
		case j.Table: return "Table";
		case j.Console: return "Console";
		case j.Statistics: return "Statistics";
		case j.Video: return "Video";
		case j.Joysticks: return "Joysticks";
		case j.Swerve: return "Swerve";
		case j.Mechanism: return "Mechanism";
		case j.Points: return "Points";
		case j.Metadata: return "Metadata";
		default: return "";
	}
}
function W(e) {
	switch (e) {
		case j.Documentation: return "📖";
		case j.LineGraph: return "📉";
		case j.Field2d: return "🗺";
		case j.Field3d: return "👀";
		case j.Table: return "🔢";
		case j.Console: return "💬";
		case j.Statistics: return "📊";
		case j.Video: return "🎬";
		case j.Joysticks: return "🎮";
		case j.Swerve: return "🦀";
		case j.Mechanism: return "⚙️";
		case j.Points: return "📍";
		case j.Metadata: return "🔍";
		default: return "";
	}
}
function K(e) {
	return e === j.Documentation ? "" : "Alt+" + (() => {
		switch (e) {
			case j.LineGraph: return "G";
			case j.Field2d: return "2";
			case j.Field3d: return "3";
			case j.Table: return "T";
			case j.Console: return "C";
			case j.Statistics: return "S";
			case j.Video: return "V";
			case j.Joysticks: return "J";
			case j.Swerve: return "D";
			case j.Mechanism: return "M";
			case j.Points: return "P";
			case j.Metadata: return "I";
			default: return "";
		}
	})();
}
function J(e, t) {
	return !!Array.isArray(e) && e.every(((e) => typeof e === t));
}
var H;
(function(e) {
	function t(t, n, s) {
		if (!(n in e.ALL_UNITS) || !(s in e.ALL_UNITS)) throw "Invalid unit provided";
		let r;
		return r = "fahrenheit" === n ? (t - 32) / 1.8 : "kelvin" == n ? t - 273.15 : t / e.ALL_UNITS[n].value, "fahrenheit" === s ? 1.8 * r + 32 : "kelvin" === s ? r + 273.15 : r * e.ALL_UNITS[s].value;
	}
	e.UNIT_GROUPS = {
		length: {
			meters: {
				value: 1,
				suffix: "m",
				pluralizeSuffix: !1,
				names: [
					"m",
					"meter",
					"meters"
				]
			},
			inches: {
				value: 1 / .0254,
				suffix: "in",
				pluralizeSuffix: !1,
				names: [
					"in",
					"inch",
					"inches"
				]
			},
			millimeters: {
				value: 1e3,
				suffix: "mm",
				pluralizeSuffix: !1,
				names: [
					"mm",
					"millimeter",
					"millimeters"
				]
			},
			centimeters: {
				value: 100,
				suffix: "cm",
				pluralizeSuffix: !1,
				names: [
					"cm",
					"centimeter",
					"centimeters"
				]
			},
			kilometers: {
				value: .001,
				suffix: "km",
				pluralizeSuffix: !1,
				names: [
					"km",
					"kilometer",
					"kilometers"
				]
			},
			feet: {
				value: 1 / (.0254 * 12),
				suffix: "ft",
				pluralizeSuffix: !1,
				names: [
					"ft",
					"foot",
					"feet"
				]
			},
			yards: {
				value: 1 / (.0254 * 12 * 3),
				suffix: "yd",
				pluralizeSuffix: !1,
				names: [
					"yd",
					"yard",
					"yards"
				]
			},
			miles: {
				value: .000621371192237334,
				suffix: "mi",
				pluralizeSuffix: !1,
				names: [
					"mi",
					"mile",
					"miles"
				]
			}
		},
		angle: {
			radians: {
				value: 1,
				suffix: "rad",
				pluralizeSuffix: !0,
				names: [
					"rad",
					"rads",
					"radian",
					"radians"
				]
			},
			degrees: {
				value: 180 / Math.PI,
				suffix: "°",
				pluralizeSuffix: !1,
				names: [
					"°",
					"deg",
					"degs",
					"degree",
					"degrees"
				]
			},
			rotations: {
				value: 1 / (2 * Math.PI),
				suffix: "rot",
				pluralizeSuffix: !0,
				names: [
					"rot",
					"rots",
					"rotation",
					"rotations"
				]
			}
		},
		velocity: {
			"meters/second": {
				value: 1,
				suffix: "m/s",
				pluralizeSuffix: !1,
				names: [
					"mps",
					"meterpersec",
					"meter per sec",
					"meterspersec",
					"meters per sec",
					"meterpersecond",
					"meter per second",
					"meterspersecond",
					"meters per second"
				]
			},
			"inches/second": {
				value: 1 / .0254,
				suffix: "in/s",
				pluralizeSuffix: !1,
				names: [
					"inch per sec",
					"inches per sec",
					"inch per second",
					"inches per second",
					"in per sec",
					"in per second"
				]
			},
			"feet/second": {
				value: 1 / (.0254 * 12),
				suffix: "ft/s",
				pluralizeSuffix: !1,
				names: [
					"fps",
					"ftps",
					"foot per sec",
					"feet per sec",
					"foot per second",
					"feet per second",
					"ft per sec",
					"ft per second"
				]
			},
			"miles/hour": {
				value: 2.2369362920544025,
				suffix: "mph",
				pluralizeSuffix: !1,
				names: [
					"mph",
					"mile per hour",
					"miles per hour",
					"mi per hour"
				]
			},
			"kilometers/hour": {
				value: 3.6,
				suffix: "kph",
				pluralizeSuffix: !1,
				names: [
					"kph",
					"kilometer per hour",
					"kilometers per hour",
					"ki per hour"
				]
			}
		},
		"angular velocity": {
			"radians/second": {
				value: 1,
				suffix: "rad/s",
				pluralizeSuffix: !1,
				names: [
					"radian per sec",
					"radians per sec",
					"radian per second",
					"radians per second",
					"rad per sec",
					"rad per second",
					"rads per sec",
					"rads per second"
				]
			},
			"degrees/second": {
				value: 180 / Math.PI,
				suffix: "°/s",
				pluralizeSuffix: !1,
				names: [
					"dps",
					"degree per sec",
					"degrees per sec",
					"degree per second",
					"degrees per second",
					"deg per sec",
					"deg per second",
					"degs per sec",
					"degs per second"
				]
			},
			"rotations/second": {
				value: 1 / (2 * Math.PI),
				suffix: "rps",
				pluralizeSuffix: !1,
				names: [
					"rps",
					"rotation per sec",
					"rotations per sec",
					"rotation per second",
					"rotations per second",
					"rot per sec",
					"rot per second",
					"rots per sec",
					"rots per second"
				]
			},
			"rotations/minute": {
				value: 60 / (2 * Math.PI),
				suffix: "rpm",
				pluralizeSuffix: !1,
				names: [
					"rpm",
					"rotation per min",
					"rotations per min",
					"rotation per minute",
					"rotations per minute",
					"rot per min",
					"rot per minute",
					"rots per min",
					"rots per minute"
				]
			}
		},
		acceleration: {
			"meters/second²": {
				value: 1,
				suffix: "m/s²",
				pluralizeSuffix: !1,
				names: [
					"mps 2",
					"mps2",
					"mps²",
					"meter per sec 2",
					"meters per sec 2",
					"meter per sec2",
					"meters per sec2",
					"meter per sec²",
					"meters per sec²",
					"meter per sec squared",
					"meters per sec squared",
					"meter per sec per sec",
					"meters per sec per sec",
					"meter per second 2",
					"meters per second 2",
					"meter per second2",
					"meters per second2",
					"meter per second²",
					"meters per second²",
					"meter per second squared",
					"meters per second squared",
					"meter per second per second",
					"meters per second per second"
				]
			},
			"inches/second²": {
				value: 1 / .0254,
				suffix: "in/s²",
				pluralizeSuffix: !1,
				names: [
					"ips 2",
					"ips2",
					"ips²",
					"inch per sec 2",
					"inches per sec 2",
					"inch per sec2",
					"inches per sec2",
					"inch per sec²",
					"inches per sec²",
					"inch per sec squared",
					"inches per sec squared",
					"inch per sec per sec",
					"inches per sec per sec",
					"in per sec 2",
					"in per sec2",
					"in per sec²",
					"in per sec squared",
					"in per sec per sec",
					"inch per second 2",
					"inches per second 2",
					"inch per second2",
					"inches per second2",
					"inch per second²",
					"inches per second²",
					"inch per second squared",
					"inches per second squared",
					"inch per second per second",
					"inches per second per second",
					"in per second 2",
					"in per second2",
					"in per second²",
					"in per second squared",
					"in per second per second"
				]
			},
			"feet/second²": {
				value: 1 / (.0254 * 12),
				suffix: "ft/s²",
				pluralizeSuffix: !1,
				names: [
					"fps 2",
					"fps2",
					"fps²",
					"foot per sec 2",
					"feet per sec 2",
					"foot per sec2",
					"feet per sec2",
					"foot per sec²",
					"feet per sec²",
					"foot per sec squared",
					"feet per sec squared",
					"foot per sec per sec",
					"feet per sec per sec",
					"ft per sec 2",
					"ft per sec2",
					"ft per sec²",
					"ft per sec squared",
					"ft per sec per sec",
					"foot per second 2",
					"feet per second 2",
					"foot per second2",
					"feet per second2",
					"foot per second²",
					"feet per second²",
					"foot per second squared",
					"feet per second squared",
					"foot per second per second",
					"feet per second per second",
					"ft per second 2",
					"ft per second2",
					"ft per second²",
					"ft per second squared",
					"ft per second per second"
				]
			},
			"standard gravity": {
				value: 1 / 9.80665,
				suffix: "g",
				pluralizeSuffix: !1,
				names: [
					"g",
					"gravity",
					"gs"
				]
			}
		},
		"angular acceleration": {
			"radians/second²": {
				value: 1,
				suffix: "rad/s²",
				pluralizeSuffix: !1,
				names: [
					"radian per sec 2",
					"radians per sec 2",
					"radian per sec2",
					"radians per sec2",
					"radian per sec²",
					"radians per sec²",
					"radian per sec squared",
					"radians per sec squared",
					"radian per sec per sec",
					"radians per sec per sec",
					"rad per sec 2",
					"rad per sec2",
					"rad per sec²",
					"rad per sec squared",
					"rad per sec per sec",
					"rads per sec 2",
					"rads per sec2",
					"rads per sec²",
					"rads per sec squared",
					"rads per sec per sec",
					"radian per second 2",
					"radians per second 2",
					"radian per second2",
					"radians per second2",
					"radian per second²",
					"radians per second²",
					"radian per second squared",
					"radians per second squared",
					"radian per second per second",
					"radians per second per second",
					"rad per second 2",
					"rad per second2",
					"rad per second²",
					"rad per second squared",
					"rad per second per second",
					"rads per second 2",
					"rads per second2",
					"rads per second²",
					"rads per second squared",
					"rads per second per second"
				]
			},
			"degrees/second²": {
				value: 180 / Math.PI,
				suffix: "°/s²",
				pluralizeSuffix: !1,
				names: [
					"dps 2",
					"dps2",
					"dps²",
					"degree per sec 2",
					"degrees per sec 2",
					"degree per sec2",
					"degrees per sec2",
					"degree per sec²",
					"degrees per sec²",
					"degree per sec squared",
					"degrees per sec squared",
					"degree per sec per sec",
					"degrees per sec per sec",
					"deg per sec 2",
					"deg per sec2",
					"deg per sec²",
					"deg per sec squared",
					"deg per sec per sec",
					"degs per sec 2",
					"degs per sec2",
					"degs per sec²",
					"degs per sec squared",
					"degs per sec per sec",
					"degree per second 2",
					"degrees per second 2",
					"degree per second2",
					"degrees per second2",
					"degree per second²",
					"degrees per second²",
					"degree per second squared",
					"degrees per second squared",
					"degree per second per second",
					"degrees per second per second",
					"deg per second 2",
					"deg per second2",
					"deg per second²",
					"deg per second squared",
					"deg per second per second",
					"degs per second 2",
					"degs per second2",
					"degs per second²",
					"degs per second squared",
					"degs per second per second"
				]
			},
			"rotations/second²": {
				value: 1 / (2 * Math.PI),
				suffix: "rot/s²",
				pluralizeSuffix: !1,
				names: [
					"rps 2",
					"rps2",
					"rps²",
					"rotation per sec 2",
					"rotations per sec 2",
					"rotation per sec2",
					"rotations per sec2",
					"rotation per sec²",
					"rotations per sec²",
					"rotation per sec squared",
					"rotations per sec squared",
					"rotation per sec per sec",
					"rotations per sec per sec",
					"rot per sec 2",
					"rot per sec2",
					"rot per sec²",
					"rot per sec squared",
					"rot per sec per sec",
					"rots per sec 2",
					"rots per sec2",
					"rots per sec²",
					"rots per sec squared",
					"rots per sec per sec",
					"rotation per second 2",
					"rotations per second 2",
					"rotation per second2",
					"rotations per second2",
					"rotation per second²",
					"rotations per second²",
					"rotation per second squared",
					"rotations per second squared",
					"rotation per second per second",
					"rotations per second per second",
					"rot per second 2",
					"rot per second2",
					"rot per second²",
					"rot per second squared",
					"rot per second per second",
					"rots per second 2",
					"rots per second2",
					"rots per second²",
					"rots per second squared",
					"rots per second per second"
				]
			}
		},
		time: {
			seconds: {
				value: 1,
				suffix: "s",
				pluralizeSuffix: !1,
				names: [
					"s",
					"sec",
					"secs",
					"second",
					"seconds"
				]
			},
			milliseconds: {
				value: 1e3,
				suffix: "ms",
				pluralizeSuffix: !1,
				names: [
					"ms",
					"msec",
					"msecs",
					"milli",
					"millis",
					"millisecond",
					"milliseconds"
				]
			},
			microseconds: {
				value: 1e6,
				suffix: "μs",
				pluralizeSuffix: !1,
				names: [
					"us",
					"usec",
					"usecs",
					"micro",
					"micros",
					"microsecond",
					"microseconds"
				]
			},
			nanoseconds: {
				value: 1e9,
				suffix: "ns",
				pluralizeSuffix: !1,
				names: [
					"ns",
					"nsec",
					"nsecs",
					"nano",
					"nanos",
					"nanosecond",
					"nanoseconds"
				]
			},
			minutes: {
				value: 1 / 60,
				suffix: "min",
				pluralizeSuffix: !0,
				names: [
					"min",
					"mins",
					"minute",
					"minutes"
				]
			},
			hours: {
				value: 1 / 3600,
				suffix: "hr",
				pluralizeSuffix: !0,
				names: [
					"hr",
					"hrs",
					"hour",
					"hours"
				]
			},
			days: {
				value: 1 / 86400,
				suffix: "day",
				pluralizeSuffix: !0,
				names: ["day", "days"]
			}
		},
		bytes: {
			bytes: {
				value: 1,
				suffix: "B",
				pluralizeSuffix: !1,
				names: ["byte", "bytes"]
			},
			kilobytes: {
				value: 1 / 1024,
				suffix: "KB",
				pluralizeSuffix: !1,
				names: [
					"kb",
					"kilobyte",
					"kilobytes"
				]
			},
			megabytes: {
				value: 1 / 1048576,
				suffix: "MB",
				pluralizeSuffix: !1,
				names: [
					"mb",
					"megabyte",
					"megabytes"
				]
			},
			gigabytes: {
				value: 1 / 1073741824,
				suffix: "GB",
				pluralizeSuffix: !1,
				names: [
					"gb",
					"gigabyte",
					"gigabytes"
				]
			},
			terabytes: {
				value: 1 / 1099511627776,
				suffix: "TB",
				pluralizeSuffix: !1,
				names: [
					"tb",
					"terabyte",
					"terabytes"
				]
			}
		},
		bandwidth: {
			"bits/second": {
				value: 1,
				suffix: "b/s",
				pluralizeSuffix: !1,
				names: [
					"bps",
					"bit per second",
					"bits per second"
				]
			},
			"bytes/second": {
				value: 1 / 8,
				suffix: "B/s",
				pluralizeSuffix: !1,
				names: [
					"Bps",
					"byte per second",
					"bytes per second"
				]
			},
			"kilobits/second": {
				value: 1 / 1024,
				suffix: "kb/s",
				pluralizeSuffix: !1,
				names: [
					"Kbps",
					"kilobit per second",
					"kilobits per second"
				]
			},
			"kilobytes/second": {
				value: 1 / 8192,
				suffix: "KB/s",
				pluralizeSuffix: !1,
				names: [
					"KBps",
					"kilobyte per second",
					"kilobytes per second"
				]
			},
			"megabits/second": {
				value: 1 / 1048576,
				suffix: "Mb/s",
				pluralizeSuffix: !1,
				names: [
					"Mbps",
					"megabit per second",
					"megabits per second"
				]
			},
			"megabytes/second": {
				value: 1 / 8388608,
				suffix: "MB/s",
				pluralizeSuffix: !1,
				names: [
					"MBps",
					"megabyte per second",
					"megabytes per second"
				]
			},
			"gigabits/second": {
				value: 1 / 1073741824,
				suffix: "Gb/s",
				pluralizeSuffix: !1,
				names: [
					"Gbps",
					"gigabit per second",
					"gigabits per second"
				]
			},
			"gigabytes/second": {
				value: 1 / 8589934592,
				suffix: "GB/s",
				pluralizeSuffix: !1,
				names: [
					"GBps",
					"gigabyte per second",
					"gigabytes per second"
				]
			},
			"terabits/second": {
				value: 1 / 1099511627776,
				suffix: "Tb/s",
				pluralizeSuffix: !1,
				names: [
					"Tbps",
					"terabit per second",
					"terabits per second"
				]
			},
			"terabytes/second": {
				value: 1 / 8796093022208,
				suffix: "TB/s",
				pluralizeSuffix: !1,
				names: [
					"TBps",
					"terabyte per second",
					"terabytes per second"
				]
			}
		},
		frequency: {
			hertz: {
				value: 1,
				suffix: "Hz",
				pluralizeSuffix: !1,
				names: [
					"hz",
					"hertz",
					"frequency"
				]
			},
			kilohertz: {
				value: .001,
				suffix: "kHz",
				pluralizeSuffix: !1,
				names: ["khz", "kilohertz"]
			},
			megahertz: {
				value: 1e-6,
				suffix: "MHz",
				pluralizeSuffix: !1,
				names: ["mhz", "megahertz"]
			}
		},
		temperature: {
			celsius: {
				value: 1,
				suffix: "°C",
				pluralizeSuffix: !1,
				names: [
					"c",
					"°c",
					"℃",
					"celsius",
					"celcius"
				]
			},
			fahrenheit: {
				value: 1,
				suffix: "°F",
				pluralizeSuffix: !1,
				names: [
					"f",
					"°f",
					"℉",
					"fahrenheit"
				]
			},
			kelvin: {
				value: 1,
				suffix: "K",
				pluralizeSuffix: !1,
				names: [
					"k",
					"K",
					"kelvin"
				]
			}
		},
		voltage: {
			volts: {
				value: 1,
				suffix: "V",
				pluralizeSuffix: !1,
				names: [
					"v",
					"volt",
					"volts",
					"voltage"
				]
			},
			millivolts: {
				value: 1e3,
				suffix: "mV",
				pluralizeSuffix: !1,
				names: [
					"mv",
					"millivolt",
					"millivolts"
				]
			}
		},
		current: {
			amps: {
				value: 1,
				suffix: "A",
				pluralizeSuffix: !1,
				names: [
					"amp",
					"amps",
					"amperage",
					"current"
				]
			},
			milliamps: {
				value: 1e3,
				suffix: "mA",
				pluralizeSuffix: !1,
				names: [
					"ma",
					"milliamp",
					"milliamps"
				]
			}
		},
		energy: {
			joule: {
				value: 1,
				suffix: "J",
				pluralizeSuffix: !1,
				names: [
					"j",
					"joule",
					"joules"
				]
			},
			"watt hour": {
				value: 1 / 3600,
				suffix: "Wh",
				pluralizeSuffix: !1,
				names: [
					"wh",
					"watt hour",
					"watt hours"
				]
			},
			calorie: {
				value: 1 / 4.184,
				suffix: "cal",
				pluralizeSuffix: !0,
				names: [
					"cal",
					"calorie",
					"calories"
				]
			},
			potato: {
				value: 1 / 4.184 / 1e3 / 110,
				suffix: "pot",
				pluralizeSuffix: !1,
				names: [
					"pot",
					"potato",
					"potatoes"
				]
			}
		}
	}, e.STRUCT_UNITS = {
		Rotation2d: { value: "radians" },
		Translation2d: {
			x: "meters",
			y: "meters"
		},
		Translation3d: {
			x: "meters",
			y: "meters",
			z: "meters"
		},
		Twist2d: {
			dx: "meters",
			dy: "meters",
			dtheta: "radians"
		},
		Twist3d: {
			dx: "meters",
			dy: "meters",
			dz: "meters",
			rx: "radians",
			ry: "radians",
			rz: "radians"
		},
		ChassisSpeeds: {
			vx: "meters/second",
			vy: "meters/second",
			omega: "radians/second"
		},
		DifferentialDriveKinematics: { track_width: "meters" },
		DifferentialDriveWheelPositions: {
			left: "meters",
			right: "meters"
		},
		DifferentialDriveWheelSpeeds: {
			left: "meters/second",
			right: "meters/second"
		},
		DifferentialDriveWheelVoltages: {
			left: "volts",
			right: "volts"
		},
		MecanumDriveWheelPositions: {
			front_left: "meters",
			front_right: "meters",
			rear_left: "meters",
			rear_right: "meters"
		},
		MecanumDriveWheelSpeeds: {
			front_left: "meters/second",
			front_right: "meters/second",
			rear_left: "meters/second",
			rear_right: "meters/second"
		},
		SwerveModulePositionStruct: { distance: "meters" },
		SwerveModuleState: { speed: "meters/second" },
		ArmFeedforward: { dt: "seconds" },
		ElevatorFeedforward: { dt: "seconds" },
		SimpleMotorFeedforward: { dt: "seconds" },
		DCMotor: {
			nominal_voltage: "volts",
			stall_current: "amps",
			free_current: "amps",
			free_speed: "radians/second"
		}
	}, e.ALL_UNITS = Object.assign({}, ...Object.values(e.UNIT_GROUPS)), e.convert = t, e.convertWithPreset = function(e, n) {
		return null === n.type && 1 === n.factor ? e : void 0 === n.from || void 0 === n.to ? e * n.factor : t(e, n.from, n.to) * n.factor;
	}, e.getSuffixForFilter = function(e, t) {
		switch (t) {
			case _.Differentiate: return e.endsWith("²") ? e.slice(0, -1) + "³" : e.endsWith("ps") || e.endsWith("/s") ? e + "²" : e + "/s";
			case _.Integrate: return e.endsWith("²") ? e.slice(0, -1) : e.endsWith("/s") ? e.slice(0, -2) : e + "·s";
			default: return e;
		}
	}, e.NoopUnitConversion = {
		type: null,
		factor: 1
	}, e.MAX_RECENT_UNITS = 5, e.GROUP_BY_UNIT = (() => {
		let t = {};
		return Object.entries(e.UNIT_GROUPS).forEach(((e) => {
			let [n, s] = e;
			Object.keys(s).forEach(((e) => {
				t[e] = n;
			}));
		})), t;
	})(), e.UNIT_SUFFIXES = (() => {
		let t = {};
		return Object.entries(e.ALL_UNITS).forEach(((e) => {
			let [n, s] = e;
			s.names.forEach(((e) => {
				0 !== e.length && (t[e] = n, t[" " + e] = n, t["_" + e] = n, e.includes(" ") && (t[e.replaceAll(" ", "")] = n, t[e.replaceAll(" ", "_")] = n), e.includes(" per ") && (t[e.replaceAll(" per ", "/")] = n, t[e.replaceAll(" per ", "/").replaceAll(" ", "")] = n, t[e.replaceAll(" per ", "/").replaceAll(" ", "_")] = n));
			}));
		})), t;
	})(), e.getUnitForField = function(t) {
		let n = t.toLowerCase(), s = Object.keys(e.UNIT_SUFFIXES).filter(((e) => !e.includes("/") && t.length > e.length && n.endsWith(e.toLowerCase()) && !n.endsWith("/" + e.toLowerCase()) && (e.startsWith("_") || e.startsWith(" ") || function(e, t) {
			let n = e.charAt(t);
			return n === n.toUpperCase();
		}(t, t.length - e.length))));
		if (0 === s.length) return null;
		let r = s.reduce(((e, t) => Math.max(e, t.length)), 0), o = s.filter(((e) => e.length === r));
		if (1 === o.length) return e.UNIT_SUFFIXES[o[0]];
		let i = o[0], a = 0;
		for (let e = 0; e < o.length; e++) {
			let n = 0;
			for (let s = 0; s < o[e].length; s++) t[t.length - o[e].length + s] === o[e][s] && n++;
			n > a && (i = o[e], a = n);
		}
		return e.UNIT_SUFFIXES[i];
	};
})(H || (H = {}));
const G = "Mechanical-Advantage/AdvantageScope", V = H.convert(54, "feet", "meters"), Y = H.convert(27, "feet", "meters"), X = H.convert(12, "feet", "meters"), Z = H.convert(12, "feet", "meters"), Q = H.convert(69, "inches", "meters"), $ = [
	[V / 2, -Q],
	[V / 2, 0],
	[V / 2, Q],
	[-V / 2, Q],
	[-V / 2, 0],
	[-V / 2, -Q]
], ee = X / 2 + H.convert(39, "inches", "meters"), te = [
	[ee, -Z / 6],
	[ee, Z / 6],
	[-ee, Z / 6],
	[-ee, -Z / 6]
];
H.convert(V, "meters", "inches"), H.convert(Y, "meters", "inches"), H.convert(X, "meters", "inches"), H.convert(Z, "meters", "inches"), H.convert(V, "meters", "inches"), H.convert(Y, "meters", "inches"), H.convert(X, "meters", "inches"), H.convert(Z, "meters", "inches");
function ne(e) {
	if (null === e || "object" != typeof e) return "invalid";
	let t = {
		name: "",
		path: "",
		id: "",
		isFTC: !1,
		coordinateSystem: "center-red",
		topLeft: [-1, -1],
		bottomRight: [-1, -1],
		widthInches: 0,
		heightInches: 0
	};
	return "name" in e && "string" == typeof e.name && (t.name = e.name), "isFTC" in e && "boolean" == typeof e.isFTC ? (t.isFTC = e.isFTC, !("coordinateSystem" in e) || "string" != typeof e.coordinateSystem || "wall-alliance" !== e.coordinateSystem && "wall-blue" !== e.coordinateSystem && "center-rotated" !== e.coordinateSystem && "center-red" !== e.coordinateSystem || (t.coordinateSystem = e.coordinateSystem), "sourceUrl" in e && "string" == typeof e.sourceUrl && (t.sourceUrl = e.sourceUrl), "topLeft" in e && J(e.topLeft, "number") && 2 === e.topLeft.length && (t.topLeft = e.topLeft), "bottomRight" in e && J(e.bottomRight, "number") && 2 === e.bottomRight.length && (t.bottomRight = e.bottomRight), "widthInches" in e && "number" == typeof e.widthInches && (t.widthInches = e.widthInches), "heightInches" in e && "number" == typeof e.heightInches && (t.heightInches = e.heightInches), t.name.length > 0 && t.topLeft[0] >= 0 && t.topLeft[1] >= 0 && t.bottomRight[0] >= 0 && t.bottomRight[1] >= 0 && t.widthInches > 0 && t.heightInches > 0 ? (t.id = (t.isFTC ? "FTC" : "FRC") + ":" + t.name, t) : "invalid") : "skip";
}
function se(e) {
	if (null === e || "object" != typeof e) return "invalid";
	let t = {
		name: "",
		path: "",
		id: "",
		isFTC: !1,
		coordinateSystem: "center-red",
		rotations: [],
		position: [
			0,
			0,
			0
		],
		widthInches: 0,
		heightInches: 0,
		driverStations: $,
		gamePieces: [],
		aprilTags: []
	};
	return "name" in e && "string" == typeof e.name && (t.name = e.name), "isFTC" in e && "boolean" == typeof e.isFTC ? (t.isFTC = e.isFTC, t.isFTC && (t.driverStations = te), !("coordinateSystem" in e) || "string" != typeof e.coordinateSystem || "wall-alliance" !== e.coordinateSystem && "wall-blue" !== e.coordinateSystem && "center-rotated" !== e.coordinateSystem && "center-red" !== e.coordinateSystem || (t.coordinateSystem = e.coordinateSystem), "rotations" in e && Array.isArray(e.rotations) && e.rotations.every(((e) => "object" == typeof e && "axis" in e && ("x" === e.axis || "y" === e.axis || "z" === e.axis) && "degrees" in e && "number" == typeof e.degrees)) && (t.rotations = e.rotations), "position" in e && J(e.position, "number") && 3 === e.position.length && (t.position = e.position), "widthInches" in e && "number" == typeof e.widthInches && (t.widthInches = e.widthInches), "heightInches" in e && "number" == typeof e.heightInches && (t.heightInches = e.heightInches), "driverStations" in e && Array.isArray(e.driverStations) && e.driverStations.length === (t.isFTC ? 4 : 6) && e.driverStations.every(((e) => J(e, "number") && 2 === e.length)) && (t.driverStations = e.driverStations), "gamePieces" in e && Array.isArray(e.gamePieces) && e.gamePieces.forEach(((e) => {
		let n = {
			name: "",
			rotations: [],
			position: [
				0,
				0,
				0
			],
			stagedObjects: []
		};
		t.gamePieces.push(n), "name" in e && "string" == typeof e.name && (n.name = e.name), "rotations" in e && Array.isArray(e.rotations) && e.rotations.every(((e) => "object" == typeof e && "axis" in e && ("x" === e.axis || "y" === e.axis || "z" === e.axis) && "degrees" in e && "number" == typeof e.degrees)) && (n.rotations = e.rotations), "position" in e && J(e.position, "number") && 3 === e.position.length && (n.position = e.position), "stagedObjects" in e && J(e.stagedObjects, "string") && (n.stagedObjects = e.stagedObjects);
	})), "aprilTags" in e && Array.isArray(e.aprilTags) && e.aprilTags.forEach(((e) => {
		let n = {
			variant: "36h11-6.5in",
			id: 0,
			rotations: [],
			position: [
				0,
				0,
				0
			]
		};
		if ("variant" in e && "string" == typeof e.variant) {
			{
				let t = e.variant;
				switch (t) {
					case "frc-36h11":
						t = "36h11-6.5in";
						break;
					case "frc-16h5":
						t = "16h5-6in";
						break;
					case "ftc-2in":
						t = "36h11-2in";
						break;
					case "ftc-3in":
						t = "36h11-3in";
						break;
					case "ftc-4in":
						t = "36h11-4in";
						break;
					case "ftc-5in": t = "36h11-5in";
				}
				const s = t.split("-");
				if (2 !== s.length || "36h11" !== s[0] && "16h5" !== s[0] || !s[1].endsWith("in") || isNaN(parseFloat(s[1].slice(0, -2)))) return;
				n.variant = t;
			}
			"id" in e && "number" == typeof e.id && (n.id = e.id), "rotations" in e && Array.isArray(e.rotations) && e.rotations.every(((e) => "object" == typeof e && "axis" in e && ("x" === e.axis || "y" === e.axis || "z" === e.axis) && "degrees" in e && "number" == typeof e.degrees)) && (n.rotations = e.rotations), "position" in e && J(e.position, "number") && 3 === e.position.length && (n.position = e.position), t.aprilTags.push(n);
		}
	})), t.name.length > 0 && t.widthInches > 0 && t.heightInches > 0 ? (t.id = (t.isFTC ? "FTC" : "FRC") + ":" + t.name, t) : "invalid") : "skip";
}
function re(e) {
	if (null === e || "object" != typeof e) return "invalid";
	let t = {
		name: "",
		path: "",
		isFTC: !1,
		rotations: [],
		position: [
			0,
			0,
			0
		],
		cameras: [],
		components: [],
		disableSimplification: !1
	};
	return "name" in e && "string" == typeof e.name && (t.name = e.name), "isFTC" in e && "boolean" == typeof e.isFTC && (t.isFTC = e.isFTC), "disableSimplification" in e && "boolean" == typeof e.disableSimplification && (t.disableSimplification = e.disableSimplification), "rotations" in e && Array.isArray(e.rotations) && e.rotations.every(((e) => "object" == typeof e && "axis" in e && ("x" === e.axis || "y" === e.axis || "z" === e.axis) && "degrees" in e && "number" == typeof e.degrees)) && (t.rotations = e.rotations), "position" in e && J(e.position, "number") && 3 === e.position.length && (t.position = e.position), "cameras" in e && Array.isArray(e.cameras) && e.cameras.forEach(((e) => {
		let n = {
			name: "",
			rotations: [],
			position: [
				0,
				0,
				0
			],
			resolution: [200, 100],
			fov: 90
		};
		t.cameras.push(n), "name" in e && "string" == typeof e.name && (n.name = e.name), "rotations" in e && Array.isArray(e.rotations) && e.rotations.every(((e) => "object" == typeof e && "axis" in e && ("x" === e.axis || "y" === e.axis || "z" === e.axis) && "degrees" in e && "number" == typeof e.degrees)) && (n.rotations = e.rotations), "position" in e && J(e.position, "number") && 3 === e.position.length && (n.position = e.position), "resolution" in e && J(e.resolution, "number") && 2 === e.resolution.length && (n.resolution = e.resolution), "fov" in e && "number" == typeof e.fov && (n.fov = e.fov);
	})), "components" in e && Array.isArray(e.components) && e.components.forEach(((e) => {
		let n = {
			zeroedRotations: [],
			zeroedPosition: [
				0,
				0,
				0
			]
		};
		t.components.push(n), "zeroedRotations" in e && Array.isArray(e.zeroedRotations) && e.zeroedRotations.every(((e) => "object" == typeof e && "axis" in e && ("x" === e.axis || "y" === e.axis || "z" === e.axis) && "degrees" in e && "number" == typeof e.degrees)) && (n.zeroedRotations = e.zeroedRotations), "zeroedPosition" in e && J(e.zeroedPosition, "number") && 3 === e.zeroedPosition.length && (n.zeroedPosition = e.zeroedPosition);
	})), t.name.length > 0 && t.cameras.every(((e) => e.name.length > 0)) ? t : "invalid";
}
function oe(e) {
	if (null === e || "object" != typeof e) return "invalid";
	let t = {
		name: "",
		path: "",
		components: []
	};
	return "name" in e && "string" == typeof e.name && (t.name = e.name), "components" in e && Array.isArray(e.components) && e.components.forEach(((e) => {
		let n = !1;
		"isYellow" in e && "boolean" == typeof e.isYellow && (n = e.isYellow);
		let s = [0, 0];
		if ("centerPx" in e && J(e.centerPx, "number") && 2 === e.centerPx.length && (s = e.centerPx), "type" in e && "string" == typeof e.type) switch (e.type) {
			case "button":
				let r = {
					type: "button",
					isYellow: n,
					isEllipse: !1,
					centerPx: s,
					sizePx: [0, 0],
					sourceIndex: -1
				};
				"isEllipse" in e && "boolean" == typeof e.isEllipse && (r.isEllipse = e.isEllipse), "sizePx" in e && J(e.sizePx, "number") && 2 === e.sizePx.length && (r.sizePx = e.sizePx), "sourceIndex" in e && "number" == typeof e.sourceIndex && (r.sourceIndex = e.sourceIndex), !("sourcePov" in e) || "string" != typeof e.sourcePov || "up" !== e.sourcePov && "right" !== e.sourcePov && "down" !== e.sourcePov && "left" !== e.sourcePov || (r.sourcePov = e.sourcePov), t.components.push(r);
				break;
			case "joystick":
				let o = {
					type: "joystick",
					isYellow: n,
					centerPx: s,
					radiusPx: 0,
					xSourceIndex: -1,
					xSourceInverted: !1,
					ySourceIndex: -1,
					ySourceInverted: !1
				};
				"radiusPx" in e && "number" == typeof e.radiusPx && (o.radiusPx = e.radiusPx), "xSourceIndex" in e && "number" == typeof e.xSourceIndex && (o.xSourceIndex = e.xSourceIndex), "xSourceInverted" in e && "boolean" == typeof e.xSourceInverted && (o.xSourceInverted = e.xSourceInverted), "ySourceIndex" in e && "number" == typeof e.ySourceIndex && (o.ySourceIndex = e.ySourceIndex), "ySourceInverted" in e && "boolean" == typeof e.ySourceInverted && (o.ySourceInverted = e.ySourceInverted), "buttonSourceIndex" in e && "number" == typeof e.buttonSourceIndex && (o.buttonSourceIndex = e.buttonSourceIndex), t.components.push(o);
				break;
			case "axis":
				let i = {
					type: "axis",
					isYellow: n,
					centerPx: s,
					sizePx: [0, 0],
					sourceIndex: -1,
					sourceRange: [-1, 1]
				};
				"sizePx" in e && J(e.sizePx, "number") && 2 === e.sizePx.length && (i.sizePx = e.sizePx), "sourceIndex" in e && "number" == typeof e.sourceIndex && (i.sourceIndex = e.sourceIndex), "sourceRange" in e && J(e.sourceRange, "number") && 2 === e.sourceRange.length && (i.sourceRange = e.sourceRange), t.components.push(i);
		}
	})), t.name.length > 0 && t.components.every(((e) => {
		switch (e.type) {
			case "button":
			case "axis": return e.sizePx[0] > 0 && e.sizePx[1] > 0 && e.sourceIndex >= 0;
			case "joystick": return e.radiusPx > 0 && e.xSourceIndex >= 0 && e.ySourceIndex >= 0;
		}
	})) ? t : "invalid";
}
async function ie() {
	let e = {
		field2ds: [],
		field3ds: [],
		robots: [],
		joysticks: [],
		loadFailures: []
	}, t = await (await fetch("assets")).json(), n = window.location.pathname, s = Object.keys(t).filter(((e) => e.endsWith("config.json"))).sort(((e, t) => e < t ? 1 : e > t ? -1 : 0));
	for (let r of s) {
		let s = r.split("/")[0], o = t[r];
		if (e.loadFailures.push(s), null === o) try {
			o = await (await fetch("assets/".concat(r))).json();
		} catch (e) {
			continue;
		}
		let i = s.startsWith("Field2d_"), a = s.startsWith("Field3d_"), c = s.startsWith("Robot_"), l = s.startsWith("Joystick_");
		if (i) {
			let r = ne(o);
			if ("skip" === r) {
				e.loadFailures.splice(e.loadFailures.indexOf(s), 1);
				continue;
			}
			if ("invalid" === r) continue;
			r.path = n + "assets/".concat(encodeURIComponent(s), "/image.png"), "".concat(s, "/image.png") in t && (e.field2ds.push(r), e.loadFailures.splice(e.loadFailures.indexOf(s), 1));
		} else if (a) {
			let r = se(o);
			if ("skip" === r) {
				e.loadFailures.splice(e.loadFailures.indexOf(s), 1);
				continue;
			}
			if ("invalid" === r) continue;
			r.path = n + "assets/".concat(encodeURIComponent(s), "/model.glb"), "".concat(s, "/model.glb") in t && r.gamePieces.every(((e, n) => "".concat(s, "/model_").concat(n, ".glb") in t)) && (e.field3ds.push(r), e.loadFailures.splice(e.loadFailures.indexOf(s), 1));
		} else if (c) {
			let r = re(o);
			if ("invalid" === r) continue;
			r.path = n + "assets/".concat(encodeURIComponent(s), "/model.glb"), "".concat(s, "/model.glb") in t && r.components.every(((e, n) => "".concat(s, "/model_").concat(n, ".glb") in t)) && (e.robots.push(r), e.loadFailures.splice(e.loadFailures.indexOf(s), 1));
		} else if (l) {
			let r = oe(o);
			if ("invalid" === r) continue;
			r.path = n + "assets/".concat(encodeURIComponent(s), "/image.png"), "".concat(s, "/image.png") in t && (e.joysticks.push(r), e.loadFailures.splice(e.loadFailures.indexOf(s), 1));
		}
	}
	return function(e) {
		let t = {
			field2ds: [],
			field3ds: [],
			robots: [],
			joysticks: [],
			loadFailures: e.loadFailures
		};
		return e.field2ds.forEach(((e) => {
			void 0 === t.field2ds.find(((t) => t.id === e.id)) && t.field2ds.push(e);
		})), e.field3ds.forEach(((e) => {
			void 0 === t.field3ds.find(((t) => t.id === e.id)) && t.field3ds.push(e);
		})), e.robots.forEach(((e) => {
			void 0 === t.robots.find(((t) => t.name === e.name)) && t.robots.push(e);
		})), e.joysticks.forEach(((e) => {
			void 0 === t.joysticks.find(((t) => t.name === e.name)) && t.joysticks.push(e);
		})), t.field2ds.sort(((e, t) => "Evergreen" === e.name ? 1 : "Evergreen" === t.name || e.name > t.name ? -1 : t.name > e.name ? 1 : 0)), t.field3ds.sort(((e, t) => e.name > t.name ? -1 : t.name > e.name ? 1 : 0)), t.robots.sort(((e, t) => /^\d/.test(e.name) && /^\d/.test(t.name) ? -e.name.localeCompare(t.name, void 0, { numeric: !0 }) : e.name.localeCompare(t.name, void 0, { numeric: !0 }))), t.joysticks.sort(((e, t) => e.name > t.name ? -1 : t.name > e.name ? 1 : 0)), t.loadFailures.sort(((e, t) => e.localeCompare(t, void 0, { numeric: !0 }))), t;
	}(e);
}
const ae = {
	year: "2027",
	isAlpha: !0,
	expiration: new Date(2027, 0, 9),
	surveyUrl: null
};
var ce;
function le() {
	if (de()) {
		let e = structuredClone(pe), t = localStorage.getItem(ce.BETA_STATE);
		return null !== t && Object.assign(e, JSON.parse(t)), e;
	}
	return null;
}
function de() {
	return null !== ae;
}
function ue() {
	return de() && ae.isAlpha;
}
(function(e) {
	const t = M === k.LiteDS ? "AdvantageScopeLiteDS/" : "AdvantageScopeLite/";
	e.STATE = t + "state", e.PREFS = t + "prefs", e.TYPE_MEMORY = t + "type-memory", e.RECENT_UNITS = t + "recent-units", e.BETA_STATE = t + "beta-" + (null === ae ? "NA" : ae.year);
})(ce || (ce = {}));
const pe = { welcomeComplete: !1 }, fe = {
	sidebar: {
		width: 300,
		expanded: [
			"/Control",
			"/Status",
			"/Control/ControlData"
		]
	},
	tabs: {
		selected: 0,
		tabs: [
			{
				type: 1,
				title: "Status",
				controller: {
					leftSources: [],
					rightSources: [],
					discreteSources: [],
					leftLockedRange: null,
					rightLockedRange: null,
					leftUnitConversion: {
						autoTarget: null,
						preset: null
					},
					rightUnitConversion: {
						autoTarget: null,
						preset: null
					},
					leftFilter: 0,
					rightFilter: 0
				},
				controllerUUID: "0",
				renderer: null,
				controlsHeight: 200
			},
			{
				type: 5,
				title: "Console",
				controller: null,
				controllerUUID: "1",
				renderer: { highlight: !1 },
				controlsHeight: 0
			},
			{
				type: 8,
				title: "Joysticks",
				controller: [
					"None",
					"None",
					"None",
					"None",
					"None",
					"None"
				],
				controllerUUID: "2",
				renderer: null,
				controlsHeight: 85
			}
		]
	}
};
let he, me, ge, be, ye, ve, we, xe = null, ke = new S(), Se = null, Me = !1;
function Ae(e, t) {
	ve.style.left = e.x.toString() + "px", ve.style.top = e.y.toString() + "px", ve.style.width = e.width.toString() + "px", ve.style.height = e.height.toString() + "px", ve.onclick = (n) => {
		ke.open({
			event: n,
			position: e.y + e.height / 2 > window.innerHeight / 2 ? "top" : "bottom",
			menuItems: t
		});
	}, ve.click();
}
function Le(e, t, n, s) {
	let r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
	return new Promise(((o) => {
		Me = r, null !== Se && window.clearInterval(Se), me.style.width = t[0].toString() + ("pixels" === n ? "px" : "%"), me.style.height = t[1].toString() + ("pixels" === n ? "px" : "%"), me.onload = () => {
			var e, t;
			me.hidden = !1, he.classList.add("background");
			const n = new MessageChannel();
			var i;
			(null === (e = me.contentWindow) || void 0 === e || e.postMessage("port", "*", [n.port1]), void 0 !== s && n.port2.addEventListener("message", ((e) => {
				s(e.data, n.port2);
			})), n.port2.start(), o(n.port2), r) || (window.onclick = () => Ie(), null === (i = me.contentWindow) || void 0 === i || i.addEventListener("keydown", ((e) => {
				"Escape" === e.code ? Ie() : _e(e);
			}), { capture: !0 }));
			null === (t = me.contentWindow) || void 0 === t || t.focus();
		}, me.src = e;
	}));
}
function Ie() {
	Me && !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) || (window.onclick = null, me.onload = null, me.hidden = !0, me.src = "", he.classList.remove("background"), window.focus(), null !== Se && window.clearInterval(Se));
}
function Pe(e, t, n) {
	try {
		null == e || e.postMessage({
			name: t,
			data: n
		});
	} catch (e) {
		return !1;
	}
	return !0;
}
function Te(e) {
	Le("www/sourceListHelp.html", [30, 65], "percent").then(((t) => {
		Pe(t, "set-config", e);
	}));
}
function Ee() {
	Le("www/preferences.html", [400, 311], "pixels", ((e) => {
		Ie(), Pe(xe, "set-preferences", e), localStorage.setItem(ce.PREFS, JSON.stringify(e));
	})).then(((e) => {
		let t = O, n = localStorage.getItem(ce.PREFS);
		null !== n && D(t, JSON.parse(n)), e.postMessage({
			platform: "lite",
			prefs: t
		});
	}));
}
function ze() {
	Le("www/download.html", [35, 65], "percent", ((e, t) => {
		switch (e.name) {
			case "start":
				let n = e.data.path, s = async () => {
					let e;
					try {
						e = await fetch("logs?folder=".concat(encodeURIComponent(n)));
					} catch (e) {
						Pe(t, "show-error", "Fetch failed");
						return;
					}
					e.ok ? Pe(t, "set-list", await e.json()) : 404 === e.status ? Pe(t, "show-error", "No such file") : Pe(t, "show-error", e.statusText);
				};
				s(), Se = window.setInterval((() => s()), 3e3);
				break;
			case "close":
				Ie();
				break;
			case "save": Ie(), Pe(xe, "open-files", {
				files: e.data,
				merge: !1
			});
		}
	})).then(((e) => {
		let t = O, n = localStorage.getItem(ce.PREFS);
		null !== n && D(t, JSON.parse(n)), Pe(e, "set-platform", "lite"), Pe(e, "set-preferences", t);
	}));
}
async function Ce() {
	var e, n, s, r, o;
	const i = new MessageChannel();
	null === (e = he.contentWindow) || void 0 === e || e.postMessage("port", "*", [i.port1]), xe = i.port2, xe.addEventListener("message", ((e) => {
		(async function(e) {
			switch (e.name) {
				case "show":
					he.style.opacity = "100%";
					break;
				case "alert":
				case "error":
					window.alert(e.data.content);
					break;
				case "save-state":
					localStorage.setItem(ce.STATE, JSON.stringify(e.data));
					break;
				case "save-type-memory":
					let n = localStorage.getItem(ce.TYPE_MEMORY), s = null === n ? {} : JSON.parse(n), r = JSON.stringify(s);
					Object.entries(e.data).forEach(((e) => {
						let [n, r] = e;
						s[n] = n in s ? t(t({}, s[n]), r) : r;
					})), (null === n || r) !== JSON.stringify(s) && localStorage.setItem(ce.TYPE_MEMORY, JSON.stringify(s));
					break;
				case "open-feedback":
					window.open("https://github.com/" + G + "/issues/new/choose", "_blank");
					break;
				case "historical-start":
					{
						const t = e.data.uuid, n = e.data.path;
						let s = O, r = localStorage.getItem(ce.PREFS);
						null !== r && D(s, JSON.parse(r));
						let o = await (await fetch("logs/".concat(encodeURIComponent(n), "?folder=").concat(encodeURIComponent(s.remotePath)))).arrayBuffer(), i = new Uint8Array(o);
						Pe(xe, "historical-data", {
							files: [i],
							error: null,
							uuid: t
						});
					}
					break;
				case "open-link":
					window.open(e.data, "_blank");
					break;
				case "ask-open-sidebar-context-menu": break;
				case "open-app-menu":
					{
						let t = [];
						const n = navigator.userAgent.includes("Macintosh") ? "⌘" : "Ctrl";
						switch (e.data.index) {
							case 0:
								t = [
									{
										content: "About AdvantageScope Lite",
										callback() {
											let e = [];
											e.push("Version: " + A), e.push("Distribution: " + (M === k.Lite ? "Lite" : "Lite (FIRST Driver Station)")), e.push("Build Date: " + L), e.push("User Agent: " + navigator.userAgent);
											let t = e.join("\n");
											window.alert("======= AdvantageScope Lite =======\n" + I + "\n\n" + t);
										}
									},
									...M === k.LiteDS ? [] : [{
										content: "Show Preferences (⇧ ".concat(n, " ,)"),
										callback() {
											Ee();
										}
									}],
									{
										content: "Show Licenses",
										callback() {
											Le("www/licenses.html", [50, 75], "percent");
										}
									}
								];
								break;
							case 1:
								let e = O, s = localStorage.getItem(ce.PREFS);
								null !== s && D(e, JSON.parse(s)), t = [
									{
										content: "Open Log (⇧ ".concat(n, " O)"),
										callback() {
											ze();
										}
									},
									{
										content: "Connect Live (".concat(n, " K)"),
										callback() {
											Pe(xe, "start-live", M === k.LiteDS ? "ds" : "robot");
										}
									},
									...M === k.LiteDS ? [] : [{
										content: "Set Live Mode",
										items: R.map(((t) => ({
											content: (e.liveMode === t ? "✔ " : "") + N(t),
											callback() {
												e.liveMode = t, localStorage.setItem(ce.PREFS, JSON.stringify(e)), Pe(xe, "set-preferences", e), Pe(xe, "start-live", "robot");
											}
										})))
									}, {
										content: "Upload Asset",
										callback() {
											(async function() {
												(await Le("www/uploadAsset.html", [360, 120], "pixels", (async () => {
													Ie(), Pe(xe, "set-assets", await ie());
												}))).postMessage(null);
											})();
										}
									}]
								];
								break;
							case 2:
								t = [
									{
										content: "Zoom to Enabled Range (".concat(n, " \\ )"),
										callback() {
											Pe(xe, "zoom-enabled");
										}
									},
									"-",
									{
										content: "Toggle Sidebar (".concat(n, " . )"),
										callback() {
											Pe(xe, "toggle-sidebar");
										}
									},
									{
										content: "Toggle Controls (".concat(n, " / )"),
										callback() {
											Pe(xe, "toggle-controls");
										}
									}
								];
								break;
							case 3:
								t = [
									{
										content: "New Tab",
										items: U().slice(1).filter(((e) => B.includes(e))).map(((e) => ({
											content: "".concat(W(e), " ").concat(q(e), " (").concat(K(e).replace("Alt+", "⌥ "), ")"),
											callback() {
												Pe(xe, "new-tab", e);
											}
										})))
									},
									...M === k.LiteDS ? [{
										content: "Reset Layout",
										callback() {
											Pe(xe, "restore-state", fe);
										}
									}] : [],
									"-",
									{
										content: "Previous Tab (".concat(n, " ← )"),
										callback() {
											Pe(xe, "move-tab", -1);
										}
									},
									{
										content: "Next Tab (".concat(n, " → )"),
										callback() {
											Pe(xe, "move-tab", 1);
										}
									},
									"-",
									{
										content: "Shift Left (".concat(n, " [ )"),
										callback() {
											Pe(xe, "shift-tab", -1);
										}
									},
									{
										content: "Shift Right (".concat(n, " ] )"),
										callback() {
											Pe(xe, "shift-tab", 1);
										}
									},
									"-",
									{
										content: "Close Tab (".concat(n, " E)"),
										callback() {
											Pe(xe, "close-tab", !1);
										}
									}
								];
								break;
							case 5: t = [
								{
									content: "Report a Problem",
									callback() {
										window.open("https://github.com/" + G + "/issues", "_blank");
									}
								},
								{
									content: "Contact Us",
									callback() {
										window.open("mailto:software@team6328.org");
									}
								},
								{
									content: "GitHub Repository",
									callback() {
										window.open("https://github.com/" + G, "_blank");
									}
								},
								...M === k.LiteDS ? [
									"-",
									{
										content: "AdvantageScope Documentation",
										callback() {
											window.open("https://docs.advantagescope.org", "_blank");
										}
									},
									{
										content: "Driver Station Documentation",
										callback() {
											window.open("https://github.com/wpilibsuite/FirstDriverStation-Public", "_blank");
										}
									}
								] : [],
								{
									content: "WPILib Documentation",
									callback() {
										window.open("https://docs.wpilib.org", "_blank");
									}
								},
								...M === k.LiteDS ? ["-"] : [],
								{
									content: "Littleton Robotics",
									callback() {
										window.open("https://littletonrobotics.org", "_blank");
									}
								}
							];
						}
						Ae(e.data.rect, t);
					}
					break;
				case "close-app-menu":
					ke.close();
					break;
				case "ask-playback-options":
					let o = [];
					Array(.25, .5, 1, 1.5, 2, 4, 8).forEach(((t) => {
						o.push({
							content: (t === e.data.speed ? "✔ " : "") + (100 * t).toString() + "%",
							callback() {
								Pe(xe, "set-playback-options", {
									speed: t,
									looping: e.data.looping
								});
							}
						});
					})), o.push("-"), o.push({
						content: (e.data.looping ? "✔ " : "") + "Loop Visible Range",
						callback() {
							Pe(xe, "set-playback-options", {
								speed: e.data.speed,
								looping: !e.data.looping
							});
						}
					}), Ae(e.data.rect, o);
					break;
				case "ask-new-tab":
					Ae(e.data, U().slice(1).filter(((e) => B.includes(e))).map(((e) => ({
						content: "".concat(W(e), " ").concat(q(e), " (").concat(K(e).replace("Alt+", "⌥ "), ")"),
						callback() {
							Pe(xe, "new-tab", e);
						}
					}))));
					break;
				case "source-list-type-prompt":
					{
						let t = e.data.uuid, n = e.data.config, s = e.data.state, r = e.data.rect, o = [], i = () => {
							Pe(xe, "source-list-type-response", {
								uuid: t,
								state: s
							});
						}, a = (e) => {
							if (e.startsWith("#")) {
								const t = window.matchMedia("(prefers-color-scheme: dark)").matches;
								return "color: ".concat(function(e, t) {
									void 0 === t && (t = window.matchMedia("(prefers-color-scheme: dark)").matches);
									let n = z.hex.hsl(e.slice(1));
									return n[2] = t ? Math.max(n[2], 65) : Math.min(n[2], 45), "#" + z.hsl.hex(n);
								}(e, t), ";");
							}
							return "";
						}, c = n.types.find(((e) => e.key === s.type));
						if (1 === c.options.length) {
							let e = c.options[0];
							e.values.forEach(((t) => {
								o.push({
									content: (t.key === s.options[e.key] ? "✔ " : "") + t.display,
									style: a(t.key),
									callback() {
										s.options[e.key] = t.key, i();
									}
								});
							}));
						} else c.options.forEach(((e) => {
							o.push({
								content: e.display,
								items: e.values.map(((t) => ({
									content: (t.key === s.options[e.key] ? "✔ " : "") + t.display,
									style: a(t.key),
									callback() {
										s.options[e.key] = t.key, i();
									}
								})))
							});
						}));
						let l = n.types.filter(((e) => e.sourceTypes.includes(s.logType) && e.childOf === c.childOf));
						l.length > 1 && (o.length > 0 && o.push("-"), l.forEach(((e) => {
							let t = s.type === e.key, n = t ? void 0 : e.options.find(((t) => t.key === e.initialSelectionOption));
							void 0 === n ? o.push({
								content: (t ? "✔ " : "") + e.display,
								callback() {
									s.type = e.key;
									let t = {};
									e.options.forEach(((e) => {
										e.key in s.options && e.values.map(((e) => e.key)).includes(s.options[e.key]) ? t[e.key] = s.options[e.key] : t[e.key] = e.values[0].key;
									})), s.options = t, i();
								}
							}) : o.push({
								content: (t ? "✔ " : "") + e.display,
								items: n.values.map(((t) => ({
									content: t.display,
									style: a(t.key),
									callback() {
										s.type = e.key;
										let n = {};
										e.options.forEach(((e) => {
											e.key in s.options && e.values.map(((e) => e.key)).includes(s.options[e.key]) ? n[e.key] = s.options[e.key] : n[e.key] = e.values[0].key;
										})), s.options = n, s.options[e.initialSelectionOption] = t.key, i();
									}
								})))
							});
						}))), 0 === o.length && o.push({
							content: "No Options",
							className: "disabled"
						}), o.push("-"), o.push({
							content: "Help",
							callback() {
								Te(n);
							}
						}), Ae(r, o);
					}
					break;
				case "source-list-clear-prompt":
					Ae(e.data.rect, [{
						content: "Clear All",
						callback() {
							Pe(xe, "source-list-clear-response", { uuid: e.data.uuid });
						}
					}]);
					break;
				case "source-list-help":
					Te(e.data);
					break;
				case "ask-edit-axis":
					{
						let t = e.data.legend;
						const n = [];
						if ("discrete" === t) {
							let t = e.data.showRobotMode;
							n.push({
								content: (t ? "✔ " : "") + "Show Robot Mode",
								callback() {
									Pe(xe, "set-robot-mode-visible", { showRobotMode: !t });
								}
							});
						} else {
							let s = e.data.lockedRange, r = e.data.autoUnitGroup, o = e.data.autoUnitSelected, i = e.data.autoUnitDefault, a = e.data.unitConversion, c = e.data.filter;
							n.push({
								content: (null !== s ? "✔ " : "") + "Lock Axis",
								callback() {
									Pe(xe, "edit-axis", {
										legend: t,
										lockedRange: null === s ? [null, null] : null,
										unitConversion: a,
										filter: c
									});
								}
							}), n.push({
								content: "Edit Range",
								className: null !== s ? "" : "disabled",
								async callback() {
									(await Le("www/editRange.html", [300, 108], "pixels", ((e) => {
										Ie(), Pe(xe, "edit-axis", {
											legend: t,
											lockedRange: e,
											unitConversion: a,
											filter: c
										});
									}))).postMessage(s);
								}
							}), n.push("-");
							let l = (e) => {
								let t = JSON.stringify(e);
								if (t !== JSON.stringify(H.NoopUnitConversion)) {
									let n = localStorage.getItem(ce.RECENT_UNITS), s = null === n ? [] : JSON.parse(n);
									for (s = s.filter(((e) => JSON.stringify(e) !== t)), s.splice(0, 0, e); s.length > H.MAX_RECENT_UNITS;) s.pop();
									localStorage.setItem(ce.RECENT_UNITS, JSON.stringify(s));
								}
							};
							switch (r) {
								case "none":
									n.push({
										content: "(No Unit Metadata)",
										className: "disabled"
									});
									break;
								case "inconsistent":
									n.push({
										content: "(Inconsistent Units)",
										className: "disabled"
									});
									break;
								default: Object.keys(H.UNIT_GROUPS[r]).forEach(((e) => {
									n.push({
										content: (o === e ? "✔ " : "") + e.charAt(0).toUpperCase() + e.slice(1) + (e === i ? " [Default]" : ""),
										callback() {
											a.autoTarget = e, a.preset = null, Pe(xe, "edit-axis", {
												legend: t,
												lockedRange: s,
												unitConversion: a,
												filter: c
											});
										}
									});
								}));
							}
							let d = localStorage.getItem(ce.RECENT_UNITS), u = null === d ? [] : JSON.parse(d);
							n.push({
								content: "Manual Units",
								items: [
									{
										content: "Edit Conversion",
										async callback() {
											var e;
											(await Le("www/unitConversion.html", [300, 162], "pixels", ((e) => {
												null !== e && (a.autoTarget = null, a.preset = e, Ie(), Pe(xe, "edit-axis", {
													legend: t,
													lockedRange: s,
													unitConversion: a,
													filter: c
												}), l(a.preset));
											}))).postMessage(null !== (e = a.preset) && void 0 !== e ? e : H.NoopUnitConversion);
										}
									},
									{
										content: (null !== a.preset ? "✔ " : "") + "Disable Automatic Units",
										callback() {
											a.autoTarget = null, null === a.preset ? a.preset = H.NoopUnitConversion : a.preset = null, Pe(xe, "edit-axis", {
												legend: t,
												lockedRange: s,
												unitConversion: a,
												filter: c
											});
										}
									},
									{
										content: "Reset Units",
										className: null !== a.preset && JSON.stringify(a.preset) !== JSON.stringify(H.NoopUnitConversion) ? "" : "disabled",
										callback() {
											a.autoTarget = null, a.preset = H.NoopUnitConversion, Pe(xe, "edit-axis", {
												legend: t,
												lockedRange: s,
												unitConversion: a,
												filter: c
											});
										}
									},
									...u.length > 0 ? [{
										content: "— Recent Presets —",
										className: "disabled"
									}] : [],
									...u.map(((e) => {
										var n, r;
										let o = void 0 === e.from || void 0 === e.to ? "" : (null === (n = e.from) || void 0 === n ? void 0 : n.replace(/(^\w|\s\w|\/\w)/g, ((e) => e.toUpperCase()))) + " → " + (null === (r = e.to) || void 0 === r ? void 0 : r.replace(/(^\w|\s\w|\/\w)/g, ((e) => e.toUpperCase()))), i = 1 === e.factor ? "" : "x" + e.factor.toString();
										return {
											content: o + (o.length > 0 && i.length > 0 ? ", " : "") + i,
											callback() {
												a.autoTarget = null, a.preset = e, Pe(xe, "edit-axis", {
													legend: t,
													lockedRange: s,
													unitConversion: a,
													filter: c
												}), l(e);
											}
										};
									}))
								]
							}), n.push("-"), n.push({
								content: (c === _.Differentiate ? "✔ " : "") + "Differentiate",
								callback() {
									Pe(xe, "edit-axis", {
										legend: t,
										lockedRange: s,
										unitConversion: a,
										filter: c === _.Differentiate ? _.None : _.Differentiate
									});
								}
							}), n.push({
								content: (c === _.Integrate ? "✔ " : "") + "Integrate",
								callback() {
									Pe(xe, "edit-axis", {
										legend: t,
										lockedRange: s,
										unitConversion: a,
										filter: c === _.Integrate ? _.None : _.Integrate
									});
								}
							}), n.push("-");
						}
						n.push({
							content: "Help",
							callback() {
								Te(e.data.config);
							}
						}), n.push({
							content: "Clear All",
							callback() {
								Pe(xe, "clear-axis", t);
							}
						});
						Ae(e.data.rect, n);
					}
					break;
				case "ask-rename-tab":
					Ae(e.data.rect, [{
						content: "Rename Tab",
						async callback() {
							(await Le("www/renameTab.html", [300, 81], "pixels", ((t) => {
								Ie();
								const n = t;
								Pe(xe, "rename-tab", {
									index: e.data.index,
									name: n
								});
							}))).postMessage(e.data.name);
						}
					}]);
					break;
				case "ask-3d-camera":
					{
						let t = e.data.position, n = e.data.options, s = e.data.selectedIndex, r = e.data.fov, o = e.data.isFTC, i = [
							{
								content: (-1 === s ? "✔ " : "") + "Orbit Field",
								callback() {
									Pe(xe, "set-3d-camera", -1);
								}
							},
							{
								content: (-2 === s ? "✔ " : "") + "Orbit Robot",
								callback() {
									Pe(xe, "set-3d-camera", -2);
								}
							},
							{
								content: o ? "Driver View" : "Driver Station",
								items: o ? [
									{
										content: (-4 === s ? "✔ " : "") + "Blue Left",
										callback() {
											Pe(xe, "set-3d-camera", -4);
										}
									},
									{
										content: (-5 === s ? "✔ " : "") + "Blue Right",
										callback() {
											Pe(xe, "set-3d-camera", -5);
										}
									},
									{
										content: (-6 === s ? "✔ " : "") + "Red Left",
										callback() {
											Pe(xe, "set-3d-camera", -6);
										}
									},
									{
										content: (-7 === s ? "✔ " : "") + "Red Right",
										callback() {
											Pe(xe, "set-3d-camera", -7);
										}
									}
								] : [
									{
										content: (-3 === s ? "✔ " : "") + "Auto",
										callback() {
											Pe(xe, "set-3d-camera", -3);
										}
									},
									{
										content: (-4 === s ? "✔ " : "") + "Blue 1",
										callback() {
											Pe(xe, "set-3d-camera", -4);
										}
									},
									{
										content: (-5 === s ? "✔ " : "") + "Blue 2",
										callback() {
											Pe(xe, "set-3d-camera", -5);
										}
									},
									{
										content: (-6 === s ? "✔ " : "") + "Blue 3",
										callback() {
											Pe(xe, "set-3d-camera", -6);
										}
									},
									{
										content: (-7 === s ? "✔ " : "") + "Red 1",
										callback() {
											Pe(xe, "set-3d-camera", -7);
										}
									},
									{
										content: (-8 === s ? "✔ " : "") + "Red 2",
										callback() {
											Pe(xe, "set-3d-camera", -8);
										}
									},
									{
										content: (-9 === s ? "✔ " : "") + "Red 3",
										callback() {
											Pe(xe, "set-3d-camera", -9);
										}
									}
								]
							},
							{
								content: "Set FOV",
								async callback() {
									(await Le("www/editFov.html", [300, 81], "pixels", ((e) => {
										Ie(), Pe(xe, "edit-fov", e);
									}))).postMessage(r);
								}
							}
						];
						n.length > 0 && i.push("-"), n.forEach(((e, t) => {
							i.push({
								content: (t === s ? "✔ " : "") + e,
								callback() {
									Pe(xe, "set-3d-camera", t);
								}
							});
						})), Ae({
							x: t[0],
							y: t[1],
							width: 0,
							height: 0
						}, i);
					}
					break;
				default: console.warn("Unknown message from hub", e);
			}
		})(e.data);
	})), xe.start(), Pe(xe, "set-version", {
		platform: "lite",
		platformRelease: "",
		platformArch: "",
		appVersion: A
	});
	let a = M === k.LiteDS ? F : O, c = localStorage.getItem(ce.PREFS);
	null !== c && D(a, JSON.parse(c)), Pe(xe, "set-preferences", a), Pe(xe, "set-assets", await we);
	let l = localStorage.getItem(ce.TYPE_MEMORY);
	null !== l && Pe(xe, "restore-type-memory", JSON.parse(l));
	let d = null, u = localStorage.getItem(ce.STATE);
	null !== u ? d = JSON.parse(u) : M === k.LiteDS && (d = fe), null !== d && Pe(xe, "restore-state", d), Pe(xe, "show-when-ready"), null === (n = he.contentWindow) || void 0 === n || n.addEventListener("contextmenu", ((e) => {
		e.preventDefault();
	})), null === (s = he.contentWindow) || void 0 === s || s.addEventListener("mousedown", ((e) => {
		(null === e.target || "object" != typeof e.target || !("tagName" in e.target) || "string" != typeof e.target.tagName || "input" !== e.target.tagName.toLowerCase() && "select" !== e.target.tagName.toLowerCase()) && e.preventDefault();
	})), null === (r = he.contentWindow) || void 0 === r || r.addEventListener("mousemove", ((e) => e.preventDefault())), null === (o = he.contentWindow) || void 0 === o || o.addEventListener("keydown", ((e) => _e(e)), { capture: !0 });
}
function _e(e) {
	let t = !0, n = e.metaKey || e.ctrlKey, s = e.key.toLowerCase();
	return e.shiftKey && n && "o" === s ? ze() : !e.shiftKey && n && "k" === s ? Pe(xe, "start-live", !1) : !e.shiftKey && n && "\\" === s ? Pe(xe, "zoom-enabled") : !e.shiftKey && n && "." === s ? Pe(xe, "toggle-sidebar") : !e.shiftKey && n && "/" === s ? Pe(xe, "toggle-controls") : !e.shiftKey && n && "arrowleft" === s ? Pe(xe, "move-tab", -1) : !e.shiftKey && n && "arrowright" === s ? Pe(xe, "move-tab", 1) : !e.shiftKey && n && "[" === s ? Pe(xe, "shift-tab", -1) : !e.shiftKey && n && "]" === s ? Pe(xe, "shift-tab", 1) : !e.shiftKey && n && "e" === s ? Pe(xe, "close-tab", !1) : e.shiftKey && n && "," === s && M !== k.LiteDS ? Ee() : e.shiftKey || n || !e.altKey || e.code.startsWith("Alt") ? "Escape" === e.code ? Ie() : t = !1 : (t = !1, U().filter(((e) => B.includes(e))).forEach(((n) => {
		let s = K(n).replace("Alt+", "").toLowerCase();
		s.length > 0 && e.code.slice(-1).toLowerCase() === s && (Pe(xe, "new-tab", n), t = !0);
	}))), t && e.preventDefault(), t;
}
window.addEventListener("resize", (() => ke.close())), ke.on("open", (() => {
	ge.hidden = !1;
})), ke.on("close", (() => {
	ge.hidden = !0;
})), window.addEventListener("load", (() => {
	var e;
	M === k.LiteDS && (document.title = "AdvantageScope Lite (DS)"), we = ie(), he = document.getElementsByClassName("hub-frame")[0], me = document.getElementsByClassName("popup-frame")[0], ge = document.getElementsByClassName("pointer-block")[0], be = document.getElementsByClassName("too-small")[0], ye = be.getElementsByClassName("mobile-warning")[0], ve = document.getElementsByClassName("menu-anchor")[0];
	let t = () => {
		be.hidden = window.innerWidth >= 800 && window.innerHeight >= 400;
		let e = navigator.userAgent.toLowerCase();
		ye.hidden = !e.includes("iphone") && !e.includes("android") && !e.includes("mobile");
	};
	window.addEventListener("resize", (() => t())), t(), ge.addEventListener("click", (() => {
		ke.close();
	})), document.addEventListener("mousedown", ((e) => e.preventDefault())), document.addEventListener("mousemove", ((e) => e.preventDefault())), window.addEventListener("keydown", ((e) => {
		var t;
		_e(e) || null === (t = he.contentWindow) || void 0 === t || t.dispatchEvent(new KeyboardEvent("keydown", {
			key: e.key,
			code: e.code,
			metaKey: e.metaKey,
			ctrlKey: e.ctrlKey,
			altKey: e.altKey,
			shiftKey: e.shiftKey
		}));
	}), { capture: !0 }), window.addEventListener("keyup", ((e) => {
		var t;
		null === (t = he.contentWindow) || void 0 === t || t.dispatchEvent(new KeyboardEvent("keyup", {
			key: e.key,
			code: e.code,
			metaKey: e.metaKey,
			ctrlKey: e.ctrlKey,
			altKey: e.altKey,
			shiftKey: e.shiftKey
		}));
	}), { capture: !0 }), "complete" === (null === (e = he.contentWindow) || void 0 === e ? void 0 : e.document.readyState) ? Ce() : he.addEventListener("load", (() => {
		Ce();
	})), de() && (null !== ae && /* @__PURE__ */ new Date() > ae.expiration ? confirm("The AdvantageScope Lite ".concat(ue() ? "alpha" : "beta", " is complete. Please follow the instructions in the documentation to update to the latest stable release.")) && (location.href = "http://" + location.hostname) : function() {
		let e = le();
		return null === e || e.welcomeComplete;
	}() || Le("www/betaWelcome.html", [450, 490], "pixels", (() => {
		Ie(!0), function() {
			let e = le();
			null !== e && (e.welcomeComplete = !0, localStorage.setItem(ce.BETA_STATE, JSON.stringify(e)));
		}();
	}), !0).then(((e) => {
		e.postMessage(ue());
	})));
}));
