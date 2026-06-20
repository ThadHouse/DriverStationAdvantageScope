import { r as e } from "./chunk/buildConstants.js";
const t = Array.from(document.getElementsByTagName("input")), a = document.getElementsByTagName("button")[0];
window.addEventListener("message", ((e) => {
	if ("port" === e.data) {
		let n = e.ports[0];
		t.forEach(((e) => {
			e.addEventListener("change", (() => {
				a.disabled = !t.every(((e) => e.checked));
			}));
		})), a.addEventListener("click", (() => {
			n.postMessage(null);
		})), n.onmessage = (e) => {
			let t = e.data;
			Array.from(document.getElementsByClassName("beta-only")).forEach(((e) => {
				e.hidden = t;
			})), Array.from(document.getElementsByClassName("alpha-only")).forEach(((e) => {
				e.hidden = !t;
			}));
		};
	}
})), window.addEventListener("load", (() => {
	Array.from(document.getElementsByClassName("desktop-only")).forEach(((t) => {
		t.hidden = e;
	})), Array.from(document.getElementsByClassName("lite-only")).forEach(((t) => {
		t.hidden = !e;
	}));
}));
