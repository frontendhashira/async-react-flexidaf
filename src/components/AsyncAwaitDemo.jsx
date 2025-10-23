import { useState } from "react";

const AsyncAwaitDemo = () => {
	const [users, setUsers] = useState([]);
	const [loadingUsers, setLoadingUsers] = useState(false);
	const [loadingMultiple, setLoadingMultiple] = useState(false);
	const [error, setError] = useState("");
	const [selectedUser, setSelectedUser] = useState(null);

	const fetchUsers = async () => {
		setLoadingUsers(true);
		setError("");

		try {
			const response = await fetch("https://api.github.com/users?per_page=5");
			if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
			const data = await response.json();
			setUsers(data);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoadingUsers(false);
		}
	};

	const fetchUserDetails = async (username) => {
		setLoadingUsers(true);
		setError("");

		try {
			const response = await fetch(`https://api.github.com/users/${username}`);
			if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
			const data = await response.json();
			setSelectedUser(data);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoadingUsers(false);
		}
	};

	const fetchMultipleAPIs = async () => {
		setLoadingMultiple(true);
		setError("");

		try {
			const [usersRes, reposRes] = await Promise.all([
				fetch("https://api.github.com/users/github"),
				fetch("https://api.github.com/users/github/repos?per_page=3"),
			]);
			const userData = await usersRes.json();
			const reposData = await reposRes.json();

			console.log("User:", userData);
			console.log("Repos:", reposData);

			alert("Multiple APIs fetched successfully! Check console for data.");
		} catch (err) {
			setError(err.message);
		} finally {
			setLoadingMultiple(false);
		}
	};

	return (
		<div className="bg-midnight-blue rounded-xl p-6 shadow-lg border border-border">
			<h3 className="text-2xl font-bold text-white mb-4">Async/Await</h3>
			<p className="text-soft-ice mb-6">
				Modern asynchronous programming with async/await
			</p>

			<div className="space-y-6">
				<div className="bg-midnight-blue-light p-4 rounded-lg border border-border">
					<h4 className="text-lg font-semibold text-white mb-3">
						Fetch GitHub Users
					</h4>

					<div className="flex space-x-2 mb-3">
						<button
							type="button"
							onClick={fetchUsers}
							disabled={loadingUsers}
							className="flex-1 bg-primary hover:bg-vivid-violet text-white px-4 py-2 rounded-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{loadingUsers ? "Loading..." : "Fetch Users"}
						</button>

						<button
							type="button"
							onClick={fetchMultipleAPIs}
							disabled={loadingMultiple}
							className="flex-1 bg-primary hover:bg-vivid-violet text-midbg-midnight-blue-light px-4 py-2 rounded-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{loadingMultiple ? "Loading..." : "Fetch Multiple"}
						</button>
					</div>

					{error && (
						<div className="p-3 bg-error/20 border border-error rounded-sm mb-3">
							<p className="text-error-text text-sm">{error}</p>
						</div>
					)}

					{users.length > 0 && (
						<div className="space-y-2">
							{users.map((user) => (
								<div
									key={user.id}
									onClick={() => fetchUserDetails(user.login)}
									className="flex items-center space-x-3 p-3 bg-dark-twilight hover:bg-deep-night rounded-sm cursor-pointer transition border border-border"
								>
									<img
										src={user.avatar_url}
										alt={user.login}
										className="w-10 h-10 rounded-full"
									/>
									<div className="flex-1">
										<p className="text-white font-semibold">{user.login}</p>
										<p className="text-text-muted text-sm">Click for details</p>
									</div>
								</div>
							))}
						</div>
					)}
				</div>

				{selectedUser && (
					<div className="bg-midnight-blue-light p-4 rounded-lg border border-border">
						<h4 className="text-lg font-semibold text-white mb-3">
							User Details
						</h4>
						<div className="flex items-start space-x-4">
							<img
								src={selectedUser.avatar_url}
								alt={selectedUser.login}
								className="w-20 h-20 rounded-lg"
							/>
							<div className="flex-1 space-y-2 text-soft-ice text-sm">
								<p>
									Username:{" "}
									<span className="text-white font-semibold">
										{selectedUser.login}
									</span>
								</p>
								<p>
									Name:{" "}
									<span className="text-white font-semibold">
										{selectedUser.name || "N/A"}
									</span>
								</p>
								<p>
									Followers:{" "}
									<span className="text-white font-semibold">
										{selectedUser.followers}
									</span>
								</p>
								<p>
									Following:{" "}
									<span className="text-white font-semibold">
										{selectedUser.following}
									</span>
								</p>
								<p>
									Repos:{" "}
									<span className="text-white font-semibold">
										{selectedUser.public_repos}
									</span>
								</p>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default AsyncAwaitDemo;
