function t(t, r, n) {
	return (r = function(t) {
		var r = function(t, r) {
			if ("object" != typeof t || !t) return t;
			var n = t[Symbol.toPrimitive];
			if (void 0 !== n) {
				var e = n.call(t, r || "default");
				if ("object" != typeof e) return e;
				throw new TypeError("@@toPrimitive must return a primitive value.");
			}
			return ("string" === r ? String : Number)(t);
		}(t, "string");
		return "symbol" == typeof r ? r : r + "";
	}(r)) in t ? Object.defineProperty(t, r, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : t[r] = n, t;
}
function r(t, r) {
	return t.length === r.length && t.every(((t, n) => t === r[n]));
}
function n(t, r) {
	return t.size === r.size && Array.from(t).every(((t) => r.has(t)));
}
function e(t, r) {
	return !!Array.isArray(t) && t.every(((t) => typeof t === r));
}
function a(t) {
	return JSON.parse(JSON.stringify(t));
}
function u(t) {
	return t.replace(/[\u00A0-\u9999<>\&]/g, ((t) => "&#" + t.charCodeAt(0) + ";"));
}
function o(t) {
	return Array.from({ length: t }, ((t, r) => r));
}
function i(t, r) {
	let n = t.charAt(r);
	return n === n.toUpperCase();
}
function s(t) {
	let r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .6;
	return r - r / (.1 * t + 1);
}
function h(t, r) {
	let n = t.slice(1).match(/.{1,2}/g), e = [
		0,
		0,
		0
	];
	return null !== n && (e = [
		parseInt(n[0], 16),
		parseInt(n[1], 16),
		parseInt(n[2], 16)
	]), "rgb(" + e.map(((t) => ((t += r) < 0 && (t = 0), t > 255 && (t = 255), t))).toString() + ")";
}
function f(t, r) {
	for (; t.length < r;) t = "0" + t;
	return t;
}
function l(t) {
	let r = Math.round(1e6 * t) / 1e6;
	return -0 === r && (r = 0), r;
}
function c(t) {
	let r = Math.floor(t), n = Math.floor(1e3 * (t - r));
	return r.toString() + "." + n.toString().padStart(3, "0");
}
function y(t, r, n) {
	return (t - r[0]) / (r[1] - r[0]) * (n[1] - n[0]) + n[0];
}
function x(t, r, n) {
	return b((t - r[0]) / (r[1] - r[0]), 0, 1) * (n[1] - n[0]) + n[0];
}
var M = class {
	constructor(r, n) {
		t(this, "a", void 0), t(this, "b", void 0), this.a = (n[1] - n[0]) / (r[1] - r[0]), this.b = n[0] - this.a * r[0];
	}
	calculate(t) {
		return t * this.a + this.b;
	}
};
function b(t, r, n) {
	return Math.min(Math.max(t, r), n);
}
function m(t, r, n) {
	let e = Math.hypot(n[0], n[1]), a = Math.atan2(n[1], n[0]) + r;
	return [t[0] + Math.cos(a) * e, t[1] - Math.sin(a) * e];
}
function p(t) {
	let r = (t + Math.PI) % (2 * Math.PI);
	return r > 0 ? r - Math.PI : r + Math.PI;
}
function g() {
	let t = "";
	for (let r = 0; r < 32; r++) t += "abcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.floor(36 * Math.random()));
	return t;
}
function v(t, r, n) {
	let e = r / n, a = (t[1] - t[0]) / e, u = 10 ** Math.floor(Math.log10(a));
	return u * [
		0,
		1,
		2,
		2,
		5,
		5,
		5,
		5,
		5,
		10,
		10
	][Math.round(a / u)];
}
function d(t, r) {
	const n = (t, r) => r.y - t.y + 1;
	let e = {
		x: t,
		y: r
	}, a = Math.max(Math.abs(e.x), Math.abs(e.y)), u = 0, o = ((t) => {
		let r = Math.max(Math.abs(t.x), Math.abs(t.y));
		return (2 * r - 1) * (2 * r - 1);
	})(e), i = ((t) => {
		let r = Math.max(Math.abs(t.x), Math.abs(t.y));
		return {
			x: r,
			y: -(r - 1)
		};
	})(e);
	if (e.x === a && e.y >= i.y) return u = n(i, e), u + o;
	if (e.y === a) {
		let t = {
			x: a,
			y: a
		};
		return u = n(i, t) + (t.x - e.x), u + o;
	}
	if (e.x === -a) {
		let t = {
			x: a,
			y: a
		}, r = {
			x: -a,
			y: a
		};
		return u = n(i, t) + (t.x - r.x) + (r.y - e.y), u + o;
	}
	{
		let t = {
			x: a,
			y: a
		}, r = {
			x: -a,
			y: a
		};
		return u = n(i, t) + (t.x - r.x) + (r.y - e.y) + (e.x - {
			x: -a,
			y: -a
		}.x), o + u;
	}
}
export { n as _, i as a, p as b, l as c, d, u as f, x as g, y as h, s as i, g as l, a as m, r as n, e as o, o as p, v as r, b as s, M as t, c as u, h as v, f as x, m as y };
