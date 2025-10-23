import { useState } from "react";

const sampleObject = {
	user: {
		id: 1,
		username: "johndoe",
		email: "john@example.com",
		profile: { age: 30, location: "New York" },
	},
	posts: [
		{ id: 1, title: "First Post", likes: 10 },
		{ id: 2, title: "Second Post", likes: 25 },
	],
};

const JSONDemo = () => {
	const [jsonInput, setJsonInput] = useState(
		'{"name": "John", "age": 30, "city": "New York"}',
	);
	const [parsedData, setParsedData] = useState(null);
	const [stringifyResult, setStringifyResult] = useState("");
	const [error, setError] = useState("");

	const handleParse = () => {
		try {
			const parsed = JSON.parse(jsonInput);
			setParsedData(parsed);
			setError("");
		} catch (err) {
			setError(`Parse Error: ${err.message}`);
			setParsedData(null);
		}
	};

	const handleStringify = () => {
		const stringified = JSON.stringify(sampleObject, null, 2);
		setStringifyResult(stringified);
	};

	return (
		<div className="bg-midnight rounded-xl p-6 shadow-lg border border-border">
			<h3 className="text-2xl font-bold text-white mb-4">JSON Operations</h3>
			<p className="text-soft-ice mb-6">Working with JSON data in JavaScript</p>

			<div className="space-y-6">
				<div className="bg-deep-twilight p-4 rounded-lg border border-border">
					<h4 className="text-lg font-semibold text-white mb-3">
						JSON.parse()
					</h4>
					<textarea
						value={jsonInput}
						onChange={(e) => setJsonInput(e.target.value)}
						placeholder="Enter JSON string..."
						className="w-full bg-dark-twilight border-2 border-primary text-white px-4 py-2 rounded-sm focus:outline-none focus:border-vivid-violet mb-3 font-mono text-sm"
						rows="4"
					/>
					<button
						type="button"
						onClick={handleParse}
						className="w-full bg-primary hover:bg-vivid-violet text-white px-4 py-2 rounded-sm font-semibold transition"
					>
						Parse JSON
					</button>

					{error && (
						<div className="mt-3 p-3 bg-error/20 border border-error rounded-sm">
							<p className="text-error-text">{error}</p>
						</div>
					)}

					{parsedData && (
						<div className="mt-3 p-3 bg-deep-night rounded-sm">
							<p className="text-soft-ice text-sm mb-2">Parsed Object:</p>
							<pre className="text-info text-sm overflow-x-auto">
								{JSON.stringify(parsedData, null, 2)}
							</pre>
						</div>
					)}
				</div>

				{/* JSON.stringify() */}
				<div className="bg-deep-twilight p-4 rounded-lg border border-border">
					<h4 className="text-lg font-semibold text-white mb-3">
						JSON.stringify()
					</h4>

					<div className="mb-3 p-3 bg-dark-twilight rounded-sm">
						<p className="text-soft-ice text-sm mb-2">JavaScript Object:</p>
						<pre className="text-info text-sm overflow-x-auto">
							{JSON.stringify(sampleObject, null, 2)}
						</pre>
					</div>

					<button
						type="button"
						onClick={handleStringify}
						className="w-full bg-vivid-violet hover:bg-neon-purple text-white px-4 py-2 rounded-sm font-semibold transition"
					>
						Stringify Object
					</button>

					{stringifyResult && (
						<div className="mt-3 p-3 bg-dark-twilight rounded-sm">
							<p className="text-soft-ice text-sm mb-2">Stringified Result:</p>
							<pre className="text-emerald-500 text-sm overflow-x-auto">
								{stringifyResult}
							</pre>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default JSONDemo;
