# Install, Build and Run

## microbit-dal-ext-kit

You can build `microbit-dal-ext-kit` as a static library named `microbit-dal-ext-kit.a`, however, usually it is built as a part of your executable like `microbit-dal-ext-kit-example`.

See below for the details.

## microbit-dal-ext-kit-example

### 1. Install Development Tools

Install offline development tools. For the details, see [References (Offline Development Tools)](REF-(Build)).

### 2. Install Required Targets and Modules

+ Before starting the build, run the following yotta command (starting with `yotta` or `yt`) at the project root of `microbit-dal-ext-kit-example`.

		$ yt install
		...

+ The target files required for the project are automatically downloaded to `yotta_targets` directory as below.

		$ ls yotta_targets
		bbc-microbit-classic-gcc  mbed-gcc

	Please note the default target is set to `bbc-microbit-classic-gcc` by `.yotta.json` file in the project root.

+ The other module files required for the project are automatically downloaded to `yotta_modules` directory as below.

		$ ls yotta_modules
		ble  ble-nrf51822  mbed-classic  microbit  microbit-dal  microbit-dal-ext-kit  nrf51-sdk

### 3. Build Executable

+ To build all required modules and the executable, run the following yotta command at the project root of `microbit-dal-ext-kit-example`.

		$ yt build
		...

+ The files are built in `build/bbc-microbit-classic-gcc` directory as below.

		$ ls build/bbc-microbit-classic-gcc/source/microbit-dal-ext-kit-example-combined.hex
		build/bbc-microbit-classic-gcc/source/microbit-dal-ext-kit-example-combined.hex

### 4. Run Executable

1. . Ensure that a usb storage named `MICROBIT` is mounted.

+ You can flash your micro:bit device via USB. Connect the device to a USB port on your PC and make sure that the usb storage named `MICROBIT` is mounted.
+ To flash the device, just copy the `combined.hex` file to the usb storage. Here is an example for Terminal app on Mac OS.

		$ cp build/bbc-microbit-classic-gcc/source/microbit-dal-ext-kit-example-combined.hex /Volumes/MICROBIT

+ The executable starts automatically after it has been copied into the device.
+ The scrolling '`--`' characters are shown on the device's 5 x 5 LEDs display. Then, '`G`' is shown as a candidate for the App Mode.
+ For a standalone micro:bit device, the following candidates are available for the App Mode. Press A button to switch among these modes and press B button to select the mode.
	+ App Mode '`G`' (Gravity Sensor using micro:bit only)
	+ App Mode '`T`' (Generic Transmitter mode using micro:bit only)
	+ App Mode '`R`' (Generic Receiver mode using micro:bit only)
	+ App Mode '`Z`' (Zip Halo mode using micro:bit and Kitronik's Zip Halo board)
