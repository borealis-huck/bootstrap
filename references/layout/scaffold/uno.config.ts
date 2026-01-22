import { defineConfig } from "unocss";
// @ts-ignore
import { presetWarp } from "@warp-ds/uno";
// @ts-ignore
import { classes } from "@warp-ds/css/component-classes/classes";

export default defineConfig({
	presets: [presetWarp({ externalClasses: classes, skipResets: true })],
});
