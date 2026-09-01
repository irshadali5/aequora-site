// Auto-generated Aequora 90 Workspace Crates & API Dataset
window.AEQUORA_CRATES_DATA = {
  "layers": [
    {
      "id": "layer-core",
      "name": "Core Types, Invariants & Clock",
      "desc": "Foundational domain primitives, normative invariants, hybrid logical clocks, and state-machine models.",
      "icon": "shield"
    },
    {
      "id": "layer-engine",
      "name": "Engine, Client, Server & Conflict",
      "desc": "One-shot sync engine, authoritative server orchestration, domain executor, conflict policies, and journals.",
      "icon": "cpu"
    },
    {
      "id": "layer-protocol",
      "name": "Protocol, Codecs & Transports",
      "desc": "Wire DTOs, framed Postcard codecs, Axum HTTP gateway, QUIC streaming, and version handshakes.",
      "icon": "radio"
    },
    {
      "id": "layer-storage",
      "name": "Storage Adapters & Persistence Engines",
      "desc": "Capability contracts, Stoolap local adapter, PostgreSQL authoritative adapter, metadata persistence, and blob storage.",
      "icon": "database"
    },
    {
      "id": "layer-integrity",
      "name": "Integrity, Compaction & Replay",
      "desc": "Merkle anti-entropy self-repair, offline queue compaction, CRDTs, large snapshot bootstrap, and deterministic replay.",
      "icon": "refresh-cw"
    },
    {
      "id": "layer-security",
      "name": "Security, Crypto, Audit & Governance",
      "desc": "Zero-knowledge cryptography, tamper-evident audit logs, retention & GDPR erasure, authority failover, and multi-region routing.",
      "icon": "lock"
    },
    {
      "id": "layer-control",
      "name": "Control Plane, QoS & Diagnostics",
      "desc": "Token bucket admission, QoS sync scheduler, admin APIs, change feeds, presence push, and forensic incident bundles.",
      "icon": "activity"
    },
    {
      "id": "layer-platform",
      "name": "Platform Runtimes, Bindings & Desktop/Mobile",
      "desc": "Cross-platform bindings for Android, iOS, macOS, Windows, Linux, Dioxus UI, and desktop agent orchestrator.",
      "icon": "smartphone"
    },
    {
      "id": "layer-tooling",
      "name": "Tooling, Registries, CLI & Conformance",
      "desc": "Umbrella crate, CLI developer tools, procedural macros, durable registry generators, and conformance test suites.",
      "icon": "tool"
    }
  ],
  "crates": [
    {
      "name": "aequora",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Official Aequora Sync component: aequora",
      "docHeader": "Stable public facade for the Aequora Rust SDK.  Most applications should depend on this crate plus explicitly selected adapter crates. The facade exposes semantic client/server concepts, not journal rows, cursors, database drivers, HTTP frameworks, scheduler queues, or runtime topology.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-client",
        "aequora-operation",
        "aequora-registry-generated",
        "aequora-server",
        "aequora-types",
        "aequora-executor",
        "aequora-macros",
        "aequora-profile",
        "aequora-axum",
        "aequora-http",
        "aequora-store-postgres",
        "aequora-store-stoolap",
        "aequora-testkit"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-adapter-sdk",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Stable extension contracts for third-party Aequora adapters",
      "docHeader": "Stable extension contracts for storage, transport, identity, and domain providers.  Implementors receive semantic requests rather than internal cursors, journal transactions, or framework types. Core cursor ordering, authority, idempotency, and identity semantics are not extension points.",
      "dependencies": [
        "aequora-conformance",
        "aequora-operation",
        "aequora-registry-types",
        "aequora-types",
        "async-trait",
        "serde",
        "thiserror"
      ],
      "traits": [
        "ClientStore",
        "SyncTransport",
        "CredentialProvider",
        "ObservationSink",
        "AuthorityService",
        "DomainHandler",
        "Authenticator"
      ],
      "structs": [
        "DomainId",
        "Credential",
        "ClientIdentity",
        "AdapterError",
        "OperationSnapshot",
        "DurableClientStatus",
        "ConflictId",
        "ConflictSummary",
        "ConflictResolution",
        "ExchangeSummary",
        "ExchangeContext",
        "NoopObservationSink"
      ],
      "enums": [
        "AdapterErrorKind",
        "DomainOutcome"
      ],
      "totalTraits": 7,
      "totalStructs": 13,
      "totalEnums": 2
    },
    {
      "name": "aequora-admin",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Database-neutral operational control-plane contracts for Aequora",
      "docHeader": "Runtime-, transport-, and database-neutral operational control-plane contracts.  Mutations enter through [`AdminService`], which binds authorization, stable idempotency, reviewed plans, approvals, subsystem execution, postcondition verification, and audit. Storage adapters implement [`AdminStore`]; HTTP, CLI, and UI layers only map typed DTOs to this API.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "postcard",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "AdminStore",
        "AdminCommandExecutor",
        "AdminAuditSink",
        "MaintenanceStateStore",
        "AdminReadProvider"
      ],
      "structs": [
        "AdminPrincipal",
        "AdminTarget",
        "ConfigGeneration",
        "SafetySnapshot",
        "AdminPlan",
        "PlanReference",
        "AdminAction",
        "AdminApproval",
        "AdminOperationRecord",
        "ExecutionResult",
        "AdminAuditEvent",
        "AdminService"
      ],
      "enums": [
        "PermissionId",
        "AdminActionKind",
        "AdminReasonCode",
        "AssuranceLevel",
        "RiskClass",
        "MaintenanceMode",
        "DynamicPolicy",
        "AdminCommand"
      ],
      "totalTraits": 5,
      "totalStructs": 26,
      "totalEnums": 23
    },
    {
      "name": "aequora-admission",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Runtime-neutral hierarchical admission and overload policy for Aequora",
      "docHeader": "Runtime-neutral overload protection for every expensive Aequora resource domain.  Admission state is deliberately ephemeral. Required intent must remain in a durable client outbox, server job table, or side-effect outbox; bounded queues in this crate are scheduling aids and never a durable source of truth.",
      "dependencies": [
        "aequora-scheduler",
        "aequora-types",
        "async-trait",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-agent",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Local desktop agent ownership, authenticated IPC, and diagnostics contracts for Aequora",
      "docHeader": "Runtime-neutral state machine for a current-user Aequora desktop agent.  Socket/named-pipe servers and database adapters are supplied by application crates.",
      "dependencies": [
        "aequora-coordination",
        "aequora-desktop-runtime",
        "aequora-ipc-protocol",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "AgentSession",
        "StoreRegistry",
        "StoreRegistration",
        "AgentCoordinator",
        "AgentDiagnostics"
      ],
      "enums": [
        "AgentState",
        "CommandRoute",
        "AgentError"
      ],
      "totalTraits": 0,
      "totalStructs": 5,
      "totalEnums": 3
    },
    {
      "name": "aequora-audit",
      "version": "0.1.0",
      "layerId": "layer-security",
      "description": "Canonical business audit, provenance, chaining, query, and explainability contracts for Aequora",
      "docHeader": "Canonical business-audit, provenance, tamper-evidence, query, and explanation contracts.  Sync journals replicate state, operation ledgers deduplicate effects, and logs diagnose runtime behavior. This crate defines a fourth, independent history: durable business audit evidence. It owns no database, network, cryptographic signing key, localization, or UI dependency.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "postcard",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "AuditAnchorSink",
        "AuditArchiveSink"
      ],
      "structs": [
        "AuditActionId",
        "AuditFieldId",
        "ReasonCode",
        "AuditTimestamp",
        "AuditSequence",
        "AuditChange",
        "AuditProvenance",
        "AuditReason",
        "AuditEvent",
        "AuditFieldPolicy",
        "AuditPolicy",
        "ChainedAuditRecord"
      ],
      "enums": [
        "AuditSubject",
        "AuditActor",
        "AuditCategory",
        "AuditOutcome",
        "AuditDurability",
        "AuditRetentionClass",
        "AuditValuePolicy",
        "AuditValue"
      ],
      "totalTraits": 2,
      "totalStructs": 18,
      "totalEnums": 14
    },
    {
      "name": "aequora-authority",
      "version": "0.1.0",
      "layerId": "layer-security",
      "description": "Authority epochs, failover fencing, promotion, fork detection, and recovery policy for Aequora",
      "docHeader": "Database-neutral authority identity, failover fencing, promotion, fork detection, and recovery.  Infrastructure remains responsible for physically fencing independent database copies. This crate makes that evidence explicit and enforces the application-level state machine at every authoritative write boundary.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "serde",
        "thiserror"
      ],
      "traits": [
        "ExternalEpochRegistry"
      ],
      "structs": [
        "AuthorityFenceToken",
        "AuthorityState",
        "AuthorityDescriptor",
        "AuthorityCommitContext",
        "AuthorityPromotionPolicy",
        "PromotionEvidence",
        "PromotionRequest",
        "AuthorityTransitionManifest",
        "PromotionOutcome",
        "AuthorityPromotionPlan",
        "RecoveryVerification",
        "JournalCheckpoint"
      ],
      "enums": [
        "AuthorityRole",
        "AuthorityRuntimeMode",
        "PromotionClass",
        "TransitionReason",
        "PromotionReadiness",
        "CheckpointComparison",
        "CursorDisposition",
        "EpochRecoveryPolicy"
      ],
      "totalTraits": 1,
      "totalStructs": 18,
      "totalEnums": 15
    },
    {
      "name": "aequora-axum",
      "version": "0.1.0",
      "layerId": "layer-protocol",
      "description": "Official Aequora Sync component: aequora-axum",
      "docHeader": "Thin Axum boundary for framed Postcard exchanges.",
      "dependencies": [
        "aequora-admission",
        "aequora-codec",
        "aequora-executor",
        "aequora-observability",
        "aequora-protocol",
        "aequora-server",
        "aequora-store",
        "aequora-types",
        "axum",
        "async-trait",
        "bytes",
        "http",
        "http-body-util",
        "tokio"
      ],
      "traits": [
        "HttpAuthenticator",
        "ReadinessProbe"
      ],
      "structs": [
        "PresentedCredential",
        "RequestContext",
        "ServerLifecycle",
        "ReadinessFn",
        "AxumConfig",
        "ApiErrorEnvelope"
      ],
      "enums": [
        "AuthenticationFailure",
        "DrainOutcome"
      ],
      "totalTraits": 2,
      "totalStructs": 6,
      "totalEnums": 2
    },
    {
      "name": "aequora-blob",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Official Aequora Sync component: aequora-blob",
      "docHeader": "Content-addressed blob metadata kept outside normal synchronization operation batches.",
      "dependencies": [
        "async-trait",
        "blake3",
        "bytes",
        "serde",
        "thiserror"
      ],
      "traits": [
        "BlobStore",
        "BlobUploadSource",
        "StreamingBlobStore",
        "BlobDownloadSink"
      ],
      "structs": [
        "BlobDigest",
        "BlobRef",
        "BlobManifest",
        "InMemoryBlobStore"
      ],
      "enums": [
        "BlobError"
      ],
      "totalTraits": 4,
      "totalStructs": 4,
      "totalEnums": 1
    },
    {
      "name": "aequora-blob-store",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Content-addressed local blob metadata and publication contracts for Aequora",
      "docHeader": "Content-addressed blobs remain staged until their digest is verified.",
      "dependencies": [
        "aequora-storage-core",
        "blake3",
        "serde"
      ],
      "traits": [],
      "structs": [
        "BlobMetadata"
      ],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 0
    },
    {
      "name": "aequora-bootstrap",
      "version": "0.1.0",
      "layerId": "layer-integrity",
      "description": "Database-neutral large snapshot manifests and resumable bootstrap workflow for Aequora",
      "docHeader": "Durable, bounded, and transport-neutral large snapshot bootstrap contracts.  This crate defines portable manifests, deterministic chunks, restart guards, snapshot leases, staging generations, and atomic activation evidence. Database transactions, object storage, authorization, and application payload interpretation stay in adapters.",
      "dependencies": [
        "aequora-protocol",
        "aequora-scope",
        "aequora-types",
        "async-trait",
        "blake3",
        "postcard",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "SnapshotReadView",
        "SnapshotSource",
        "SnapshotChunkSource",
        "SnapshotSink",
        "SnapshotLeaseStore"
      ],
      "structs": [
        "BootstrapJobId",
        "SnapshotBoundary",
        "ChunkId",
        "EntityRange",
        "ChunkDescriptor",
        "SnapshotManifest",
        "SnapshotChunk",
        "BuiltSnapshot",
        "ChunkingConfig",
        "ChunkProgress",
        "PendingIntentPlan",
        "BootstrapJob"
      ],
      "enums": [
        "CompressionKind",
        "ChunkLocation",
        "BootstrapState",
        "ChunkState",
        "BootstrapMutationPolicy",
        "SnapshotInstallFeature",
        "BootstrapError",
        "BootstrapStoreErrorKind"
      ],
      "totalTraits": 5,
      "totalStructs": 23,
      "totalEnums": 8
    },
    {
      "name": "aequora-cli",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Payload-free adapter diagnostics and verification for Aequora",
      "docHeader": "Application composition for the `aequora` command-line client.",
      "dependencies": [
        "aequora-admin",
        "aequora-authority",
        "aequora-bootstrap",
        "aequora-cli-core",
        "aequora-compat",
        "aequora-conformance",
        "aequora-diagnostics",
        "aequora-feed",
        "aequora-integrity",
        "aequora-inspect",
        "aequora-legacy",
        "aequora-store",
        "aequora-store-postgres",
        "aequora-store-stoolap",
        "aequora-migration",
        "aequora-model",
        "aequora-queue",
        "aequora-region",
        "aequora-schema",
        "aequora-security",
        "aequora-devtools",
        "aequora-types",
        "hex",
        "ron",
        "serde",
        "tempfile",
        "thiserror"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-cli-core",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Typed command, policy, output, and safety contracts for the Aequora CLI",
      "docHeader": "Typed, transport-neutral contracts for Aequora command-line clients.  This crate deliberately does not own synchronization, storage, migration execution, or control-plane semantics. It validates CLI intent and renders stable envelopes around results returned by the public SDK and control-plane clients.",
      "dependencies": [
        "ron",
        "serde",
        "serde_json",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "SafeDetails",
        "CliErrorEnvelope",
        "GlobalOptions",
        "CliRequest",
        "CommandPolicy",
        "ApplyIntent",
        "MigrationIdentity",
        "MigrationPreconditions",
        "DoctorCheck",
        "DoctorReport",
        "MachineEnvelope"
      ],
      "enums": [
        "CliExitCode",
        "ErrorCode",
        "RetryClass",
        "OutputFormat",
        "ColorChoice",
        "LogFormat",
        "CommandName",
        "Command"
      ],
      "totalTraits": 0,
      "totalStructs": 11,
      "totalEnums": 18
    },
    {
      "name": "aequora-client",
      "version": "0.1.0",
      "layerId": "layer-engine",
      "description": "Official Aequora Sync component: aequora-client",
      "docHeader": "One-shot client synchronization and atomic reconciliation.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-codec",
        "aequora-coordination",
        "aequora-diagnostics",
        "aequora-live",
        "aequora-observability",
        "aequora-operation",
        "aequora-protocol",
        "aequora-queue",
        "aequora-region",
        "aequora-scheduler",
        "aequora-scope",
        "aequora-store",
        "aequora-transport",
        "aequora-types",
        "serde",
        "thiserror",
        "tokio"
      ],
      "traits": [],
      "structs": [
        "ClientReadSession",
        "RetryConfig",
        "AdaptiveBatchConfig",
        "AdaptiveBatcher",
        "ClientConfig",
        "SyncOutcome",
        "SyncSummary",
        "BootstrapOutcome",
        "SyncHealth",
        "SyncCoordinatorConfig",
        "MultiProcessCoordinatorConfig",
        "CoordinatorClosed"
      ],
      "enums": [
        "SyncTrigger",
        "SyncStatus",
        "CoordinatorStatus",
        "ClientError",
        "ClientBuildError"
      ],
      "totalTraits": 0,
      "totalStructs": 18,
      "totalEnums": 5
    },
    {
      "name": "aequora-clock",
      "version": "0.1.0",
      "layerId": "layer-core",
      "description": "Official Aequora Sync component: aequora-clock",
      "docHeader": "Hybrid logical clocks for causal metadata.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [
        "Clock"
      ],
      "structs": [
        "SystemClock",
        "TestClock"
      ],
      "enums": [],
      "totalTraits": 1,
      "totalStructs": 2,
      "totalEnums": 0
    },
    {
      "name": "aequora-codec",
      "version": "0.1.0",
      "layerId": "layer-protocol",
      "description": "Official Aequora Sync component: aequora-codec",
      "docHeader": "Checksummed framing and serialization codecs.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "bytes",
        "postcard",
        "ron",
        "serde",
        "serde_json",
        "thiserror",
        "zstd"
      ],
      "traits": [],
      "structs": [
        "EncodeOptions",
        "DecodeLimits",
        "DecodedFrame",
        "FrameHeader"
      ],
      "enums": [
        "Compression",
        "MessageKind",
        "CodecError"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 3
    },
    {
      "name": "aequora-compat",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Runtime-neutral protocol negotiation and compatibility governance for Aequora",
      "docHeader": "Protocol negotiation, compatibility governance, and safe evolution contracts.  The crate is database-, transport-, and async-runtime-neutral. Hosts may reload immutable policy snapshots atomically, route the resulting session profile through any transport, and keep durable local intent untouched when compatibility blocks synchronization.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "ron",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [],
      "enums": [
        "CompatibilityError"
      ],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 1
    },
    {
      "name": "aequora-compute",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Official Aequora Sync component: aequora-compute",
      "docHeader": "Dedicated Rayon execution boundary for CPU-heavy work initiated by Tokio tasks.",
      "dependencies": [
        "rayon",
        "thiserror",
        "tokio"
      ],
      "traits": [],
      "structs": [
        "ComputeConfig",
        "ComputePool"
      ],
      "enums": [
        "ComputeError"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 1
    },
    {
      "name": "aequora-config",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Official Aequora Sync component: aequora-config",
      "docHeader": "Validated, secret-free RON configuration for Aequora runtime components.",
      "dependencies": [
        "aequora-admission",
        "aequora-crypto",
        "aequora-performance",
        "aequora-axum",
        "aequora-client",
        "aequora-compute",
        "aequora-conformance",
        "aequora-coordination",
        "aequora-http",
        "aequora-quic",
        "aequora-protocol",
        "aequora-scheduler",
        "aequora-server",
        "aequora-types",
        "aequora-validator",
        "ron",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "AequoraConfig",
        "Secret",
        "ProtocolConfig",
        "PushConfig",
        "AdaptivePushConfig",
        "PullConfig",
        "RetryPolicyConfig",
        "ComputePoolConfig",
        "CompressionConfig",
        "ResourceLimitsConfig",
        "CoordinatorConfig",
        "OutboxOptimizationConfig"
      ],
      "enums": [
        "DeploymentProfile",
        "CompressionAlgorithm",
        "ConfigError"
      ],
      "totalTraits": 0,
      "totalStructs": 14,
      "totalEnums": 3
    },
    {
      "name": "aequora-conflict",
      "version": "0.1.0",
      "layerId": "layer-engine",
      "description": "Official Aequora Sync component: aequora-conflict",
      "docHeader": "Database-independent optimistic-version conflict detection.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "postcard",
        "serde",
        "thiserror"
      ],
      "traits": [
        "ConflictResolver",
        "MergeStrategy",
        "TypedOperation",
        "FinancialOperation"
      ],
      "structs": [
        "MergeInput",
        "MergeError",
        "RejectConflicts",
        "FinancialPolicyError",
        "ConflictPolicyRegistry",
        "FieldValue",
        "FieldSet",
        "FieldSetMerger",
        "TimestampedValue",
        "LastWriterWinsMerger"
      ],
      "enums": [
        "VersionCheck",
        "MergeDecision"
      ],
      "totalTraits": 4,
      "totalStructs": 10,
      "totalEnums": 2
    },
    {
      "name": "aequora-conformance",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Database-neutral conformance and certification contracts for Aequora",
      "docHeader": "Deterministic, database-neutral conformance and certification contracts.  This crate certifies observable semantics. It deliberately has no database, network, runtime, filesystem, or process dependency; adapters provide observations and applications decide how to persist or publish the resulting evidence bundle.",
      "dependencies": [
        "aequora-registry-types",
        "blake3",
        "hex",
        "postcard",
        "ron",
        "serde",
        "thiserror"
      ],
      "traits": [
        "SignatureVerifier"
      ],
      "structs": [
        "SubjectIdentity",
        "ExecutionEnvironment",
        "TestDefinition",
        "TestObservation",
        "CapabilityManifest",
        "InvariantCoverage",
        "PerformanceCharacterization",
        "CertificationArtifact",
        "CertificationRequest",
        "EvidenceFile",
        "CertificationBundle",
        "ArtifactSignature"
      ],
      "enums": [
        "ConformanceDomain",
        "CertificationTier",
        "ConformanceProfile",
        "TestStatus",
        "CertificationResult",
        "VerificationMethod",
        "TrustLevel",
        "CertificationStatus"
      ],
      "totalTraits": 1,
      "totalStructs": 15,
      "totalEnums": 11
    },
    {
      "name": "aequora-coordination",
      "version": "0.1.0",
      "layerId": "layer-integrity",
      "description": "Database-neutral local lease and fencing contracts for Aequora",
      "docHeader": "Database-neutral identities and deterministic state transitions for local coordinator election.  Storage adapters persist these transitions atomically. Wall-clock acquisition decisions use a timestamp supplied by the adapter or host; fencing tokens protect correctness after clock skew, suspension, or an ambiguous process failure.",
      "dependencies": [
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [],
      "structs": [
        "FencingToken",
        "LocalStoreGeneration",
        "LeaseGrant",
        "LeaseRequest",
        "CoordinationSnapshot",
        "LeaseState"
      ],
      "enums": [
        "LeaseKind",
        "LocalCoordinationSupport",
        "LocalProcessMode",
        "CoordinationError"
      ],
      "totalTraits": 0,
      "totalStructs": 6,
      "totalEnums": 4
    },
    {
      "name": "aequora-crdt",
      "version": "0.1.0",
      "layerId": "layer-core",
      "description": "Official Aequora Sync component: aequora-crdt",
      "docHeader": "Small convergent data types and an opt-in Postcard conflict merger.",
      "dependencies": [
        "aequora-conflict",
        "aequora-protocol",
        "aequora-types",
        "postcard",
        "serde"
      ],
      "traits": [
        "Crdt"
      ],
      "structs": [
        "GCounter",
        "PnCounter",
        "PostcardCrdtMerger"
      ],
      "enums": [],
      "totalTraits": 1,
      "totalStructs": 3,
      "totalEnums": 0
    },
    {
      "name": "aequora-crypto",
      "version": "0.1.0",
      "layerId": "layer-security",
      "description": "Provider-neutral cryptographic integrity, signing, encryption, and trust contracts for Aequora",
      "docHeader": "Provider-neutral cryptographic integrity and confidentiality for Aequora.  This crate composes reviewed primitives. It deliberately does not own transport TLS, application authorization, cloud KMS credentials, platform keystores, or domain-specific E2E protocols. Secret key types are non-serializable, redact `Debug`, and zeroize on drop.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "argon2",
        "async-trait",
        "blake3",
        "chacha20poly1305",
        "ed25519-dalek",
        "getrandom",
        "postcard",
        "serde",
        "smallvec",
        "thiserror",
        "uuid",
        "zeroize"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-desktop-runtime",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Platform-neutral desktop lifecycle, coordination, and OS integration contracts for Aequora",
      "docHeader": "Database-, runtime-, transport-, and UI-neutral desktop integration contracts.  Hosts translate operating-system signals into these values. Durable adapters remain responsible for atomically persisting coordinator leases, outbox entries, and cursors.",
      "dependencies": [
        "aequora-coordination",
        "async-trait",
        "serde",
        "thiserror",
        "zeroize"
      ],
      "traits": [
        "DesktopSecureStore",
        "DesktopLifecycleSource",
        "DesktopNetworkMonitor",
        "DesktopAutostart",
        "DesktopNotificationHost",
        "DesktopFileIntegration"
      ],
      "structs": [
        "NetworkContext",
        "PowerContext",
        "DesktopPolicy",
        "DesktopCoordinator",
        "DesktopSession",
        "StoreBinding",
        "SecretBytes"
      ],
      "enums": [
        "RuntimeMode",
        "DesktopLifecycle",
        "NetworkAvailability",
        "NetworkCost",
        "NetworkPath",
        "ThermalState",
        "StoragePressure",
        "WorkClass"
      ],
      "totalTraits": 6,
      "totalStructs": 7,
      "totalEnums": 13
    },
    {
      "name": "aequora-dev",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Token-efficient dependency context and architecture checks for Aequora contributors",
      "docHeader": "Token-efficient dependency context and architecture checks for Aequora contributors",
      "dependencies": [
        "aequora-audit",
        "aequora-coordination",
        "aequora-crypto",
        "aequora-feed",
        "aequora-governance",
        "aequora-performance",
        "aequora-profile",
        "aequora-replay",
        "aequora-scheduler",
        "aequora-security",
        "aequora-scope",
        "guppy",
        "ron",
        "serde"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-devtools",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Deterministic and production-guarded project scaffolding for Aequora",
      "docHeader": "Deterministic development scaffolding and production safety guards.  This crate only builds plans. The CLI composition layer owns filesystem writes and must present collisions and planned changes before applying them.",
      "dependencies": [
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "PlannedFile",
        "ScaffoldPlan"
      ],
      "enums": [
        "EnvironmentClass",
        "Template",
        "FileOwnership",
        "DevelopmentAction",
        "DevelopmentGuardError"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 5
    },
    {
      "name": "aequora-diagnostics",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Official Aequora Sync component: aequora-diagnostics",
      "docHeader": "Runtime-, transport-, database-, and provider-neutral incident diagnostics.  This crate models bounded evidence collection and sandboxed reproduction. It never treats diagnostic artifacts as authoritative business state and deliberately contains no filesystem, archive, networking, database, cryptographic-key, or production side-effect implementation.",
      "dependencies": [
        "aequora-registry-generated",
        "aequora-types",
        "async-trait",
        "blake3",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "DiagnosticSanitizer",
        "DiagnosticProvider",
        "ForensicQueryProvider",
        "IncidentRegistry",
        "BundleSignatureVerifier",
        "BundleEncryptor",
        "BundleSigner",
        "ReplaySandbox"
      ],
      "structs": [
        "DurableRegistryProvenance",
        "TimeRange",
        "ClassifiedValue",
        "DiagnosticEvent",
        "DiagnosticRingLimits",
        "DiagnosticRing",
        "DiagnosticPolicy",
        "DiagnosticRecord",
        "DiagnosticSection",
        "DefaultDiagnosticSanitizer",
        "DiagnosticRequest",
        "IncidentBundleSchemaVersion"
      ],
      "enums": [
        "IncidentClass",
        "DiagnosticSelector",
        "DataClassification",
        "DiagnosticValue",
        "DiagnosticEventKind",
        "DiagnosticMode",
        "DataInclusion",
        "ProtectionRequirement"
      ],
      "totalTraits": 9,
      "totalStructs": 40,
      "totalEnums": 25
    },
    {
      "name": "aequora-dioxus",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Official Aequora Sync component: aequora-dioxus",
      "docHeader": "Dioxus hooks over Aequora's durable, local-first client SDK.  Reactive values in this crate are views and bounded wake-up hints. Durable application state, outbox intent, operation status, conflicts, scopes, and bootstrap truth remain owned by the configured [`aequora_client::AequoraClient`] and its local store.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-client",
        "aequora-operation",
        "aequora-types",
        "dioxus",
        "tokio"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-executor",
      "version": "0.1.0",
      "layerId": "layer-engine",
      "description": "Official Aequora Sync component: aequora-executor",
      "docHeader": "Application-owned authorization and domain execution boundary.",
      "dependencies": [
        "aequora-protocol",
        "aequora-security",
        "aequora-types",
        "async-trait",
        "postcard",
        "serde",
        "thiserror"
      ],
      "traits": [
        "OperationExecutor",
        "DomainOperation",
        "OperationHandler",
        "ScopeAuthorizer",
        "PayloadMigrator"
      ],
      "structs": [
        "AuthContext",
        "IncomingOperation",
        "AuthenticatedOperation",
        "TrustedProvenance",
        "DerivedEventProvenance",
        "JobProvenance",
        "AuthorizedOperation",
        "ValidatedOperation",
        "ExecutableOperation",
        "CurrentEntity",
        "AuthoritativeMutation",
        "ExecutionError"
      ],
      "enums": [
        "RegistrationError",
        "DependencyError"
      ],
      "totalTraits": 5,
      "totalStructs": 14,
      "totalEnums": 2
    },
    {
      "name": "aequora-feed",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Database-neutral multi-consumer authoritative change-feed contracts for Aequora",
      "docHeader": "Database-, runtime-, broker-, and projection-neutral multi-consumer change feeds.  The authoritative journal remains the only source of truth. This crate gives each downstream consumer an independent epoch-bound cursor, bounded filtering and batching, fenced work claims, explicit ordering/retention/failure policies, and fail-closed checkpoint/reset/rebuild rules.",
      "dependencies": [
        "aequora-metadata",
        "aequora-protocol",
        "aequora-types",
        "async-trait",
        "blake3",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "ConsumerProjector",
        "ConsumerStore",
        "ChangeFeedSource",
        "BrokerAdapter"
      ],
      "structs": [
        "ConsumerFencingToken",
        "ChangeFeedEvent",
        "ConsumerCursor",
        "ConsumerPartitionCursor",
        "ConsumerFilter",
        "ConsumerAuthorization",
        "BatchLimits",
        "ConsumerRegistration",
        "ConsumerRegistry",
        "FeedBatch",
        "ConsumerIdempotencyLedger",
        "ConsumerCapabilities"
      ],
      "enums": [
        "ConsumerStatus",
        "ConsumerOrderingPolicy",
        "ConsumerRetentionPolicy",
        "ConsumerFailurePolicy",
        "ConsumerReadPolicy",
        "ConsumerEpochRecoveryPolicy",
        "Rebuildability",
        "ConsumerBootstrapMode"
      ],
      "totalTraits": 4,
      "totalStructs": 28,
      "totalEnums": 21
    },
    {
      "name": "aequora-governance",
      "version": "0.1.0",
      "layerId": "layer-security",
      "description": "Database-neutral retention, legal hold, erasure, lifecycle, and purge contracts for Aequora",
      "docHeader": "Database-neutral data lifecycle, retention, legal-hold, erasure, and purge contracts.  This crate plans and verifies destructive transitions. It never directly deletes application data, chooses jurisdiction-specific durations, owns encryption keys, or claims that an offline uncontrolled device was physically erased.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "postcard",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "DataSubjectResolver",
        "GovernanceStore"
      ],
      "structs": [
        "RetentionClassId",
        "RetentionPolicyVersion",
        "GovernancePolicyGeneration",
        "StorageSurfaceId",
        "DurationPolicy",
        "RetentionPolicy",
        "LegalHold",
        "SubjectGraphNode",
        "DataSubjectGraph",
        "FieldGovernancePolicy",
        "ErasureAction",
        "ErasurePlan"
      ],
      "enums": [
        "GovernedDataClass",
        "DeletionMode",
        "LifecycleState",
        "DataSubjectRef",
        "HoldSelector",
        "HoldState",
        "GovernanceRelation",
        "GovernedObjectRef"
      ],
      "totalTraits": 2,
      "totalStructs": 27,
      "totalEnums": 22
    },
    {
      "name": "aequora-http",
      "version": "0.1.0",
      "layerId": "layer-protocol",
      "description": "Official Aequora Sync component: aequora-http",
      "docHeader": "Bounded Postcard-over-HTTP client transport for the Axum integration.",
      "dependencies": [
        "aequora-codec",
        "aequora-observability",
        "aequora-protocol",
        "aequora-transport",
        "aequora-types",
        "async-trait",
        "http",
        "reqwest",
        "serde",
        "thiserror"
      ],
      "traits": [
        "RequestHeaders"
      ],
      "structs": [
        "NoRequestHeaders",
        "StaticRequestHeaders",
        "HttpTransportConfig",
        "HttpTransport"
      ],
      "enums": [
        "HttpTransportConfigError"
      ],
      "totalTraits": 1,
      "totalStructs": 4,
      "totalEnums": 1
    },
    {
      "name": "aequora-inspect",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Read-only and ownership-aware inspection contracts for Aequora stores",
      "docHeader": "Adapter-neutral, ownership-aware inspection policy.  Physical adapters implement the actual reads. This crate decides whether a CLI should use authenticated agent IPC, direct read-only access, or a fenced offline maintenance session.",
      "dependencies": [
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "StoreIdentity",
        "FenceToken",
        "InspectionRequest",
        "InspectedField"
      ],
      "enums": [
        "StoreOwnership",
        "InspectionMode",
        "InspectionRoute",
        "InspectionError",
        "FieldClassification"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 5
    },
    {
      "name": "aequora-integrity",
      "version": "0.1.0",
      "layerId": "layer-integrity",
      "description": "Canonical anti-entropy, divergence detection, and repair planning for Aequora",
      "docHeader": "Database-neutral canonical integrity verification and replica repair planning.  Digests cover synchronized semantic state, never database pages, row encodings, local caches, pending overlays, or the normal synchronization cursor. The server remains authoritative.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "hex",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "IntegrityDigest",
        "IntegrityGeneration",
        "HashSchemaVersion",
        "IntegrityPartitionId",
        "PartitionScheme",
        "CanonicalEntity",
        "EntityDigest",
        "PartitionDigest",
        "IntegrityManifest",
        "IntegritySnapshot",
        "ProofStep",
        "MerkleProof"
      ],
      "enums": [
        "IntegritySupport",
        "IntegrityComparison",
        "DivergenceKind",
        "RepairStrategy",
        "VerificationState",
        "VerificationEvent",
        "IntegrityError"
      ],
      "totalTraits": 0,
      "totalStructs": 20,
      "totalEnums": 7
    },
    {
      "name": "aequora-invariants",
      "version": "0.1.0",
      "layerId": "layer-core",
      "description": "Normative correctness invariant registry for Aequora",
      "docHeader": "Stable, normative identifiers for Aequora's cross-layer correctness invariants.  The registry is intentionally independent of databases, transports, and runtime frameworks. Model checks, adapter suites, diagnostics, and public documentation should refer to the same identifiers instead of inventing layer-specific names for equivalent guarantees.",
      "dependencies": [
        "serde"
      ],
      "traits": [],
      "structs": [
        "UnknownInvariant",
        "InvariantEntry"
      ],
      "enums": [
        "InvariantId"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 1
    },
    {
      "name": "aequora-ipc-protocol",
      "version": "0.1.0",
      "layerId": "layer-protocol",
      "description": "Versioned authenticated local IPC messages and bounded framing for Aequora desktop agents",
      "docHeader": "Transport-neutral local IPC protocol for desktop application surfaces and an Aequora agent.",
      "dependencies": [
        "postcard",
        "serde",
        "thiserror",
        "zeroize"
      ],
      "traits": [],
      "structs": [
        "IpcProtocolVersion",
        "Handshake",
        "SessionToken",
        "Frame"
      ],
      "enums": [
        "VersionNegotiation",
        "MessageKind",
        "Command",
        "Event",
        "IpcError"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 5
    },
    {
      "name": "aequora-jobs",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Database-neutral durable job, lease, retry, and recurring schedule contracts for Aequora",
      "docHeader": "Database-neutral contracts for durable background jobs.  A queue notification is only a wake hint. Implementations of [`JobStore`] own the durable source of truth and must enforce compare-and-swap state transitions and fencing atomically.",
      "dependencies": [
        "aequora-scheduler",
        "aequora-types",
        "async-trait",
        "blake3",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "JobHandler",
        "JobPayloadUpcaster",
        "JobStore",
        "ScheduleStore"
      ],
      "structs": [
        "JobKind",
        "JobPayloadSchemaVersion",
        "FencingToken",
        "WorkerCapability",
        "JobCheckpoint",
        "JobRecord",
        "JobGovernanceMetadata",
        "NewJob",
        "JobLease",
        "ClaimedJob",
        "ClaimRequest",
        "JobAttemptRecord"
      ],
      "enums": [
        "JobState",
        "JobPayloadRef",
        "JobEpochPolicy",
        "JobExecutionRegionPolicy",
        "JobAttemptOutcome",
        "ErrorClass",
        "JitterPolicy",
        "JobRunOutcome"
      ],
      "totalTraits": 4,
      "totalStructs": 24,
      "totalEnums": 16
    },
    {
      "name": "aequora-journal",
      "version": "0.1.0",
      "layerId": "layer-engine",
      "description": "Official Aequora Sync component: aequora-journal",
      "docHeader": "Cursor watermarks and conservative tombstone-retention decisions.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "TombstoneRetention",
        "CursorWatermarks",
        "CompactionInputs",
        "CompactionPlan"
      ],
      "enums": [
        "WatermarkError"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 1
    },
    {
      "name": "aequora-legacy",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Official Aequora Sync component: aequora-legacy",
      "docHeader": "Database-neutral compatibility primitives for incrementally adopting Aequora.  Raw legacy formats terminate in reader and mapper boundaries. The core models provenance, durable bridge commits, explicit aggregate ownership, side-effect-free shadowing, and verified cutover; physical database adapters implement the traits in this crate.",
      "dependencies": [
        "aequora-types",
        "async-trait",
        "blake3",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-legacy-api",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Official Aequora Sync component: aequora-legacy-api",
      "docHeader": "Edge-only translation of legacy API contracts into typed Aequora operations.  Legacy JSON, XML, authentication claims, roles, and error strings do not enter domain core.",
      "dependencies": [
        "aequora-legacy",
        "aequora-types",
        "async-trait",
        "blake3",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "LegacyIdentityMapper",
        "LegacyRequestTranslator",
        "LegacyErrorMapper",
        "CanonicalOperationHandler"
      ],
      "structs": [
        "LegacyPrincipal",
        "LegacyAuthContext",
        "LegacyRequestContext",
        "DerivedOperationId",
        "LegacyErrorResponse"
      ],
      "enums": [
        "CompatibilityError",
        "RetryGuarantee"
      ],
      "totalTraits": 4,
      "totalStructs": 5,
      "totalEnums": 2
    },
    {
      "name": "aequora-live",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Official Aequora Sync component: aequora-live",
      "docHeader": "Transport-neutral, best-effort live acceleration for durable Aequora synchronization.  Nothing in this crate advances a cursor or applies domain state. Live messages can only wake the normal authenticated reconciliation path. Loss, duplication, reordering, broker failure, and restart are therefore latency events rather than correctness failures.",
      "dependencies": [
        "aequora-coordination",
        "aequora-types",
        "async-trait",
        "serde",
        "thiserror",
        "tokio",
        "uuid"
      ],
      "traits": [
        "LiveHintStream",
        "LiveHintTransport",
        "HintSubscription",
        "HintBroker",
        "PostCommitHintPublisher",
        "LiveScopeAuthorizer"
      ],
      "structs": [
        "LiveConnectionId",
        "LiveSession",
        "SyncHint",
        "HintTopic",
        "LiveError",
        "InMemoryHintBroker",
        "LatestHintQueue",
        "LiveConnection",
        "LiveLimits",
        "LiveRouter",
        "FanoutOutcome",
        "LiveLeadership"
      ],
      "enums": [
        "SyncHintReason",
        "LiveMessage",
        "LiveFailureKind",
        "PublicationOutcome",
        "QueueOutcome",
        "HintWakeOutcome",
        "PresenceState"
      ],
      "totalTraits": 6,
      "totalStructs": 16,
      "totalEnums": 7
    },
    {
      "name": "aequora-macros",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Derive macros for Aequora domain integration",
      "docHeader": "Compile-time helpers for Aequora domain operation registration.",
      "dependencies": [
        "proc-macro2",
        "quote",
        "syn"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-mapping",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Explicit physical schema mapping validation for optional Aequora record sync",
      "docHeader": "Explicit canonical-to-physical schema maps for generic record and migration workflows.  This crate validates declarations only. Database adapters remain responsible for native query, transaction, and conversion implementations. No mapping is inferred from similar names.",
      "dependencies": [
        "aequora-schema",
        "serde",
        "thiserror"
      ],
      "traits": [
        "CanonicalValueConverter"
      ],
      "structs": [
        "ConversionFixture",
        "MappingConversionError",
        "LossyRule",
        "CustomTypeMap",
        "FieldMap",
        "EntityMap",
        "SchemaMap"
      ],
      "enums": [
        "TypeMap",
        "ConversionContractError",
        "MappingError"
      ],
      "totalTraits": 1,
      "totalStructs": 7,
      "totalEnums": 3
    },
    {
      "name": "aequora-metadata",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Canonical database-neutral synchronization metadata and persistence contracts for Aequora",
      "docHeader": "Canonical logical persistence contracts for Aequora synchronization metadata.  This crate deliberately contains no SQL, storage-engine, runtime, or ORM dependency.  It defines the records, identities, ordering rules, transaction boundaries, and adapter-facing capability traits that `PostgreSQL`, Stoolap, `SQLite`, KV, and other stores must implement with equivalent semantics.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "async-trait",
        "blake3",
        "postcard",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [],
      "structs": [],
      "enums": [
        "RetryClass",
        "PersistenceError",
        "CommitResult",
        "MetadataTransactionGroup"
      ],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 4
    },
    {
      "name": "aequora-migration",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Canonical verified export artifacts for database-neutral Aequora migrations",
      "docHeader": "Canonical, chunk-verified record export artifacts for explicit database migrations.  Adapters export and import canonical records through their own native transactions. This crate defines the portable artifact and verification boundary; it never opens a database, guesses a schema map, resets an authority timeline, or overwrites a target store.",
      "dependencies": [
        "aequora-schema",
        "aequora-types",
        "async-trait",
        "blake3",
        "postcard",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "CanonicalRecordSource",
        "CanonicalRecordSink"
      ],
      "structs": [
        "ExportLimits",
        "ExportHeader",
        "ExportChunk",
        "CanonicalExport",
        "VerifiedExport",
        "VerifiedChunk",
        "ImportDescriptor",
        "CanonicalRecordPage",
        "MigrationStoreError"
      ],
      "enums": [
        "ImportOutcome",
        "MigrationStoreErrorKind",
        "MigrationError",
        "ExportError"
      ],
      "totalTraits": 2,
      "totalStructs": 9,
      "totalEnums": 4
    },
    {
      "name": "aequora-mobile-bindings",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Stable panic-contained Kotlin and Swift binding contract for Aequora mobile",
      "docHeader": "Stable high-level binding surface for generated Kotlin and Swift wrappers.  Native generators may map [`MobileCommand`] to Kotlin suspending functions/Flows or Swift async functions/AsyncStreams. Raw journal events, cursor mutation, and operation-ledger access are intentionally absent. A concrete C/JNI generator lives in the application release pipeline.",
      "dependencies": [
        "aequora-mobile-runtime",
        "async-trait",
        "futures-util",
        "serde",
        "thiserror"
      ],
      "traits": [
        "MobileBindingHost"
      ],
      "structs": [
        "MobileBuildIdentity",
        "BindingError",
        "MobileBinding",
        "MobileEventBuffer"
      ],
      "enums": [
        "MobileCommand",
        "MobileOutcome",
        "BindingErrorCode"
      ],
      "totalTraits": 1,
      "totalStructs": 4,
      "totalEnums": 3
    },
    {
      "name": "aequora-mobile-runtime",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Platform-neutral mobile lifecycle and bounded synchronization contracts for Aequora",
      "docHeader": "Platform-neutral Android and iOS lifecycle, resource, and recovery contracts.  This crate deliberately contains no JNI, Apple framework, networking, async runtime, or database dependency. Platform hosts report execution opportunities; durable Aequora storage and synchronization implementations execute the resulting bounded work plan.",
      "dependencies": [
        "async-trait",
        "serde",
        "thiserror",
        "zeroize"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-model",
      "version": "0.1.0",
      "layerId": "layer-core",
      "description": "Database-neutral executable state-machine model for Aequora correctness",
      "docHeader": "Executable, database- and transport-neutral model of Aequora's semantic protocol.  This crate models commits, retries, lost responses, duplicate delivery, client crashes, and two-client conflicts. It deliberately does not model HTTP, SQL, Axum, or a particular local database. Every transition checks the normative invariant registry.",
      "dependencies": [
        "aequora-invariants",
        "blake3",
        "ron",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "ClientId",
        "ModelOperationId",
        "ModelCorrelationId",
        "ModelEventId",
        "ModelEntityId",
        "CanonicalEntity",
        "ModelOperation",
        "ModelEvent",
        "ClientModel",
        "ServerModel",
        "ModelRequest",
        "ModelAuthorityTransition"
      ],
      "enums": [
        "ModelOutcome",
        "ModelAction",
        "ModelError",
        "ActionError",
        "ReplayError",
        "ExploreError"
      ],
      "totalTraits": 0,
      "totalStructs": 19,
      "totalEnums": 6
    },
    {
      "name": "aequora-observability",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Official Aequora Sync component: aequora-observability",
      "docHeader": "Payload-free metrics and optional structured tracing hooks.",
      "dependencies": [
        "aequora-types",
        "tracing"
      ],
      "traits": [
        "Observer"
      ],
      "structs": [
        "TraceContext",
        "NoopObserver",
        "AtomicMetrics",
        "MetricsSnapshot",
        "TracingObserver"
      ],
      "enums": [
        "OutcomeKind",
        "ServerPhaseKind",
        "TransactionOutcomeKind",
        "IntegrityOutcomeKind",
        "LocalCoordinationEventKind",
        "SchedulerEventKind",
        "ScopeEventKind",
        "LiveEventKind"
      ],
      "totalTraits": 1,
      "totalStructs": 5,
      "totalEnums": 16
    },
    {
      "name": "aequora-operation",
      "version": "0.1.0",
      "layerId": "layer-engine",
      "description": "Stable application operation contracts for Aequora",
      "docHeader": "Stable, storage- and transport-neutral application operation contracts.  This crate is the manual API behind any operation derive macro. It deliberately does not expose journal records, cursors, database transactions, or protocol envelopes.",
      "dependencies": [
        "aequora-types",
        "serde",
        "thiserror"
      ],
      "traits": [
        "Operation"
      ],
      "structs": [
        "OperationKind",
        "OperationSchemaVersion",
        "EncodedOperation",
        "MutationReceipt",
        "OperationUpdate",
        "EntityRef",
        "OperationEncodingError"
      ],
      "enums": [
        "LocalCommitStatus",
        "OperationState",
        "OperationContractError"
      ],
      "totalTraits": 1,
      "totalStructs": 7,
      "totalEnums": 3
    },
    {
      "name": "aequora-partition",
      "version": "0.1.0",
      "layerId": "layer-core",
      "description": "Official Aequora Sync component: aequora-partition",
      "docHeader": "Server-owned policy expressions for opaque partial-synchronization partitions.",
      "dependencies": [
        "aequora-protocol",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "PartitionHierarchy",
        "PartitionPolicy"
      ],
      "enums": [
        "PartitionExpression",
        "PartitionPolicyError"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 2
    },
    {
      "name": "aequora-performance",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Runtime-neutral performance, memory-budget, and benchmark policy for Aequora",
      "docHeader": "Runtime-neutral performance and memory policy for Aequora hot paths.  This crate deliberately owns limits, reproducible workload descriptions, and bounded data structures, but no Tokio executor, Rayon pool, transport, or database adapter. Edge crates map the policy into their runtime-specific implementations.",
      "dependencies": [
        "aequora-invariants",
        "blake3",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "MemoryBudget",
        "CpuBudget",
        "StreamBudget",
        "ReactiveViewBudget",
        "PerformancePolicy",
        "PressureDecision",
        "BoundedQueue",
        "ImmutableRegistry",
        "PagedView",
        "InvalidationCoalescer",
        "HotQueryContract",
        "WorkloadManifest"
      ],
      "enums": [
        "PerformanceProfile",
        "MemoryPressure",
        "PerformanceError",
        "HotQuery",
        "BenchmarkKind",
        "WorkloadProfile",
        "MeasuredPhase",
        "RegressionMetric"
      ],
      "totalTraits": 0,
      "totalStructs": 17,
      "totalEnums": 8
    },
    {
      "name": "aequora-platform-android",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Thin Android host normalization contracts for the Aequora mobile runtime",
      "docHeader": "Android-specific normalization and packaging policy.  JNI, `Context`, `WorkManager`, `ConnectivityManager`, and Keystore objects remain in the Android host. This crate validates their inputs and translates them to platform-neutral Rust values.",
      "dependencies": [
        "aequora-mobile-runtime",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "AndroidNetworkState",
        "AndroidPowerState",
        "WorkManagerGrant",
        "AndroidStorePolicy"
      ],
      "enums": [
        "AndroidLifecycle",
        "AndroidConnectivity",
        "AndroidNetworkCost",
        "AndroidCongestion",
        "AndroidTransport",
        "AndroidAdapterError"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 6
    },
    {
      "name": "aequora-platform-ios",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Thin iOS host normalization contracts for the Aequora mobile runtime",
      "docHeader": "iOS-specific normalization and packaging policy.  Swift/Objective-C owns `BGTaskScheduler`, `NWPathMonitor`, Keychain, file-protection, and share sheet calls. This crate keeps those framework types outside synchronization semantics.",
      "dependencies": [
        "aequora-mobile-runtime",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "IosNetworkPath",
        "IosPowerState",
        "BgTaskGrant",
        "IosStorePolicy"
      ],
      "enums": [
        "IosLifecycle",
        "IosPathStatus",
        "IosNetworkCost",
        "IosPathConstraint",
        "IosTransport",
        "IosThermalState",
        "FileProtection",
        "IosAdapterError"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 8
    },
    {
      "name": "aequora-platform-linux",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Linux desktop integration policy normalization for Aequora",
      "docHeader": "Linux XDG, Secret Service, local socket, and user-autostart policy contracts.",
      "dependencies": [
        "aequora-desktop-runtime",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "LinuxPaths",
        "LinuxReleasePolicy",
        "LinuxNetwork"
      ],
      "enums": [
        "LinuxSecureStore",
        "LinuxAutostart",
        "LinuxPackage",
        "LinuxConnectivity",
        "LinuxCost",
        "LinuxRoute",
        "LinuxError"
      ],
      "totalTraits": 0,
      "totalStructs": 3,
      "totalEnums": 7
    },
    {
      "name": "aequora-platform-macos",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "macOS desktop integration policy normalization for Aequora",
      "docHeader": "macOS Application Support, Keychain, local socket, and `LaunchAgent` policy contracts.",
      "dependencies": [
        "aequora-desktop-runtime",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "MacosPaths",
        "MacosReleasePolicy",
        "MacosNetwork"
      ],
      "enums": [
        "MacosSecureStore",
        "MacosAutostart",
        "MacosPackage",
        "MacosConnectivity",
        "MacosCost",
        "MacosRoute",
        "MacosError"
      ],
      "totalTraits": 0,
      "totalStructs": 3,
      "totalEnums": 7
    },
    {
      "name": "aequora-platform-windows",
      "version": "0.1.0",
      "layerId": "layer-platform",
      "description": "Windows desktop integration policy normalization for Aequora",
      "docHeader": "Windows `LocalAppData`, Credential Manager/DPAPI, named-pipe, and startup policy contracts.",
      "dependencies": [
        "aequora-desktop-runtime",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "WindowsPaths",
        "WindowsReleasePolicy",
        "WindowsNetwork"
      ],
      "enums": [
        "WindowsSecureStore",
        "WindowsAutostart",
        "WindowsPackage",
        "WindowsConnectivity",
        "WindowsCost",
        "WindowsRoute",
        "WindowsError"
      ],
      "totalTraits": 0,
      "totalStructs": 3,
      "totalEnums": 7
    },
    {
      "name": "aequora-profile",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Validated aggregate and operation consistency profiles for Aequora",
      "docHeader": "Coherent, validated consistency profiles for aggregates and operations.  Profiles bind versioning, conflict, rebase, compaction, deletion, ordering, audit, snapshot, scope, retry, and adapter requirements into one semantic contract. They are not database isolation levels, scheduler classes, authorization roles, or UI modes.",
      "dependencies": [
        "aequora-protocol",
        "aequora-queue",
        "aequora-store",
        "blake3",
        "postcard",
        "serde",
        "thiserror"
      ],
      "traits": [
        "AggregateDefinition",
        "OperationProfileDefinition",
        "BuiltInProfileMarker"
      ],
      "structs": [
        "AggregateProfileId",
        "ProfileVersion",
        "ConsistencyProfile",
        "ProfileRequirements",
        "AdapterProfileCapabilities",
        "OperationSemanticProfile",
        "AggregateProfile",
        "ProfileOverrides",
        "CustomProfileBuilder",
        "AggregateProfileBuilder",
        "OperationProfileBuilder",
        "ProfileRegistry"
      ],
      "enums": [
        "ConsistencyProfileKind",
        "VersioningPolicy",
        "OrderingPolicy",
        "DeletePolicy",
        "AuditPolicy",
        "SnapshotPolicy",
        "ScopePolicy",
        "ProfileRetryPolicy"
      ],
      "totalTraits": 3,
      "totalStructs": 13,
      "totalEnums": 13
    },
    {
      "name": "aequora-protocol",
      "version": "0.1.0",
      "layerId": "layer-protocol",
      "description": "Official Aequora Sync component: aequora-protocol",
      "docHeader": "Stable wire data-transfer objects for synchronization exchanges.",
      "dependencies": [
        "aequora-types",
        "serde",
        "smallvec"
      ],
      "traits": [],
      "structs": [
        "OperationKind",
        "OperationMetadata",
        "OperationEnvelope",
        "SessionMetadata",
        "Partition",
        "ClientLimits",
        "SyncRequest",
        "OperationAck",
        "OperationRejection",
        "Conflict",
        "RemoteChange",
        "SyncResponse"
      ],
      "enums": [
        "Capability",
        "RejectionCode",
        "ConflictPolicy",
        "ChangeKind",
        "ResyncReason",
        "SyncDirective",
        "PushHintReason"
      ],
      "totalTraits": 0,
      "totalStructs": 17,
      "totalEnums": 7
    },
    {
      "name": "aequora-queue",
      "version": "0.1.0",
      "layerId": "layer-integrity",
      "description": "Deterministic offline outbox compaction and rebase planning for Aequora",
      "docHeader": "Deterministic, database-neutral planning for offline outbox compaction and rebase.  Planning never performs network I/O or mutates authority state. Unknown and audit-sensitive operations fail closed to non-compactable behavior.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "blake3",
        "postcard",
        "serde",
        "thiserror"
      ],
      "traits": [
        "OperationCompactor",
        "OperationRebaser"
      ],
      "structs": [
        "LocalOperationSeq",
        "FieldGroupId",
        "OperationClassId",
        "CancellationDescriptor",
        "OperationOptimization",
        "OptimizationRegistry",
        "QueueEntry",
        "Supersession",
        "CompactionPlan",
        "RebaseTarget",
        "RebaseRewrite",
        "RebasePlan"
      ],
      "enums": [
        "CompactionPolicy",
        "RebasePolicy",
        "OperationRisk",
        "OperationShape",
        "CompactionDecision",
        "RebaseDecision",
        "MutationMutability",
        "OperationAccess"
      ],
      "totalTraits": 2,
      "totalStructs": 12,
      "totalEnums": 11
    },
    {
      "name": "aequora-quic",
      "version": "0.1.0",
      "layerId": "layer-protocol",
      "description": "Official Aequora Sync component: aequora-quic",
      "docHeader": "Optional Quinn transport using one framed request per bidirectional QUIC stream.  TLS endpoint construction and certificate policy remain application-owned. A server must authenticate the QUIC connection before supplying its [`AuthContext`] to [`QuicServer`].",
      "dependencies": [
        "aequora-codec",
        "aequora-executor",
        "aequora-protocol",
        "aequora-server",
        "aequora-store",
        "aequora-transport",
        "aequora-types",
        "async-trait",
        "quinn",
        "serde",
        "thiserror",
        "tokio"
      ],
      "traits": [],
      "structs": [
        "QuicConfig",
        "QuicServerError",
        "QuicTransport",
        "QuicServer"
      ],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 0
    },
    {
      "name": "aequora-region",
      "version": "0.1.0",
      "layerId": "layer-security",
      "description": "Epoch-safe regional read routing, residency, and tenant authority discovery for Aequora",
      "docHeader": "Database- and runtime-neutral multi-region read contracts.  This crate distributes read latency without distributing write authority. It does not open sockets, inspect `PostgreSQL` WAL, provision replicas, or execute domain commands. Adapters feed it verified apply watermarks and execute the resulting bounded routing decision.",
      "dependencies": [
        "aequora-types",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [],
      "structs": [
        "ReplicaId",
        "AuthorityShardId",
        "ProjectionId",
        "ProjectionSchemaVersion",
        "ReplicaWatermark",
        "ProjectionWatermark",
        "SessionWatermark",
        "EndpointReadPolicy",
        "AuthorityLocation",
        "ReplicaObservation",
        "RegionalReadRequest",
        "ReplicaWait"
      ],
      "enums": [
        "RegionalRole",
        "RegionMode",
        "RegionHealth",
        "ReadConsistency",
        "StalenessBudget",
        "ReadFallbackPolicy",
        "ReadTarget",
        "RegionalPlacementKind"
      ],
      "totalTraits": 0,
      "totalStructs": 27,
      "totalEnums": 16
    },
    {
      "name": "aequora-registry-cli",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Developer governance CLI for Aequora durable registries",
      "docHeader": "Developer governance CLI for Aequora durable registries",
      "dependencies": [
        "aequora-registry-codegen",
        "aequora-registry-types",
        "ron"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0
    },
    {
      "name": "aequora-registry-codegen",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Build-time validation and generation for Aequora durable registries",
      "docHeader": "Deterministic loader, validator, compatibility checker, and generator.",
      "dependencies": [
        "aequora-registry-types",
        "blake3",
        "ron",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "RegistryChange"
      ],
      "enums": [
        "CodegenError"
      ],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 1
    },
    {
      "name": "aequora-registry-generated",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Build-generated immutable Aequora durable registry",
      "docHeader": "Immutable, build-validated durable registry lookup tables.",
      "dependencies": [
        "aequora-registry-types"
      ],
      "traits": [],
      "structs": [
        "GeneratedEntry"
      ],
      "enums": [
        "AdmissionError",
        "BindingError"
      ],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 2
    },
    {
      "name": "aequora-registry-types",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Database-neutral durable registry contracts for Aequora",
      "docHeader": "Runtime-, transport-, and database-neutral durable registry contracts.",
      "dependencies": [
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "OwnerRef",
        "RegistryRef",
        "RegistryEntry",
        "RegistryFragment",
        "RegistryManifest",
        "LockEntry",
        "RegistryLock",
        "RegistrySet",
        "RegistryChangeProposal",
        "RegistryReleaseManifest",
        "ExtensionManifest"
      ],
      "enums": [
        "RegistryDomain",
        "AllocationClass",
        "SupportStatus",
        "ChangeClassification",
        "GovernanceLevel",
        "RegistryError"
      ],
      "totalTraits": 0,
      "totalStructs": 11,
      "totalEnums": 6
    },
    {
      "name": "aequora-replay",
      "version": "0.1.0",
      "layerId": "layer-integrity",
      "description": "Official Aequora Sync component: aequora-replay",
      "docHeader": "Deterministic domain-decision inputs, plans, replay artifacts, and side-effect-safe sandboxing.  This crate deliberately has no async runtime, network client, filesystem, database adapter, or framework dependency. Production edges capture real-world inputs before decision execution; handlers consume only the canonical values represented here.",
      "dependencies": [
        "aequora-audit",
        "aequora-protocol",
        "aequora-types",
        "blake3",
        "postcard",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "DomainClock",
        "ReplayHandler",
        "PlanCommitter",
        "SideEffectSink"
      ],
      "structs": [
        "DomainTimestamp",
        "SystemDomainClock",
        "FixedClock",
        "HandlerVersion",
        "PolicySnapshot",
        "ExecutionSeed",
        "DeterministicRandom",
        "AllocatedId",
        "DeterministicIdAllocator",
        "CapturedExternalResult",
        "ExecutionInputs",
        "OriginPrincipal"
      ],
      "enums": [
        "AllocatedIdKind",
        "ReplayStateRef",
        "ReplayMode",
        "ReplayOutcome",
        "ReplayError"
      ],
      "totalTraits": 4,
      "totalStructs": 25,
      "totalEnums": 5
    },
    {
      "name": "aequora-routing",
      "version": "0.1.0",
      "layerId": "layer-security",
      "description": "Official Aequora Sync component: aequora-routing",
      "docHeader": "Deterministic multi-region selection without weakening authoritative-write routing.",
      "dependencies": [
        "aequora-types",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "RegionState",
        "RouteDecision",
        "NoEligibleRegion",
        "RegionRouter"
      ],
      "enums": [
        "RegionRole",
        "RegionHealth",
        "RoutingIntent",
        "RouteReason"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 4
    },
    {
      "name": "aequora-scheduler",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Deterministic platform-neutral QoS scheduling for Aequora clients",
      "docHeader": "Deterministic, platform-neutral scheduling and `QoS` policy.  This crate is deliberately a planner. Durable intent remains in the outbox, bootstrap, integrity, blob, and maintenance stores. Scheduling can defer or bound eligible work, but it cannot mutate operation identity, payload, dependencies, authorization, or authoritative order.",
      "dependencies": [
        "serde",
        "thiserror"
      ],
      "traits": [
        "SchedulingPolicy"
      ],
      "structs": [
        "WorkId",
        "OperationPriorityMetadata",
        "OperationPriorityRegistry",
        "NetworkContext",
        "PowerContext",
        "ResourcePressure",
        "ServerSchedulingHints",
        "WorkDescriptor",
        "SchedulingContext",
        "EffectivePriority",
        "SchedulingDecision",
        "BatchBounds"
      ],
      "enums": [
        "WorkClass",
        "WorkKind",
        "BandwidthEstimate",
        "AppActivity",
        "DeferralReason",
        "CompressionDecision",
        "SyncProfile",
        "CircuitState"
      ],
      "totalTraits": 1,
      "totalStructs": 19,
      "totalEnums": 9
    },
    {
      "name": "aequora-schema",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Canonical record schema for optional database-neutral Aequora record sync",
      "docHeader": "Canonical, database-neutral record values and schema declarations.  Domain-operation synchronization does not need this crate. It exists for explicit generic record, import/export, and database-migration workflows and deliberately excludes SQL types, table names, floating-point ambiguity, and automatic semantic guessing.",
      "dependencies": [
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [],
      "structs": [
        "CanonicalDecimal",
        "CanonicalTimestamp",
        "FieldSchema",
        "EntitySchema",
        "SchemaRegistry",
        "CanonicalRecord"
      ],
      "enums": [
        "CanonicalValue",
        "CanonicalType",
        "SchemaError"
      ],
      "totalTraits": 0,
      "totalStructs": 6,
      "totalEnums": 3
    },
    {
      "name": "aequora-scope",
      "version": "0.1.0",
      "layerId": "layer-engine",
      "description": "Database-neutral subscriptions and authorized dynamic datasets for Aequora",
      "docHeader": "Authorized, versioned, database-neutral synchronization datasets.  A scope is a server-issued authorization contract, never an arbitrary client query. This crate defines identity, cursor validation, resolver, membership, projection, subscription, and transition semantics without importing a database or transport implementation.",
      "dependencies": [
        "aequora-types",
        "async-trait",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "ScopeResourceAuthorizer",
        "ScopeResolver",
        "MembershipEvaluator",
        "ProjectionRule"
      ],
      "structs": [
        "ScopeDefinitionId",
        "ProjectionVersion",
        "DatasetPartitionId",
        "ScopePrincipal",
        "ScopeRequest",
        "ScopeDescriptor",
        "ResolvedScope",
        "ScopeCursor",
        "EvaluatedJournalEntry",
        "FilteredScopePage",
        "ScopeStatus",
        "ScopeBootstrapPlan"
      ],
      "enums": [
        "CursorValidity",
        "ScopeServerState",
        "ScopeTransitionInstruction",
        "ScopeBootstrapMode",
        "MembershipDecision",
        "SubscriptionState",
        "ScopeRemovalReason",
        "PendingIntentDisposition"
      ],
      "totalTraits": 4,
      "totalStructs": 19,
      "totalEnums": 11
    },
    {
      "name": "aequora-security",
      "version": "0.1.0",
      "layerId": "layer-security",
      "description": "Runtime-neutral security threat-model and abuse-resistance contracts for Aequora",
      "docHeader": "Runtime-, transport-, provider-, and database-neutral security contracts.  The crate turns Part 27's threat model into typed, fail-closed boundaries. Authentication adapters establish [`AuthenticationEvidence`]; authoritative services consume only a [`ValidatedAuthContext`]. External inputs pass explicit budgets, outbound destinations are checked after DNS resolution, durable operation identities bind immutable semantics, and security telemetry remains payload-free and low-cardinality.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "serde",
        "thiserror",
        "uuid",
        "zeroize"
      ],
      "traits": [],
      "structs": [
        "AuthenticationEvidence",
        "AuthenticationPolicy",
        "ValidatedAuthContext",
        "TenantBinding",
        "TenantResource",
        "AuthorizedResource",
        "ProtocolLimits",
        "InputShape",
        "UploadLimits",
        "ArchiveEntry",
        "EgressPolicy",
        "ValidatedOutboundTarget"
      ],
      "enums": [
        "SecurityLevel",
        "AuthMethod",
        "AssuranceLevel",
        "DeviceState",
        "ResourceKind",
        "ArchiveEntryKind",
        "OutboundScheme",
        "ReplayDisposition"
      ],
      "totalTraits": 0,
      "totalStructs": 20,
      "totalEnums": 20
    },
    {
      "name": "aequora-server",
      "version": "0.1.0",
      "layerId": "layer-engine",
      "description": "Official Aequora Sync component: aequora-server",
      "docHeader": "Authoritative sync-session orchestration.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-admission",
        "aequora-admin",
        "aequora-authority",
        "aequora-clock",
        "aequora-codec",
        "aequora-conflict",
        "aequora-compute",
        "aequora-diagnostics",
        "aequora-executor",
        "aequora-jobs",
        "aequora-observability",
        "aequora-operation",
        "aequora-performance",
        "aequora-protocol",
        "aequora-region",
        "aequora-scheduler",
        "aequora-side-effects",
        "aequora-store",
        "aequora-types",
        "aequora-validator",
        "aequora-workflow",
        "async-trait",
        "blake3",
        "rayon",
        "thiserror"
      ],
      "traits": [
        "ExchangeService"
      ],
      "structs": [
        "ServerRegionalReadGuard",
        "ServerConfig",
        "MaintenanceController",
        "MaintenanceService",
        "AdmittedExchangeService",
        "SyncServer",
        "MissingServerStore",
        "MissingServerExecutor",
        "MissingServerConflicts",
        "MissingServerClock",
        "SyncServerBuilder"
      ],
      "enums": [
        "ServerError",
        "MaintenanceMode",
        "ServerCommandOutcome",
        "ServerBuildError"
      ],
      "totalTraits": 1,
      "totalStructs": 11,
      "totalEnums": 4
    },
    {
      "name": "aequora-side-effects",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Transactional side-effect intent, idempotency, and reconciliation contracts for Aequora",
      "docHeader": "Typed transactional-outbox and external side-effect contracts.  Domain decisions commit immutable [`SideEffectIntent`] records in their authoritative transaction. Provider execution is at-least-once and any business-state change is represented as a new authoritative operation rather than a direct worker mutation.",
      "dependencies": [
        "aequora-jobs",
        "aequora-types",
        "async-trait",
        "blake3",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "SideEffectProvider",
        "AuthoritativeOperationSink",
        "SideEffectIntentWrite",
        "SideEffectStore"
      ],
      "structs": [
        "SideEffectIntentId",
        "SideEffectKind",
        "ExternalIdempotencyKey",
        "SideEffectPayload",
        "SideEffectIntent",
        "ExternalOutcome",
        "SideEffectExecution",
        "ProviderCapabilities",
        "AuthoritativeResultOperation"
      ],
      "enums": [
        "AmbiguousRecoveryPolicy",
        "SideEffectExecutionState",
        "ExternalOutcomeKind",
        "ReconciliationResult",
        "ProviderError",
        "RecoveryAction",
        "SideEffectStoreError",
        "SideEffectError"
      ],
      "totalTraits": 4,
      "totalStructs": 9,
      "totalEnums": 8
    },
    {
      "name": "aequora-storage-backup",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Local backup and restore classification contracts for Aequora",
      "docHeader": "Transactionally consistent backup manifests and restore decisions.",
      "dependencies": [
        "aequora-storage-core",
        "serde"
      ],
      "traits": [],
      "structs": [
        "LocalBackupManifest",
        "RestoreContext"
      ],
      "enums": [
        "PendingOperationState",
        "RestoreDecision",
        "RestoreCheck"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 3
    },
    {
      "name": "aequora-storage-conformance",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Cross-platform local storage certification matrix for Aequora",
      "docHeader": "Certification claims are bound to an adapter, target platform, and complete test matrix.",
      "dependencies": [
        "aequora-storage-core",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "CertificationRecord"
      ],
      "enums": [
        "StorageCertificationTest",
        "CertificationProfile",
        "Observation",
        "CertificationError"
      ],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 4
    },
    {
      "name": "aequora-storage-core",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Platform-neutral local storage contracts for Aequora",
      "docHeader": "Platform-neutral local-storage classification, layout, durability, and recovery contracts.",
      "dependencies": [
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "PlatformPathPolicy",
        "LocalStoreFormatVersion",
        "DeviceBinding",
        "LocalStorageCapabilities"
      ],
      "enums": [
        "StorageClass",
        "DurabilityClass",
        "StoragePressure",
        "StorageAdmission",
        "Platform",
        "PathClass",
        "BindingDisposition",
        "PublicationState"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 9
    },
    {
      "name": "aequora-storage-encryption",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "OS-backed local encryption key lifecycle contracts for Aequora",
      "docHeader": "Database-encryption key indirection, resumable rotation, and cryptographic erase contracts.",
      "dependencies": [
        "aequora-storage-core",
        "serde"
      ],
      "traits": [],
      "structs": [
        "WrappedKeyRef",
        "RotationCheckpoint"
      ],
      "enums": [
        "SecureProvider",
        "RotationPhase",
        "EraseDisposition"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 3
    },
    {
      "name": "aequora-storage-maintenance",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Bounded local storage maintenance and migration contracts for Aequora",
      "docHeader": "Bounded, checkpointed maintenance that preserves critical local intent.",
      "dependencies": [
        "aequora-storage-core",
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "MaintenanceContext",
        "MigrationCheckpoint"
      ],
      "enums": [
        "MaintenanceKind",
        "MaintenanceOpportunity"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 2
    },
    {
      "name": "aequora-storage-profile",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Mobile and desktop local storage policy profiles for Aequora",
      "docHeader": "Policy presets and low-storage admission decisions; policy never changes sync semantics.",
      "dependencies": [
        "aequora-storage-core",
        "serde"
      ],
      "traits": [],
      "structs": [
        "StorageProfile"
      ],
      "enums": [
        "ProfileKind",
        "MaintenancePolicy"
      ],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 2
    },
    {
      "name": "aequora-store",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Official Aequora Sync component: aequora-store",
      "docHeader": "Capability-based persistence contracts.  Implementations must preserve the atomicity requirements on each method. No database transaction type appears in this public API.",
      "dependencies": [
        "aequora-authority",
        "aequora-coordination",
        "aequora-executor",
        "aequora-integrity",
        "aequora-protocol",
        "aequora-queue",
        "aequora-scope",
        "aequora-types",
        "async-trait",
        "serde",
        "thiserror"
      ],
      "traits": [
        "AdapterManifestProvider",
        "TransactionCapabilityProvider",
        "IntegrityCapabilityProvider",
        "EntityReader",
        "ChangeJournal",
        "JournalCompactor",
        "OperationLedger",
        "AuditLog"
      ],
      "structs": [
        "AdapterCapabilities",
        "AdapterManifest",
        "AdapterRequirements",
        "ProductionAdapterPair",
        "TransactionCapabilities",
        "TransactionGuarantees",
        "EntitySnapshot",
        "CommitOperation",
        "AuditOffset",
        "AuditRecord",
        "AuditPage",
        "ChangePage"
      ],
      "enums": [
        "AdapterRole",
        "AdapterTier",
        "AdapterCompatibilityError",
        "DurabilityMode",
        "AcidComplianceLevel",
        "CommitOutcome",
        "StoreErrorKind",
        "StoreErrorReason"
      ],
      "totalTraits": 21,
      "totalStructs": 20,
      "totalEnums": 10
    },
    {
      "name": "aequora-store-postgres",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Official Aequora Sync component: aequora-store-postgres",
      "docHeader": "`PostgreSQL` authoritative-store boundary and schema.  The backend contract is deliberately transaction-oriented. A `SQLx` implementation can satisfy it without exposing `sqlx::Transaction` to the rest of Aequora.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-authority",
        "aequora-executor",
        "aequora-integrity",
        "aequora-live",
        "aequora-protocol",
        "aequora-store",
        "aequora-types",
        "async-trait",
        "blake3",
        "hex",
        "postcard",
        "sqlx",
        "uuid"
      ],
      "traits": [
        "PostgresCommitHook",
        "PostgresSnapshotHook",
        "PostgresBackend"
      ],
      "structs": [
        "PostgresNotifyHintBroker",
        "PostgresSchemaStatus",
        "PostgresCommitHookOutcome",
        "PostgresFanoutDelivery",
        "SqlxPostgresBackend",
        "PostgresPoolConfig",
        "PostgresStore"
      ],
      "enums": [
        "PostgresCommitHookError"
      ],
      "totalTraits": 3,
      "totalStructs": 7,
      "totalEnums": 1
    },
    {
      "name": "aequora-store-stoolap",
      "version": "0.1.0",
      "layerId": "layer-storage",
      "description": "Official Aequora Sync component: aequora-store-stoolap",
      "docHeader": "Stoolap local-store boundary and schema.  Domain repositories should use the same Stoolap transaction for their optimistic write and `aequora_outbox` insert. Reconciliation similarly remains one backend transaction.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-coordination",
        "aequora-integrity",
        "aequora-protocol",
        "aequora-queue",
        "aequora-scope",
        "aequora-store",
        "aequora-types",
        "async-trait",
        "blake3",
        "hex",
        "postcard",
        "serde",
        "stoolap"
      ],
      "traits": [
        "StoolapProjectionHook",
        "StoolapBackend"
      ],
      "structs": [
        "StoolapSchemaStatus",
        "StoolapLocalIdentity",
        "StoolapDatabase",
        "StoolapStore"
      ],
      "enums": [],
      "totalTraits": 2,
      "totalStructs": 4,
      "totalEnums": 0
    },
    {
      "name": "aequora-testkit",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Official Aequora Sync component: aequora-testkit",
      "docHeader": "Deterministic, database-free stores and transport for synchronization tests.",
      "dependencies": [
        "blake3",
        "aequora-adapter-sdk",
        "aequora-admin",
        "aequora-audit",
        "aequora-authority",
        "aequora-governance",
        "aequora-bootstrap",
        "aequora-client",
        "aequora-coordination",
        "aequora-crypto",
        "aequora-diagnostics",
        "aequora-desktop-runtime",
        "aequora-agent",
        "aequora-ipc-protocol",
        "aequora-platform-linux",
        "aequora-platform-windows",
        "aequora-platform-macos",
        "aequora-update",
        "aequora-clock",
        "aequora-conflict",
        "aequora-compute",
        "aequora-conformance",
        "aequora-compat",
        "aequora-executor",
        "aequora-feed",
        "aequora-integrity",
        "aequora-invariants",
        "aequora-live",
        "aequora-legacy",
        "aequora-legacy-api",
        "aequora-jobs",
        "aequora-migration",
        "aequora-mobile-bindings",
        "aequora-mobile-runtime",
        "aequora-observability",
        "aequora-protocol",
        "aequora-profile",
        "aequora-replay",
        "aequora-region",
        "aequora-registry-generated",
        "aequora-queue",
        "aequora-server",
        "aequora-scheduler",
        "aequora-security",
        "aequora-side-effects",
        "aequora-scope",
        "aequora-store",
        "aequora-transport",
        "aequora-types",
        "aequora-workflow",
        "aequora-platform-android",
        "aequora-platform-ios",
        "aequora-storage-core",
        "aequora-storage-profile",
        "aequora-storage-backup",
        "aequora-storage-conformance",
        "aequora-blob-store",
        "async-trait",
        "futures-util",
        "postcard",
        "ron",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "SyncSimulator",
        "AllowAllExecutor",
        "InMemoryAuthoritativeStore",
        "InMemoryLocalStore",
        "InProcessTransport",
        "FaultInjectingTransport",
        "ResponseDroppingTransport"
      ],
      "enums": [
        "CommitFailPoint"
      ],
      "totalTraits": 0,
      "totalStructs": 7,
      "totalEnums": 1
    },
    {
      "name": "aequora-transport",
      "version": "0.1.0",
      "layerId": "layer-protocol",
      "description": "Official Aequora Sync component: aequora-transport",
      "docHeader": "Transport abstraction. The synchronization engine is not coupled to HTTP.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "async-trait",
        "thiserror"
      ],
      "traits": [
        "SyncTransport",
        "SnapshotPageStream",
        "StreamingSyncTransport"
      ],
      "structs": [
        "TransportError"
      ],
      "enums": [
        "TransportErrorKind"
      ],
      "totalTraits": 3,
      "totalStructs": 1,
      "totalEnums": 1
    },
    {
      "name": "aequora-types",
      "version": "0.1.0",
      "layerId": "layer-core",
      "description": "Official Aequora Sync component: aequora-types",
      "docHeader": "Database-independent primitives used throughout Aequora.",
      "dependencies": [
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [],
      "structs": [
        "RegionId",
        "AuthorityEpoch",
        "AuthorityTimeline",
        "LineageContext",
        "EntityType",
        "EntityRef",
        "EntityVersion",
        "Sequence",
        "Cursor",
        "ProtocolVersion",
        "SchemaVersion",
        "HybridTimestamp"
      ],
      "enums": [
        "LineageRef",
        "OperationalErrorCode",
        "ValueError"
      ],
      "totalTraits": 0,
      "totalStructs": 12,
      "totalEnums": 3
    },
    {
      "name": "aequora-update",
      "version": "0.1.0",
      "layerId": "layer-tooling",
      "description": "Signed desktop update planning and local-intent preservation contracts for Aequora",
      "docHeader": "Provider-neutral desktop update safety contracts.",
      "dependencies": [
        "blake3",
        "serde",
        "thiserror"
      ],
      "traits": [
        "UpdateVerifier"
      ],
      "structs": [
        "UpdateManifest",
        "UpdateState"
      ],
      "enums": [
        "UpdateStage",
        "UpdateError"
      ],
      "totalTraits": 1,
      "totalStructs": 2,
      "totalEnums": 2
    },
    {
      "name": "aequora-validator",
      "version": "0.1.0",
      "layerId": "layer-integrity",
      "description": "Official Aequora Sync component: aequora-validator",
      "docHeader": "Structural validation from untrusted wire DTOs into bounded request types.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "ProtocolLimits",
        "ValidatedRequest"
      ],
      "enums": [
        "ValidationError"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 1
    },
    {
      "name": "aequora-workflow",
      "version": "0.1.0",
      "layerId": "layer-control",
      "description": "Deterministic durable workflow, checkpoint, and compensation contracts for Aequora",
      "docHeader": "Deterministic, durable workflow planning contracts.  Workflow transition logic is pure. External observations enter as persisted events, and every resulting job or compensation is persisted before a worker may act on it.",
      "dependencies": [
        "aequora-jobs",
        "aequora-types",
        "async-trait",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "WorkflowDefinition",
        "WorkflowStore",
        "WorkflowTransaction"
      ],
      "structs": [
        "WorkflowKind",
        "WorkflowVersion",
        "WorkflowCheckpoint",
        "WorkflowRecord",
        "WorkflowTransition"
      ],
      "enums": [
        "WorkflowState",
        "WorkflowEvent",
        "WorkflowAction",
        "WorkflowVersionDisposition",
        "WorkflowStoreError",
        "WorkflowError"
      ],
      "totalTraits": 3,
      "totalStructs": 5,
      "totalEnums": 6
    }
  ]
};
