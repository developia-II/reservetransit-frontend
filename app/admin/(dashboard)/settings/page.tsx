"use client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { useEffect, useMemo, useState } from "react";
import { api, APIError } from "@/lib/api-client";
import type { AdminUser } from "@/lib/api-client";
import { Settings } from "lucide-react";

export default function SettingsPage() {
	const [oldPassword, setOldPassword] = useState("");
	const [newPassword, setNewPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [pwLoading, setPwLoading] = useState(false);
	const [pwMessage, setPwMessage] = useState<string | null>(null);

	const [canManageAdmins, setCanManageAdmins] = useState(false);
	const [users, setUsers] = useState<AdminUser[]>([]);
	const [listLoading, setListLoading] = useState(false);
	const [creating, setCreating] = useState(false);
	const [createForm, setCreateForm] = useState({
		email: "",
		full_name: "",
		role: "admin" as "admin" | "super_admin",
		password: "",
	});
	const [opMessage, setOpMessage] = useState<string | null>(null);

	useEffect(() => {
		let mounted = true;
		(async () => {
			setListLoading(true);
			try {
				const data = await api.admin.users.list(50, 0);
				if (!mounted) return;
				setUsers(data);
				setCanManageAdmins(true);
			} catch (e) {
				if (e instanceof APIError && (e.status === 403 || e.status === 401)) {
					setCanManageAdmins(false);
				}
			} finally {
				setListLoading(false);
			}
		})();
		return () => {
			mounted = false;
		};
	}, []);

	async function handleChangeMyPassword() {
		setPwMessage(null);
		if (newPassword !== confirmPassword) {
			setPwMessage("Passwords do not match");
			return;
		}
		setPwLoading(true);
		try {
			await api.auth.changeMyPassword(oldPassword, newPassword);
			setPwMessage("Password updated");
			setOldPassword("");
			setNewPassword("");
			setConfirmPassword("");
		} catch (e) {
			if (e instanceof APIError) setPwMessage(e.message);
			else setPwMessage("Failed to update password");
		} finally {
			setPwLoading(false);
		}
	}

	async function handleCreateAdmin() {
		setOpMessage(null);
		setCreating(true);
		try {
			const created = await api.admin.users.create(createForm);
			setUsers((prev) => [created, ...prev]);
			setCreateForm({ email: "", full_name: "", role: "admin", password: "" });
			setOpMessage("Admin created");
		} catch (e) {
			if (e instanceof APIError) setOpMessage(e.message);
			else setOpMessage("Failed to create admin");
		} finally {
			setCreating(false);
		}
	}

	async function handleUpdateRole(
		userId: string,
		role: "admin" | "super_admin"
	) {
		setOpMessage(null);
		try {
			await api.admin.users.updateRole(userId, role);
			setUsers((prev) =>
				prev.map((u) => (u.id === userId ? { ...u, role } : u))
			);
			setOpMessage("Role updated");
		} catch (e) {
			if (e instanceof APIError) setOpMessage(e.message);
			else setOpMessage("Failed to update role");
		}
	}

	async function handleSetPassword(userId: string, password: string) {
		setOpMessage(null);
		try {
			await api.admin.users.setPassword(userId, password);
			setOpMessage("Password set");
		} catch (e) {
			if (e instanceof APIError) setOpMessage(e.message);
			else setOpMessage("Failed to set password");
		}
	}

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold">Settings</h1>
				<p className="text-muted-foreground mt-1">
					Manage system configuration
				</p>
			</div>

			<Card className="p-6">
				<h2 className="text-xl font-semibold mb-4">Change Password</h2>
				<div className="grid gap-4 md:grid-cols-3">
					<div className="space-y-2">
						<Label htmlFor="old">Old password</Label>
						<Input
							id="old"
							type="password"
							value={oldPassword}
							onChange={(e) => setOldPassword(e.target.value)}
						/>
					</div>
					<div className="space-y-2">
						<Label htmlFor="new">New password</Label>
						<Input
							id="new"
							type="password"
							value={newPassword}
							onChange={(e) => setNewPassword(e.target.value)}
						/>
					</div>
					<div className="space-y-2">
						<Label htmlFor="confirm">Confirm password</Label>
						<Input
							id="confirm"
							type="password"
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
						/>
					</div>
				</div>
				<div className="mt-4 flex items-center gap-3">
					<Button onClick={handleChangeMyPassword} disabled={pwLoading}>
						Update password
					</Button>
					{pwMessage && (
						<span className="text-sm text-muted-foreground">{pwMessage}</span>
					)}
				</div>
			</Card>

			{canManageAdmins && (
				<Card className="p-6">
					<h2 className="text-xl font-semibold mb-4">Admin Management</h2>
					<div className="grid gap-3 md:grid-cols-4">
						<div className="space-y-2">
							<Label>Email</Label>
							<Input
								value={createForm.email}
								onChange={(e) =>
									setCreateForm({ ...createForm, email: e.target.value })
								}
							/>
						</div>
						<div className="space-y-2">
							<Label>Full name</Label>
							<Input
								value={createForm.full_name}
								onChange={(e) =>
									setCreateForm({ ...createForm, full_name: e.target.value })
								}
							/>
						</div>
						<div className="space-y-2">
							<Label>Role</Label>
							<Select
								value={createForm.role}
								onValueChange={(v: "admin" | "super_admin") =>
									setCreateForm({ ...createForm, role: v })
								}
							>
								<SelectTrigger>
									<SelectValue placeholder="Select role" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="admin">admin</SelectItem>
									<SelectItem value="super_admin">super_admin</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div className="space-y-2">
							<Label>Initial password</Label>
							<Input
								type="password"
								value={createForm.password}
								onChange={(e) =>
									setCreateForm({ ...createForm, password: e.target.value })
								}
							/>
						</div>
					</div>
					<div className="mt-3 flex items-center gap-3">
						<Button onClick={handleCreateAdmin} disabled={creating}>
							Create admin
						</Button>
						{opMessage && (
							<span className="text-sm text-muted-foreground">{opMessage}</span>
						)}
					</div>

					<div className="mt-6 overflow-x-auto">
						<table className="w-full text-sm">
							<thead>
								<tr className="text-left text-muted-foreground">
									<th className="py-2 pr-4">Email</th>
									<th className="py-2 pr-4">Name</th>
									<th className="py-2 pr-4">Role</th>
									<th className="py-2 pr-4">Set Password</th>
								</tr>
							</thead>
							<tbody>
								{users.map((u) => (
									<UserRow
										key={u.id}
										u={u}
										onChangeRole={handleUpdateRole}
										onSetPassword={handleSetPassword}
									/>
								))}
							</tbody>
						</table>
					</div>
				</Card>
			)}
		</div>
	);
}

