# Install, Build and Run

## microbit-dal-ext-kit

You can build `microbit-dal-ext-kit` as a static library named `microbit-dal-ext-kit.a`, however, usually it is built as a part of your executable like `microbit-dal-ext-kit-example`.

See below for the details.

## microbit-dal-ext-kit-example

### 1. Install Development Tools

Install offline development tools. For the details, see [Offline development tools - External Resources](External-Resources#offline-development-tools).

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

+ To flash the executable file to your micro:bit device, just copy the `combined.hex` file to the device mounted as a usb storage. Here is an example for Terminal app on Mac OS.

		$ cp build/bbc-microbit-classic-gcc/source/microbit-dal-ext-kit-example-combined.hex /Volumes/MICROBIT

+ The executable starts automatically after it has been copied into the device.
+ The scrolling '`--`' characters are shown on the device's 5 x 5 LEDs display. Then, '`G`' is shown as a candidate for the App Mode.
+ For a standalone micro:bit device, the following candidates are available for the App Mode. Press A button to switch among these modes and press B button to select the mode.
	+ App Mode '`G`' (Gravity Sensor using micro:bit only)
	+ App Mode '`T`' (Generic Transmitter mode using micro:bit only)
	+ App Mode '`R`' (Generic Receiver mode using micro:bit only)
	+ App Mode '`Z`' (Zip Halo mode using micro:bit and Kitronik's Zip Halo board)

# External Resources

## Offline Development Tools

### Mac OS X
1. Installing yotta and dependencies
	+ [Installation (yottabuild.org)](http://docs.yottabuild.org/#installing)
	+ [Installing On OS X (yottabuild.org)](http://docs.yottabuild.org/#installing-on-osx)
1. Installing srecord
	+ [Install yotta and dependencies - Installation on Mac OSX (lancaster-university.github.io)](https://lancaster-university.github.io/microbit-docs/offline-toolchains/#install-yotta-and-dependencies_1)
1. Flashing
	+ [Flash your micro:bit - Installation on Mac OSX (lancaster-university.github.io)](https://lancaster-university.github.io/microbit-docs/offline-toolchains/#flash-your-microbit_1)

### Linux
1. Installing yotta and dependencies
	+ [Installation (yottabuild.org)](http://docs.yottabuild.org/#installing)
	+ [Installing On Linux (yottabuild.org)](http://docs.yottabuild.org/#installing-on-linux)
1. Installing srecord
	+ [Install yotta and dependencies - Installation on Linux (lancaster-university.github.io)](https://lancaster-university.github.io/microbit-docs/offline-toolchains/#install-yotta-and-dependencies_2)
1. Flashing
	+ [Flash your micro:bit - Installation on Linux (lancaster-university.github.io)](https://lancaster-university.github.io/microbit-docs/offline-toolchains/#flash-your-microbit_2)

### Windows
1. Installing yotta and dependencies
	+ [Installation (yottabuild.org)](http://docs.yottabuild.org/#installing)
	+ [Installing on Windows (yottabuild.org)](http://docs.yottabuild.org/#installing-on-windows)
1. Installing srecord
	+ [Install yotta and dependencies - Installation on Windows (lancaster-university.github.io)](https://lancaster-university.github.io/microbit-docs/offline-toolchains/#install-yotta-and-dependencies)
1. Flashing
	+ [Flash your micro:bit - Installation on Windows (lancaster-university.github.io)](https://lancaster-university.github.io/microbit-docs/offline-toolchains/#flash-your-microbit)
