# 実験ノート (micro:bit デバイスを Web Bluetooth API 経由で制御する)

## 注意

+ このノートは Web Bluetooth API を使った実験の結果です。以下の内容は `microbit-dal-ext-kit` や `microbit-dal-ext-kit-example` とは関連していません。
+ Web Bluetooth API のサポートは Chrome (>= 56) または Opera (>= 43) に限定されているかもしれません。
+ 以下の内容は macOS 10.14 上で Chrome 74 および Bluetooth Explorer for Xcode 10.2 を使って検証しました。

## 実験システム構成

### Device 側

<table>
<tr>
<td align="center">
	Microsoft Makecode を使って<br>
	Blocks/JavaScript で書かれたコード<br>
	</td>
	</tr>
<tr>
<td align="center">
	micro:bit runtime
	</td>
	</tr>
<tr>
<td align="center">
	micro:bit device
	</td>
	</tr>
	</table>

### Browser 側

<table>
<tr>
<td align="center">
	JavaScript で書かれたコード
	</td>
	</tr>
<tr>
<td align="center">
	Web Bluetooth API
	</td>
	</tr>
<tr>
<td align="center">
	Chrome (>= 56) or <br>
	Opera (>= 43)
	</td>
	</tr>
	</table>

## 準備

### Device 側

1. Launch Chrome (or any browser) on your PC.
1. Go to [Microsoft Makecode for micro:bit](https://makecode.microbit.org/) site.
1. Create a new empty project.
1. Add extension `Bluetooth` from `Advanced` -> `Extensions` if it is not listed. Note that extension `Radio` will be removed if you add `Bluetooth`.
1. Switch editor mode from `Blocks` to `JavaScript` and replace the existing code with the following.

		bluetooth.onBluetoothConnected(function () {
			basic.showIcon(IconNames.Yes)
		})
		bluetooth.onBluetoothDisconnected(function () {
			basic.showIcon(IconNames.Square)
		})
		bluetooth.startButtonService()
		basic.showIcon(IconNames.Square)

1. Open Project Settings and change paring method from `JustWorks pairing (default)` to `No Pairing Required`. This setting is required for this experiment.
1. Name the project (e.g., `BLE`) and save it. The `.hex` file (e.g. `microbit-BLE.hex`) for the program is automatically saved to your `Downloads` folder.
1. Connect your micro:bit device to a USB port on your PC and make sure that the usb storage named `MICROBIT` is mounted.
1. Copy the downloaded `.hex` file to the usb storage.
1. The device shows a square icon if it's ready for a Bluetooth connection.

### Browser 側

1. Download the following three files.
	+ Save [index.html](ble/index.html) as `index.html`
	+ Save [main.js](ble/main.js) as `main.js`
	+ Save [theme.css](ble/theme.css) as `theme.css`

## 手順

1. Launch Chrome and open downloaded `index.html`.
1. Make sure that the device shows a square icon. Reset the device if it shows a yes (checkmark) icon.
1. Press `Connect` button on the browser. Choose a device named `BBC micro:bit [.....]` from the list on the dialog box.
1. When connection is established, `Connection Status` field on the browser shows `Connected`. Also, the device shows a yes (checkmark) icon.
1. Press button A or B on the device. State changes are reported from the device and shown on `Button Status` field on the browser.

## 参照

+ [micro:bit Bluetooth Profile (lancaster-university.github.io)](https://lancaster-university.github.io/microbit-docs/ble/profile/)
+ [micro:bit Bluetooth profile specification (lancaster-university.github.io)](https://lancaster-university.github.io/microbit-docs/resources/bluetooth/bluetooth_profile.html)
+ [Web Bluetooth API (mozilla.org)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Bluetooth_API)
+ [Web Bluetooth Samples (googlechrome.github.io)](https://googlechrome.github.io/samples/web-bluetooth/)
+ [Web Bluetooth (webbluetoothcg.github.io)](https://webbluetoothcg.github.io/web-bluetooth/)
+ [JavaScript Tutorial (w3schools.com)](https://www.w3schools.com/js/)