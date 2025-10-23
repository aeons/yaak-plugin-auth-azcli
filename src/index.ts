import { exec as execCallback } from "node:child_process";
import { promisify } from "node:util";
import type { PluginDefinition } from "@yaakapp/api";

const exec = promisify(execCallback);

export const plugin: PluginDefinition = {
	authentication: {
		name: "az-cli-token",
		label: "Azure CLI Access Token",
		shortLabel: "az token",
		args: [
			{
				type: "text",
				name: "clientId",
				label:
					"Client ID of the app registration for which an access token will be generated",
			},
			{
				type: "text",
				name: "azCmd",
				label: "Path to the Azure CLI (az) binary",
				defaultValue: "az",
			},
		],
		async onApply(_ctx, { values }) {
			const { clientId, azCmd } = values;
			const { stdout } = await exec(
				`${azCmd} account get-access-token --resource api://${clientId} --output tsv --query accessToken`,
			);
			return {
				setHeaders: [
					{ name: "Authorization", value: `Bearer ${stdout.trim()}` },
				],
			};
		},
	},
};
