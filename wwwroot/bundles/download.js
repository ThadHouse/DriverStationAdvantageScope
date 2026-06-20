import { t as e } from "./chunk/Preferences.js";
import { r as t } from "./chunk/buildConstants.js";
import { x as n } from "./chunk/util.js";
const a = document.getElementsByClassName("file-list")[0], d = a.children[0], l = document.getElementsByClassName("loading")[0], i = document.getElementsByClassName("alert-text")[0], s = document.getElementsByTagName("progress")[0], o = document.getElementsByClassName("progress-details")[0], r = document.getElementById("exit"), c = document.getElementById("download");
let m = null, h = "", u = null, f = t ? window.location.hostname : "", g = !0, p = null, w = !1, E = [], v = [], L = null, k = !0;
function C(e, t) {
	if (null !== m) {
		let n = {
			name: e,
			data: t
		};
		m.postMessage(n);
	}
}
function y() {
	if (g) return;
	let e = Array.from(d.children).filter(((e) => 0 !== e.childElementCount)).length, t = Math.ceil((a.getBoundingClientRect().height - 5 - 25 * e) / 25);
	t < 0 && (t = 0);
	let n = () => Array.from(d.children).filter(((e) => 0 === e.childElementCount)).length;
	for (; n() > t;) d.removeChild(d.lastElementChild);
	for (; n() < t;) {
		let e = document.createElement("div");
		d.appendChild(e), e.classList.add("file-item");
	}
	a.style.overflow = t > 0 ? "hidden" : "auto";
}
function b() {
	0 === v.length ? alert("Please select a log to download.") : C("save", v);
}
window.addEventListener("message", ((a) => {
	"port" === a.data && (m = a.ports[0], m.onmessage = (a) => {
		(function(a) {
			var r;
			switch (a.name) {
				case "set-platform":
					h = a.data;
					break;
				case "set-preferences":
					u = a.data;
					let c = "";
					u && (t || (f = e(u, h).split(".").map(((e) => e.replace(/^0+/, "") || "0")).join(".")), c = u.remotePath), C("start", {
						address: f,
						path: c
					});
					break;
				case "set-focused":
					Array.from(document.getElementsByTagName("button")).forEach(((e) => {
						a.data ? e.classList.remove("blurred") : e.classList.add("blurred");
					}));
					break;
				case "show-error":
					for (l.hidden = !1, g = !0, p = null, i.hidden = !1, s.hidden = !0, o.hidden = !0; d.firstChild;) d.removeChild(d.firstChild);
					console.warn(a.data);
					let m = "";
					m = "No such file" === a.data ? "Failed to open log folder at <u>" + (null === (r = u) || void 0 === r ? void 0 : r.remotePath) + "</u>" : "Timed out while waiting for handshake" === a.data || "Fetch failed" === a.data ? "Robot not found at <u>" + f + "</u> (check connection)" : a.data.includes("ENOTFOUND") ? "Unknown address <u>" + f + "</u>" : "All configured authentication methods failed" === a.data ? "Failed to authenticate to robot at <u>" + f + "</u>" : "Not connected" === a.data ? "Lost connection to robot" : "Unknown error: " + a.data, w = !0, i.innerHTML = m;
					break;
				case "show-alert":
					i.hidden = !1, s.hidden = !0, o.hidden = !0, p = null, w = !1, i.innerHTML = a.data;
					break;
				case "set-progress":
					if (i.hidden = !0, s.hidden = !1, o.hidden = !1, w = !1, 0 === a.data) s.value = 0, o.innerText = "Preparing";
					else if (1 === a.data) s.value = 1, o.innerText = "Finished";
					else {
						let e = a.data.current, t = a.data.total;
						null === p && (p = (/* @__PURE__ */ new Date()).getTime() / 1e3);
						let d = Math.floor(e / 1e6).toString() + "MB / " + Math.floor(t / 1e6).toString() + "MB";
						if ((/* @__PURE__ */ new Date()).getTime() / 1e3 - p > .5 && e > 1e6) {
							let a = Math.round(e / ((/* @__PURE__ */ new Date()).getTime() / 1e3 - p) / 1e6 * 8), l = Math.floor(((/* @__PURE__ */ new Date()).getTime() / 1e3 - p) / e * (t - e)), i = Math.floor(l / 60);
							l -= 60 * i, d += " (" + a.toString() + "Mb/s, " + i.toString() + "m" + n(l.toString(), 2) + "s)";
						}
						s.value = 0 === t ? 0 : e / t, o.innerText = d;
					}
					break;
				case "set-list":
					for (l.hidden = !0, g = !1, w && (i.hidden = !0, s.hidden = !0, o.hidden = !0); d.firstChild;) d.removeChild(d.firstChild);
					let b = a.data, M = (e) => e.includes("TBD") || (e.startsWith("Log_") || e.startsWith("akit_")) && !e.includes("-");
					b.sort(((e, t) => {
						let n = M(e.name), a = M(t.name);
						return n && !a ? 1 : !n && a ? -1 : -e.name.localeCompare(t.name);
					})), E = b.map(((e) => e.name)), b.forEach(((e, t) => {
						let n = document.createElement("div");
						d.appendChild(n), n.classList.add("file-item"), v.includes(e.name) && n.classList.add("selected"), n.addEventListener("click", ((a) => {
							if (a.shiftKey && null !== L) {
								let e = [Math.min(t, L), Math.max(t, L)];
								for (let t = e[0]; t < e[1] + 1; t++) k && !v.includes(E[t]) && (v.push(E[t]), d.children[t].classList.add("selected")), !k && v.includes(E[t]) && (v.splice(v.indexOf(E[t]), 1), d.children[t].classList.remove("selected"));
							} else v.includes(e.name) ? (v.splice(v.indexOf(e.name), 1), n.classList.remove("selected"), L = t, k = !1) : (v.push(e.name), n.classList.add("selected"), L = t, k = !0);
						}));
						let a = document.createElement("img");
						if (n.appendChild(a), e.isFolder) a.src = "../icons/download/folder-icon.png", a.classList.add("folder");
						else {
							let t = e.name.split("."), n = t[t.length - 1];
							switch ("wpilogxz" === n && (n = "wpilog"), h) {
								case "darwin":
									a.src = "../icons/download/" + n + "-icon-mac.png", a.classList.add("mac");
									break;
								case "linux":
								case "win32":
									a.src = "../icons/download/" + n + "-icon-linuxwin.png";
									break;
								case "lite": a.src = "../icons/" + n + "-icon.png";
							}
						}
						let l = document.createElement("span");
						n.appendChild(l), l.innerText = e.name;
						let i = document.createElement("span");
						n.appendChild(i), i.innerText = " (" + (e.size < 1e5 ? "<0.1" : Math.round(e.size / 1e5) / 10) + " MB)";
					})), y();
					break;
				default: console.warn("Unknown message from main process", a);
			}
		})(a.data);
	});
})), window.addEventListener("resize", y), r.addEventListener("click", (() => {
	C("close");
})), c.addEventListener("click", b), window.addEventListener("keydown", ((e) => {
	"Enter" === e.code ? b() : !t && "a" === e.key && ("darwin" === h ? e.metaKey : e.ctrlKey) && (E.length === v.length ? (v = [], Array.from(d.children).forEach(((e) => {
		e.classList.remove("selected");
	}))) : (v = [...E], Array.from(d.children).forEach(((e, t) => {
		t < E.length && e.classList.add("selected");
	}))));
})), window.addEventListener("load", (() => {
	c.children[0].hidden = t, c.children[1].hidden = !t;
}));
