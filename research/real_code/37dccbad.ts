protected _stream(response: Response, onDownloadProgress: Options['onDownloadProgress']) {
	const totalBytes = Number(response.headers.get('content-length')) || 0;
	let transferredBytes = 0;

	return new globalThis.Response(
		new globalThis.ReadableStream({
			async start(controller) {
				const reader = response.body!.getReader();

				if (onDownloadProgress) {
					onDownloadProgress({percent: 0, transferredBytes: 0, totalBytes}, new Uint8Array());
				}

				async function read() {
					const {done, value} = await reader.read();
					if (done) {
						controller.close();
						return;
					}

					if (onDownloadProgress) {
						transferredBytes += value!.byteLength;
						const percent = totalBytes === 0 ? 0 : transferredBytes / totalBytes;
						onDownloadProgress({percent, transferredBytes, totalBytes}, value!);
					}

					controller.enqueue(value!);
					await read();
				}

				await read();
			},
		}),
	);
}
