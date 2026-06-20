import { c as e } from "./chunk/util.js";
const t = document.getElementById("min"), n = document.getElementById("max"), a = document.getElementById("exit"), d = document.getElementById("confirm");
window.addEventListener("message", ((s) => {
	if ("port" === s.data) {
		let o = s.ports[0];
		o.onmessage = (s) => {
			if ("object" == typeof s.data && "isFocused" in s.data) return void Array.from(document.getElementsByTagName("button")).forEach(((e) => {
				s.data.isFocused ? e.classList.remove("blurred") : e.classList.add("blurred");
			}));
			let m = s.data;
			function r() {
				let e = Number(t.value), a = Number(n.value);
				e >= a ? alert("Maximum must be greater than minimum.") : o.postMessage([e, a]);
			}
			t.value = e(m[0]).toString(), n.value = e(m[1]).toString(), n.select(), a.addEventListener("click", (() => {
				o.postMessage(m);
			})), d.addEventListener("click", r), window.addEventListener("keydown", ((e) => {
				"Enter" === e.code && r();
			}));
		};
	}
}));
