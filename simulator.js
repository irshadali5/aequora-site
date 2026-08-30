/**
 * Aequora Protocol Interactive Simulator Engine
 * Models the 4-phase transaction cycle, offline writes, conflict resolution, and anti-entropy repair.
 */
(function() {
  'use strict';

  const state = {
    isOffline: false,
    networkDrop: false,
    conflictMode: 'reject', // 'reject' | 'lww' | 'crdt'
    clientState: {
      entities: {
        'student:101': { id: 'student:101', name: 'Alice Morgan', attendance: 'Present', version: 1 }
      },
      outbox: [],
      cursor: 1,
      lastReconciledSeq: 1
    },
    serverState: {
      entities: {
        'student:101': { id: 'student:101', name: 'Alice Morgan', attendance: 'Present', version: 1 }
      },
      journal: [
        { seq: 1, entityId: 'student:101', opId: 'op-init-001', version: 1, payload: { status: 'Present' } }
      ],
      ledger: { 'op-init-001': { seq: 1, status: 'Committed' } },
      currentSeq: 1
    },
    logs: []
  };

  function addLog(msg, type) {
    type = type || 'info';
    const timestamp = new Date().toISOString().substring(11, 19);
    state.logs.unshift({ timestamp: timestamp, msg: msg, type: type });
    if (state.logs.length > 50) state.logs.pop();
    renderLogs();
  }

  function renderLogs() {
    const logEl = document.getElementById('sim-log-entries');
    if (!logEl) return;
    logEl.innerHTML = state.logs.map(function(l) {
      return '<div class="sim-log-entry ' + l.type + '"><span style="color:var(--text-muted);margin-right:8px;">[' + l.timestamp + ']</span>' + l.msg + '</div>';
    }).join('');
  }

  function updateVisuals(activeStage) {
    activeStage = activeStage || null;
    // Stage 1: Local Store
    const localContent = document.getElementById('stage-1-content');
    if (localContent) {
      localContent.textContent = JSON.stringify({
        store: 'StoolapLocalStore (ACID)',
        entities: state.clientState.entities,
        outbox_pending_count: state.clientState.outbox.length,
        local_cursor: state.clientState.cursor,
        mode: state.isOffline ? 'OFFLINE (Queuing Writes)' : 'ONLINE'
      }, null, 2);
    }

    // Stage 2: Outbox & Wire Frame
    const wireContent = document.getElementById('stage-2-content');
    if (wireContent) {
      const topOp = state.clientState.outbox[0] || null;
      wireContent.textContent = JSON.stringify({
        protocol_frame: 'AEQ1 / Postcard over HTTPS',
        admission_budget: 'Verified (Tenant: tenant_demo)',
        active_batch_size: state.clientState.outbox.length,
        pending_operation: topOp ? {
          op_id: topOp.opId,
          correlation_id: topOp.correlationId,
          expected_version: topOp.expectedVersion,
          type: topOp.type
        } : 'None (Queue Empty)',
        network_status: state.isOffline ? 'DISCONNECTED' : (state.networkDrop ? 'SIMULATED_DROP' : 'CONNECTED')
      }, null, 2);
    }

    // Stage 3: Server Authority
    const serverContent = document.getElementById('stage-3-content');
    if (serverContent) {
      serverContent.textContent = JSON.stringify({
        store: 'PostgresAuthoritativeStore',
        entities: state.serverState.entities,
        authoritative_sequence: state.serverState.currentSeq,
        journal_events_count: state.serverState.journal.length,
        idempotency_ledger_keys: Object.keys(state.serverState.ledger).length
      }, null, 2);
    }

    // Stage 4: Reconciler
    const reconcilerContent = document.getElementById('stage-4-content');
    if (reconcilerContent) {
      reconcilerContent.textContent = JSON.stringify({
        reconciliation_status: 'Idle',
        applied_cursor: state.clientState.cursor,
        last_reconciled_seq: state.clientState.lastReconciledSeq,
        active_conflict_policy: state.conflictMode.toUpperCase(),
        invariant_check: 'AEQ-INV-001 (Idempotent Authority): PASS'
      }, null, 2);
    }

    // Highlight active stage card
    for (let i = 1; i <= 4; i++) {
      const card = document.getElementById('sim-stage-' + i);
      if (card) {
        if (activeStage === i) {
          card.classList.add('active');
        } else if (activeStage === null) {
          card.classList.remove('active');
        }
      }
    }
  }

  // Simulator Actions
  window.AequoraSim = {
    init: function() {
      addLog('Aequora Protocol Simulator initialized. Initial state: Online, cursor=1.', 'info');
      updateVisuals();
    },

    toggleOffline: function() {
      state.isOffline = !state.isOffline;
      const btn = document.getElementById('sim-btn-offline');
      if (btn) {
        btn.innerHTML = state.isOffline ? '🌐 Reconnect Network' : '🔌 Go Offline';
        btn.style.borderColor = state.isOffline ? 'var(--status-warning)' : '';
      }
      addLog(state.isOffline ? 'Client went OFFLINE. Future mutations will append to local outbox.' : 'Client RECONNECTED to network.', state.isOffline ? 'warn' : 'info');
      updateVisuals();
    },

    toggleNetworkDrop: function() {
      state.networkDrop = !state.networkDrop;
      const btn = document.getElementById('sim-btn-drop');
      if (btn) {
        btn.innerHTML = state.networkDrop ? '📡 Restore Network Packets' : '⚠️ Simulate Response Drop';
        btn.style.borderColor = state.networkDrop ? 'var(--status-danger)' : '';
      }
      addLog(state.networkDrop ? 'Simulating response loss: Server commits but response fails on wire.' : 'Network responses restored to normal.', state.networkDrop ? 'warn' : 'info');
      updateVisuals();
    },

    setConflictPolicy: function(mode) {
      state.conflictMode = mode;
      addLog('Conflict Policy switched to: ' + mode.toUpperCase(), 'info');
      updateVisuals();
    },

    executeLocalMutation: function(status) {
      status = status || 'Absent';
      const opId = 'op-' + Math.random().toString(36).substring(2, 9);
      const corrId = 'corr-' + Math.random().toString(36).substring(2, 9);
      const curVersion = state.clientState.entities['student:101'].version;

      // Phase 1: Local ACID Mutation + Outbox append
      state.clientState.entities['student:101'] = {
        id: 'student:101',
        name: 'Alice Morgan',
        attendance: status,
        version: curVersion
      };

      state.clientState.outbox.push({
        opId: opId,
        correlationId: corrId,
        entityId: 'student:101',
        type: 'UpdateAttendance',
        payload: { status: status },
        expectedVersion: curVersion,
        createdAt: Date.now()
      });

      addLog('[Phase 1 Local Tx] Updated local student:101 attendance to "' + status + '" & enqueued ' + opId + ' into outbox.', 'info');
      updateVisuals(1);

      if (!state.isOffline) {
        const self = this;
        setTimeout(function() {
          self.runSyncCycle();
        }, 600);
      }
    },

    runSyncCycle: function() {
      const self = this;
      if (state.clientState.outbox.length === 0) {
        addLog('Sync cycle invoked: Outbox is empty, syncing catch-up journal events.', 'info');
        this.runCatchupReconciliation();
        return;
      }

      if (state.isOffline) {
        addLog('Cannot sync: Client is currently offline.', 'warn');
        return;
      }

      const op = state.clientState.outbox[0];

      // Phase 2: Frame & Transport
      updateVisuals(2);
      addLog('[Phase 2 Transport] Encoded ' + op.opId + ' into AEQ1 Postcard frame. Sending via HTTPS to Axum gateway.', 'info');

      setTimeout(function() {
        // Phase 3: Server Authority Commit
        updateVisuals(3);
        
        // Check idempotency ledger
        if (state.serverState.ledger[op.opId]) {
          addLog('[Phase 3 Authority] AEQ-INV-001: Idempotent hit for ' + op.opId + '. Returning cached result without re-executing.', 'info');
        } else {
          const currentServerEntity = state.serverState.entities[op.entityId];
          if (currentServerEntity && currentServerEntity.version !== op.expectedVersion) {
            // Version mismatch conflict!
            addLog('[Phase 3 Authority Conflict] Expected version ' + op.expectedVersion + ' but server is at version ' + currentServerEntity.version + '!', 'warn');
            
            if (state.conflictMode === 'reject') {
              addLog('[Conflict Policy: Reject] Server rejected ' + op.opId + ' with VersionMismatch error.', 'warn');
              state.clientState.outbox.shift();
              updateVisuals(4);
              return;
            } else if (state.conflictMode === 'lww') {
              addLog('[Conflict Policy: LWW] Server forced Last-Write-Wins update for ' + op.opId + '.', 'info');
            }
          }

          // Authoritative commit
          const nextSeq = ++state.serverState.currentSeq;
          const nextVer = (currentServerEntity ? currentServerEntity.version : 0) + 1;

          state.serverState.entities[op.entityId] = {
            id: op.entityId,
            name: 'Alice Morgan',
            attendance: op.payload.status,
            version: nextVer
          };

          state.serverState.journal.push({
            seq: nextSeq,
            entityId: op.entityId,
            opId: op.opId,
            version: nextVer,
            payload: op.payload
          });

          state.serverState.ledger[op.opId] = { seq: nextSeq, status: 'Committed' };

          addLog('[Phase 3 Authority Commit] Atomic commit: seq=' + nextSeq + ', version=' + nextVer + ', journal written.', 'success');
        }

        if (state.networkDrop) {
          addLog('[Network Drop] Server committed successfully, but response was lost on return network wire!', 'warn');
          addLog('[Retry Simulation] Client will retry with stable OperationId on next tick.', 'info');
          updateVisuals(2);
          return;
        }

        setTimeout(function() {
          // Phase 4: Client Reconciliation
          updateVisuals(4);
          state.clientState.outbox.shift(); // Remove acknowledged op
          state.clientState.cursor = state.serverState.currentSeq;
          state.clientState.lastReconciledSeq = state.serverState.currentSeq;
          state.clientState.entities['student:101'].version = state.serverState.entities['student:101'].version;

          addLog('[Phase 4 Reconciliation] Client applied server ACK, popped outbox, bumped cursor to ' + state.clientState.cursor + '.', 'success');
          updateVisuals(null);
        }, 700);

      }, 700);
    },

    runCatchupReconciliation: function() {
      if (state.clientState.cursor < state.serverState.currentSeq) {
        const missedEvents = state.serverState.journal.filter(function(j) { return j.seq > state.clientState.cursor; });
        missedEvents.forEach(function(e) {
          state.clientState.entities[e.entityId] = {
            id: e.entityId,
            name: 'Alice Morgan',
            attendance: e.payload.status,
            version: e.version
          };
        });
        state.clientState.cursor = state.serverState.currentSeq;
        addLog('Catch-up reconciled ' + missedEvents.length + ' events. Local cursor -> ' + state.clientState.cursor + '.', 'success');
      } else {
        addLog('Client is already fully synchronized with authoritative state.', 'info');
      }
      updateVisuals();
    },

    simulateConflict: function() {
      // Simulate remote device changing server state first
      const nextSeq = ++state.serverState.currentSeq;
      const nextVer = state.serverState.entities['student:101'].version + 1;
      state.serverState.entities['student:101'] = {
        id: 'student:101',
        name: 'Alice Morgan',
        attendance: 'Late (Remote Device Commit)',
        version: nextVer
      };
      state.serverState.journal.push({
        seq: nextSeq,
        entityId: 'student:101',
        opId: 'op-remote-' + Math.random().toString(36).substring(2, 6),
        version: nextVer,
        payload: { status: 'Late (Remote Device Commit)' }
      });

      addLog('[Remote Device Write] Remote peer committed seq=' + nextSeq + ', version=' + nextVer + '. Server version is now higher than local client.', 'warn');
      updateVisuals();
    },

    runAntiEntropyRepair: function() {
      const self = this;
      addLog('[Anti-Entropy Self-Repair] Exchanging Merkle tree root hashes between Client and Server...', 'info');
      setTimeout(function() {
        const clientVer = state.clientState.entities['student:101'].version;
        const serverVer = state.serverState.entities['student:101'].version;
        if (clientVer !== serverVer || state.clientState.cursor !== state.serverState.currentSeq) {
          addLog('[Merkle Divergence Detected] Local version=' + clientVer + ' vs Server version=' + serverVer + '. Synthesizing repair plan...', 'warn');
          self.runCatchupReconciliation();
        } else {
          addLog('[Merkle Check Pass] Root hashes match perfectly. Zero divergence.', 'success');
        }
      }, 500);
    },

    reset: function() {
      state.isOffline = false;
      state.networkDrop = false;
      state.conflictMode = 'reject';
      state.clientState = {
        entities: {
          'student:101': { id: 'student:101', name: 'Alice Morgan', attendance: 'Present', version: 1 }
        },
        outbox: [],
        cursor: 1,
        lastReconciledSeq: 1
      };
      state.serverState = {
        entities: {
          'student:101': { id: 'student:101', name: 'Alice Morgan', attendance: 'Present', version: 1 }
        },
        journal: [
          { seq: 1, entityId: 'student:101', opId: 'op-init-001', version: 1, payload: { status: 'Present' } }
        ],
        ledger: { 'op-init-001': { seq: 1, status: 'Committed' } },
        currentSeq: 1
      };
      state.logs = [];
      addLog('Simulator reset to fresh baseline.', 'info');
      updateVisuals();
    }
  };

})();
