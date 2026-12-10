enqueue(run: RunFunction, options?: Partial<PriorityQueueOptions>): void {
	options = {
		priority: 0,
		...options,
	};

	const element = {
		priority: options.priority,
		run,
	};

	if (this.size && this._queue[this.size - 1]!.priority! >= options.priority!) {
		this._queue.push(element);
		return;
	}

	const index = lowerBound(
		this._queue, element,
		(a: Readonly<PriorityQueueOptions>, b: Readonly<PriorityQueueOptions>) => b.priority! - a.priority!,
	);
	this._queue.splice(index, 0, element);
}
