function t(t, e, a) {
	return (e = function(t) {
		var e = function(t, e) {
			if ("object" != typeof t || !t) return t;
			var a = t[Symbol.toPrimitive];
			if (void 0 !== a) {
				var r = a.call(t, e || "default");
				if ("object" != typeof r) return r;
				throw new TypeError("@@toPrimitive must return a primitive value.");
			}
			return ("string" === e ? String : Number)(t);
		}(t, "string");
		return "symbol" == typeof e ? e : e + "";
	}(e)) in t ? Object.defineProperty(t, e, {
		value: a,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : t[e] = a, t;
}
import { D as e, _ as a, i as r, n as i, r as n, v as o, y as l } from "./chunk/WPILOGShared.js";
import { t as d } from "./chunk/LoggableType.js";
var h = class {
	constructor(e, a, r) {
		t(this, "entry", void 0), t(this, "timestamp", void 0), t(this, "data", void 0), t(this, "dataView", void 0), this.entry = e, this.timestamp = a, this.data = r, this.dataView = new DataView(r.buffer.slice(r.byteOffset, r.byteOffset + r.byteLength));
	}
	getEntry() {
		return this.entry;
	}
	getTimestamp() {
		return this.timestamp;
	}
	isControl() {
		return 0 === this.entry;
	}
	getControlType() {
		return this.data[0];
	}
	isStart() {
		return this.isControl() && this.data.length >= 17 && 0 === this.getControlType();
	}
	isFinish() {
		return this.isControl() && 5 === this.data.length && 1 === this.getControlType();
	}
	isSetMetadata() {
		return this.isControl() && this.data.length >= 9 && 2 === this.getControlType();
	}
	getStartData() {
		if (!this.isStart()) throw "Not a start control record";
		let t, e = this.dataView.getUint32(1, !0);
		t = this.readInnerString(5);
		let a = t.string;
		return t = this.readInnerString(t.position), {
			entry: e,
			name: a,
			type: t.string,
			metadata: this.readInnerString(t.position).string
		};
	}
	getFinishEntry() {
		if (!this.isFinish()) throw "Not a finish control record";
		return this.dataView.getUint32(1, !0);
	}
	getSetMetadataData() {
		if (!this.isSetMetadata()) throw "Not a set metadata control record";
		return {
			entry: this.dataView.getUint32(1, !0),
			metadata: this.readInnerString(5).string
		};
	}
	getRaw() {
		return new Uint8Array(this.data.buffer.slice(this.data.byteOffset, this.data.byteOffset + this.data.byteLength));
	}
	getBoolean() {
		if (1 !== this.data.length) throw "Not a boolean";
		return 0 !== this.data[0];
	}
	getInteger() {
		if (8 !== this.data.length) throw "Not an integer";
		return Number(this.dataView.getBigInt64(0, !0));
	}
	getFloat() {
		if (4 !== this.data.length) throw "Not a float";
		return this.dataView.getFloat32(0, !0);
	}
	getDouble() {
		if (8 !== this.data.length) throw "Not a double";
		return this.dataView.getFloat64(0, !0);
	}
	getString() {
		return i.decode(this.data);
	}
	getBooleanArray() {
		let t = [];
		return this.data.forEach(((e) => {
			t.push(0 !== e);
		})), t;
	}
	getIntegerArray() {
		if (this.data.length % 8 != 0) throw "Not an integer array";
		let t = [];
		for (let e = 0; e < this.data.length; e += 8) t.push(Number(this.dataView.getBigInt64(e, !0)));
		return t;
	}
	getFloatArray() {
		if (this.data.length % 4 != 0) throw "Not a float array";
		let t = [];
		for (let e = 0; e < this.data.length; e += 4) t.push(this.dataView.getFloat32(e, !0));
		return t;
	}
	getDoubleArray() {
		if (this.data.length % 8 != 0) throw "Not a double array";
		let t = [];
		for (let e = 0; e < this.data.length; e += 8) t.push(this.dataView.getFloat64(e, !0));
		return t;
	}
	getStringArray() {
		let t = this.dataView.getUint32(0, !0);
		if (t > (this.data.length - 4) / 4) throw "Not a string array";
		let e = [], a = 4;
		for (let r = 0; r < t; r++) {
			let t = this.readInnerString(a);
			e.push(t.string), a = t.position;
		}
		return e;
	}
	readInnerString(t) {
		let e = t + 4 + this.dataView.getUint32(t, !0);
		if (e > this.data.length) throw "Invalid string size";
		return {
			string: i.decode(this.data.subarray(t + 4, e)),
			position: e
		};
	}
}, g = class {
	constructor(e) {
		t(this, "data", void 0), t(this, "dataView", void 0), this.data = e, this.dataView = new DataView(e.buffer);
	}
	isValid() {
		return this.data.length >= 12 && "WPILOG" === i.decode(this.data.subarray(0, 6)) && 256 === this.getVersion();
	}
	getVersion() {
		return this.data.length < 12 ? 0 : this.dataView.getUint16(6, !0);
	}
	getExtraHeader() {
		if (this.data.length < 12) return "";
		let t = this.dataView.getUint32(8, !0);
		return i.decode(this.data.subarray(12, 12 + t));
	}
	readVariableInteger(t, e) {
		let a = BigInt(0);
		for (let r = 0; r < Math.min(8, e); r++) {
			let e = this.data[t + r];
			7 === r && (128 & e && (a -= BigInt(1) << BigInt(63)), e &= -129), a |= BigInt(e) << BigInt(8 * r);
		}
		return Number(a);
	}
	forEach(t) {
		if (!this.isValid()) throw "Log is not valid";
		let e = 12 + this.dataView.getUint32(8, !0);
		for (;;) {
			let [a, r] = this.getRecordAtPosition(e);
			if (null === a) return;
			e += r, t(a, e);
		}
	}
	getRecordAtPosition(t) {
		if (this.data.length < t + 4) return [null, 0];
		let e = 1 + (3 & this.data[t]), a = 1 + (this.data[t] >> 2 & 3), r = 1 + (this.data[t] >> 4 & 7), i = 1 + e + a + r;
		if (this.data.length < t + i) return [null, 0];
		let n = this.readVariableInteger(t + 1, e), s = this.readVariableInteger(t + 1 + e, a), o = this.readVariableInteger(t + 1 + e + a, r);
		return this.data.length < t + i + s || n < 0 || s < 0 ? [null, 0] : [new h(n, o, this.data.subarray(t + i, t + i + s)), i + s];
	}
};
let u = null;
const c = new r(!1), f = {}, p = {}, y = {}, b = {};
function m(t) {
	self.postMessage(t);
}
function w(t) {
	let e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
	if (!(t in p) && (t.startsWith("/") && (t = t.slice(1)), !(t in p))) return void console.warn("Unavailable key requested for parsing:", t);
	if (t in b) {
		const e = p[t];
		b[t].forEach(((r) => {
			const [i, s] = u.getRecordAtPosition(r);
			if (null === i) return;
			let d = i.getTimestamp() / 1e6;
			try {
				switch (e) {
					case "boolean":
						c.putBoolean(t, d, i.getBoolean());
						break;
					case "int":
					case "int64":
						c.putNumber(t, d, i.getInteger());
						break;
					case "float":
						c.putNumber(t, d, i.getFloat());
						break;
					case "double":
						c.putNumber(t, d, i.getDouble());
						break;
					case "string":
						c.putString(t, d, i.getString());
						break;
					case "boolean[]":
						c.putBooleanArray(t, d, i.getBooleanArray());
						break;
					case "int[]":
					case "int64[]":
						c.putNumberArray(t, d, i.getIntegerArray());
						break;
					case "float[]":
						c.putNumberArray(t, d, i.getFloatArray());
						break;
					case "double[]":
						c.putNumberArray(t, d, i.getDoubleArray());
						break;
					case "string[]":
						c.putStringArray(t, d, i.getStringArray());
						break;
					case "json":
						c.putJSON(t, d, i.getString());
						break;
					case "msgpack":
						c.putMsgpack(t, d, i.getRaw());
						break;
					default: if (e.startsWith("struct:")) {
						let a = e.split(l)[1];
						a.endsWith("[]") ? c.putStruct(t, d, i.getRaw(), a.slice(0, -2), !0) : c.putStruct(t, d, i.getRaw(), a, !1);
					} else if (e.startsWith("photonstruct:")) {
						let r = e.split(a)[1];
						c.putPhotonStruct(t, d, i.getRaw(), r);
					} else if (e.startsWith("proto:")) {
						let a = e.split(o)[1];
						c.putProto(t, d, i.getRaw(), a);
					} else if (c.putRaw(t, d, i.getRaw()), n.has(e)) {
						try {
							n.get(e)(c, t, d, i.getRaw());
						} catch (t) {
							console.error("Failed to decode custom schema \"" + e + "\"");
						}
						c.setGeneratedParent(t);
					}
				}
			} catch (t) {
				console.error("Failed to decode WPILOG record:", t);
			}
		})), delete b[t];
	}
	let r = [], i = !1;
	if (c.getChangedFields().forEach(((e) => {
		let a = c.getField(e).toSerialized();
		e === t && (i = !0), r.push({
			key: e,
			data: a,
			generatedParent: c.isGeneratedParent(e)
		});
	})), !i) {
		let e = c.getField(t);
		null !== e && r.push({
			key: t,
			data: e.toSerialized(),
			generatedParent: c.isGeneratedParent(t)
		});
	}
	e || m({
		type: "fields",
		fields: r
	});
}
self.onmessage = async (t) => {
	let r = t.data;
	switch (r.type) {
		case "start":
			await async function(t) {
				let r = 0, i = /* @__PURE__ */ new Set();
				u = new g(t);
				try {
					await async function(t, e, a) {
						const { default: r } = await import("./wpilogIndexer.js"), Module = await r(), i = Module._malloc(t.length);
						Module.HEAPU8.set(t, i);
						const n = Module._run(i, t.length);
						e(Module.HEAPF64[n / 8], Module.HEAPF64[n / 8 + 1]);
						const s = Module.HEAPU32[n / 4 + 4];
						for (let t = 0; t < s; t++) a(Module.HEAPU32[n / 4 + 5 + 2 * t], Module.HEAPU32[n / 4 + 5 + 2 * t + 1]);
					}(t, ((t, e) => {
						c.updateRangeWithTimestamp(t), c.updateRangeWithTimestamp(e);
					}), ((e, n) => {
						if (0 === e) {
							var s;
							let t = null === (s = u) || void 0 === s ? void 0 : s.getRecordAtPosition(n)[0];
							if (null != t) {
								if (t.isStart()) {
									const e = t.getStartData();
									switch (e.name in b && p[e.name] === e.type || (b[e.name] = []), f[e.entry] = e.name, p[e.name] = e.type, y[e.entry] = t.getTimestamp(), e.type) {
										case "boolean":
											c.createBlankField(e.name, d.Boolean);
											break;
										case "int":
										case "int64":
										case "float":
										case "double":
											c.createBlankField(e.name, d.Number);
											break;
										case "string":
										case "json":
											c.createBlankField(e.name, d.String);
											break;
										case "boolean[]":
											c.createBlankField(e.name, d.BooleanArray);
											break;
										case "int[]":
										case "int64[]":
										case "float[]":
										case "double[]":
											c.createBlankField(e.name, d.NumberArray);
											break;
										case "string[]":
											c.createBlankField(e.name, d.StringArray);
											break;
										default: if (c.createBlankField(e.name, d.Raw), e.type.startsWith("struct:")) {
											let t = e.type.split(l)[1];
											c.setStructuredType(e.name, t);
										} else if (e.type.startsWith("photonstruct:")) {
											let t = e.type.split(a)[1];
											c.setStructuredType(e.name, t);
										} else if (e.type.startsWith("proto:")) {
											let t = e.type.split(o)[1];
											c.setStructuredType(e.name, t);
										}
									}
									c.setWpilibType(e.name, e.type), c.setMetadataString(e.name, e.metadata);
								} else if (t.isFinish()) {
									let e = t.getFinishEntry();
									t.getTimestamp() - y[e] < 1e6 && (i.add(f[e]), c.deleteField(f[e]), delete f[e], delete y[e]);
								} else if (t.isSetMetadata()) {
									let e = t.getSetMetadataData();
									e.entry in f && c.setMetadataString(f[e.entry], e.metadata);
								}
							}
						} else if (e in f) {
							let t = f[e];
							t in b && b[t].push(n);
						}
						let h = n / t.byteLength;
						h - r > .01 && (r = h, m({
							type: "progress",
							value: h
						}));
					}));
				} catch (t) {
					console.error(t), m({ type: "failed" });
					return;
				}
				i.size > 0 && console.warn("Ignoring short-lived WPILOG entries:", [...i].toSorted());
				let n = e(c);
				void 0 !== n && w(n, !0);
				c.getChangedFields(), m({
					type: "initial",
					log: c.toSerialized(),
					isPartial: !0
				});
			}(r.data[0]);
			break;
		case "parseField": w(r.key);
	}
};
