Object.assign({}, {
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
}, { liveSubscribeMode: "logging" });
function e(e, t) {
	return "usb" === e.systemcoreStaticAddress ? "win32" === t ? "172.26.0.1" : "172.27.0.1" : "wifi" === e.systemcoreStaticAddress ? "172.30.0.1" : e.robotAddress;
}
export { e as t };
