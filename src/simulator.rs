use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SimLog {
    pub seq: usize,
    pub level: String,
    pub message: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SimulatorState {
    pub is_offline: bool,
    pub network_drop: bool,
    pub conflict_mode: String,
    pub client_attendance: String,
    pub client_version: u32,
    pub client_cursor: u32,
    pub outbox_count: usize,
    pub server_attendance: String,
    pub server_version: u32,
    pub server_seq: u32,
    pub active_stage: u8,
    pub step_counter: usize,
    pub logs: Vec<SimLog>,
}

impl Default for SimulatorState {
    fn default() -> Self {
        Self {
            is_offline: false,
            network_drop: false,
            conflict_mode: "reject".to_string(),
            client_attendance: "Present".to_string(),
            client_version: 1,
            client_cursor: 1,
            outbox_count: 0,
            server_attendance: "Present".to_string(),
            server_version: 1,
            server_seq: 1,
            active_stage: 0,
            step_counter: 2,
            logs: vec![
                SimLog {
                    seq: 2,
                    level: "info".to_string(),
                    message: "Topology ready: Client (Stoolap) <-> Wire (Postcard/QUIC) <-> Authority (Postgres/Neon).".to_string(),
                },
                SimLog {
                    seq: 1,
                    level: "info".to_string(),
                    message: "Aequora Protocol Simulator initialized.".to_string(),
                },
            ],
        }
    }
}

impl SimulatorState {
    fn push_log(&mut self, level: &str, msg: impl Into<String>) {
        self.step_counter += 1;
        self.logs.insert(
            0,
            SimLog {
                seq: self.step_counter,
                level: level.to_string(),
                message: msg.into(),
            },
        );
        if self.logs.len() > 30 {
            self.logs.truncate(30);
        }
    }

    pub fn apply(&mut self, action: &str, mode: Option<&str>) {
        match action {
            "mutate" => {
                self.client_attendance = match self.client_attendance.as_str() {
                    "Present" => "Late",
                    "Late" => "Excused",
                    _ => "Present",
                }
                .to_string();
                self.client_version += 1;
                self.outbox_count += 1;
                self.active_stage = 1;
                self.push_log(
                    "info",
                    format!(
                        "Phase 1 (Local ACID): Mutated student:101 -> {} (v{}), queued in outbox ({} pending).",
                        self.client_attendance, self.client_version, self.outbox_count
                    ),
                );
                if !self.is_offline && !self.network_drop {
                    self.flush();
                } else {
                    self.push_log(
                        "warn",
                        "Transport unavailable: mutation durably persisted in local outbox.",
                    );
                }
            }
            "toggle_offline" => {
                self.is_offline = !self.is_offline;
                if self.is_offline {
                    self.active_stage = 1;
                    self.push_log("warn", "Client went OFFLINE. Writes will queue locally.");
                } else {
                    self.push_log("success", "Client back ONLINE.");
                    if self.outbox_count > 0 && !self.network_drop {
                        self.flush();
                    }
                }
            }
            "toggle_drop" => {
                self.network_drop = !self.network_drop;
                self.active_stage = 2;
                if self.network_drop {
                    self.push_log("error", "Wire transport simulating PACKET_DROP.");
                } else {
                    self.push_log("success", "Wire transport restored (HEALTHY_STREAM).");
                }
            }
            "flush" => {
                self.flush();
            }
            "merkle_repair" => {
                self.active_stage = 3;
                if self.is_offline || self.network_drop {
                    self.push_log(
                        "error",
                        "Merkle anti-entropy aborted: network unreachable.",
                    );
                } else {
                    self.client_attendance = self.server_attendance.clone();
                    self.client_version = self.server_version;
                    self.client_cursor = self.server_seq;
                    self.outbox_count = 0;
                    self.push_log(
                        "success",
                        format!(
                            "Merkle anti-entropy complete: client reconciled to authoritative SEQ #{} (root 0x{:x}).",
                            self.server_seq,
                            self.server_seq as u64 * 938471
                        ),
                    );
                }
            }
            "set_mode" => {
                if let Some(m) = mode {
                    if matches!(m, "reject" | "lww" | "crdt") {
                        self.conflict_mode = m.to_string();
                        self.push_log("info", format!("Conflict resolution policy set to '{}'.", m));
                    }
                }
            }
            "reset" => {
                *self = Self::default();
            }
            _ => {}
        }
    }

    fn flush(&mut self) {
        if self.outbox_count == 0 {
            self.push_log("info", "Outbox empty; nothing to flush.");
            return;
        }
        if self.is_offline || self.network_drop {
            self.active_stage = 2;
            self.push_log(
                "error",
                format!(
                    "Phase 2 (Wire): Failed to deliver {} outbox frame(s); retrying with backoff.",
                    self.outbox_count
                ),
            );
            return;
        }
        self.active_stage = 3;
        self.server_seq += 1;
        self.server_version = self.client_version;
        self.server_attendance = self.client_attendance.clone();
        self.client_cursor = self.server_seq;
        let flushed = self.outbox_count;
        self.outbox_count = 0;
        self.push_log(
            "success",
            format!(
                "Phase 3 & 4 (Authority -> Reconcile): Committed {} op(s) at SEQ #{}; client reconciled.",
                flushed, self.server_seq
            ),
        );
    }

    pub fn client_pretty(&self) -> String {
        serde_json::to_string_pretty(&serde_json::json!({
            "store": "StoolapLocalStore (ACID)",
            "entity": {
                "id": "student:101",
                "name": "Alice Morgan",
                "attendance": self.client_attendance,
                "version": self.client_version
            },
            "outbox_pending": self.outbox_count,
            "local_cursor": self.client_cursor,
            "mode": if self.is_offline { "OFFLINE" } else { "ONLINE" }
        }))
        .unwrap_or_default()
    }

    pub fn transport_pretty(&self) -> String {
        serde_json::to_string_pretty(&serde_json::json!({
            "transport": "Framed Postcard over QUIC",
            "network_status": if self.network_drop {
                "PACKET_DROP_SIMULATED"
            } else if self.is_offline {
                "DISCONNECTED"
            } else {
                "HEALTHY_STREAM"
            },
            "inflight_packets": self.outbox_count,
            "conflict_policy": self.conflict_mode
        }))
        .unwrap_or_default()
    }

    pub fn server_pretty(&self) -> String {
        serde_json::to_string_pretty(&serde_json::json!({
            "authority": "PostgresNeonAuthority",
            "current_seq": self.server_seq,
            "entity": {
                "id": "student:101",
                "name": "Alice Morgan",
                "attendance": self.server_attendance,
                "version": self.server_version
            },
            "merkle_root": format!("0x{:x}", self.server_seq as u64 * 938471)
        }))
        .unwrap_or_default()
    }
}
