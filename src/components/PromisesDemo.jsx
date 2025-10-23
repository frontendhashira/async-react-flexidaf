import { useState } from "react";

const PromisesDemo = () => {
	const [promiseResult, setPromiseResult] = useState("");
	const [promiseStatus, setPromiseStatus] = useState("");
	const [chainResult, setChainResult] = useState([]);
	const [allResults, setAllResults] = useState([]);

	const simulateAsyncOperation = (value, delay, shouldReject = false) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				if (shouldReject) reject(`Error: Operation failed for ${value}`);
				else resolve(`Success: ${value}`);
			}, delay);
		});
	};

	const handleBasicPromise = () => {
		setPromiseStatus("pending");
		setPromiseResult("Loading...");

		simulateAsyncOperation("Basic Promise", 2000)
			.then((result) => {
				setPromiseResult(result);
				setPromiseStatus("fulfilled");
			})
			.catch((error) => {
				setPromiseResult(error);
				setPromiseStatus("rejected");
			});
	};

	const handlePromiseChain = () => {
		setChainResult(["Starting chain..."]);

		simulateAsyncOperation("Step 1", 1000)
			.then((result) => {
				setChainResult((prev) => [...prev, result]);
				return simulateAsyncOperation("Step 2", 1000);
			})
			.then((result) => {
				setChainResult((prev) => [...prev, result]);
				return simulateAsyncOperation("Step 3", 1000);
			})
			.then((result) => {
				setChainResult((prev) => [...prev, result, "Chain completed!"]);
			})
			.catch((error) => {
				setChainResult((prev) => [...prev, error]);
			});
	};

	const handlePromiseAll = () => {
		setAllResults(["Fetching all promises..."]);

		const promises = [
			simulateAsyncOperation("Task 1", 1000),
			simulateAsyncOperation("Task 2", 1500),
			simulateAsyncOperation("Task 3", 800),
		];

		Promise.all(promises)
			.then((results) => setAllResults(results))
			.catch((error) => setAllResults([error]));
	};

	return (
		<div className="bg-midnight rounded-xl p-6 shadow-lg border border-border">
			<h3 className="text-2xl font-bold text-white mb-4">Promises</h3>
			<p className="text-soft-ice mb-6">
				Handling asynchronous operations with Promises
			</p>

			<div className="space-y-6">
				<div className="bg-deep-twilight p-4 rounded-lg border border-border">
					<h4 className="text-lg font-semibold text-white mb-3">
						Basic Promise
					</h4>
					<button
						type="button"
						onClick={handleBasicPromise}
						className="w-full bg-primary hover:bg-vivid-violet text-white px-4 py-2 rounded-sm font-semibold transition mb-3"
					>
						Execute Promise
					</button>

					{promiseStatus && (
						<div
							className={`p-3 rounded-sm ${
								promiseStatus === "pending"
									? "bg-warning/20 border border-warning"
									: promiseStatus === "fulfilled"
										? "bg-success/20 border border-success"
										: "bg-error/20 border border-error"
							}`}
						>
							<p className="text-white text-sm">
								Status: <span className="font-semibold">{promiseStatus}</span>
							</p>
							<p className="text-white text-sm mt-1">{promiseResult}</p>
						</div>
					)}
				</div>

				<div className="bg-deep-twilight p-4 rounded-lg border border-border">
					<h4 className="text-lg font-semibold text-white mb-3">
						Promise Chaining
					</h4>
					<button
						type="button"
						onClick={handlePromiseChain}
						className="w-full bg-vivid-violet hover:bg-violet-500 text-white px-4 py-2 rounded-sm font-semibold transition mb-3"
					>
						Execute Chain
					</button>

					{chainResult.length > 0 && (
						<div className="p-3 bg-dark-twilight rounded-sm">
							{chainResult.map((result, index) => (
								<p key={index} className="text-soft-ice text-sm mb-1">
									{index + 1}. {result}
								</p>
							))}
						</div>
					)}
				</div>

				<div className="bg-deep-twilight p-4 rounded-lg border border-border">
					<h4 className="text-lg font-semibold text-white mb-3">
						Promise.all()
					</h4>
					<button
						type="button"
						onClick={handlePromiseAll}
						className="w-full bg-info hover:bg-info-hover text-midnight px-4 py-2 rounded-sm font-semibold transition mb-3"
					>
						Execute All
					</button>

					{allResults.length > 0 && (
						<div className="p-3 bg-dark-twilight rounded-sm">
							{allResults.map((result, index) => (
								<p key={index} className="text-soft-ice text-sm mb-1">
									{index + 1}. {result}
								</p>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default PromisesDemo;
