import { a as e } from "./util.js";
var s;
(function(e) {
	e[e.None = 0] = "None", e[e.Differentiate = 1] = "Differentiate", e[e.Integrate = 2] = "Integrate";
})(s || (s = {}));
var r, n = s;
(function(s) {
	function r(e, r, n) {
		if (!(r in s.ALL_UNITS) || !(n in s.ALL_UNITS)) throw "Invalid unit provided";
		let a;
		return a = "fahrenheit" === r ? (e - 32) / 1.8 : "kelvin" == r ? e - 273.15 : e / s.ALL_UNITS[r].value, "fahrenheit" === n ? 1.8 * a + 32 : "kelvin" === n ? a + 273.15 : a * s.ALL_UNITS[n].value;
	}
	s.UNIT_GROUPS = {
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
	}, s.STRUCT_UNITS = {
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
	}, s.ALL_UNITS = Object.assign({}, ...Object.values(s.UNIT_GROUPS)), s.convert = r, s.convertWithPreset = function(e, s) {
		return null === s.type && 1 === s.factor ? e : void 0 === s.from || void 0 === s.to ? e * s.factor : r(e, s.from, s.to) * s.factor;
	}, s.getSuffixForFilter = function(e, s) {
		switch (s) {
			case n.Differentiate: return e.endsWith("²") ? e.slice(0, -1) + "³" : e.endsWith("ps") || e.endsWith("/s") ? e + "²" : e + "/s";
			case n.Integrate: return e.endsWith("²") ? e.slice(0, -1) : e.endsWith("/s") ? e.slice(0, -2) : e + "·s";
			default: return e;
		}
	}, s.NoopUnitConversion = {
		type: null,
		factor: 1
	}, s.MAX_RECENT_UNITS = 5, s.GROUP_BY_UNIT = (() => {
		let e = {};
		return Object.entries(s.UNIT_GROUPS).forEach(((s) => {
			let [r, n] = s;
			Object.keys(n).forEach(((s) => {
				e[s] = r;
			}));
		})), e;
	})(), s.UNIT_SUFFIXES = (() => {
		let e = {};
		return Object.entries(s.ALL_UNITS).forEach(((s) => {
			let [r, n] = s;
			n.names.forEach(((s) => {
				0 !== s.length && (e[s] = r, e[" " + s] = r, e["_" + s] = r, s.includes(" ") && (e[s.replaceAll(" ", "")] = r, e[s.replaceAll(" ", "_")] = r), s.includes(" per ") && (e[s.replaceAll(" per ", "/")] = r, e[s.replaceAll(" per ", "/").replaceAll(" ", "")] = r, e[s.replaceAll(" per ", "/").replaceAll(" ", "_")] = r));
			}));
		})), e;
	})(), s.getUnitForField = function(r) {
		let n = r.toLowerCase(), a = Object.keys(s.UNIT_SUFFIXES).filter(((s) => !s.includes("/") && r.length > s.length && n.endsWith(s.toLowerCase()) && !n.endsWith("/" + s.toLowerCase()) && (s.startsWith("_") || s.startsWith(" ") || e(r, r.length - s.length))));
		if (0 === a.length) return null;
		let i = a.reduce(((e, s) => Math.max(e, s.length)), 0), t = a.filter(((e) => e.length === i));
		if (1 === t.length) return s.UNIT_SUFFIXES[t[0]];
		let o = t[0], c = 0;
		for (let e = 0; e < t.length; e++) {
			let s = 0;
			for (let n = 0; n < t[e].length; n++) r[r.length - t[e].length + n] === t[e][n] && s++;
			s > c && (o = t[e], c = s);
		}
		return s.UNIT_SUFFIXES[o];
	};
})(r || (r = {}));
export { n, r as t };
