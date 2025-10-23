"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
	for (var name in all)
		__defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
	if ((from && typeof from === "object") || typeof from === "function") {
		for (let key of __getOwnPropNames(from))
			if (!__hasOwnProp.call(to, key) && key !== except)
				__defProp(to, key, {
					get: () => from[key],
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable,
				});
	}
	return to;
};
var __toCommonJS = (mod) =>
	__copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
	plugin: () => plugin,
});
module.exports = __toCommonJS(src_exports);
var import_node_child_process = require("node:child_process");
var import_node_util = require("node:util");
var execP = (0, import_node_util.promisify)(import_node_child_process.exec);
var plugin = {
	authentication: {
		name: "az-cli-token",
		label: "Azure CLI Token",
		shortLabel: "az token",
		args: [
			{
				type: "text",
				name: "clientId",
				label: "Target App Registration Client ID",
			},
			{
				type: "text",
				name: "azCmd",
				label: "Path to az",
				defaultValue: "az",
			},
		],
		async onApply(_ctx, { values }) {
			const { clientId, azCmd } = values;
			const { stdout } = await execP(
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
// Annotate the CommonJS export names for ESM import in node:
0 &&
	(module.exports = {
		plugin,
	});
