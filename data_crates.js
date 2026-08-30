// Auto-generated Aequora 66 Workspace Crates & API Dataset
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
      "name": "Storage Adapters & Persistence",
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
      "id": "layer-tooling",
      "name": "Tooling, Registries & Conformance",
      "desc": "Umbrella crate, CLI tools, procedural macros, durable registry generators, and conformance test suites.",
      "icon": "tool"
    }
  ],
  "crates": [
    {
      "name": "aequora",
      "layerId": "layer-tooling",
      "description": {
        "workspace": true
      },
      "docHeader": "Convenient re-exports for the Aequora synchronization workspace.",
      "dependencies": [
        "aequora-admission",
        "aequora-admin",
        "aequora-audit",
        "aequora-authority",
        "aequora-axum",
        "aequora-blob",
        "aequora-bootstrap",
        "aequora-client",
        "aequora-clock",
        "aequora-codec",
        "aequora-conflict",
        "aequora-compute",
        "aequora-conformance",
        "aequora-compat",
        "aequora-coordination",
        "aequora-crypto",
        "aequora-diagnostics",
        "aequora-config",
        "aequora-crdt",
        "aequora-executor",
        "aequora-feed",
        "aequora-governance",
        "aequora-http",
        "aequora-integrity",
        "aequora-journal",
        "aequora-jobs",
        "aequora-legacy",
        "aequora-legacy-api",
        "aequora-live",
        "aequora-macros",
        "aequora-metadata",
        "aequora-mapping",
        "aequora-migration",
        "aequora-observability",
        "aequora-partition",
        "aequora-performance",
        "aequora-protocol",
        "aequora-profile",
        "aequora-replay",
        "aequora-region",
        "aequora-registry-generated",
        "aequora-registry-types",
        "aequora-queue",
        "aequora-quic",
        "aequora-routing",
        "aequora-scheduler",
        "aequora-security",
        "aequora-scope",
        "aequora-schema",
        "aequora-server",
        "aequora-side-effects",
        "aequora-store",
        "aequora-store-postgres",
        "aequora-store-stoolap",
        "aequora-testkit",
        "aequora-transport",
        "aequora-types",
        "aequora-validator",
        "aequora-workflow",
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
      "name": "aequora-admin",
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
        "AdminAuditSink",
        "AdminCommandExecutor",
        "AdminReadProvider",
        "AdminStore",
        "MaintenanceStateStore"
      ],
      "structs": [
        "AdminAction",
        "AdminApproval",
        "AdminAuditEvent",
        "AdminCapabilities",
        "AdminListenerPolicy",
        "AdminOperationRecord",
        "AdminPlan",
        "AdminPrincipal",
        "AdminReadService",
        "AdminService",
        "AdminTarget",
        "AuthorityStatusView",
        "ConfigGeneration",
        "CryptoKeyView",
        "DynamicConfigRecord",
        "DynamicConfigRegistry",
        "ExecutionResult",
        "HealthCheckView",
        "InMemoryAdminStore",
        "InMemoryMaintenanceStateStore",
        "JobStatusView",
        "MaintenanceState",
        "PlanReference",
        "RegionStatusView",
        "SafetySnapshot",
        "SnapshotStatusView"
      ],
      "enums": [
        "AdminActionKind",
        "AdminAuditEventKind",
        "AdminAuthConfiguration",
        "AdminBindScope",
        "AdminCommand",
        "AdminError",
        "AdminErrorCode",
        "AdminListenerState",
        "AdminOperationStatus",
        "AdminQuery",
        "AdminReasonCode",
        "AdminResultCode",
        "AdminView",
        "AdminWireFormat",
        "ApprovalStatus",
        "AssuranceLevel",
        "BeginOperation",
        "BrowserSessionPolicy",
        "DestructiveActionPolicy",
        "DynamicPolicy"
      ],
      "totalTraits": 5,
      "totalStructs": 26,
      "totalEnums": 23
    },
    {
      "name": "aequora-admission",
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
      "traits": [
        "AdmissionController"
      ],
      "structs": [
        "AdmissionMetricsSnapshot",
        "AdmissionPermit",
        "AdmissionPolicy",
        "BrownoutPolicy",
        "ClassBudget",
        "CostUnits",
        "FairQueue",
        "FairQueueConfig",
        "HierarchicalAdmission",
        "LoadPolicy",
        "LoadSignals",
        "LoadStateTracker",
        "LoadThresholds",
        "PriorityRule",
        "QueuedWork",
        "RateLimit",
        "RequestLimits",
        "RequestShape",
        "ResourceBudget",
        "ServerPriorityPolicy",
        "TenantAdmissionPolicy",
        "TokenBucket",
        "WorkDescriptor"
      ],
      "enums": [
        "AdmissionRejection",
        "LoadState",
        "PolicyError",
        "QueueRejection",
        "ResourceDomain"
      ],
      "totalTraits": 1,
      "totalStructs": 23,
      "totalEnums": 5
    },
    {
      "name": "aequora-audit",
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
        "AuditChange",
        "AuditCheckpoint",
        "AuditEvent",
        "AuditExportManifest",
        "AuditFieldId",
        "AuditFieldPolicy",
        "AuditPageCursor",
        "AuditPolicy",
        "AuditProvenance",
        "AuditQuery",
        "AuditReason",
        "AuditRetentionDecision",
        "AuditSequence",
        "AuditTimestamp",
        "ChainedAuditRecord",
        "FieldProvenance",
        "ReasonCode"
      ],
      "enums": [
        "AuditAccess",
        "AuditActor",
        "AuditCategory",
        "AuditChangeKind",
        "AuditDurability",
        "AuditError",
        "AuditOrigin",
        "AuditOutcome",
        "AuditPartition",
        "AuditRetentionClass",
        "AuditSubject",
        "AuditValue",
        "AuditValuePolicy",
        "ExplanationLevel"
      ],
      "totalTraits": 2,
      "totalStructs": 18,
      "totalEnums": 14
    },
    {
      "name": "aequora-authority",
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
        "AuthorityArtifactBinding",
        "AuthorityCommitContext",
        "AuthorityController",
        "AuthorityDescriptor",
        "AuthorityFenceToken",
        "AuthorityPromotionPlan",
        "AuthorityPromotionPolicy",
        "AuthorityState",
        "AuthorityTransitionManifest",
        "BackupAuthorityMetadata",
        "ClientAuthorityState",
        "InMemoryEpochRegistry",
        "JournalCheckpoint",
        "OperationRecoveryRecord",
        "PromotionEvidence",
        "PromotionOutcome",
        "PromotionRequest",
        "RecoveryVerification"
      ],
      "enums": [
        "AuthorityArtifactKind",
        "AuthorityError",
        "AuthorityPermission",
        "AuthorityRole",
        "AuthorityRuntimeMode",
        "CheckpointComparison",
        "CursorDisposition",
        "EpochOperationAction",
        "EpochOperationResolution",
        "EpochOperationState",
        "EpochRecoveryPolicy",
        "EpochTransitionPhase",
        "PromotionClass",
        "PromotionReadiness",
        "TransitionReason"
      ],
      "totalTraits": 1,
      "totalStructs": 18,
      "totalEnums": 15
    },
    {
      "name": "aequora-axum",
      "layerId": "layer-protocol",
      "description": {
        "workspace": true
      },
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
        "ReadinessProbe"
      ],
      "structs": [
        "AxumConfig",
        "ReadinessFn",
        "ServerLifecycle"
      ],
      "enums": [
        "DrainOutcome"
      ],
      "totalTraits": 1,
      "totalStructs": 3,
      "totalEnums": 1
    },
    {
      "name": "aequora-blob",
      "layerId": "layer-storage",
      "description": {
        "workspace": true
      },
      "docHeader": "Content-addressed blob metadata kept outside normal synchronization operation batches.",
      "dependencies": [
        "async-trait",
        "blake3",
        "bytes",
        "serde",
        "thiserror"
      ],
      "traits": [
        "BlobDownloadSink",
        "BlobStore",
        "BlobUploadSource",
        "StreamingBlobStore"
      ],
      "structs": [
        "BlobDigest",
        "BlobManifest",
        "BlobRef",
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
      "name": "aequora-bootstrap",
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
        "SnapshotChunkSource",
        "SnapshotLeaseStore",
        "SnapshotReadView",
        "SnapshotSink",
        "SnapshotSource"
      ],
      "structs": [
        "ActivationEvidence",
        "ActivationOutcome",
        "BootstrapJob",
        "BootstrapJobId",
        "BootstrapPreflight",
        "BootstrapStatus",
        "BootstrapStoreError",
        "BuiltSnapshot",
        "ChunkDescriptor",
        "ChunkId",
        "ChunkProgress",
        "ChunkRead",
        "ChunkingConfig",
        "EntityRange",
        "PendingIntentPlan",
        "RangeResumeGuard",
        "SnapshotBoundary",
        "SnapshotChunk",
        "SnapshotInstallCapability",
        "SnapshotLease",
        "SnapshotManifest",
        "SnapshotRequest",
        "VerifiedActivation"
      ],
      "enums": [
        "BootstrapError",
        "BootstrapMutationPolicy",
        "BootstrapState",
        "BootstrapStoreErrorKind",
        "ChunkLocation",
        "ChunkState",
        "CompressionKind",
        "SnapshotInstallFeature"
      ],
      "totalTraits": 5,
      "totalStructs": 23,
      "totalEnums": 8
    },
    {
      "name": "aequora-cli",
      "layerId": "layer-tooling",
      "description": "Payload-free adapter diagnostics and verification for Aequora",
      "docHeader": "",
      "dependencies": [
        "aequora-admin",
        "aequora-authority",
        "aequora-bootstrap",
        "aequora-compat",
        "aequora-conformance",
        "aequora-diagnostics",
        "aequora-feed",
        "aequora-integrity",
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
      "name": "aequora-client",
      "layerId": "layer-engine",
      "description": {
        "workspace": true
      },
      "docHeader": "One-shot client synchronization and atomic reconciliation.",
      "dependencies": [
        "aequora-codec",
        "aequora-coordination",
        "aequora-diagnostics",
        "aequora-live",
        "aequora-observability",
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
      "traits": [
        "ClientResourceAdmission",
        "PlatformResourceMonitor"
      ],
      "structs": [
        "AdaptiveBatchConfig",
        "AdaptiveBatcher",
        "AdmissionLimits",
        "AequoraClient",
        "BootstrapOutcome",
        "ClientCapabilityProfile",
        "ClientConfig",
        "ClientDiagnosticSnapshot",
        "ClientDiagnostics",
        "ClientMemoryLimits",
        "ClientNetworkPolicy",
        "ClientPowerPolicy",
        "ClientReadSession",
        "ClientResourceContext",
        "ClientResourceMetrics",
        "ClientResourcePolicy",
        "ClientSyncEngine",
        "ClientSyncEngineBuilder",
        "ClientThermalPolicy",
        "ClientUserDiagnostics",
        "ClientWork",
        "CoordinatorClosed",
        "DataBudget",
        "DataBudgetUsage",
        "DefaultResourceAdmission",
        "DiagnosticRing",
        "DurableWorkCheckpoint",
        "EvictionCandidate",
        "EvictionPlan",
        "LifecycleActions"
      ],
      "enums": [
        "AppLifecycleEvent",
        "BackgroundBudget",
        "CacheRetention",
        "CheckpointError",
        "ClientBuildError",
        "ClientCapabilityClass",
        "ClientError",
        "ClientResourceLogEvent",
        "ClientResourceProfile",
        "ClientStatus",
        "ClientWorkKind",
        "CompressionPreference",
        "CoordinatorStatus",
        "CpuClass",
        "EvictionReason",
        "LocalCommitReceiptError",
        "MemoryClass",
        "NetworkAdmission",
        "NetworkWorkClass",
        "PolicyError"
      ],
      "totalTraits": 2,
      "totalStructs": 49,
      "totalEnums": 32
    },
    {
      "name": "aequora-clock",
      "layerId": "layer-core",
      "description": {
        "workspace": true
      },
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
      "layerId": "layer-protocol",
      "description": {
        "workspace": true
      },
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
        "DecodeLimits",
        "DecodedFrame",
        "EncodeOptions",
        "FrameHeader"
      ],
      "enums": [
        "CodecError",
        "Compression",
        "MessageKind"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 3
    },
    {
      "name": "aequora-compat",
      "layerId": "layer-protocol",
      "description": "Runtime-neutral protocol negotiation and compatibility governance for Aequora",
      "docHeader": "Protocol negotiation, compatibility governance, and safe evolution contracts.  The crate is database-, transport-, and async-runtime-neutral. Hosts may reload immutable policy snapshots atomically, route the resulting session profile through any transport, and keep durable local intent untouched when compatibility blocks synchronization.",
      "dependencies": [
        "aequora-types",
        "blake3",
        "ron",
        "serde",
        "thiserror"
      ],
      "traits": [
        "OperationUpcaster"
      ],
      "structs": [
        "AdapterCompatibilityManifest",
        "AuthorityDescriptorHint",
        "BlockedBuildRange",
        "CapabilityDescriptor",
        "CapabilityId",
        "CapabilitySet",
        "ClientBuildId",
        "ClientBuildPolicy",
        "ClientCompatibilityRuntime",
        "ClientHello",
        "ClientSecurityPolicy",
        "CompatibilityFailure",
        "CompatibilityPolicy",
        "CompatibilityPolicyGeneration",
        "CompatibilityRegistry",
        "CompatibilityReport",
        "DurableIntentEvidence",
        "ExtensionSection",
        "FleetCapabilities",
        "MessageKind",
        "NegotiationTranscript",
        "NodeCapabilities",
        "OperationDescriptor",
        "OperationKindId",
        "PlatformId",
        "PossiblySentOperation",
        "ProtocolDescriptor",
        "ProtocolHeader",
        "ProtocolPolicy",
        "SemanticBuildVersion"
      ],
      "enums": [
        "BuildDisposition",
        "CapabilityAvailability",
        "CapabilityCategory",
        "CapabilityRequirementKind",
        "ClientCompatibilityState",
        "CompatibilityError",
        "CompatibilityFailureCode",
        "CompatibilityMode",
        "CompatibilityResult",
        "CompatibilityWarning",
        "FeatureState",
        "OperationAdmission",
        "RecoveryInstruction",
        "SupportStatus"
      ],
      "totalTraits": 1,
      "totalStructs": 37,
      "totalEnums": 14
    },
    {
      "name": "aequora-compute",
      "layerId": "layer-control",
      "description": {
        "workspace": true
      },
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
      "layerId": "layer-control",
      "description": {
        "workspace": true
      },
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
        "AdaptivePushConfig",
        "AequoraConfig",
        "CompressionConfig",
        "ComputePoolConfig",
        "CoordinatorConfig",
        "IntegrityConfig",
        "OperationalConfig",
        "OutboxOptimizationConfig",
        "ProtocolConfig",
        "PullConfig",
        "PushConfig",
        "ResourceLimitsConfig",
        "RetryPolicyConfig",
        "Secret"
      ],
      "enums": [
        "CompressionAlgorithm",
        "ConfigError",
        "DeploymentProfile"
      ],
      "totalTraits": 0,
      "totalStructs": 14,
      "totalEnums": 3
    },
    {
      "name": "aequora-conflict",
      "layerId": "layer-engine",
      "description": {
        "workspace": true
      },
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
        "FinancialOperation",
        "MergeStrategy",
        "TypedOperation"
      ],
      "structs": [
        "ConflictPolicyRegistry",
        "FieldSet",
        "FieldSetMerger",
        "FieldValue",
        "FinancialPolicyError",
        "LastWriterWinsMerger",
        "MergeError",
        "MergeInput",
        "RejectConflicts",
        "TimestampedValue"
      ],
      "enums": [
        "MergeDecision",
        "VersionCheck"
      ],
      "totalTraits": 4,
      "totalStructs": 10,
      "totalEnums": 2
    },
    {
      "name": "aequora-conformance",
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
        "ArtifactSignature",
        "CapabilityManifest",
        "CatalogRecord",
        "CertificationArtifact",
        "CertificationBundle",
        "CertificationCatalog",
        "CertificationRequest",
        "DeploymentCertificationPolicy",
        "EvidenceFile",
        "ExecutionEnvironment",
        "InvariantCoverage",
        "PerformanceCharacterization",
        "SubjectIdentity",
        "TestDefinition",
        "TestObservation"
      ],
      "enums": [
        "CertificationResult",
        "CertificationStatus",
        "CertificationTier",
        "ConformanceDomain",
        "ConformanceError",
        "ConformanceProfile",
        "DeploymentDecision",
        "EnforcementMode",
        "TestStatus",
        "TrustLevel",
        "VerificationMethod"
      ],
      "totalTraits": 1,
      "totalStructs": 15,
      "totalEnums": 11
    },
    {
      "name": "aequora-coordination",
      "layerId": "layer-control",
      "description": "Database-neutral local lease and fencing contracts for Aequora",
      "docHeader": "Database-neutral identities and deterministic state transitions for local coordinator election.  Storage adapters persist these transitions atomically. Wall-clock acquisition decisions use a timestamp supplied by the adapter or host; fencing tokens protect correctness after clock skew, suspension, or an ambiguous process failure.",
      "dependencies": [
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [],
      "structs": [
        "CoordinationSnapshot",
        "FencingToken",
        "LeaseGrant",
        "LeaseRequest",
        "LeaseState",
        "LocalStoreGeneration"
      ],
      "enums": [
        "CoordinationError",
        "LeaseKind",
        "LocalCoordinationSupport",
        "LocalProcessMode"
      ],
      "totalTraits": 0,
      "totalStructs": 6,
      "totalEnums": 4
    },
    {
      "name": "aequora-crdt",
      "layerId": "layer-integrity",
      "description": {
        "workspace": true
      },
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
      "traits": [
        "ArtifactContent",
        "CryptoKeyStore",
        "EncryptionKeyProvider",
        "KeyProvider"
      ],
      "structs": [
        "AequoraCrypto",
        "AequoraCryptoBuilder",
        "ArtifactSigningContext",
        "AssociatedData",
        "CryptoPolicy",
        "CryptoPolicyVersion",
        "CryptoTimestamp",
        "DataEncryptionKey",
        "DeviceKeyRecord",
        "DeviceKeyRegistry",
        "E2eKeyEpoch",
        "EncryptedPayload",
        "InMemoryEncryptionKeyProvider",
        "InMemorySigningKeyProvider",
        "KeyDestructionEvidence",
        "KeyDestructionReceipt",
        "KeyDestructionRequest",
        "KeyLifecycleEvent",
        "KeyRecord",
        "KeyReference",
        "KeyReferenceIndex",
        "KeyRegistryGeneration",
        "KeyRegistryManifest",
        "ProtectedDomainPolicy",
        "ProtectedPayload",
        "PublicKeyBytes",
        "RegistryAcceptance",
        "ServerPlaintextResponsibility",
        "SignatureBytes",
        "SignatureEnvelope"
      ],
      "enums": [
        "ArtifactType",
        "CanonicalError",
        "CheckpointScope",
        "CryptoBuildError",
        "CryptoProfile",
        "CryptoRequirement",
        "DigestAlgorithm",
        "E2eScheme",
        "EncryptionAlgorithm",
        "EncryptionError",
        "KeyDestructionDecision",
        "KeyIdentity",
        "KeyLifecycleError",
        "KeyLifecycleEventKind",
        "KeyPurpose",
        "KeyStatus",
        "PayloadProtectionMode",
        "PolicyError",
        "ProtectedPayloadError",
        "RegistryError"
      ],
      "totalTraits": 4,
      "totalStructs": 37,
      "totalEnums": 24
    },
    {
      "name": "aequora-dev",
      "layerId": "layer-tooling",
      "description": "Token-efficient dependency context and architecture checks for Aequora contributors",
      "docHeader": "",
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
      "name": "aequora-diagnostics",
      "layerId": "layer-control",
      "description": {
        "workspace": true
      },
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
        "BundleEncryptor",
        "BundleSignatureVerifier",
        "BundleSigner",
        "DiagnosticProvider",
        "DiagnosticSanitizer",
        "FailureTraceMinimizer",
        "ForensicQueryProvider",
        "IncidentRegistry",
        "ReplaySandbox"
      ],
      "structs": [
        "ArchiveObservation",
        "AuthorityForensicView",
        "BuildIdentity",
        "BundleBoundary",
        "BundlePlan",
        "BundleVerification",
        "ClassifiedValue",
        "DefaultDiagnosticSanitizer",
        "DeviceForensicView",
        "DiagnosticEvent",
        "DiagnosticPolicy",
        "DiagnosticRecord",
        "DiagnosticRequest",
        "DiagnosticRing",
        "DiagnosticRingLimits",
        "DiagnosticSection",
        "DurableRegistryProvenance",
        "EntityForensicView",
        "EvidenceRef",
        "HashEntry",
        "HashInventory",
        "IncidentBundleManifest",
        "IncidentBundleRecord",
        "IncidentBundleSchemaVersion",
        "IncidentRecord",
        "IncidentSummary",
        "JobForensicView",
        "OperationExplanationInput",
        "OperationForensicView",
        "ProtectedBundle"
      ],
      "enums": [
        "BundleProducer",
        "BundleRetentionDecision",
        "BundleState",
        "ClientReconcileState",
        "ClientSendState",
        "ClockSource",
        "ConclusionConfidence",
        "DataClassification",
        "DataInclusion",
        "DiagnosticError",
        "DiagnosticEventKind",
        "DiagnosticMode",
        "DiagnosticSectionId",
        "DiagnosticSelector",
        "DiagnosticValue",
        "EvidenceConfidence",
        "FaultAction",
        "ForensicView",
        "IncidentClass",
        "IncidentState"
      ],
      "totalTraits": 9,
      "totalStructs": 40,
      "totalEnums": 25
    },
    {
      "name": "aequora-executor",
      "layerId": "layer-engine",
      "description": {
        "workspace": true
      },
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
        "DomainOperation",
        "OperationExecutor",
        "OperationHandler",
        "PayloadMigrator",
        "ScopeAuthorizer"
      ],
      "structs": [
        "AuthContext",
        "AuthenticatedOperation",
        "AuthoritativeMutation",
        "AuthorizedOperation",
        "CurrentEntity",
        "DependencyPlan",
        "DerivedEventProvenance",
        "ExecutableOperation",
        "ExecutionError",
        "IncomingOperation",
        "JobProvenance",
        "OperationRegistry",
        "TrustedProvenance",
        "ValidatedOperation"
      ],
      "enums": [
        "DependencyError",
        "RegistrationError"
      ],
      "totalTraits": 5,
      "totalStructs": 14,
      "totalEnums": 2
    },
    {
      "name": "aequora-feed",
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
        "BrokerAdapter",
        "ChangeFeedSource",
        "ConsumerProjector",
        "ConsumerStore"
      ],
      "structs": [
        "AckRequest",
        "BatchLimits",
        "BrokerReceipt",
        "ChangeFeedEvent",
        "ConsumerAdminView",
        "ConsumerAuthorization",
        "ConsumerCapabilities",
        "ConsumerCheckpoint",
        "ConsumerCursor",
        "ConsumerFencingToken",
        "ConsumerFilter",
        "ConsumerIdempotencyLedger",
        "ConsumerIncidentView",
        "ConsumerLease",
        "ConsumerPartitionCursor",
        "ConsumerQuarantineRecord",
        "ConsumerRebuildPlan",
        "ConsumerRegistration",
        "ConsumerRegistry",
        "ConsumerResetPlan",
        "ConsumerStorageSurface",
        "DurableEventReceipt",
        "FeedArchiveSegment",
        "FeedBatch",
        "FeedBatchManifest",
        "FeedInvariant",
        "FeedLag",
        "IntegrationEvent"
      ],
      "enums": [
        "ConsumerBootstrapMode",
        "ConsumerEpochRecoveryPolicy",
        "ConsumerFailurePolicy",
        "ConsumerOrderingPolicy",
        "ConsumerReadPolicy",
        "ConsumerReplaySource",
        "ConsumerResetMode",
        "ConsumerResult",
        "ConsumerRetentionPolicy",
        "ConsumerStatus",
        "DeliveryDisposition",
        "DeliveryMode",
        "EpochRecoveryDecision",
        "FailureAction",
        "FeedError",
        "FeedVisibility",
        "ProjectionError",
        "QuarantineState",
        "Rebuildability",
        "RetentionDecision"
      ],
      "totalTraits": 4,
      "totalStructs": 28,
      "totalEnums": 21
    },
    {
      "name": "aequora-governance",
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
        "DataSubjectGraph",
        "DeviceWatermark",
        "DurationPolicy",
        "ErasureAction",
        "ErasureLedgerEntry",
        "ErasurePlan",
        "FieldGovernancePolicy",
        "GovernanceCapabilities",
        "GovernancePolicyGeneration",
        "GovernanceRegistry",
        "GovernedCopyRef",
        "JournalFloor",
        "LegalHold",
        "OperationLedgerPolicy",
        "PurgeAck",
        "PurgeDirective",
        "PurgePlan",
        "PurgeVerificationReport",
        "RestoreGovernanceGate",
        "RetentionClassId",
        "RetentionPolicy",
        "RetentionPolicyVersion",
        "StorageSurface",
        "StorageSurfaceId",
        "StoreVerification",
        "SubjectGraphNode",
        "TombstoneGcCandidate"
      ],
      "enums": [
        "ApprovalState",
        "DataSubjectRef",
        "DeletionMode",
        "DeviceLifecycle",
        "ErasureActionKind",
        "ErasureBlocker",
        "FieldErasureMode",
        "GovernanceCapability",
        "GovernanceError",
        "GovernanceJobState",
        "GovernanceRelation",
        "GovernedCopyKind",
        "GovernedDataClass",
        "GovernedObjectRef",
        "HoldSelector",
        "HoldState",
        "LifecycleState",
        "LocalPurgeState",
        "PurgeReason",
        "SurfaceOutcome"
      ],
      "totalTraits": 2,
      "totalStructs": 27,
      "totalEnums": 22
    },
    {
      "name": "aequora-http",
      "layerId": "layer-protocol",
      "description": {
        "workspace": true
      },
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
        "HttpTransport",
        "HttpTransportConfig",
        "NoRequestHeaders",
        "StaticRequestHeaders"
      ],
      "enums": [
        "HttpTransportConfigError"
      ],
      "totalTraits": 1,
      "totalStructs": 4,
      "totalEnums": 1
    },
    {
      "name": "aequora-integrity",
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
        "CanonicalEntity",
        "EntityDigest",
        "EntityDivergence",
        "HashSchemaVersion",
        "IntegrityDigest",
        "IntegrityGeneration",
        "IntegrityManifest",
        "IntegrityMetadata",
        "IntegrityPartitionId",
        "IntegrityRootRequest",
        "IntegrityRootResponse",
        "IntegritySnapshot",
        "MerkleProof",
        "PartitionDigest",
        "PartitionScheme",
        "PendingIntent",
        "ProofStep",
        "RepairApplication",
        "RepairPlan",
        "RepairPolicy"
      ],
      "enums": [
        "DivergenceKind",
        "IntegrityComparison",
        "IntegrityError",
        "IntegritySupport",
        "RepairStrategy",
        "VerificationEvent",
        "VerificationState"
      ],
      "totalTraits": 0,
      "totalStructs": 20,
      "totalEnums": 7
    },
    {
      "name": "aequora-invariants",
      "layerId": "layer-core",
      "description": "Normative correctness invariant registry for Aequora",
      "docHeader": "Stable, normative identifiers for Aequora's cross-layer correctness invariants.  The registry is intentionally independent of databases, transports, and runtime frameworks. Model checks, adapter suites, diagnostics, and public documentation should refer to the same identifiers instead of inventing layer-specific names for equivalent guarantees.",
      "dependencies": [
        "serde"
      ],
      "traits": [],
      "structs": [
        "InvariantEntry",
        "UnknownInvariant"
      ],
      "enums": [
        "InvariantId"
      ],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 1
    },
    {
      "name": "aequora-jobs",
      "layerId": "layer-integrity",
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
        "ClaimRequest",
        "ClaimedJob",
        "FencedUpdate",
        "FencingToken",
        "JobAttemptRecord",
        "JobCheckpoint",
        "JobDependency",
        "JobDescriptor",
        "JobGovernanceMetadata",
        "JobHandlerContext",
        "JobKind",
        "JobLease",
        "JobPayloadSchemaVersion",
        "JobProgress",
        "JobRecord",
        "JobRegistry",
        "JobStatus",
        "NewJob",
        "OccurrenceId",
        "RecurringSchedule",
        "RetryPolicy",
        "ScheduleRule",
        "TenantFairnessPolicy",
        "WorkerCapability"
      ],
      "enums": [
        "AdminAction",
        "ConcurrencyClass",
        "DependencyCondition",
        "EpochRecoveryAction",
        "ErrorClass",
        "JitterPolicy",
        "JobAttemptOutcome",
        "JobEpochPolicy",
        "JobError",
        "JobExecutionRegionPolicy",
        "JobPayloadRef",
        "JobRunOutcome",
        "JobState",
        "JobStoreError",
        "MissedOccurrencePolicy",
        "WaitCondition"
      ],
      "totalTraits": 4,
      "totalStructs": 24,
      "totalEnums": 16
    },
    {
      "name": "aequora-journal",
      "layerId": "layer-engine",
      "description": {
        "workspace": true
      },
      "docHeader": "Cursor watermarks and conservative tombstone-retention decisions.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "CompactionInputs",
        "CompactionPlan",
        "CursorWatermarks",
        "TombstoneRetention"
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
      "layerId": "layer-control",
      "description": {
        "workspace": true
      },
      "docHeader": "Database-neutral compatibility primitives for incrementally adopting Aequora.  Raw legacy formats terminate in reader and mapper boundaries. The core models provenance, durable bridge commits, explicit aggregate ownership, side-effect-free shadowing, and verified cutover; physical database adapters implement the traits in this crate.",
      "dependencies": [
        "aequora-types",
        "async-trait",
        "blake3",
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [
        "BridgeStore",
        "CanonicalChangeSink",
        "CdcBridge",
        "LegacyDiscovery",
        "LegacyIdMap",
        "LegacyMapper",
        "LegacyReader",
        "LegacyRegistryStore",
        "OwnershipStore",
        "ShadowExecutor"
      ],
      "structs": [
        "AggregateOwnership",
        "BridgeCursor",
        "BridgeHealth",
        "BridgeLedgerEntry",
        "CanonicalEntity",
        "CutoverPlan",
        "CutoverReadiness",
        "CutoverVerification",
        "GovernanceCoverage",
        "InMemoryBridgeStore",
        "LegacyChange",
        "LegacyChangeBatch",
        "LegacyCollection",
        "LegacyCredentialRef",
        "LegacyCutoverBoundary",
        "LegacyIdMapping",
        "LegacyMappingVersion",
        "LegacyMigrationManifest",
        "LegacyProvenance",
        "LegacyReadError",
        "LegacyRecord",
        "LegacyRecordKey",
        "LegacyRetirementManifest",
        "LegacySourcePosition",
        "LegacySystemManifest",
        "MappingOutcome",
        "PollingCursor",
        "QuarantineRecord",
        "ReconciliationDigest",
        "ShadowOperationId"
      ],
      "enums": [
        "AdoptionStage",
        "BridgeLedgerStatus",
        "CatchUpState",
        "CdcError",
        "CoexistenceSurface",
        "CutoverBlocker",
        "CutoverError",
        "DeleteDetection",
        "IdMapError",
        "LegacyAdminRoute",
        "LegacyBridgeState",
        "LegacyChangeKind",
        "LegacyControlPermission",
        "LegacyDatabaseKind",
        "LegacyRegistryError",
        "ManifestError",
        "MappingClassification",
        "MappingError",
        "OwnershipError",
        "QuarantineSeverity"
      ],
      "totalTraits": 10,
      "totalStructs": 33,
      "totalEnums": 29
    },
    {
      "name": "aequora-legacy-api",
      "layerId": "layer-control",
      "description": {
        "workspace": true
      },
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
        "CanonicalOperationHandler",
        "LegacyErrorMapper",
        "LegacyIdentityMapper",
        "LegacyRequestTranslator"
      ],
      "structs": [
        "DerivedOperationId",
        "LegacyAuthContext",
        "LegacyErrorResponse",
        "LegacyPrincipal",
        "LegacyRequestContext"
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
      "layerId": "layer-control",
      "description": {
        "workspace": true
      },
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
        "HintBroker",
        "HintSubscription",
        "LiveHintStream",
        "LiveHintTransport",
        "LiveScopeAuthorizer",
        "PostCommitHintPublisher"
      ],
      "structs": [
        "FanoutOutcome",
        "HintTopic",
        "HintWakeTracker",
        "InMemoryHintBroker",
        "LatestHintQueue",
        "LiveConnection",
        "LiveConnectionId",
        "LiveError",
        "LiveLeadership",
        "LiveLimits",
        "LiveRouter",
        "LiveSession",
        "PresenceDirectory",
        "PresenceRecord",
        "ReconnectPolicy",
        "SyncHint"
      ],
      "enums": [
        "HintWakeOutcome",
        "LiveFailureKind",
        "LiveMessage",
        "PresenceState",
        "PublicationOutcome",
        "QueueOutcome",
        "SyncHintReason"
      ],
      "totalTraits": 6,
      "totalStructs": 16,
      "totalEnums": 7
    },
    {
      "name": "aequora-macros",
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
      "layerId": "layer-storage",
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
        "CustomTypeMap",
        "EntityMap",
        "FieldMap",
        "LossyRule",
        "MappingConversionError",
        "SchemaMap"
      ],
      "enums": [
        "ConversionContractError",
        "MappingError",
        "TypeMap"
      ],
      "totalTraits": 1,
      "totalStructs": 7,
      "totalEnums": 3
    },
    {
      "name": "aequora-metadata",
      "layerId": "layer-storage",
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
      "traits": [
        "AuditStore",
        "AuditWrite",
        "AuthoritativeTransaction",
        "AuthoritativeUnitOfWork",
        "BootstrapMetadataStore",
        "BusinessWrite",
        "ClientScopeStore",
        "ConflictStore",
        "ConflictWrite",
        "CoordinatorLeaseStore",
        "CursorWrite",
        "GovernanceStore",
        "JobStore",
        "JournalStore",
        "JournalWrite",
        "LedgerWrite",
        "LocalBusinessWrite",
        "LocalTransaction",
        "LocalUnitOfWork",
        "OperationLedgerStore"
      ],
      "structs": [
        "AccessPattern",
        "AdapterCertificationRequirement",
        "AdapterMappingContract",
        "AdapterRecordMapping",
        "AuditCheckpointRecord",
        "AuditEventRecord",
        "AuthorityStateRecord",
        "AuthorityTransitionRecord",
        "BootstrapChunkRecord",
        "BootstrapJobRecord",
        "ClaimBatch",
        "ClientKeyMetadataRecord",
        "ClientMigrationEvidence",
        "ClientStartupStatus",
        "CompatibilityPolicyRecord",
        "ConflictRecord",
        "CoordinatorLeaseRecord",
        "CryptoPolicyRecord",
        "DeviceRecord",
        "DeviceScopeWatermarkRecord",
        "EntityScopeRefRecord",
        "ErasureLedgerRecord",
        "ErasureRequestRecord",
        "ExplainLink",
        "ExplainRecord",
        "ExportJobRecord",
        "FieldProvenanceRecord",
        "ImportIdentityMapRecord",
        "ImportJobRecord",
        "ImportQuarantineRecord"
      ],
      "enums": [
        "AuthoritativeCrashPoint",
        "AuthorityRole",
        "BootstrapState",
        "CachePolicy",
        "ChunkState",
        "CircuitState",
        "CommitResult",
        "ConflictResolutionState",
        "DeviceStatus",
        "JobState",
        "LedgerStatus",
        "LocalCrashPoint",
        "LogicalIndexId",
        "LogicalRecord",
        "MembershipState",
        "MetadataInvariantId",
        "MetadataStoreProfile",
        "MetadataTransactionGroup",
        "MetadataValueType",
        "MigrationPhase"
      ],
      "totalTraits": 28,
      "totalStructs": 89,
      "totalEnums": 31
    },
    {
      "name": "aequora-migration",
      "layerId": "layer-storage",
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
        "AuthorityImportSink",
        "CanonicalRecordSink",
        "CanonicalRecordSource",
        "CanonicalTransformer",
        "CheckpointedImportSink",
        "ImportRecordValidator",
        "LegacyChangeSource",
        "SourceRecordMapper"
      ],
      "structs": [
        "BaselinePlan",
        "CanonicalExport",
        "CanonicalRecordPage",
        "CutoverEvidence",
        "ExportBundleManifest",
        "ExportChunk",
        "ExportHeader",
        "ExportLimits",
        "IdentityPlan",
        "ImportBatch",
        "ImportBatchLimits",
        "ImportCheckpoint",
        "ImportDescriptor",
        "ImportEntityGroup",
        "ImportJob",
        "ImportJobId",
        "ImportPlan",
        "ImportRecordError",
        "ImportWorkflowStoreError",
        "LegacyChangePage",
        "MappedRecord",
        "MigrationStoreError",
        "MigrationWatermark",
        "PreparedImportRecord",
        "QuarantineEntry",
        "SourceFingerprint",
        "SourceRecordKey",
        "SourceSystemId",
        "VerifiedChunk",
        "VerifiedExport"
      ],
      "enums": [
        "AuthorityImportKind",
        "BatchCommitOutcome",
        "CutoverBlocker",
        "CutoverStrategy",
        "DuplicatePolicy",
        "EvidenceCheck",
        "ExportError",
        "ExportMode",
        "IdMappingStrategy",
        "ImportJobState",
        "ImportOutcome",
        "ImportStrictness",
        "ImportWorkflowError",
        "MigrationError",
        "MigrationMode",
        "MigrationStoreErrorKind",
        "QuarantineStatus",
        "SeedVersionPolicy"
      ],
      "totalTraits": 8,
      "totalStructs": 30,
      "totalEnums": 18
    },
    {
      "name": "aequora-model",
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
        "CanonicalEntity",
        "ClientId",
        "ClientModel",
        "FailureTrace",
        "InvariantViolation",
        "Model",
        "ModelAuthorityTransition",
        "ModelCorrelationId",
        "ModelEntityId",
        "ModelEvent",
        "ModelEventId",
        "ModelOperation",
        "ModelOperationId",
        "ModelRequest",
        "ModelResponse",
        "NetworkModel",
        "SearchBounds",
        "SearchReport",
        "ServerModel"
      ],
      "enums": [
        "ActionError",
        "ExploreError",
        "ModelAction",
        "ModelError",
        "ModelOutcome",
        "ReplayError"
      ],
      "totalTraits": 0,
      "totalStructs": 19,
      "totalEnums": 6
    },
    {
      "name": "aequora-observability",
      "layerId": "layer-control",
      "description": {
        "workspace": true
      },
      "docHeader": "Payload-free metrics and optional structured tracing hooks.",
      "dependencies": [
        "aequora-types",
        "tracing"
      ],
      "traits": [
        "Observer"
      ],
      "structs": [
        "AtomicMetrics",
        "MetricsSnapshot",
        "NoopObserver",
        "TraceContext",
        "TracingObserver"
      ],
      "enums": [
        "AuditEventKind",
        "CryptoEventKind",
        "GovernanceEventKind",
        "ImportEventKind",
        "IntegrityOutcomeKind",
        "LargeBootstrapEventKind",
        "LiveEventKind",
        "LocalCoordinationEventKind",
        "MetricEvent",
        "OutcomeKind",
        "ProfileEventKind",
        "ReplayEventKind",
        "SchedulerEventKind",
        "ScopeEventKind",
        "ServerPhaseKind",
        "TransactionOutcomeKind"
      ],
      "totalTraits": 1,
      "totalStructs": 5,
      "totalEnums": 16
    },
    {
      "name": "aequora-partition",
      "layerId": "layer-engine",
      "description": {
        "workspace": true
      },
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
      "layerId": "layer-control",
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
        "BenchmarkEnvironment",
        "BoundedQueue",
        "CpuBudget",
        "HotQueryContract",
        "ImmutableRegistry",
        "InvalidationCoalescer",
        "MemoryBudget",
        "PagedView",
        "PerformancePolicy",
        "PerformanceReport",
        "PhaseMeasurement",
        "PressureDecision",
        "ReactiveViewBudget",
        "Regression",
        "RegressionPolicy",
        "StreamBudget",
        "WorkloadManifest"
      ],
      "enums": [
        "BenchmarkKind",
        "HotQuery",
        "MeasuredPhase",
        "MemoryPressure",
        "PerformanceError",
        "PerformanceProfile",
        "RegressionMetric",
        "WorkloadProfile"
      ],
      "totalTraits": 0,
      "totalStructs": 17,
      "totalEnums": 8
    },
    {
      "name": "aequora-profile",
      "layerId": "layer-engine",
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
        "BuiltInProfileMarker",
        "OperationProfileDefinition"
      ],
      "structs": [
        "AdapterProfileCapabilities",
        "AggregateProfile",
        "AggregateProfileBuilder",
        "AggregateProfileId",
        "ConsistencyProfile",
        "CustomProfileBuilder",
        "OperationProfileBuilder",
        "OperationSemanticProfile",
        "ProfileManifest",
        "ProfileOverrides",
        "ProfileRegistry",
        "ProfileRequirements",
        "ProfileVersion"
      ],
      "enums": [
        "AuditPolicy",
        "ConsistencyProfileKind",
        "DeletePolicy",
        "DomainRisk",
        "OperationOrigin",
        "OperationSemanticClass",
        "OrderingPolicy",
        "ProfileCapability",
        "ProfileError",
        "ProfileRetryPolicy",
        "ScopePolicy",
        "SnapshotPolicy",
        "VersioningPolicy"
      ],
      "totalTraits": 3,
      "totalStructs": 13,
      "totalEnums": 13
    },
    {
      "name": "aequora-protocol",
      "layerId": "layer-protocol",
      "description": {
        "workspace": true
      },
      "docHeader": "Stable wire data-transfer objects for synchronization exchanges.",
      "dependencies": [
        "aequora-types",
        "serde",
        "smallvec"
      ],
      "traits": [],
      "structs": [
        "BootstrapRequest",
        "BootstrapResponse",
        "ClientLimits",
        "Conflict",
        "OperationAck",
        "OperationEnvelope",
        "OperationKind",
        "OperationMetadata",
        "OperationRejection",
        "Partition",
        "PushHint",
        "RemoteChange",
        "SessionMetadata",
        "SnapshotEntity",
        "SnapshotLimits",
        "SyncRequest",
        "SyncResponse"
      ],
      "enums": [
        "Capability",
        "ChangeKind",
        "ConflictPolicy",
        "PushHintReason",
        "RejectionCode",
        "ResyncReason",
        "SyncDirective"
      ],
      "totalTraits": 0,
      "totalStructs": 17,
      "totalEnums": 7
    },
    {
      "name": "aequora-queue",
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
        "CancellationDescriptor",
        "CompactionPlan",
        "FieldGroupId",
        "LocalOperationSeq",
        "OperationClassId",
        "OperationOptimization",
        "OptimizationRegistry",
        "QueueEntry",
        "RebasePlan",
        "RebaseRewrite",
        "RebaseTarget",
        "Supersession"
      ],
      "enums": [
        "CompactionDecision",
        "CompactionPolicy",
        "MutationMutability",
        "OperationAccess",
        "OperationRisk",
        "OperationShape",
        "PairAction",
        "QueueError",
        "RebaseDecision",
        "RebasePolicy",
        "SupersessionReason"
      ],
      "totalTraits": 2,
      "totalStructs": 12,
      "totalEnums": 11
    },
    {
      "name": "aequora-quic",
      "layerId": "layer-protocol",
      "description": {
        "workspace": true
      },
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
        "QuicServer",
        "QuicServerError",
        "QuicTransport"
      ],
      "enums": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 0
    },
    {
      "name": "aequora-region",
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
        "AuthorityLocation",
        "AuthorityShardId",
        "DirectoryGeneration",
        "EndpointReadPolicy",
        "ProjectionId",
        "ProjectionSchemaVersion",
        "ProjectionWatermark",
        "ReadResponseMetadata",
        "ReadRouteDecision",
        "RegionalArtifactEvidence",
        "RegionalCacheMetadata",
        "RegionalCopyId",
        "RegionalCopyRecord",
        "RegionalGovernanceRegistry",
        "RegionalGovernanceReport",
        "RegionalReadRequest",
        "RegionalRouter",
        "RegionalRouterConfig",
        "ReplicaId",
        "ReplicaObservation",
        "ReplicaReadGuard",
        "ReplicaWait",
        "ReplicaWatermark",
        "ResidencyPolicy",
        "SessionWatermark",
        "TenantAuthorityAssignment",
        "TenantAuthorityDirectory"
      ],
      "enums": [
        "AssignmentTrust",
        "ProjectionApplyDecision",
        "ReadConsistency",
        "ReadFallbackPolicy",
        "ReadTarget",
        "RegionError",
        "RegionHealth",
        "RegionMode",
        "RegionalArtifactKind",
        "RegionalCopyKind",
        "RegionalDeploymentProfile",
        "RegionalEventKind",
        "RegionalPlacementKind",
        "RegionalPurgeState",
        "RegionalRole",
        "StalenessBudget"
      ],
      "totalTraits": 0,
      "totalStructs": 27,
      "totalEnums": 16
    },
    {
      "name": "aequora-registry-cli",
      "layerId": "layer-tooling",
      "description": "Developer governance CLI for Aequora durable registries",
      "docHeader": "",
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
      "layerId": "layer-tooling",
      "description": "Database-neutral durable registry contracts for Aequora",
      "docHeader": "Runtime-, transport-, and database-neutral durable registry contracts.",
      "dependencies": [
        "serde",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "ExtensionManifest",
        "LockEntry",
        "OwnerRef",
        "RegistryChangeProposal",
        "RegistryEntry",
        "RegistryFragment",
        "RegistryLock",
        "RegistryManifest",
        "RegistryRef",
        "RegistryReleaseManifest",
        "RegistrySet"
      ],
      "enums": [
        "AllocationClass",
        "ChangeClassification",
        "GovernanceLevel",
        "RegistryDomain",
        "RegistryError",
        "SupportStatus"
      ],
      "totalTraits": 0,
      "totalStructs": 11,
      "totalEnums": 6
    },
    {
      "name": "aequora-replay",
      "layerId": "layer-integrity",
      "description": {
        "workspace": true
      },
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
        "PlanCommitter",
        "ReplayHandler",
        "SideEffectSink"
      ],
      "structs": [
        "AllocatedId",
        "CanonicalOperation",
        "CapturedExternalResult",
        "DeterministicIdAllocator",
        "DeterministicRandom",
        "DifferentialReport",
        "DomainTimestamp",
        "ExecutionContext",
        "ExecutionInputs",
        "ExecutionPlan",
        "ExecutionPlanDigest",
        "ExecutionSeed",
        "FixedClock",
        "HandlerVersion",
        "OriginPrincipal",
        "PlannedEvent",
        "PlannedMutation",
        "PolicySnapshot",
        "RecordingSideEffectSink",
        "ReplayBundle",
        "ReplayReport",
        "ReplaySandbox",
        "ReplaySandboxLimits",
        "SideEffectIntent",
        "SystemDomainClock"
      ],
      "enums": [
        "AllocatedIdKind",
        "ReplayError",
        "ReplayMode",
        "ReplayOutcome",
        "ReplayStateRef"
      ],
      "totalTraits": 4,
      "totalStructs": 25,
      "totalEnums": 5
    },
    {
      "name": "aequora-routing",
      "layerId": "layer-security",
      "description": {
        "workspace": true
      },
      "docHeader": "Deterministic multi-region selection without weakening authoritative-write routing.",
      "dependencies": [
        "aequora-types",
        "thiserror"
      ],
      "traits": [],
      "structs": [
        "NoEligibleRegion",
        "RegionRouter",
        "RegionState",
        "RouteDecision"
      ],
      "enums": [
        "RegionHealth",
        "RegionRole",
        "RouteReason",
        "RoutingIntent"
      ],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 4
    },
    {
      "name": "aequora-scheduler",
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
        "AdaptiveScheduler",
        "BatchBounds",
        "BatchController",
        "CircuitBreaker",
        "EffectivePriority",
        "NetworkContext",
        "OperationPriorityMetadata",
        "OperationPriorityRegistry",
        "PowerContext",
        "ResourcePressure",
        "RetryPolicy",
        "SchedulerPolicy",
        "SchedulerState",
        "SchedulingContext",
        "SchedulingDecision",
        "SelectedWork",
        "ServerSchedulingHints",
        "WorkDescriptor",
        "WorkId"
      ],
      "enums": [
        "AppActivity",
        "BandwidthEstimate",
        "CircuitState",
        "CompressionDecision",
        "DeferralReason",
        "SchedulerError",
        "SyncProfile",
        "WorkClass",
        "WorkKind"
      ],
      "totalTraits": 1,
      "totalStructs": 19,
      "totalEnums": 9
    },
    {
      "name": "aequora-schema",
      "layerId": "layer-storage",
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
        "CanonicalRecord",
        "CanonicalTimestamp",
        "EntitySchema",
        "FieldSchema",
        "SchemaRegistry"
      ],
      "enums": [
        "CanonicalType",
        "CanonicalValue",
        "SchemaError"
      ],
      "totalTraits": 0,
      "totalStructs": 6,
      "totalEnums": 3
    },
    {
      "name": "aequora-scope",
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
        "MembershipEvaluator",
        "ProjectionRule",
        "ScopeResolver",
        "ScopeResourceAuthorizer"
      ],
      "structs": [
        "DatasetPartitionId",
        "EvaluatedJournalEntry",
        "FilteredScopePage",
        "LocalScopeState",
        "MembershipRecord",
        "ProjectionVersion",
        "ResolvedScope",
        "ScopeBootstrapPlan",
        "ScopeCursor",
        "ScopeDefinitionId",
        "ScopeDescriptor",
        "ScopePrincipal",
        "ScopeRegistry",
        "ScopeRemoval",
        "ScopeRequest",
        "ScopeStatus",
        "ScopeTransition",
        "ScopeTransitionOutcome",
        "Subscription"
      ],
      "enums": [
        "CursorValidity",
        "LocalRetentionPolicy",
        "MembershipDecision",
        "PendingIntentDisposition",
        "ScopeBootstrapMode",
        "ScopeError",
        "ScopeRemovalReason",
        "ScopeServerState",
        "ScopeTransitionInstruction",
        "ScopeTransitionKind",
        "SubscriptionState"
      ],
      "totalTraits": 4,
      "totalStructs": 19,
      "totalEnums": 11
    },
    {
      "name": "aequora-security",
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
        "ArchiveEntry",
        "AuthenticationEvidence",
        "AuthenticationPolicy",
        "AuthorityEpochGuard",
        "AuthorizedResource",
        "EgressPolicy",
        "InputShape",
        "OperationBinding",
        "OperationReplayGuard",
        "ProtocolLimits",
        "SecretString",
        "SecurityEvent",
        "SecurityInvariant",
        "SecurityPolicy",
        "SideEffectSafety",
        "TenantBinding",
        "TenantResource",
        "UploadLimits",
        "ValidatedAuthContext",
        "ValidatedOutboundTarget"
      ],
      "enums": [
        "ArchiveEntryKind",
        "AssuranceLevel",
        "AttackerClass",
        "AuthMethod",
        "BrowserControl",
        "DeploymentControl",
        "DeviceState",
        "EpochDisposition",
        "OutboundScheme",
        "ReplayDisposition",
        "ResourceKind",
        "SecurityAsset",
        "SecurityError",
        "SecurityErrorCode",
        "SecurityEventKind",
        "SecurityLevel",
        "SecurityMetric",
        "SecuritySeverity",
        "SideEffectRisk",
        "TrustBoundary"
      ],
      "totalTraits": 0,
      "totalStructs": 20,
      "totalEnums": 20
    },
    {
      "name": "aequora-server",
      "layerId": "layer-engine",
      "description": {
        "workspace": true
      },
      "docHeader": "Authoritative sync-session orchestration.",
      "dependencies": [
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
        "DiagnosticAccessPolicy",
        "ExchangeService",
        "JobAccessPolicy"
      ],
      "structs": [
        "AdminControlPlane",
        "AdminPlaneConfig",
        "AdmittedExchangeService",
        "AequoraServer",
        "JobAdminService",
        "JobWorkerConfig",
        "JobWorkerPlanner",
        "MaintenanceController",
        "MaintenanceService",
        "MissingServerClock",
        "MissingServerConflicts",
        "MissingServerExecutor",
        "MissingServerStore",
        "ServerConfig",
        "ServerDiagnosticCollector",
        "ServerRegionalReadGuard",
        "SyncServer",
        "SyncServerBuilder"
      ],
      "enums": [
        "JobServerError",
        "MaintenanceMode",
        "ServerBuildError",
        "ServerCommandOutcome",
        "ServerError",
        "WorkerShutdown"
      ],
      "totalTraits": 3,
      "totalStructs": 18,
      "totalEnums": 6
    },
    {
      "name": "aequora-side-effects",
      "layerId": "layer-integrity",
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
        "AuthoritativeOperationSink",
        "SideEffectIntentWrite",
        "SideEffectProvider",
        "SideEffectStore"
      ],
      "structs": [
        "AuthoritativeResultOperation",
        "ExternalIdempotencyKey",
        "ExternalOutcome",
        "ProviderCapabilities",
        "SideEffectExecution",
        "SideEffectIntent",
        "SideEffectIntentId",
        "SideEffectKind",
        "SideEffectPayload"
      ],
      "enums": [
        "AmbiguousRecoveryPolicy",
        "ExternalOutcomeKind",
        "ProviderError",
        "ReconciliationResult",
        "RecoveryAction",
        "SideEffectError",
        "SideEffectExecutionState",
        "SideEffectStoreError"
      ],
      "totalTraits": 4,
      "totalStructs": 9,
      "totalEnums": 8
    },
    {
      "name": "aequora-store",
      "layerId": "layer-storage",
      "description": {
        "workspace": true
      },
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
        "AuditLog",
        "AuthoritativeIntegritySource",
        "AuthoritativeStore",
        "ChangeJournal",
        "ConflictInbox",
        "CorrelationLog",
        "CursorStore",
        "EntityReader",
        "IntegrityCapabilityProvider",
        "JournalCompactor",
        "LocalCoordinationStore",
        "LocalIntegrityStore",
        "LocalStore",
        "OperationLedger",
        "OutboxStateStore",
        "OutboxStore",
        "ReconciliationStore",
        "ScopeStateStore",
        "SnapshotStore"
      ],
      "structs": [
        "AdapterCapabilities",
        "AdapterManifest",
        "AdapterRequirements",
        "AuditOffset",
        "AuditPage",
        "AuditRecord",
        "ChangePage",
        "CommitOperation",
        "ConflictRecord",
        "EntitySnapshot",
        "OutboxStats",
        "ProductionAdapterPair",
        "ReplicaRepairReport",
        "RetryMetadata",
        "SnapshotDescriptor",
        "SnapshotPage",
        "SnapshotProgress",
        "StoreError",
        "TransactionCapabilities",
        "TransactionGuarantees"
      ],
      "enums": [
        "AcidComplianceLevel",
        "AdapterCompatibilityError",
        "AdapterRole",
        "AdapterTier",
        "CommitOutcome",
        "ConflictResolution",
        "DurabilityMode",
        "OutboxState",
        "StoreErrorKind",
        "StoreErrorReason"
      ],
      "totalTraits": 21,
      "totalStructs": 20,
      "totalEnums": 10
    },
    {
      "name": "aequora-store-postgres",
      "layerId": "layer-storage",
      "description": {
        "workspace": true
      },
      "docHeader": "`PostgreSQL` authoritative-store boundary and schema.  The backend contract is deliberately transaction-oriented. A `SQLx` implementation can satisfy it without exposing `sqlx::Transaction` to the rest of Aequora.",
      "dependencies": [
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
        "PostgresBackend",
        "PostgresCommitHook",
        "PostgresSnapshotHook"
      ],
      "structs": [
        "PostgresCommitHookOutcome",
        "PostgresFanoutDelivery",
        "PostgresNotifyHintBroker",
        "PostgresPoolConfig",
        "PostgresSchemaStatus",
        "PostgresStore",
        "SqlxPostgresBackend"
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
      "layerId": "layer-storage",
      "description": {
        "workspace": true
      },
      "docHeader": "Stoolap local-store boundary and schema.  Domain repositories should use the same Stoolap transaction for their optimistic write and `aequora_outbox` insert. Reconciliation similarly remains one backend transaction.",
      "dependencies": [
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
        "StoolapBackend",
        "StoolapProjectionHook"
      ],
      "structs": [
        "StoolapDatabase",
        "StoolapSchemaStatus",
        "StoolapStore"
      ],
      "enums": [],
      "totalTraits": 2,
      "totalStructs": 3,
      "totalEnums": 0
    },
    {
      "name": "aequora-testkit",
      "layerId": "layer-tooling",
      "description": {
        "workspace": true
      },
      "docHeader": "Deterministic, database-free stores and transport for synchronization tests.",
      "dependencies": [
        "aequora-admin",
        "aequora-audit",
        "aequora-authority",
        "aequora-governance",
        "aequora-bootstrap",
        "aequora-client",
        "aequora-coordination",
        "aequora-crypto",
        "aequora-diagnostics",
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
        "async-trait",
        "futures-util",
        "postcard",
        "ron",
        "thiserror"
      ],
      "traits": [
        "AuthoritativeAdapterContractFactory",
        "ConformanceSubject",
        "FaultInjectable",
        "LocalAdapterContractFactory"
      ],
      "structs": [
        "AllowAllExecutor",
        "AuditCommitOutcome",
        "AuthoritativeAdapterContractFixture",
        "AuthoritativeAdapterContractReport",
        "CapturedExternalService",
        "CommittedPlan",
        "FakeHintBroker",
        "FaultInjectingImportSink",
        "FaultInjectingSnapshotSink",
        "FaultInjectingTransport",
        "HarnessConfig",
        "InMemoryAuditRepository",
        "InMemoryAuthoritativeStore",
        "InMemoryLocalStore",
        "InMemoryPlanCommitter",
        "InMemoryReplayRepository",
        "InProcessTransport",
        "IntegrityAdapterContractReport",
        "IntegrityContractRequest",
        "LocalAdapterContractFixture",
        "LocalAdapterContractReport",
        "LocalCoordinationContractReport",
        "ProfileComplianceReport",
        "ResponseDroppingTransport",
        "ScopeStateContractReport",
        "SyncSimulator"
      ],
      "enums": [
        "AdapterContractError",
        "AuditCommitFailPoint",
        "BootstrapFailpoint",
        "CommitFailPoint",
        "FaultPoint",
        "HarnessError",
        "ImportFailpoint",
        "PlanCommitFailPoint"
      ],
      "totalTraits": 4,
      "totalStructs": 26,
      "totalEnums": 8
    },
    {
      "name": "aequora-transport",
      "layerId": "layer-protocol",
      "description": {
        "workspace": true
      },
      "docHeader": "Transport abstraction. The synchronization engine is not coupled to HTTP.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "async-trait",
        "thiserror"
      ],
      "traits": [
        "SnapshotPageStream",
        "StreamingSyncTransport",
        "SyncTransport"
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
      "layerId": "layer-core",
      "description": {
        "workspace": true
      },
      "docHeader": "Database-independent primitives used throughout Aequora.",
      "dependencies": [
        "serde",
        "thiserror",
        "uuid"
      ],
      "traits": [],
      "structs": [
        "AuthorityEpoch",
        "AuthorityTimeline",
        "Cursor",
        "EntityRef",
        "EntityType",
        "EntityVersion",
        "HybridTimestamp",
        "LineageContext",
        "ProtocolVersion",
        "RegionId",
        "SchemaVersion",
        "Sequence"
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
      "name": "aequora-validator",
      "layerId": "layer-protocol",
      "description": {
        "workspace": true
      },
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
      "layerId": "layer-integrity",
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
        "WorkflowCheckpoint",
        "WorkflowKind",
        "WorkflowRecord",
        "WorkflowTransition",
        "WorkflowVersion"
      ],
      "enums": [
        "WorkflowAction",
        "WorkflowError",
        "WorkflowEvent",
        "WorkflowState",
        "WorkflowStoreError",
        "WorkflowVersionDisposition"
      ],
      "totalTraits": 3,
      "totalStructs": 5,
      "totalEnums": 6
    }
  ]
};
