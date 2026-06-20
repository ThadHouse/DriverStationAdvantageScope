import { t as e } from "./chunk/LoggableType.js";
import { i as t } from "./chunk/Colors.js";
let n = [];
function a() {
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function l(e) {
	switch (e.length) {
		case 0: return "";
		case 1: return e[0];
		case 2: return e[0] + " or " + e[1];
		default: return [...e.slice(0, -1), "or " + e[e.length - 1]].join(", ");
	}
}
window.addEventListener("message", ((s) => {
	if ("port" === s.data) s.ports[0].onmessage = (s) => {
		let d = s.data;
		if ("set-config" !== d.name) return;
		let o = d.data;
		document.title = o.title + " Help — AdvantageScope";
		let i = [];
		o.types.forEach(((s) => {
			if (!s.showDocs) return;
			let d = s.display, r = s.symbol, c = "#000000";
			if (s.color.startsWith("#")) c = s.color;
			else {
				let e = s.options.find(((e) => e.key === s.color));
				if (void 0 !== e) {
					let t = 0;
					do
						c = e.values[t].key, t++;
					while (i.includes(c));
					i.push(c);
				}
			}
			let p = void 0 !== s.darkColor ? s.darkColor : c;
			c = t(c, !1), p = t(p, !0);
			let m = s.sourceTypes;
			o.types.forEach(((e) => {
				e.key.startsWith(s.key) && e.sourceTypes.forEach(((e) => {
					m.includes(e) || m.push(e);
				}));
			})), m = m.map(((t) => Object.values(e).includes(t) ? t.replaceAll("Array", "[]").toLowerCase() : t.split(":")[0]));
			let u = [];
			void 0 !== s.childOf && o.types.forEach(((e) => {
				e.parentKey !== s.childOf || u.includes(e.display) || u.push(e.display);
			}));
			let h = s.options.map(((e) => ({
				name: e.display,
				values: e.values
			})));
			(function(e, s, d, o, i, r, c) {
				let p = document.createElement("div");
				p.classList.add("type-header"), document.body.appendChild(p);
				let m = document.createElement("div");
				m.classList.add("type-icon-container"), p.appendChild(m);
				let u = document.createElement("object");
				u.classList.add("type-icon"), u.type = "image/svg+xml", u.data = "symbols/sourceList/" + s + ".svg", m.appendChild(u);
				let h = () => {
					null !== u.contentDocument && (u.contentDocument.getElementsByTagName("svg")[0].style.color = a() ? o : d);
				};
				u.addEventListener("load", (() => {
					h(), n.push(h);
				}));
				let y = document.createElement("div");
				if (y.classList.add("type-title"), p.appendChild(y), y.innerText = e, r.length > 0) {
					let e = document.createElement("div");
					e.classList.add("parent-warning"), document.body.appendChild(e), e.innerText = "Add to existing " + l(r.map(((e) => "\"" + e + "\""))) + " item.";
				}
				if (c.length > 0) {
					let e = document.createElement("table");
					e.classList.add("options"), document.body.appendChild(e);
					let a = document.createElement("tbody");
					e.appendChild(a), c.forEach(((e) => {
						let s = document.createElement("tr");
						a.appendChild(s);
						let d = document.createElement("td");
						s.appendChild(d), d.innerHTML = e.name + ":";
						let o = document.createElement("td");
						s.appendChild(o), o.innerHTML = l(e.values.map(((e) => "<span>" + e.display + "</span>"))), Array.from(o.getElementsByTagName("span")).forEach(((a, l) => {
							let s = e.values[l].key;
							s.startsWith("#") && n.push((() => {
								a.style.color = t(s);
							}));
						}));
					}));
				}
				let f = document.createElement("div");
				f.classList.add("source-types"), document.body.appendChild(f), f.innerText = "Source" + (1 === i.length ? "" : "s") + ": " + l(i);
			})(d, r, c, p, m, u, h);
		}));
		let r = null, c = () => {
			let e = a();
			e !== r && (r = e, n.forEach(((e) => {
				e();
			}))), window.requestAnimationFrame(c);
		};
		window.requestAnimationFrame(c);
	};
}));
