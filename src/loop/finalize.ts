import type { ExtensionContext } from "@earendil-works/pi-coding-agent";

import { updateState } from "../state.ts";
import type { RalphLoopState } from "../types.ts";
import { clearCommandCtx, getCommandCtx } from "./command-context.ts";
import { stopLoopHeartbeat } from "./ownership.ts";
import { clearPendingSessionReplacement } from "./session-transition.ts";
import { clearLoopStatus } from "./status.ts";

export function finalizeLoop(
	ctx: ExtensionContext,
	cwd: string,
	stopReason: RalphLoopState["stop_reason"],
	errorCount: number,
): void {
	updateState(cwd, {
		running: false,
		completed_at: new Date().toISOString(),
		stop_reason: stopReason,
		error_count: errorCount,
		owner_pid: null,
		owner_heartbeat_at: null,
		transitioning: false,
		cancel_requested: false,
		stop_requested: false,
	});
	stopLoopHeartbeat(cwd);
	clearLoopStatus(ctx);
	clearPendingSessionReplacement();
	if (getCommandCtx()?.cwd === cwd) {
		clearCommandCtx();
	}
}
