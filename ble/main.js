
// ------------------------------------------------------------

/*
	micro:bit Bluetooth Profile
	References:
		- micro:bit Bluetooth Profile
			https://lancaster-university.github.io/microbit-docs/ble/profile/
		- micro:bit Bluetooth profile specification
			https://lancaster-university.github.io/microbit-docs/resources/bluetooth/bluetooth_profile.html
*/

// ------------------------------------------------------------

/*
	Device Information
	UUID:
		0000180A00001000800000805F9B34FB
	Abstract:
		The Device Information Service exposes manufacturer and/or vendor information about a device.
	Summary:
		This service exposes manufacturer information about a device.
		The Device Information Service is instantiated as a Primary Service.
		Only one instance of the Device Information Service is exposed on a device.
*/

const kDeviceInformation = '0000180A-0000-1000-8000-00805F9B34FB';

/*
	Firmware Revision String
	UUID:
		00002A2600001000800000805F9B34FB
	Summary:
		The value of this characteristic is a UTF-8 string representing the firmware revision for the firmware within the device.
	[Fields]
		1. Firmware Revision : utf8s
*/

const kFirmwareRevisionString = '00002A26-0000-1000-8000-00805F9B34FB';

// ------------------------------------------------------------

/*
	Button Service
	UUID:
		E95D9882251D470AA062FA1922DFA9A8
	Summary:
		Exposes the two Micro Bit buttons and allows 'commands' associated with button state changes to be associated with button states and notified to a connected client.
*/

const kButtonService = 'e95d9882-251d-470a-a062-fa1922dfa9a8';

/*
	Button A State
	UUID:
		E95DDA90251D470AA062FA1922DFA9A8
	Summary:
		State of Button A may be read on demand by a connected client or the client may subscribe to notifications of state change.
		3 button states are defined and represented by a simple numeric enumeration:  0 = not pressed, 1 = pressed, 2 = long press.
	[Fields]
		1. Button_State_Value : uint8
*/

const kButtonAState = 'e95dda90-251d-470a-a062-fa1922dfa9a8';

/*
	Button B State
	UUID:
		E95DDA91251D470AA062FA1922DFA9A8
	Summary:
		State of Button B may be read on demand by a connected client or the client may subscribe to notifications of state change.
		3 button states are defined and represented by a simple numeric enumeration:  0 = not pressed, 1 = pressed, 2 = long press.
	[Fields]
		1. Button_State_Value : uint8
*/

const kButtonBState = 'e95dda91-251d-470a-a062-fa1922dfa9a8';

// ------------------------------------------------------------

/* information division on the form */
const kIdStatusText = 'id_input_text_status';

/* controller division on the form */
const kIdConnectButton = 'id_button_connect';
const kIdDisconnectButton = 'id_button_disconnect';

var gServer = null;

window.onload = onWindowLoad;

function onWindowLoad() {
	document.getElementById(kIdConnectButton).addEventListener(
		'click', onConnectButtonClick, false);
	document.getElementById(kIdDisconnectButton).addEventListener(
		'click', onDisconnectButtonClick, false);
};

function onConnectButtonClick() {
	navigator.bluetooth.requestDevice({
		// acceptAllDevices: true
		filters: [{
			namePrefix: 'BBC micro:bit'	// e.g., 'BBC micro:bit [vagip]'
		}],
		optionalServices: [
			kButtonService
		]
	}).then(device => {
		gServer = device;
		return device.gatt.connect();
	}).then(server => {
		return Promise.all([
			server.getPrimaryService(kButtonService)
		]);
	}).then(services => {
		return Promise.all([
			services[0].getCharacteristic(kButtonAState),
			services[0].getCharacteristic(kButtonBState)
		]);
	}).then(characteristics => {
		characteristics[0].startNotifications().then(_ => {
			characteristics[0].addEventListener(
				'characteristicvaluechanged', handleButtonAStateChanged);
		});
		characteristics[1].startNotifications().then(_ => {
			characteristics[1].addEventListener(
				'characteristicvaluechanged', handleButtonBStateChanged);
		});
		let statusText = document.getElementById(kIdStatusText);
		statusText.value = 'Connected';
	}).catch(error => {
		alert('Connection Failed');
	});
}

function onDisconnectButtonClick() {
	let statusText = document.getElementById(kIdStatusText);
	statusText.value = '';
	if(!gServer || !gServer.gatt.connected) {
		return;
	}
	gServer.gatt.disconnect();
	statusText.value = 'Disconnected';
}

function handleButtonAStateChanged(event) {
	let statusText = document.getElementById(kIdStatusText);
	let buttonState = event.target.value.getUint8(0);
	statusText.value = 'Button A State ' + buttonState.toString();
}

function handleButtonBStateChanged(event) {
	let statusText = document.getElementById(kIdStatusText);
	let buttonState = event.target.value.getUint8(0);
	statusText.value = 'Button B State ' + buttonState.toString();
}
