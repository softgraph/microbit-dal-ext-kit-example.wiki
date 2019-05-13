# Experimental Note (Controllrig micro:bit device via Web Bluetooth API)

NOTE: This is an experimental note and the contents are not related to neither `microbit-dal-ext-kit` nor `microbit-dal-ext-kit-example`.

## Experiment System Structure

### Browser Side

<table><tr><td align="center">
	Your code written in JavaScript
</td></tr><tr><td align="center">
	Web Bluetooth API
</td></tr><tr><td align="center">
	Chrome 74 (74.0.3729.131)<br>
	(or any browser supporting Web Bluetooth)
</td></tr><tr><td align="center">
	macOS 10.14 (10.14.4)
</td></tr></table>

### Device Side

<table><tr><td align="center">
	Your code written in Blocks/JavaScript using Microsoft Makecode
</td></tr><tr><td align="center">
	micro:bit runtime
</td></tr><tr><td align="center">
	micro:bit device
</td></tr></table>

## Operations

### Device Side

1. Launch Chrome (or any browser) on your PC.
1. Go to [Microsoft Makecode for micro:bit](https://makecode.microbit.org/) site.
1. Create a new empty project.
1. Add extension `bluetooth` from `Advanced` -> `Extensions` if it is not listed. Note that extension `radio` is removed when you add `bluetooth`.
1. Switch editor mode from `Blocks` to `JavaScript` and replace the existing code with the following.

		bluetooth.onBluetoothConnected(function () {
			basic.showIcon(IconNames.Yes)
		})
		bluetooth.onBluetoothDisconnected(function () {
			basic.showIcon(IconNames.No)
		})
		bluetooth.startButtonService()
		basic.showIcon(IconNames.Square)

1. Open Project Settings and change paring method from `JustWorks pairing (default)` to `No Pairing Required`. This setting is required for the experiment.
1. Name the project (e.g., `BLE`) and save it. The `.hex` file (e.g. `microbit-BLE.hex`) for the program is automatically saved to your `Downloads` folder.
1. Connect your micro:bit device to a USB port on your PC and make sure that the usb storage named `MICROBIT` is mounted.
1. Copy the downloaded `.hex` file to the usb storage.

### Browser Side



## References

+ [Web Bluetooth (webbluetoothcg.github.io)](https://webbluetoothcg.github.io/web-bluetooth/)
+ [Web Bluetooth Samples (googlechrome.github.io)](https://googlechrome.github.io/samples/web-bluetooth/)
+ [JavaScript Tutorial (w3schools.com)](https://www.w3schools.com/js/)
