/**
 * Aequora Protocol Interactive Simulator Engine
 * Models 4-phase transaction cycle, offline writes, conflict resolution, and anti-entropy repair.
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

    const transportContent = document.getElementById('stage-2-content');
    if (transportContent) {
      transportContent.textContent = JSON.stringify({
        transport: 'Framed Postcard over QUIC',
        network_status: state.networkDrop ? 'PACKET_DROP_SIMULATED' : (state.isOffline ? 'DISCONNECTED' : 'HEALTHY_STREAM'),
        inflight_packets: state.clientState.outbox.length,
        protocol_version: 'v0.1.0-draft'
      }, null, 2);
    }

    const serverContent = document.getElementById('stage-3-content');
    if (serverContent) {
      serverContent.textContent = JSON.stringify({
        authority: 'PostgresNeonAuthority',
        current_seq: state.serverState.currentSeq,
        journal_entries_count: state.serverState.journal.length,
        entities: state.serverState.entities,
        merkle_root: '0x' + (state.serverState.currentSeq * 938471).toString(16)
      }, null, 2);
    }

    const clientStatus = document.getElementById('client-node-status');
    if (clientStatus) {
      clientStatus.textContent = state.isOffline ? 'OFFLINE' : 'ONLINE';
      clientStatus.className = 'sim-node-status ' + (state.isOffline ? 'offline' : '');
    }

    const netStatus = document.getElementById('network-node-status');
    if (netStatus) {
      netStatus.textContent = state.networkDrop ? 'DROPPING' : (state.isOffline ? 'DISCONNECTED' : 'HEALTHY');
      netStatus.className = 'sim-node-status ' + (state.isOffline || state.networkDrop ? 'offline' : '');
    }

    const offlineBtnLabel = document.getElementById('btn-offline-label');
    if (offlineBtnLabel) {
      offlineBtnLabel.textContent = state.isOffline ? 'Go Online & Sync' : 'Go Offline (Simulate Disconnect)';
    }

    ['sim-stage-1', 'sim-stage-2', 'sim-stage-3'].forEach(function(id, idx) {
      const el = document.getElementById(id);
      if (el) {
        if (activeStage === (idx + 1)) {
          el.classList.add('active');
        } else {
          el.classList.remove('active');
        }
      }
    });
  }

  window.AequoraSimulator = {
    init: function() {
      addLog('Aequora Protocol Simulator initialized.', 'info');
      addLog('Node topology established: Client (Stoolap) <-> Wire (Postcard/QUIC) <-> Authority (Postgres/Neon).', 'info');
      updateVisuals();
    },

    mutateLocalEntity: function() {
      const opId = 'op-' + Math.random().toString(36).substring(2, 8);
      const newStatus = state.clientState.entities['student:101'].attendance === 'Present' ? 'Absent' : 'Present';
      const curVersion = state.clientState.entities['student:101'].version;

      state.clientState.entities['student:101'].attendance = newStatus;
      
      const op = {
        opId: opId,
        entityId: 'student:101',
        baseVersion: curVersion,
        expectedVersion: curVersion + 1,
        payload: { status: newStatus },
        timestamp: Date.now()
      };

      state.clientState.outbox.push(op);
      addLog('[Phase 1: Local ACID Mutation] Enqueued opId=' + opId + ' (attendance=' + newStatus + ') into durable outbox.', 'info');
      updateVisuals(1);

      if (!state.isOffline && !state.networkDrop) {
        this.processOutbox();
      } else {
        addLog('[Offline Mode] Mutation buffered in local outbox pending network reconnection.', 'warn');
      }
    },

    processOutbox: function() {
      const self = this;
      if (state.clientState.outbox.length === 0) return;

      const op = state.clientState.outbox.shift();
      addLog('[Phase 2: Ingestion & Transmission] Streaming Framed Postcard opId=' + op.opId + ' to Authority...', 'info');
      updateVisuals(2);

      setTimeout(function() {
        if (state.networkDrop) {
          addLog('[Network Drop] Packet opId=' + op.opId + ' dropped in flight! Client will retry on lease timeout.', 'error');
          state.clientState.outbox.unshift(op);
          updateVisuals();
          return;
        }

        const serverEntity = state.serverState.entities[op.entityId];
        if (serverEntity.version !== op.baseVersion) {
          addLog('[Conflict Detected] Server version=' + serverEntity.version + ' != Op baseVersion=' + op.baseVersion + '. Enforcing conflict policy [' + state.conflictMode.toUpperCase() + ']...', 'warn');
          self.resolveConflict(op, serverEntity);
          return;
        }

        const nextSeq = ++state.serverState.currentSeq;
        const nextVersion = serverEntity.version + 1;
        state.serverState.entities[op.entityId] = {
          id: op.entityId,
          name: 'Alice Morgan',
          attendance: op.payload.status,
          version: nextVersion
        };
        state.serverState.journal.push({
          seq: nextSeq,
          entityId: op.entityId,
          opId: op.opId,
          version: nextVersion,
          payload: op.payload
        });
        state.serverState.ledger[op.opId] = { seq: nextSeq, status: 'Committed' };

        addLog('[Phase 3: Authoritative Commit] Committed seq=' + nextSeq + ' to Postgres journal (AEQ-INV-003).', 'success');
        updateVisuals(3);

        setTimeout(function() {
          state.clientState.cursor = nextSeq;
          state.clientState.entities[op.entityId].version = nextVersion;
          addLog('[Phase 4: Client Cursor Advance] Local cursor advanced to seq=' + nextSeq + ' (AEQ-INV-004). Sync complete!', 'success');
          updateVisuals(1);
        }, 400);

      }, 400);
    },

    resolveConflict: function(op, serverEntity) {
      if (state.conflictMode === 'reject') {
        addLog('[Conflict Resolution: Reject Stale] Stale write rejected to guarantee Version Monotonicity (AEQ-INV-005).', 'error');
        this.runCatchupReconciliation();
      } else if (state.conflictMode === 'lww') {
        const nextSeq = ++state.serverState.currentSeq;
        const nextVersion = serverEntity.version + 1;
        state.serverState.entities[op.entityId].attendance = op.payload.status;
        state.serverState.entities[op.entityId].version = nextVersion;
        addLog('[Conflict Resolution: LWW] Last-Write-Wins accepted opId=' + op.opId + ' at seq=' + nextSeq + '.', 'warn');
        this.runCatchupReconciliation();
      }
    },

    runCatchupReconciliation: function() {
      const serverEnt = state.serverState.entities['student:101'];
      state.clientState.entities['student:101'] = JSON.parse(JSON.stringify(serverEnt));
      state.clientState.cursor = state.serverState.currentSeq;
      addLog('[Catch-Up Reconciliation] Client synchronized to authoritative state (version=' + serverEnt.version + ', seq=' + state.serverState.currentSeq + ').', 'info');
      updateVisuals();
    },

    toggleOffline: function() {
      state.isOffline = !state.isOffline;
      if (state.isOffline) {
        addLog('[Network Transition] Client went OFFLINE. All local mutations will accumulate in outbox queue.', 'warn');
      } else {
        addLog('[Network Transition] Client went ONLINE. Flushing pending outbox mutations...', 'info');
        while (state.clientState.outbox.length > 0) {
          this.processOutbox();
        }
      }
      updateVisuals();
    },

    simulateRemoteCommit: function() {
      const nextSeq = ++state.serverState.currentSeq;
      const nextVer = state.serverState.entities['student:101'].version + 1;
      state.serverState.entities['student:101'] = {
        id: 'student:101',
        name: 'Alice Morgan',
        attendance: 'Late (Remote Commit)',
        version: nextVer
      };
      state.serverState.journal.push({
        seq: nextSeq,
        entityId: 'student:101',
        opId: 'op-remote-' + Math.random().toString(36).substring(2, 6),
        version: nextVer,
        payload: { status: 'Late (Remote Commit)' }
      });

      addLog('[Remote Concurrent Write] Remote peer committed seq=' + nextSeq + ' (version=' + nextVer + '). Authority version is now ahead of local client.', 'warn');
      updateVisuals(3);
    },

    runAntiEntropyRepair: function() {
      const self = this;
      addLog('[Merkle Anti-Entropy Self-Repair] Exchanging Merkle tree root hashes between Client and Server (AEQ-INV-AE001)...', 'info');
      setTimeout(function() {
        const clientVer = state.clientState.entities['student:101'].version;
        const serverVer = state.serverState.entities['student:101'].version;
        if (clientVer !== serverVer || state.clientState.cursor !== state.serverState.currentSeq) {
          addLog('[Merkle Divergence Detected] Client version=' + clientVer + ' vs Server version=' + serverVer + '. Synthesizing repair batch...', 'warn');
          self.runCatchupReconciliation();
          if (typeof window.showToast === 'function') window.showToast('Merkle self-repair completed with 0 data loss', '🛡️');
        } else {
          addLog('[Merkle Check Pass] Root hashes match perfectly. Zero divergence.', 'success');
          if (typeof window.showToast === 'function') window.showToast('Merkle roots in perfect agreement', '✓');
        }
      }, 500);
    },

    compactOutbox: function() {
      const beforeCount = state.clientState.outbox.length;
      if (beforeCount <= 1) {
        addLog('[Offline Queue Compaction] Outbox already minimal (' + beforeCount + ' items). Nothing to compact.', 'info');
        return;
      }
      const lastOp = state.clientState.outbox[state.clientState.outbox.length - 1];
      state.clientState.outbox = [lastOp];
      addLog('[Offline Queue Compaction] Coalesced ' + beforeCount + ' outbox operations into 1 equivalent operation (AEQ-INV-OQ001).', 'success');
      if (typeof window.showToast === 'function') window.showToast('Compacted outbox from ' + beforeCount + ' to 1 operation', '🧹');
      updateVisuals(1);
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
      addLog('Simulator reset to clean baseline.', 'info');
      updateVisuals();
      if (typeof window.showToast === 'function') window.showToast('Simulator reset to baseline', '🔄');
    }
  };

})();
