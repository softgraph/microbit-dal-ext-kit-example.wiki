
// ------------------------------------------------------------
//	Interface to the html
// ------------------------------------------------------------

//	<input type="text">
const kIdConnectionStatusText = 'id_input_text_connection_status';
const kIdButtonStatusText = 'id_input_text_button_status';

//	<textarea>
const kIdDeviceInformationText = 'id_textarea_device_information';

//	<button>
const kIdConnectButton = 'id_button_connect';
const kIdDisconnectButton = 'id_button_disconnect';

// ------------------------------------------------------------
//	Interface to micro:bit Bluetooth Profile
// ------------------------------------------------------------

/*
	See also:
	- micro:bit Bluetooth Profile
		https://lancaster-university.github.io/microbit-docs/ble/profile/
	- micro:bit Bluetooth profile specification
		https://lancaster-university.github.io/microbit-docs/resources/bluetooth/bluetooth_profile.html
*/

// ------------------------------------------------------------
//	Device Information
// ------------------------------------------------------------

/*
	Device Information
	- UUID:
		0000180A00001000800000805F9B34FB
	- Abstract:
		The Device Information Service exposes manufacturer and/or vendor information about a device.
	- Summary:
		This service exposes manufacturer information about a device.
		The Device Information Service is instantiated as a Primary Service.
		Only one instance of the Device Information Service is exposed on a device.
*/

const kDeviceInformation = '0000180a-0000-1000-8000-00805f9b34fb';

/*
	Model Number String
	- UUID:
		00002A2400001000800000805F9B34FB
	- Abstract:
		The value of this characteristic is a UTF-8 string representing the model number assigned by the device vendor. 
	- Fields:
		1. Model Number : utf8s
*/

const kModelNumberString = '00002a24-0000-1000-8000-00805f9b34fb';

/*
	Serial Number String
	- UUID:
		00002A2500001000800000805F9B34FB
	- Abstract:
		The value of this characteristic is a variable-length UTF-8 string representing the serial number for a particular instance of the device.
	- Fields:
		1. Serial Number : utf8s
*/

const kSerialNumberString = '00002a25-0000-1000-8000-00805f9b34fb';

/*
	Firmware Revision String
	- UUID:
		00002A2600001000800000805F9B34FB
	- Summary:
		The value of this characteristic is a UTF-8 string representing the firmware revision for the firmware within the device.
	- Fields:
		1. Firmware Revision : utf8s
*/

const kFirmwareRevisionString = '00002a26-0000-1000-8000-00805f9b34fb';

// ------------------------------------------------------------
//	Button Service
// ------------------------------------------------------------

/*
	Button Service
	- UUID:
		E95D9882251D470AA062FA1922DFA9A8
	- Summary:
		Exposes the two Micro Bit buttons and allows 'commands' associated with button state changes to be associated with button states and notified to a connected client.
*/

const kButtonService = 'e95d9882-251d-470a-a062-fa1922dfa9a8';

/*
	Button A State
	- UUID:
		E95DDA90251D470AA062FA1922DFA9A8
	- Summary:
		State of Button A may be read on demand by a connected client or the client may subscribe to notifications of state change.
		3 button states are defined and represented by a simple numeric enumeration:  0 = not pressed, 1 = pressed, 2 = long press.
	- Fields:
		1. Button_State_Value : uint8
*/

const kButtonAState = 'e95dda90-251d-470a-a062-fa1922dfa9a8';

/*
	Button B State
	- UUID:
		E95DDA91251D470AA062FA1922DFA9A8
	- Summary:
		State of Button B may be read on demand by a connected client or the client may subscribe to notifications of state change.
		3 button states are defined and represented by a simple numeric enumeration:  0 = not pressed, 1 = pressed, 2 = long press.
	Fields:
		1. Button_State_Value : uint8
*/

const kButtonBState = 'e95dda91-251d-470a-a062-fa1922dfa9a8';

// ------------------------------------------------------------

var gDevice = null;

window.onload = onWindowLoad;

function onWindowLoad() {
	window.onbeforeunload = onWindowBeforeUnload;
	document.getElementById(kIdConnectButton).addEventListener(
		'click', onConnectButtonClick, false);
	document.getElementById(kIdDisconnectButton).addEventListener(
		'click', onDisconnectButtonClick, false);
};