function UserRow({
	u,
	onChangeRole,
	onSetPassword,
}: {
	u: {
		id: string;
		email: string;
		full_name: string;
		role: "admin" | "super_admin";
	};
	onChangeRole: (id: string, role: "admin" | "super_admin") => void;
	onSetPassword: (id: string, password: string) => void;
}) {
	const [role, setRole] = useState(u.role);
	const [password, setPassword] = useState("");
	const [busy, setBusy] = useState(false);

	return (
		<tr className="border-t">
			<td className="py-2 pr-4">{u.email}</td>
			<td className="py-2 pr-4">{u.full_name}</td>
			<td className="py-2 pr-4 flex">
				<Select
					value={role}
					onValueChange={(v: "admin" | "super_admin") => setRole(v)}
				>
					<SelectTrigger className="w-[160px]">
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="admin">admin</SelectItem>
						<SelectItem value="super_admin">super_admin</SelectItem>
					</SelectContent>
				</Select>
				<Button
					className="ml-2"
					variant="secondary"
					size="sm"
					disabled={busy}
					onClick={async () => {
						setBusy(true);
						try {
							await onChangeRole(u.id, role);
						} finally {
							setBusy(false);
						}
					}}
				>
					Save
				</Button>
			</td>
			<td className="py-2 pr-4">
				<div className="flex items-center gap-2">
					<Input
						type="password"
						className="w-[200px]"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
					<Button
						variant="secondary"
						size="sm"
						disabled={busy || password.length < 8}
						onClick={async () => {
							setBusy(true);
							try {
								await onSetPassword(u.id, password);
								setPassword("");
							} finally {
								setBusy(false);
							}
						}}
					>
						Set
					</Button>
				</div>
			</td>
		</tr>
	);
}
