# Debugging with gdb, pyOCD and VS Code

## Debug System Structure

<table><tr><td align="center">
	Visual Studio Code <br>
	(as a debugger UI)
</td></tr><tr><td align="center">
	 C/C++ for Visual Studio Code
</td></tr><tr><td align="center">
	<code>arm-none-eabi-gdb</code>
</td></tr><tr><td align="center">
	<code>pyOCD</code>
</td></tr><tr><td align="center">
	USB
</td></tr><tr><td align="center">
	The debug target <br>
	(micro:bit device)
</td></tr></table>

## Module Outlines

+ Visual Studio Code (VS Code)
	+ https://code.visualstudio.com

+ C/C++ for Visual Studio Code
	+ A VS Code extension for debugging with C/C++ source code
	+ https://marketplace.visualstudio.com/items?itemName=ms-vscode.cpptools

+ arm-none-eabi-gdb
	+ A generic debugger with MI (Machine Interface)
	+ Included in arm-none-eabi-gcc toolchain

+ pyOCD
	+ A debug server to debug an Arm Cortex-M microcontroller via CMSIS-DAP
	+ https://github.com/mbedmicro/pyOCD

## About `.vscode/launch.json`

+ `.vscode/launch.json` is a configuration file used by VS Code for debugging.

## Instructions to Start Debugging

1. Build the executable suitable for debugging using the following commands.
	+ `yotta build --debug-build` (or `yt build -d`)

   Note that the following file is required to suppress the compile error of `nrf51-sdk` for a debug build.
	+ `source/suppress-errors.nrf51-sdk.cmake`

1. Flash the `combined.hex` file (`microbit-dal-ext-kit-example-combined.hex`) to the device.
1. Launch VS Code and open the project root folder (`microbit-dal-ext-kit-example`).
1. On VS Code, select `Debug` -> `Start Debugging (F5)` to start a debug session using `.vscode/launch.json`.
1. The debugger automatically stops at funciton `main()`.

For the general topics regarding debugger, see also [External Resources](#external-resources).

## Hints for Customizing `launch.json`

+ Configuring `launch.json` for C/C++ debugging
	+ https://github.com/Microsoft/vscode-cpptools/blob/master/launch.md

+ The list of options available in `launch.json`
	+ https://github.com/Microsoft/MIEngine/blob/master/src/MICore/LaunchOptions.xsd

## Troubleshooting

+ If the debugger does not stop at function `main()` after starting the debug session, kill the following processes and try again.
	+ arm-none-eabi-gdb
	+ pyocd

+ If you are in trouble with VS Code and `launch.json`, verify gdb and pyOCD behavior without VS Code. <br>
  The following note would be a good guide for you.
	+ Debugging with pyOCD!
		+ https://os.mbed.com/users/maclobdell/notebook/debugging-with-pyocd

# External Resources

## Visual Studio Code

+ [Visual Studio Code (code.visualstudio.com)](https://code.visualstudio.com)
+ [Debugging (code.visualstudio.com)](https://code.visualstudio.com/docs/editor/debugging)
+ [Launch configurations (code.visualstudio.com)](https://code.visualstudio.com/docs/editor/debugging#_launch-configurations)

## C/C++ for Visual Studio Code

+ [vscode-cpptools (github.com/Microsoft)](https://github.com/Microsoft/vscode-cpptools)
+ [Configuring launch.json for C/C++ debugging (github.com/Microsoft)](https://github.com/Microsoft/vscode-cpptools/blob/master/launch.md)

## The Visual Studio MI Debug Engine

+ [MIEngine (github.com/Microsoft)](https://github.com/Microsoft/MIEngine)

## The GDB/MI Interface

+ [Debugging with GDB (sourceware.org/gdb)](https://sourceware.org/gdb/onlinedocs/gdb/index.html)
+ [The GDB/MI Interface (sourceware.org/gdb)](https://sourceware.org/gdb/onlinedocs/gdb/GDB_002fMI.html)

## pyOCD

+ [pyOCD (github.com/mbedmicro)](https://github.com/mbedmicro/pyOCD)
+ [Debugging with pyOCD! (os.mbed.com/users/maclobdell)](https://os.mbed.com/users/maclobdell/notebook/debugging-with-pyocd)

## CMSIS-DAP and DAPlink

+ [DAPlink and the USB interface (microbit.org)](https://tech.microbit.org/software/daplink-interface/)
+ [CMSIS-DAP (Cortex Microcontroller Software Interface Standard - Debug Access Port) (keil.com)](http://www.keil.com/pack/doc/CMSIS/DAP/html/index.html)
+ [DAPLink (github.com/ARMmbed)](https://github.com/ARMmbed/DAPLink)

