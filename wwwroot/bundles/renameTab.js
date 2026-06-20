window.addEventListener("message", ((e) => {
	const t = document.getElementById("name"), d = document.getElementById("exit"), n = document.getElementById("confirm");
	if ("port" === e.data) {
		let a = e.ports[0];
		a.onmessage = (e) => {
			if ("object" == typeof e.data && "isFocused" in e.data) return void Array.from(document.getElementsByTagName("button")).forEach(((t) => {
				e.data.isFocused ? t.classList.remove("blurred") : t.classList.add("blurred");
			}));
			let s = e.data;
			function o() {
				a.postMessage(t.value);
			}
			t.value = s, t.select(), d.addEventListener("click", (() => {
				a.postMessage(s);
			})), n.addEventListener("click", o), window.addEventListener("keydown", ((e) => {
				"Enter" === e.code && o();
			}));
		};
	}
}));
