const Summary = () => {
	return (
		<div className="bg-[#101935] rounded-xl p-6 border border-border">
			<h2 className="text-2xl font-bold text-white mb-4">Learning Summary</h2>
			<div className="grid md:grid-cols-2 gap-4">
				<div className="bg-[#081028] p-4 rounded-lg border border-border border-l-4 border-l-primary">
					<h3 className="text-lg font-semibold text-primary border-l-primary mb-2">
						JSON
					</h3>
					<p className="text-soft-ice text-sm">
						Parse and stringify JSON data for API communication and data
						storage.
					</p>
				</div>
				<div className="bg-[#081028] p-4 rounded-lg border border-border border-l-4 border-l-vivid-violet">
					<h3 className="text-lg font-semibold text-vivid-violet border-l-vivid-violet mb-2">
						Form Data
					</h3>
					<p className="text-soft-ice text-sm">
						Handle form inputs, validation, and FormData API for file uploads.
					</p>
				</div>
				<div className="bg-[#081028] p-4 rounded-lg border border-border border-l-4 border-l-info">
					<h3 className="text-lg font-semibold text-info mb-2">Promises</h3>
					<p className="text-soft-ice text-sm">
						Handle async operations with then/catch chains and Promise.all().
					</p>
				</div>
				<div className="bg-[#081028] p-4 rounded-lg border border-border border-l-4 border-l-warning">
					<h3 className="text-lg font-semibold text-warning mb-2">
						Async/Await
					</h3>
					<p className="text-soft-ice text-sm">
						Modern async syntax for cleaner, more readable asynchronous code.
					</p>
				</div>
			</div>
		</div>
	);
};

export default Summary;
