// Auto-generated Aequora Invariant Registry Dataset
window.AEQUORA_INVARIANTS_DATA = [
  {
    "code": "AEQ-INV-001",
    "number": 1,
    "name": "IdempotentAuthority",
    "description": "One operation identifier produces at most one authoritative logical effect.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-002",
    "number": 2,
    "name": "LocalIntentAtomicity",
    "description": "A committed local synchronizable mutation has durable outbox intent and vice versa.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-003",
    "number": 3,
    "name": "AuthoritativePublicationAtomicity",
    "description": "Accepted authority state, journal publication, and ledger result commit atomically.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-004",
    "number": 4,
    "name": "CursorSafety",
    "description": "A cursor advances only after all required preceding events are durably applied.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-005",
    "number": 5,
    "name": "VersionMonotonicity",
    "description": "An authoritative entity version never decreases.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-006",
    "number": 6,
    "name": "NoUnauthorizedCommit",
    "description": "An unauthorized operation never becomes authoritative.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-007",
    "number": 7,
    "name": "RetryPreservation",
    "description": "Retrying an operation cannot create an additional logical effect.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-008",
    "number": 8,
    "name": "ReconciliationIdempotency",
    "description": "Applying the same authoritative event repeatedly has one logical effect.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-009",
    "number": 9,
    "name": "TombstoneSafety",
    "description": "A stale update cannot silently resurrect a tombstoned entity.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-010",
    "number": 10,
    "name": "TimelineSafety",
    "description": "A cursor cannot cross incompatible authority epochs.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-011",
    "number": 11,
    "name": "UniqueEventIdentity",
    "description": "Every authoritative event has one stable identity.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-012",
    "number": 12,
    "name": "EventCorrelation",
    "description": "Every authoritative event belongs to exactly one correlation chain.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-013",
    "number": 13,
    "name": "RetryLineagePreservation",
    "description": "A retry cannot alter the original operation lineage.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-014",
    "number": 14,
    "name": "DerivedLineagePreservation",
    "description": "A derived event or job retains its parent's correlation chain.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-015",
    "number": 15,
    "name": "TenantLineageSafety",
    "description": "Correlation queries and lineage records never cross tenant boundaries.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-016",
    "number": 16,
    "name": "CausalityAcyclic",
    "description": "Direct causal ancestry is acyclic.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-017",
    "number": 17,
    "name": "AntiEntropyRootAgreement",
    "description": "Compatible matching roots detect no divergence in the covered scope.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-018",
    "number": 18,
    "name": "RepairAuthoritySafety",
    "description": "Replica repair cannot mutate authoritative state from client data.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-019",
    "number": 19,
    "name": "RepairIntentPreservation",
    "description": "Repair retains exact pending operation intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-020",
    "number": 20,
    "name": "SameVersionDigestSafety",
    "description": "Same-version canonical mismatch is an integrity anomaly.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-021",
    "number": 21,
    "name": "IntegrityCursorIsolation",
    "description": "Integrity verification never advances normal synchronization progress.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-022",
    "number": 22,
    "name": "QueueSemanticEquivalence",
    "description": "Declared compaction preserves observable application semantics.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-023",
    "number": 23,
    "name": "DeliveredPayloadImmutability",
    "description": "Possibly delivered operation identities retain an immutable semantic envelope.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-024",
    "number": 24,
    "name": "QueueDependencySafety",
    "description": "Compaction cannot remove an operation still required by an active dependency.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-025",
    "number": 25,
    "name": "QueueIntentPreservation",
    "description": "Storage optimization alone cannot discard pending user intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-026",
    "number": 26,
    "name": "RebaseIdentitySafety",
    "description": "Rebase retains identity only when semantic intent is unchanged.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-027",
    "number": 27,
    "name": "SensitiveOperationSafety",
    "description": "Sensitive operations remain noncompactable without explicit certification.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-028",
    "number": 28,
    "name": "LocalFenceUniqueness",
    "description": "Only one fencing epoch is current for a persistent local store.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-029",
    "number": 29,
    "name": "StaleLeaderCommitSafety",
    "description": "Stale leaders cannot commit leader-exclusive local state.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-030",
    "number": 30,
    "name": "FollowerMutationSafety",
    "description": "Domain mutation plus outbox append remains follower-safe.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-031",
    "number": 31,
    "name": "LocalLeadershipLiveness",
    "description": "An eligible follower can take over after lease expiry.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-032",
    "number": 32,
    "name": "LeadershipIntentPreservation",
    "description": "Leadership changes preserve pending semantic intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-033",
    "number": 33,
    "name": "StoreGenerationSafety",
    "description": "Store generation changes invalidate earlier coordinator assumptions.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-034",
    "number": 34,
    "name": "QosSemanticSafety",
    "description": "Scheduling cannot alter operation identity, payload, or dependencies.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-035",
    "number": 35,
    "name": "QosIntentPreservation",
    "description": "Deferred work remains durable and retryable.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-036",
    "number": 36,
    "name": "QosBatchBounds",
    "description": "Scheduler batches never exceed local hard limits.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-037",
    "number": 37,
    "name": "QosStarvationFreedom",
    "description": "Weighted fairness and aging prevent permanent eligible-work starvation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-038",
    "number": 38,
    "name": "QosServerHintSafety",
    "description": "Server load hints can reduce work but cannot discard it.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-039",
    "number": 39,
    "name": "QosLeadershipRetrySafety",
    "description": "Leadership changes preserve durable retry timing and identities.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-040",
    "number": 40,
    "name": "ScopeCursorBinding",
    "description": "A scope cursor is valid only for one exact identity, version, and generation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-041",
    "number": 41,
    "name": "ScopeAuthorizationSafety",
    "description": "Authorized resolution and projection cannot expose out-of-scope data.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-042",
    "number": 42,
    "name": "ScopeContractionSafety",
    "description": "Contraction deactivates removed membership before the new version is active.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-043",
    "number": 43,
    "name": "ScopeRemovalDistinction",
    "description": "Scope-local removal never asserts authoritative domain deletion.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-044",
    "number": 44,
    "name": "ScopeSharedMembershipSafety",
    "description": "Removing one membership cannot erase an entity referenced by another active scope.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-045",
    "number": 45,
    "name": "ScopeRevokedIntentSafety",
    "description": "Revoked pending intent cannot remain eligible for transmission.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-046",
    "number": 46,
    "name": "ScopeExpansionAtomicity",
    "description": "Expansion data cannot become active before its bootstrap is complete.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-047",
    "number": 47,
    "name": "LiveHintLossSafety",
    "description": "Durable convergence never depends on live hint delivery.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-048",
    "number": 48,
    "name": "LiveNoStateMutation",
    "description": "A live hint cannot directly mutate cursor or replica state.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-049",
    "number": 49,
    "name": "LiveScopeIsolation",
    "description": "Live fan-out never intentionally crosses an unauthorized scope boundary.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-050",
    "number": 50,
    "name": "LiveBackpressureBound",
    "description": "Every slow-consumer hint queue has a hard bound.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-051",
    "number": 51,
    "name": "LiveLeadershipCatchUp",
    "description": "Leadership handoff uses immediate durable catch-up instead of hint replay.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-052",
    "number": 52,
    "name": "ImportIdentityDeterminism",
    "description": "Retry maps one source record to one stable target identity.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-053",
    "number": 53,
    "name": "ImportCheckpointSafety",
    "description": "Checkpoints never advance beyond atomically committed target data.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-054",
    "number": 54,
    "name": "ImportCutoverVerification",
    "description": "Cutover cannot occur before every required verification succeeds.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-055",
    "number": 55,
    "name": "ImportBaselineSafety",
    "description": "Baseline seeding does not fabricate per-row synchronization history.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-056",
    "number": 56,
    "name": "ImportJournalVisibility",
    "description": "Post-activation imported authority changes remain journal-visible.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-057",
    "number": 57,
    "name": "ImportQuarantineSafety",
    "description": "Quarantined records cannot count silently as successful imports.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-058",
    "number": 58,
    "name": "BootstrapCursorActivationSafety",
    "description": "A bootstrap cursor activates only with its complete durable generation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-059",
    "number": 59,
    "name": "BootstrapBoundaryConsistency",
    "description": "Published chunks all belong to one consistent boundary.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-060",
    "number": 60,
    "name": "BootstrapStagingIsolation",
    "description": "Partial staging is never exposed as an active scope.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-061",
    "number": 61,
    "name": "BootstrapChunkIdempotency",
    "description": "Chunk retry cannot duplicate final entities.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-062",
    "number": 62,
    "name": "BootstrapIntentPreservation",
    "description": "Rebootstrap preserves pending local intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-063",
    "number": 63,
    "name": "BootstrapDeltaConvergence",
    "description": "Snapshot plus delta replay converges with continuous replication.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-064",
    "number": 64,
    "name": "ProfileOperationCompatibility",
    "description": "Operation semantics must remain compatible with their aggregate profile.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-065",
    "number": 65,
    "name": "ProfileCapabilitySafety",
    "description": "An adapter must prove every capability required by a registered profile.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-066",
    "number": 66,
    "name": "ProfileImmutableAppendOnly",
    "description": "Immutable append-only aggregates cannot lose or rewrite accepted intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-067",
    "number": 67,
    "name": "ProfileStrongAggregateAtomicity",
    "description": "Strong aggregates require atomic aggregate commits and compare-and-swap.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-068",
    "number": 68,
    "name": "ProfileDerivedAuthoritySafety",
    "description": "Derived projections are never accepted as client authority.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-069",
    "number": 69,
    "name": "ProfileNoImplicitLastWriterWins",
    "description": "Unknown operations cannot silently fall back to last-writer-wins.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-070",
    "number": 70,
    "name": "DeterministicPlanEquivalence",
    "description": "Identical captured decisions produce equivalent canonical plans.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-071",
    "number": 71,
    "name": "DeterministicInputCapture",
    "description": "Domain decisions cannot depend on uncaptured time or randomness.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-072",
    "number": 72,
    "name": "ReplaySideEffectIsolation",
    "description": "Replay cannot invoke a real external side effect.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-073",
    "number": 73,
    "name": "ReplayCommittedInputImmutability",
    "description": "A committed operation cannot acquire different execution inputs on retry.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-074",
    "number": 74,
    "name": "ReplayHandlerVersionSafety",
    "description": "Handler semantic version changes are explicit and compatibility-tested.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-075",
    "number": 75,
    "name": "ReplayPolicyVersionSafety",
    "description": "Mutable policy/config affecting decisions is explicitly versioned and captured.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-076",
    "number": 76,
    "name": "AuditRequiredAtomicity",
    "description": "Required audit evidence commits with the authoritative mutation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-077",
    "number": 77,
    "name": "AuditRetryDeduplication",
    "description": "A transport retry cannot duplicate one logical business audit effect.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-078",
    "number": 78,
    "name": "AuditActorTruthfulness",
    "description": "System and service work cannot be attributed to an invented user.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-079",
    "number": 79,
    "name": "AuditAppendOnlyCorrection",
    "description": "Canonical audit history is append-only and corrections reference prior events.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-080",
    "number": 80,
    "name": "AuditSensitiveValueSafety",
    "description": "Sensitive values follow an explicit field audit policy.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-081",
    "number": 81,
    "name": "AuditExplanationAuthorization",
    "description": "Explanation queries cannot bypass current authorization.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-082",
    "number": 82,
    "name": "AuditChainContinuity",
    "description": "Chained audit events reference the prior valid partition hash.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-083",
    "number": 83,
    "name": "AuditTamperDetection",
    "description": "Audit integrity failures surface and are never silently repaired.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-084",
    "number": 84,
    "name": "AuditFieldProvenanceAccuracy",
    "description": "Authoritative field provenance identifies its latest committed audit/event mutation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-085",
    "number": 85,
    "name": "GovernanceTombstoneGcSafety",
    "description": "Tombstones remain while a valid retained client can resume before deletion.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-086",
    "number": 86,
    "name": "GovernanceJournalFloorSafety",
    "description": "Clients below the journal floor rebootstrap instead of continuing incrementally.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-087",
    "number": 87,
    "name": "GovernanceLegalHoldPrecedence",
    "description": "Active holds override normal retention purge.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-088",
    "number": 88,
    "name": "GovernanceRequiredEvidenceSafety",
    "description": "Erasure retains or minimizes policy-required evidence explicitly.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-089",
    "number": 89,
    "name": "GovernanceSurfaceCompletion",
    "description": "Completion requires successful verification from every required storage surface.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-090",
    "number": 90,
    "name": "GovernanceOffboardingWriteFence",
    "description": "Tenant write authority is revoked before destructive offboarding purge.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-091",
    "number": 91,
    "name": "GovernanceRestoreReconciliation",
    "description": "Restore reapplies erasures and revocations before serving traffic.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-092",
    "number": 92,
    "name": "GovernanceResurrectionSafety",
    "description": "Retired stale clients cannot resurrect physically purged identities.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-093",
    "number": 93,
    "name": "GovernanceCopyCoverage",
    "description": "Registered sensitive copies participate in governance plans.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-094",
    "number": 94,
    "name": "CryptoArtifactAuthenticity",
    "description": "Signed artifacts verify under a trusted key authorized for their purpose.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-095",
    "number": 95,
    "name": "CryptoTenantBinding",
    "description": "Tenant context is cryptographically bound to signed and encrypted artifacts.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-096",
    "number": 96,
    "name": "CryptoRotationHistory",
    "description": "Rotation preserves historical verification through immutable key identities.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-097",
    "number": 97,
    "name": "CryptoRevocationSafety",
    "description": "Revoked keys cannot create new signatures or ciphertext.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-098",
    "number": 98,
    "name": "CryptoSecretHandling",
    "description": "Secret key material never enters ordinary serializable evidence.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-099",
    "number": 99,
    "name": "CryptoFailClosed",
    "description": "Required cryptographic verification fails closed.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-100",
    "number": 100,
    "name": "CryptoE2eSemanticBoundary",
    "description": "Opaque payloads cannot hide server-side decision fields.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-101",
    "number": 101,
    "name": "CryptoErasureCompletion",
    "description": "Erasure completion requires destruction of every usable decrypting key copy.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-102",
    "number": 102,
    "name": "CryptoSignedOperationImmutability",
    "description": "A possibly delivered operation identity retains one signed semantic payload.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-103",
    "number": 103,
    "name": "AuthoritySingleWriter",
    "description": "At most one unfenced authority instance accepts writes for a timeline.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-104",
    "number": 104,
    "name": "AuthorityCursorEpochBinding",
    "description": "A cursor never crosses authority epochs as incremental continuation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-105",
    "number": 105,
    "name": "AuthorityDivergenceEpoch",
    "description": "Divergent or restored history receives a new epoch unless continuity is proven.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-106",
    "number": 106,
    "name": "AuthorityRollbackSafety",
    "description": "A client never silently accepts a lower trusted authority epoch.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-107",
    "number": 107,
    "name": "AuthorityNoAutomaticForkMerge",
    "description": "Fork detection never automatically merges authoritative histories.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-108",
    "number": 108,
    "name": "AuthorityOperationRecoveryPolicy",
    "description": "Ambiguous old-epoch operations follow explicit recovery policy.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-109",
    "number": 109,
    "name": "AuthorityOldPrimaryFence",
    "description": "A promoted fence prevents the old primary from committing.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-110",
    "number": 110,
    "name": "AuthorityLosslessEpochContinuity",
    "description": "Proven lossless infrastructure failover retains the epoch.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-111",
    "number": 111,
    "name": "AuthorityArtifactEpochBinding",
    "description": "Timeline-dependent artifacts bind to their authority epoch.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-112",
    "number": 112,
    "name": "RegionSingleWriter",
    "description": "Regional topology never creates another authoritative writer.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-113",
    "number": 113,
    "name": "RegionAtLeastWatermark",
    "description": "`AtLeast` reads require a current-epoch verified apply watermark.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-114",
    "number": 114,
    "name": "RegionSessionMonotonicity",
    "description": "Session reads never intentionally return below the caller watermark.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-115",
    "number": 115,
    "name": "RegionEpochIsolation",
    "description": "Wrong-epoch replicas and caches are never served as current.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-116",
    "number": 116,
    "name": "RegionFailureAuthoritySafety",
    "description": "Regional infrastructure failure cannot create a write timeline.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-117",
    "number": 117,
    "name": "RegionFallbackSafety",
    "description": "Fallback never silently weakens endpoint consistency.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-118",
    "number": 118,
    "name": "RegionArtifactIntegrity",
    "description": "Edge transport cannot change artifact authority or integrity.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-119",
    "number": 119,
    "name": "RegionResidencyCoverage",
    "description": "Tenant residency constrains every regional placement.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-120",
    "number": 120,
    "name": "RegionGovernanceCoverage",
    "description": "Governance completion includes every required regional copy.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-121",
    "number": 121,
    "name": "LoadBoundedQueues",
    "description": "Every in-memory work queue has an explicit configured bound.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-122",
    "number": 122,
    "name": "LoadPreMutationRejection",
    "description": "Overload rejection happens before authoritative mutation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-123",
    "number": 123,
    "name": "LoadTenantFairness",
    "description": "Tenant fairness preserves globally reserved opportunity.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-124",
    "number": 124,
    "name": "LoadSlowClientBound",
    "description": "Slow live clients cannot consume unbounded memory.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-125",
    "number": 125,
    "name": "LoadPriorityStarvationSafety",
    "description": "Bulk and maintenance cannot permanently starve higher-value work.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-126",
    "number": 126,
    "name": "LoadRetryJitterSafety",
    "description": "Retry guidance retains client-side jitter and backoff.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-127",
    "number": 127,
    "name": "LoadDurableIntentSafety",
    "description": "Required durable work never exists only in an in-memory queue.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-128",
    "number": 128,
    "name": "LoadConsistencySafety",
    "description": "Overload never silently weakens consistency.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-129",
    "number": 129,
    "name": "LoadAdmissionOrdering",
    "description": "Limits are acquired before entering the protected resource domain.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-130",
    "number": 130,
    "name": "PerformanceBoundedMemory",
    "description": "Every externally driven collection and queue has explicit item and byte bounds.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-131",
    "number": 131,
    "name": "PerformanceStreamingLargeObjects",
    "description": "Large snapshots, blobs, and exports do not require full in-memory materialization.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-132",
    "number": 132,
    "name": "PerformanceCpuIsolation",
    "description": "CPU-heavy work cannot run unbounded on an asynchronous I/O worker.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-133",
    "number": 133,
    "name": "PerformanceCorrectnessPreservation",
    "description": "Performance changes preserve every semantic and durability guarantee.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-134",
    "number": 134,
    "name": "PerformanceImmutableHotState",
    "description": "Hot registries and configuration use immutable versioned snapshots.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-135",
    "number": 135,
    "name": "PerformanceReproducibility",
    "description": "Accepted optimization evidence is bound to a reproducible workload and measured phase.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-136",
    "number": 136,
    "name": "PerformancePagedUiState",
    "description": "Reactive UI state remains a bounded query-derived page rather than a database mirror.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-137",
    "number": 137,
    "name": "PerformanceBlobReferences",
    "description": "Large binary domain content uses bounded streaming blob references.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-138",
    "number": 138,
    "name": "PerformanceEarlyAdmission",
    "description": "Admission and frame limits reject work before expensive allocation or execution.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-139",
    "number": 139,
    "name": "ClientIntentPreservation",
    "description": "Resource pressure cannot silently discard unsynchronized durable user intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-140",
    "number": 140,
    "name": "ClientCursorDurability",
    "description": "Client cursors advance only after durable local application.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-141",
    "number": 141,
    "name": "ClientRequiredDirective",
    "description": "Required security/governance directives are never silently ignored.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-142",
    "number": 142,
    "name": "ClientBoundedLargeObject",
    "description": "Large bootstrap and blob work stays memory-bounded on supported client profiles.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-143",
    "number": 143,
    "name": "ClientCheckpointRecovery",
    "description": "Every background unit leaves restart-recoverable durable state.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-144",
    "number": 144,
    "name": "ClientPendingBaseEviction",
    "description": "Eviction cannot remove base state pinned by unresolved pending intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-145",
    "number": 145,
    "name": "ClientLocalCommitAtomicity",
    "description": "Local-first success requires atomic domain mutation and outbox commit.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-146",
    "number": 146,
    "name": "ClientSemanticParity",
    "description": "Resource profiles change limits and timing, never consistency semantics.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-147",
    "number": 147,
    "name": "ClientTelemetryPrivacy",
    "description": "Server-visible resource capability is coarse and never authorization evidence.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-148",
    "number": 148,
    "name": "CompatExplicitVersionContext",
    "description": "Messages are decoded only with explicit protocol, kind, and payload-version context.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-149",
    "number": 149,
    "name": "CompatRequiredCapabilitySafety",
    "description": "Required safety or semantic capabilities never silently downgrade.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-150",
    "number": 150,
    "name": "CompatPossiblySentImmutability",
    "description": "Possibly-sent operations retain immutable schema and payload semantics.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-151",
    "number": 151,
    "name": "CompatStableIdReservation",
    "description": "Removed protocol and capability IDs are permanently reserved.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-152",
    "number": 152,
    "name": "CompatFleetActivationSafety",
    "description": "Fleet capabilities are complete before a new required feature activates.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-153",
    "number": 153,
    "name": "CompatUpgradeIntentPreservation",
    "description": "Upgrade-required state preserves durable local user intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-154",
    "number": 154,
    "name": "CompatRetryHorizon",
    "description": "Operation schema support covers the retry horizon or yields explicit recovery.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-155",
    "number": 155,
    "name": "CompatAuthorityEpochIndependence",
    "description": "Protocol changes remain independent from authority epoch changes.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-156",
    "number": 156,
    "name": "CompatPolicyAuditability",
    "description": "Compatibility policy is versioned, auditable, and fail-closed.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-157",
    "number": 157,
    "name": "MetadataStoreSchemaDeclaration",
    "description": "Every durable store declares one supported internal metadata schema before operation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-158",
    "number": 158,
    "name": "MetadataLedgerOperationIdentity",
    "description": "Operation ledger identity is unique and semantic payload drift is rejected.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-159",
    "number": 159,
    "name": "MetadataClientCursorAtomicity",
    "description": "Authoritative client apply and cursor advancement share one local transaction.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-160",
    "number": 160,
    "name": "MetadataAuthoritativeAtomicity",
    "description": "Required authority metadata commits atomically with its business mutation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-161",
    "number": 161,
    "name": "MetadataSnapshotPublicationSafety",
    "description": "Published snapshots contain only durable verified chunks from one boundary.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-162",
    "number": 162,
    "name": "MetadataAdapterSemanticEquivalence",
    "description": "Physical adapters preserve logical metadata semantics.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-163",
    "number": 163,
    "name": "MetadataStaleFenceRejection",
    "description": "Stale fencing tokens cannot update durable metadata state.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-164",
    "number": 164,
    "name": "MetadataMigrationIntentPreservation",
    "description": "Internal migrations preserve pending intent or leave no partial migration.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-165",
    "number": 165,
    "name": "MetadataSecretKeyExclusion",
    "description": "Ordinary metadata records never contain private key material.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-166",
    "number": 166,
    "name": "JobDurableBeforeExecution",
    "description": "Required asynchronous work is durable before execution can be depended upon.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-167",
    "number": 167,
    "name": "JobCurrentFenceOnly",
    "description": "Only the current fence holder may checkpoint or terminally transition a job.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-168",
    "number": 168,
    "name": "JobCommittedSideEffectIntent",
    "description": "Domain-side external effects require a committed immutable intent.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-169",
    "number": 169,
    "name": "JobAuthoritativeResultOperation",
    "description": "Workers submit business mutations through authoritative domain handlers.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-170",
    "number": 170,
    "name": "JobExplicitAmbiguityRecovery",
    "description": "Ambiguous provider outcomes follow an explicit recovery policy.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-171",
    "number": 171,
    "name": "JobDurableState",
    "description": "Required job and workflow state is never process-memory-only.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-172",
    "number": 172,
    "name": "JobStaleWorkerRejection",
    "description": "Expired stale workers cannot overwrite a newer claim.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-173",
    "number": 173,
    "name": "JobBoundedCheckpoint",
    "description": "Long-running jobs checkpoint bounded progress.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-174",
    "number": 174,
    "name": "JobBoundedRetry",
    "description": "Retry scheduling is backed off and cannot hot-loop.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-175",
    "number": 175,
    "name": "AdminNoDomainBypass",
    "description": "Admin mutations cannot bypass the responsible correctness service.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-176",
    "number": 176,
    "name": "AdminDurableAttribution",
    "description": "High-risk admin mutations have authenticated durable attribution.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-177",
    "number": 177,
    "name": "AdminPayloadImmutability",
    "description": "An admin idempotency identity cannot change its action payload.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-178",
    "number": 178,
    "name": "AdminReviewedPlanBinding",
    "description": "Destructive execution binds the exact reviewed non-stale plan.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-179",
    "number": 179,
    "name": "AdminServerAuthorization",
    "description": "Admin authorization is evaluated by the server-side core.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-180",
    "number": 180,
    "name": "AdminPrivateKeyExclusion",
    "description": "Admin responses never expose private cryptographic key material.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-181",
    "number": 181,
    "name": "AdminOverrideSeparation",
    "description": "Force operations remain distinct and more strongly guarded.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-182",
    "number": 182,
    "name": "AdminDataPlaneIndependence",
    "description": "Data-plane correctness does not depend on control-plane availability.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-183",
    "number": 183,
    "name": "AdminVerifiedCompletion",
    "description": "High-risk completion requires verified postconditions.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-184",
    "number": 184,
    "name": "DiagnosticNonAuthoritative",
    "description": "Diagnostic evidence never becomes authoritative business state.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-185",
    "number": 185,
    "name": "DiagnosticSecretExclusion",
    "description": "Ordinary bundles exclude secret material by construction.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-186",
    "number": 186,
    "name": "DiagnosticManifestCompleteness",
    "description": "Every bundle declares schema, scope, completeness, and content digest.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-187",
    "number": 187,
    "name": "DiagnosticReplaySideEffectIsolation",
    "description": "Reproduction never performs real external side effects.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-188",
    "number": 188,
    "name": "DiagnosticCollectionBounds",
    "description": "Collection has explicit size, time, file, and record bounds.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-189",
    "number": 189,
    "name": "DiagnosticEvidenceConfidence",
    "description": "Explanations preserve evidence-source confidence.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-190",
    "number": 190,
    "name": "DiagnosticPrePublicationSanitization",
    "description": "Redaction and governance precede artifact publication.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-191",
    "number": 191,
    "name": "DiagnosticVerifiedBundle",
    "description": "Verified bundles passed required schema, hash, and signature checks.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-192",
    "number": 192,
    "name": "DiagnosticReplayProductionIsolation",
    "description": "Replay cannot mutate production authority or client state.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-193",
    "number": 193,
    "name": "LegacySingleWriteOwner",
    "description": "Every aggregate has one effective authoritative writer.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-194",
    "number": 194,
    "name": "LegacyCursorAfterDurability",
    "description": "CDC cursors advance only with a durable canonical bridge result.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-195",
    "number": 195,
    "name": "LegacyBridgeIdempotency",
    "description": "Duplicate legacy changes produce one canonical effect.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-196",
    "number": 196,
    "name": "LegacyPostCutoverFence",
    "description": "Direct legacy writes are fenced after Aequora cutover.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-197",
    "number": 197,
    "name": "LegacyTypedFacade",
    "description": "Legacy APIs enter authority through typed domain operations.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-198",
    "number": 198,
    "name": "LegacyMappingFailClosed",
    "description": "Unknown legacy business states never silently become valid canonical states.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-199",
    "number": 199,
    "name": "LegacyShadowIsolation",
    "description": "Shadow execution cannot commit or perform real external effects.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-200",
    "number": 200,
    "name": "LegacyGovernanceCoverage",
    "description": "Governance covers legacy copies until formal retirement.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-201",
    "number": 201,
    "name": "LegacyVerifiedCutover",
    "description": "Cutover completion requires fencing, final-boundary apply, and verification.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-202",
    "number": 202,
    "name": "SecurityServerValidatedClaims",
    "description": "Client claims are never accepted as authorization evidence without server validation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-203",
    "number": 203,
    "name": "SecurityPayloadImmutability",
    "description": "One operation identity cannot acquire different authoritative semantics.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-204",
    "number": 204,
    "name": "SecurityCapabilityFailClosed",
    "description": "Required security capabilities cannot be silently downgraded.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-205",
    "number": 205,
    "name": "SecurityExternalInputBounds",
    "description": "Every external input has explicit size and complexity bounds.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-206",
    "number": 206,
    "name": "SecurityTenantIsolation",
    "description": "Known identifiers cannot bypass tenant isolation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-207",
    "number": 207,
    "name": "SecuritySecretExclusion",
    "description": "Private keys and authentication secrets stay out of ordinary output.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-208",
    "number": 208,
    "name": "SecurityAuthorityRollback",
    "description": "A stale authority epoch cannot silently resume trusted synchronization.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-209",
    "number": 209,
    "name": "SecuritySideEffectSafety",
    "description": "Irreversible side effects use idempotency and reconciliation.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-210",
    "number": 210,
    "name": "SecurityAdminOverride",
    "description": "Administrative overrides are more strongly authorized and audited.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-211",
    "number": 211,
    "name": "SecurityIntegrationDistrust",
    "description": "Every integration boundary treats its inputs as untrusted.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-212",
    "number": 212,
    "name": "FeedIndependentCursor",
    "description": "Every durable consumer owns an independent epoch-bound cursor.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-213",
    "number": 213,
    "name": "FeedDurableEffectBeforeCursor",
    "description": "Consumer cursors advance only after required effects are durable.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-214",
    "number": 214,
    "name": "FeedConsumerIsolation",
    "description": "A stalled consumer cannot block authority, sync, or peers.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-215",
    "number": 215,
    "name": "FeedDuplicateIdempotency",
    "description": "Duplicate `EventId` delivery cannot duplicate an idempotent consumer effect.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-216",
    "number": 216,
    "name": "FeedRetentionRecovery",
    "description": "Consumers below the journal floor follow declared recovery policy.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-217",
    "number": 217,
    "name": "FeedExternalProjectionSafety",
    "description": "External feeds expose only authorized versioned projections.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-218",
    "number": 218,
    "name": "FeedOrderingSafety",
    "description": "Partitioning preserves the declared ordering policy.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-219",
    "number": 219,
    "name": "FeedResetSafety",
    "description": "History-skipping resets require plan, authorization, and audit.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-220",
    "number": 220,
    "name": "FeedGovernanceCoverage",
    "description": "Governed consumer stores participate in governance and residency policy.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-221",
    "number": 221,
    "name": "RegistryIdNonReuse",
    "description": "Published durable IDs never acquire different semantics.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-222",
    "number": 222,
    "name": "RegistryCanonicalResolution",
    "description": "Durable IDs resolve canonically or fail closed as unknown.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-223",
    "number": 223,
    "name": "RegistryBreakingChangePath",
    "description": "Breaking semantics require versioned migration, upcast, or incompatibility.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-224",
    "number": 224,
    "name": "RegistryGeneratedSourceParity",
    "description": "Runtime lookup tables cannot diverge from canonical sources.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-225",
    "number": 225,
    "name": "RegistryHistoricalReservation",
    "description": "Retired IDs remain reserved and historically interpretable.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-226",
    "number": 226,
    "name": "RegistryNamespaceIsolation",
    "description": "Application and extension allocations cannot collide.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-227",
    "number": 227,
    "name": "RegistrySecurityReview",
    "description": "Security-sensitive registry changes require explicit review.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-228",
    "number": 228,
    "name": "RegistryRuntimeImmutability",
    "description": "Dynamic configuration cannot redefine compiled durable semantics.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-229",
    "number": 229,
    "name": "RegistryHistoricalResolution",
    "description": "Supported historical artifacts retain durable-ID resolution.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-230",
    "number": 230,
    "name": "CertificationSemanticOnly",
    "description": "Certification tests only observable semantics, never physical implementation choices.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-231",
    "number": 231,
    "name": "CertificationTierTruthfulness",
    "description": "A tier cannot be claimed when a required test fails, is skipped, or is unsupported.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-232",
    "number": 232,
    "name": "CertificationExactBinding",
    "description": "Evidence binds the exact subject, features, suite, and environment.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-233",
    "number": 233,
    "name": "CertificationCapabilityTruthfulness",
    "description": "Claimed capabilities remain unverified until their required tests pass.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-234",
    "number": 234,
    "name": "CertificationRuntimeValidation",
    "description": "Certification never replaces runtime input validation or startup safety checks.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-235",
    "number": 235,
    "name": "CertificationArtifactImmutability",
    "description": "Historical certification artifacts remain immutable and verifiable.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-236",
    "number": 236,
    "name": "CertificationEvidenceIntegrity",
    "description": "Evidence hashes and signatures are verified before trust is accepted.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-237",
    "number": 237,
    "name": "CertificationCorrectnessPriority",
    "description": "Performance characterization cannot substitute for correctness evidence.",
    "category": "Formal Correctness & Invariant Registry"
  },
  {
    "code": "AEQ-INV-238",
    "number": 238,
    "name": "CertificationLifecycleIdentity",
    "description": "Advisories change lifecycle status without reusing certification identity.",
    "category": "Formal Correctness & Invariant Registry"
  }
];