function onWindowBeforeUnload() {
	if(gDevice && gDevice.gatt.connected) {
		gDevice.gatt.disconnect();
	}
}

function onConnectButtonClick() {
	navigator.bluetooth.requestDevice({
		filters: [{
			namePrefix: 'BBC micro:bit'	// e.g., 'BBC micro:bit [vagip]'
		}],
		optionalServices: [
			kDeviceInformation,
			kButtonService
		]
	}).then(device => {
		// device: Promise to BluetoothDevice
		gDevice = device;
		return device.gatt.connect();
	}).then(server => {
		// server: Promise to BluetoothRemoteGATTServer
		return Promise.all([
			server.getPrimaryService(kDeviceInformation),
			server.getPrimaryService(kButtonService)
		]);
	}).then(services => {
		// services: Promise to [BluetoothGATTService]
		return Promise.all([
			services[0].getCharacteristic(kModelNumberString),
			//	services[0].getCharacteristic(kSerialNumberString),
			/*
				Note that this call is failed with the following error.
				- SecurityError: getCharacteristic(s) called with blocklisted UUID. https://goo.gl/4NeimX
			*/
			services[0].getCharacteristic(kFirmwareRevisionString),
			services[1].getCharacteristic(kButtonAState),
			services[1].getCharacteristic(kButtonBState)
		]);
	}).then(characteristics => {
		// characteristics: Promise to [BluetoothGATTCharacteristic]
		const decoder = new TextDecoder('utf-8');
		var i = 0;
		characteristics[i++].readValue().then(data => {
			// data: Promise to DataView
			let deviceInfoText = document.getElementById(kIdDeviceInformationText);
			deviceInfoText.value = "Model Number: " + decoder.decode(data) + "\n";
		});
		/*
		characteristics[i++].readValue().then(data => {
			// data: Promise to DataView
			let deviceInfoText = document.getElementById(kIdDeviceInformationText);
			deviceInfoText.value += "Serial Number: " + decoder.decode(data) + "\n";
		});
		*/
		characteristics[i++].readValue().then(data => {
			// data: Promise to DataView
			let deviceInfoText = document.getElementById(kIdDeviceInformationText);
			deviceInfoText.value += "Firmware Revision: " + decoder.decode(data) + "\n";
		});
		characteristics[i++].startNotifications().then(characteristic => {
			// characteristic: Promise to BluetoothRemoteGATTCharacteristic
			characteristic.addEventListener(
				'characteristicvaluechanged', handleButtonAStateChanged);
		});
		characteristics[i++].startNotifications().then(characteristic => {
			// characteristic: Promise to BluetoothRemoteGATTCharacteristic
			characteristic.addEventListener(
				'characteristicvaluechanged', handleButtonBStateChanged);
		});
		let statusText = document.getElementById(kIdConnectionStatusText);
		statusText.value = 'Connected';
	}).catch(reason => {
		alert(reason);
	});
}

function onDisconnectButtonClick() {
	let statusText = document.getElementById(kIdConnectionStatusText);
	if(gDevice && gDevice.gatt.connected) {
		gDevice.gatt.disconnect();
		if(gDevice.gatt.connected) {
			statusText.value = 'Disconnection Failed';
		}
		else {
			statusText.value = 'Disconnected';
		}
	}
	else {
		statusText.value = 'Not Connected';
	}
}

function handleButtonAStateChanged(event) {
	let statusText = document.getElementById(kIdButtonStatusText);
	let buttonState = event.target.value.getUint8(0);
	if(buttonState == 1) {
		statusText.value = 'Button A Pressed';
	}
	else if(buttonState == 2) {
		statusText.value = 'Button A Long Pressed';
	}
	else {
		statusText.value = '';
	}
}

function handleButtonBStateChanged(event) {
	let statusText = document.getElementById(kIdButtonStatusText);
	let buttonState = event.target.value.getUint8(0);
	if(buttonState == 1) {
		statusText.value = 'Button B Pressed';
	}
	else if(buttonState == 2) {
		statusText.value = 'Button B Long Pressed';
	}
	else {
		statusText.value = '';
	}
}
