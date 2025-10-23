import { useState } from "react";
import AsyncAwaitDemo from "./components/AsyncAwaitDemo";
import FormDataDemo from "./components/FormatDemo";
import JSONDemo from "./components/JsonDemo";
import PromisesDemo from "./components/PromisesDemo";
import Summary from "./components/Summary";

const App = () => {
	const [selectedTab, setSelectedTab] = useState("json");

	const tabs = [
		{ id: "json", label: "JSON", component: JSONDemo },
		{ id: "formData", label: "Form Data", component: FormDataDemo },
		{ id: "promises", label: "Promises", component: PromisesDemo },
		{ id: "asyncAwait", label: "Async/Await", component: AsyncAwaitDemo },
	];

	const ActiveComponent = tabs.find((tab) => tab.id === selectedTab).component;

	return (
		<div className="bg-deep-twilight p-6">
			<div className="max-w-6xl mx-auto">
				<header className="text-center mb-8">
					<h1 className="text-5xl font-bold mb-3 bg-linear-to-r from-neon-purple via-vivid-violet to-primary bg-clip-text text-transparent">
						Asynchronous React
					</h1>
				</header>

				<div className="bg-midnight-blue rounded-xl p-2 mb-8 border border-border">
					<div className="flex flex-wrap gap-2">
						{tabs.map((tab) => (
							<button
								type="button"
								key={tab.id}
								onClick={() => setSelectedTab(tab.id)}
								className={`flex-1 min-w-fit px-6 py-3 rounded-sm font-semibold transition ${
									selectedTab === tab.id
										? "bg-primary text-white"
										: "bg-dark-twilight text-soft-ice hover:bg-deep-night"
								}`}
							>
								{tab.label}
							</button>
						))}
					</div>
				</div>

				<div className="mb-8">
					<ActiveComponent />
				</div>

				<Summary />
			</div>
		</div>
	);
};

export default App;
