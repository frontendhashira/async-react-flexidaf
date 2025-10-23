import { useId, useState } from "react";

const FormDataDemo = () => {
	const [formData, setFormData] = useState({
		username: "",
		email: "",
		password: "",
		country: "",
		subscribe: false,
	});
	const [submittedData, setSubmittedData] = useState(null);
	const [formDataObject, setFormDataObject] = useState(null);

	const ids = {
		username: useId(),
		email: useId(),
		password: useId(),
		country: useId(),
	};

	const handleInputChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const fd = new FormData();
		Object.keys(formData).forEach((key) => fd.append(key, formData[key]));
		const entries = {};
		for (const [key, value] of fd.entries()) entries[key] = value;
		setFormDataObject(entries);
		setSubmittedData(formData);
	};

	const handleReset = () => {
		setFormData({
			username: "",
			email: "",
			password: "",
			country: "",
			subscribe: false,
		});
		setSubmittedData(null);
		setFormDataObject(null);
	};

	return (
		<div className="bg-bg-secondary rounded-xl p-6 shadow-lg border border-border">
			<h3 className="text-2xl font-bold text-white mb-4">Form Data Handling</h3>
			<p className="text-soft-ice mb-6">
				Managing form inputs and FormData API
			</p>

			<div className="space-y-6">
				<div className="bg-bg-primary p-4 rounded-lg border border-border">
					<h4 className="text-lg font-semibold text-white mb-3">
						Registration Form
					</h4>

					<form onSubmit={handleSubmit} className="space-y-4">
						<div>
							<label
								htmlFor={ids.username}
								className="block text-soft-ice mb-2 text-sm"
							>
								Username
							</label>
							<input
								type="text"
								name="username"
								id={ids.username}
								value={formData.username}
								onChange={handleInputChange}
								placeholder="Enter username"
								className="w-full bg-bg-tertiary border-2 border-primary text-white px-4 py-2 rounded-sm focus:outline-none focus:border-primary-focus"
								required
							/>
						</div>

						<div>
							<label
								htmlFor={ids.email}
								className="block text-soft-ice mb-2 text-sm"
							>
								Email
							</label>
							<input
								type="email"
								name="email"
								id={ids.email}
								value={formData.email}
								onChange={handleInputChange}
								placeholder="Enter email"
								className="w-full bg-bg-tertiary border-2 border-primary text-white px-4 py-2 rounded-sm focus:outline-none focus:border-primary-focus"
								required
							/>
						</div>

						<div>
							<label
								htmlFor={ids.password}
								className="block text-soft-ice mb-2 text-sm"
							>
								Password
							</label>
							<input
								type="password"
								name="password"
								id={ids.password}
								value={formData.password}
								onChange={handleInputChange}
								placeholder="Enter password"
								minLength={8}
								className="w-full bg-bg-tertiary border-2 border-primary text-white px-4 py-2 rounded-sm focus:outline-none focus:border-primary-focus"
								required
							/>
						</div>

						<div>
							<label
								htmlFor={ids.country}
								className="block text-soft-ice mb-2 text-sm"
							>
								Country
							</label>
							<select
								name="country"
								id={ids.country}
								value={formData.country}
								onChange={handleInputChange}
								className="w-full bg-dark-twilight border-2 border-primary text-white px-4 py-2 rounded-sm focus:outline-none focus:border-primary-focus"
								required
							>
								<option value="">Select Country</option>
								<option value="Nigeria">Nigeria</option>
								<option value="USA">United States</option>
								<option value="UK">United Kingdom</option>
								<option value="Canada">Canada</option>
							</select>
						</div>

						<div className="flex items-center space-x-2">
							<input
								type="checkbox"
								name="subscribe"
								checked={formData.subscribe}
								onChange={handleInputChange}
								className="w-4 h-4"
							/>
							<label htmlFor="subscribe" className="text-soft-ice text-sm">
								Subscribe to newsletter
							</label>
						</div>

						<div className="flex space-x-2">
							<button
								type="submit"
								className="flex-1 bg-primary hover:bg-vivid-violet text-white px-4 py-2 rounded-sm font-semibold transition"
							>
								Submit
							</button>
							<button
								type="button"
								onClick={handleReset}
								className="flex-1 bg-error hover:bg-error-hover text-white px-4 py-2 rounded-sm font-semibold transition"
							>
								Reset
							</button>
						</div>
					</form>
				</div>

				{submittedData && (
					<div className="bg-bg-primary p-4 rounded-lg border border-border">
						<h4 className="text-lg font-semibold text-white mb-3">
							Submitted Data
						</h4>

						<div className="space-y-2 text-soft-ice text-sm">
							<p>
								Username:{" "}
								<span className="text-white font-semibold">
									{submittedData.username}
								</span>
							</p>
							<p>
								Email:{" "}
								<span className="text-white font-semibold">
									{submittedData.email}
								</span>
							</p>
							<p>
								Country:{" "}
								<span className="text-white font-semibold">
									{submittedData.country}
								</span>
							</p>
							<p>
								Newsletter:{" "}
								<span className="text-white font-semibold">
									{submittedData.subscribe ? "Yes" : "No"}
								</span>
							</p>
						</div>

						{formDataObject && (
							<div className="mt-3 p-3 bg-dark-twilight rounded-sm">
								<p className="text-soft-ice text-sm mb-2">FormData Object:</p>
								<pre className="text-info text-sm overflow-x-auto">
									{JSON.stringify(formDataObject, null, 2)}
								</pre>
							</div>
						)}
					</div>
				)}
			</div>
		</div>
	);
};

export default FormDataDemo;
