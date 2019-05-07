# gdb と pyOCD, VS Code によるデバッグ

## デバッグシステムの構成

<table><tr><td align="center">
	Visual Studio Code <br>
	(デバッガ UI として)
</td></tr><tr><td align="center">
	 C/C++ for Visual Studio Code
</td></tr><tr><td align="center">
	<code>arm-none-eabi-gdb</code>
</td></tr><tr><td align="center">
	<code>pyOCD</code>
</td></tr><tr><td align="center">
	USB
</td></tr><tr><td align="center">
	デバッグターゲット <br>
	(micro:bit device)
</td></tr></table>

## モジュール概略

+ Visual Studio Code (VS Code)
	+ https://code.visualstudio.com

+ C/C++ for Visual Studio Code
	+ C/C++ ソースコードによるデバッグのための VS Code 拡張
	+ https://marketplace.visualstudio.com/items?itemName=ms-vscode.cpptools

+ arm-none-eabi-gdb
	+ MI (Machine Interface) をサポートする汎用デバッガ
	+ Included in arm-none-eabi-gcc toolchain

+ pyOCD
	+ Arm Cortex-M マイクロコントローラーを CMSIS-DAP 経由でデバッグするためのデバッグサーバ
	+ https://github.com/mbedmicro/pyOCD

## About `.vscode/launch.json`

+ `.vscode/launch.json` は VS Code によって利用されるデバッグのためのコンフィグレーションファイルです。

## Instructions to Start Debugging

1. 次のコマンドでデバッグに適した実行可能ファイルをビルドします。
	+ `yotta build --debug-build` (または `yt build -d`)

	次のファイルは、デバッグ用のビルドにおける `nrf51-sdk` のコンパイルエラーを抑止するために必要です。
	+ `source/suppress-errors.nrf51-sdk.cmake`

1. `combined.hex` ファイル (`microbit-dal-ext-kit-example-combined.hex`) をデバイスに書き込みます。
1. VS Code を起動し、プロジェクトの root フォルダ (`microbit-dal-ext-kit-example`) を開きます。
1. VS Code で `Debug` -> `Start Debugging (F5)` を選択し、`.vscode/launch.json` を使ったデバグセッションを開始します。
1. デバッガは自動的に関数 `main()` で停止します。

デバッガに関する一般的な話題については [外部リソース](#外部リソース) を参照してください。

## `launch.json` をカスタマイズするためのヒント

+ Configuring `launch.json` for C/C++ debugging
	+ https://github.com/Microsoft/vscode-cpptools/blob/master/launch.md

+ `launch.json` で利用可能なオプションの一覧
	+ https://github.com/Microsoft/MIEngine/blob/master/src/MICore/LaunchOptions.xsd

## トラブルシューティング

+ デバッグセッションの開始後、デバッガが関数 `main()` で停止しない場合は、次のプロセスを kill してから再試行してください。
	+ arm-none-eabi-gdb
	+ pyocd

+ VS Code と `launch.json` でうまく行かない場合、VS Code を使わず gdb と pyOCD の動作をチェックしてください。<br>
  次のノートが参考になると思います。
	+ Debugging with pyOCD!
		+ https://os.mbed.com/users/maclobdell/notebook/debugging-with-pyocd

# 外部リソース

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
+ [DAPLink (github.com/ARMmbed)](https://github.com/ARMmbed/DAPLink)
+ [CMSIS-DAP (Cortex Microcontroller Software Interface Standard - Debug Access Port) (keil.com)](http://www.keil.com/pack/doc/CMSIS/DAP/html/index.html)
