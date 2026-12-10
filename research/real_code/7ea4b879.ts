async add<TaskResultType>(fn: Task<TaskResultType>, options: Partial<EnqueueOptionsType> = {}): Promise<TaskResultType> {
	return new Promise<TaskResultType>((resolve, reject) => {
		const run = async (): Promise<void> => {
			this._pendingCount++;
			this._intervalCount++;

			try {
				const operation = (this._timeout === undefined && options.timeout === undefined) ? fn() : pTimeout(
					Promise.resolve(fn()),
					(options.timeout === undefined ? this._timeout : options.timeout) as number,
					() => {
						if (options.throwOnTimeout === undefined ? this._throwOnTimeout : options.throwOnTimeout) {
							reject(timeoutError);
						}

						return undefined;
					},
				);

				const result = await operation;
				resolve(result!);
				this.emit('completed', result);
			} catch (error: unknown) {
				reject(error);
				this.emit('error', error);
			}

			this._next();
		};

		this._queue.enqueue(run, options);
		this._tryToStartAnother();
		this.emit('add');
	});
}
