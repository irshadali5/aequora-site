// Auto-generated Aequora 94 Workspace Crates & Comprehensive Public API Dataset
window.AEQUORA_CRATES_DATA = {
  "layers": [
    {
      "id": "layer-0",
      "name": "Layer 0: Foundation",
      "desc": "Primitive types, normative invariants, clocks, capability tokens, and scheduling roots.",
      "icon": "shield"
    },
    {
      "id": "layer-1",
      "name": "Layer 1: Protocol Contracts",
      "desc": "Wire DTOs, codecs, streaming framing, admin models, and audit envelopes.",
      "icon": "radio"
    },
    {
      "id": "layer-2",
      "name": "Layer 2: Domain Execution",
      "desc": "Execution engines, journals, conflict policies, background jobs, and migration executors.",
      "icon": "cpu"
    },
    {
      "id": "layer-3",
      "name": "Layer 3: Storage Contracts",
      "desc": "Capability matrices, adapter SDK, outbox contracts, and storage profiles.",
      "icon": "database"
    },
    {
      "id": "layer-4",
      "name": "Layer 4: Sync Engines",
      "desc": "Client one-shot reconciliation, authoritative server orchestration, admission, and live push.",
      "icon": "refresh-cw"
    },
    {
      "id": "layer-5",
      "name": "Layer 5: Physical Adapters",
      "desc": "PostgreSQL authority adapter, Stoolap local adapter, and SQLite replica adapter.",
      "icon": "hard-drive"
    },
    {
      "id": "layer-6",
      "name": "Layer 6: Integration & Platform",
      "desc": "Desktop/mobile runtime hosts, Axum server, Dioxus reactive client, and QUIC transports.",
      "icon": "smartphone"
    },
    {
      "id": "layer-7",
      "name": "Layer 7: Applications & SDK Facade",
      "desc": "Public SDK umbrella facade, CLI application, developer tools, and registry codegen.",
      "icon": "box"
    },
    {
      "id": "layer-8",
      "name": "Layer 8: Tooling & Verification",
      "desc": "Architecture verification, invariant model harness, chaos simulation, and testkit.",
      "icon": "tool"
    }
  ],
  "crates": [
    {
      "name": "aequora",
      "version": "0.1.0",
      "layerId": "layer-7",
      "layerName": "Layer 7: applications",
      "description": "Official Aequora component: aequora",
      "docHeader": "Stable public facade for the Aequora Rust SDK. Most applications should depend on this crate plus explicitly selected adapter crates. The facade exposes semantic client/server concepts, not journal rows, cursors, database drivers, HTTP frameworks, scheduler queues, or runtime topology.",
      "dependencies": [
        "readme",
        "keywords",
        "categories",
        "macros",
        "axum",
        "http-client",
        "postgres",
        "sqlite",
        "stoolap",
        "testkit",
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
        "aequora-store-sqlite",
        "aequora-store-stoolap",
        "aequora-testkit",
        "required-features",
        "aequora-clock",
        "aequora-conflict",
        "aequora-protocol",
        "aequora-store"
      ],
      "traits": [
        {
          "name": "Operation",
          "docs": "Application operation submitted through the high-level SDK.",
          "methods": [
            "fn encode(&self) -> Result<Vec<u8>, OperationEncodingError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "AequoraClient",
          "docs": "Cheaply clonable reference to one client runtime.",
          "methods": [
            "pub fn builder() -> AequoraClientBuilder",
            "pub async fn mutate<O>( &self, operation: O, ) -> Result<MutationReceipt, AequoraError>where O: Operation,",
            "pub async fn sync_now(&self) -> Result<SyncResult, AequoraError>",
            "pub fn request_sync(&self, reason: SyncReason) -> bool",
            "pub async fn status(&self) -> Result<SyncStatus, AequoraError>",
            "pub fn events(&self) -> EventStream",
            "pub fn operations(&self) -> OperationHandle",
            "pub fn conflicts(&self) -> ConflictHandle",
            "pub fn scopes(&self) -> ScopeHandle",
            "pub fn blobs(&self) -> BlobHandle"
          ]
        },
        {
          "name": "AequoraClientBuilder",
          "docs": "Runtime-validated builder for the stable high-level client.",
          "methods": [
            "pub fn shared_store(self, store: Arc<dyn ClientStore>) -> AequoraClientBuilder",
            "pub fn shared_transport( self, transport: Arc<dyn SyncTransport>, ) -> AequoraClientBuilder",
            "pub fn shared_credentials( self, provider: Arc<dyn CredentialProvider>, ) -> AequoraClientBuilder",
            "pub const fn identity(self, identity: ClientIdentity) -> AequoraClientBuilder",
            "pub fn domain(self, domain: DomainId) -> AequoraClientBuilder",
            "pub const fn config(self, config: ClientSdkConfig) -> AequoraClientBuilder",
            "pub async fn build(self) -> Result<AequoraClient, AequoraError>"
          ]
        },
        {
          "name": "AequoraServer",
          "docs": "Cheaply clonable high-level server core. Transport integration belongs in aequora-axum or another adapter crate.",
          "methods": [
            "pub fn builder() -> AequoraServerBuilder",
            "pub async fn execute( &self, credential: &Credential, operation: EncodedOperation, ) -> Result<ServerOperationOutcome, StableServerError>"
          ]
        },
        {
          "name": "AequoraServerBuilder",
          "docs": "Runtime-validated server builder.",
          "methods": [
            "pub fn shared_authority_store( self, authority: Arc<dyn AuthorityService>, ) -> AequoraServerBuilder",
            "pub fn registry(self, registry: DomainRegistry) -> AequoraServerBuilder",
            "pub fn domain(self, registry: DomainRegistry) -> AequoraServerBuilder",
            "pub fn shared_authenticator( self, authenticator: Arc<dyn Authenticator>, ) -> AequoraServerBuilder",
            "pub fn build(self) -> Result<AequoraServer, StableServerError>"
          ]
        },
        {
          "name": "BlobHandle",
          "docs": "Optional blob namespace. Raw storage handles are never exposed."
        },
        {
          "name": "BootstrapProgress",
          "docs": "Bounded bootstrap progress hint. Durable bootstrap state remains queryable."
        },
        {
          "name": "ClientSdkConfig",
          "docs": "Bounded high-level client policy."
        },
        {
          "name": "ConflictHandle",
          "docs": "Semantic conflict namespace.",
          "methods": [
            "pub async fn list(&self) -> Result<Vec<ConflictSummary>, AequoraError>",
            "pub async fn get( &self, id: ConflictId, ) -> Result<Option<ConflictSummary>, AequoraError>",
            "pub async fn resolve( &self, id: ConflictId, resolution: ConflictResolution, ) -> Result<OperationId, AequoraError>"
          ]
        },
        {
          "name": "DataChange",
          "docs": "Redacted advisory data-change notification."
        },
        {
          "name": "DeviceId",
          "docs": "Identity of a client installation.",
          "methods": [
            "pub fn new() -> DeviceId",
            "pub const fn from_uuid(value: Uuid) -> DeviceId",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "DiagnosticsHandle",
          "docs": "Bounded diagnostics namespace.",
          "methods": [
            "pub async fn summary(&self) -> Result<Arc<str>, AequoraError>"
          ]
        },
        {
          "name": "DomainRegistry",
          "docs": "Immutable, validated domain-handler registry.",
          "methods": [
            "pub fn builder() -> DomainRegistryBuilder"
          ]
        },
        {
          "name": "DomainRegistryBuilder",
          "docs": "Validating domain registry builder.",
          "methods": [
            "pub fn build(self) -> Result<DomainRegistry, DomainRegistrationError>"
          ]
        },
        {
          "name": "EntityId",
          "docs": "Stable identity of a synchronized entity.",
          "methods": [
            "pub fn new() -> EntityId",
            "pub const fn from_uuid(value: Uuid) -> EntityId",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "EntityRef",
          "docs": "Stable reference to an application entity involved in a conflict."
        },
        {
          "name": "EventStream",
          "docs": "Event receiver with explicit best-effort lag semantics.",
          "methods": [
            "pub async fn next(&mut self) -> Option<SyncEvent>"
          ]
        },
        {
          "name": "MutationReceipt",
          "docs": "Receipt returned only after the local adapter reports durable intent.",
          "methods": [
            "pub const fn new( operation_id: OperationId, local_status: LocalCommitStatus, ) -> MutationReceipt",
            "pub const fn operation_id(self) -> OperationId",
            "pub const fn local_status(self) -> LocalCommitStatus"
          ]
        },
        {
          "name": "OperationEncodingError",
          "docs": "Bounded failure returned by an application payload encoder."
        },
        {
          "name": "OperationHandle",
          "docs": "Operation inspection namespace.",
          "methods": [
            "pub async fn get( &self, operation_id: OperationId, ) -> Result<Option<OperationRef>, AequoraError>"
          ]
        },
        {
          "name": "OperationId",
          "docs": "Permanent idempotency key for one logical operation.",
          "methods": [
            "pub fn new() -> OperationId",
            "pub const fn from_uuid(value: Uuid) -> OperationId",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "OperationKind",
          "docs": "Stable registry identity for an application operation kind. Zero is reserved.",
          "methods": [
            "pub const fn from_static(value: u32) -> OperationKind",
            "pub const fn new(value: u32) -> Result<OperationKind, OperationContractError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "OperationRef",
          "docs": "One operation plus bounded authoritative-confirmation helper.",
          "methods": [
            "pub const fn snapshot(&self) -> OperationSnapshot",
            "pub async fn await_authoritative( self, ) -> Result<OperationSnapshot, AequoraError>"
          ]
        },
        {
          "name": "OperationSchemaVersion",
          "docs": "Version of one application operation’s payload schema. Zero is reserved.",
          "methods": [
            "pub const fn from_static(value: u16) -> OperationSchemaVersion",
            "pub const fn new( value: u16, ) -> Result<OperationSchemaVersion, OperationContractError>",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "OperationUpdate",
          "docs": "Advisory operation-state notification. Durable state remains queryable."
        },
        {
          "name": "ScopeHandle",
          "docs": "Partial-synchronization scope namespace.",
          "methods": [
            "pub async fn subscribe( &self, scope: SyncScopeId, ) -> Result<ScopeSubscriptionState, AequoraError>",
            "pub async fn unsubscribe(&self, scope: SyncScopeId) -> Result<(), AequoraError>"
          ]
        },
        {
          "name": "SyncResult",
          "docs": "Stable summary of one bounded synchronization attempt."
        },
        {
          "name": "SyncScopeId",
          "docs": "Opaque identity of a synchronization scope.",
          "methods": [
            "pub fn new() -> SyncScopeId",
            "pub const fn from_uuid(value: Uuid) -> SyncScopeId",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "TenantId",
          "docs": "Identity of an isolated tenant.",
          "methods": [
            "pub fn new() -> TenantId",
            "pub const fn from_uuid(value: Uuid) -> TenantId",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        }
      ],
      "enums": [
        {
          "name": "AequoraError",
          "docs": "One top-level SDK error with semver-stable categories and codes.",
          "methods": [
            "pub const fn code(&self) -> AequoraErrorCode",
            "pub const fn retry_class(&self) -> RetryClass"
          ],
          "variants": [
            "Adapter",
            "OperationEncoding",
            "MissingConfiguration",
            "ConfirmationTimeout",
            "Closed",
            "SyncInProgress"
          ]
        },
        {
          "name": "AequoraErrorCode",
          "docs": "Stable public error code, independent from error text and internal sources.",
          "methods": [
            "pub const fn as_str(self) -> &'static str"
          ],
          "variants": [
            "StorageUnavailable",
            "TransportUnavailable",
            "AuthenticationRequired",
            "AuthorizationDenied",
            "Conflict",
            "Validation",
            "Backpressure",
            "UnsupportedCapability",
            "Closed",
            "Internal"
          ]
        },
        {
          "name": "DomainRegistrationError",
          "docs": "Domain handler registration failure detected before traffic is served.",
          "variants": [
            "DuplicateKind",
            "MissingProfile",
            "MissingSchema"
          ]
        },
        {
          "name": "LocalCommitStatus",
          "docs": "Local durability result. It never implies authoritative acceptance.",
          "variants": [
            "SavedLocally",
            "Superseded"
          ]
        },
        {
          "name": "OperationState",
          "docs": "Stable, high-level lifecycle of a submitted operation.",
          "variants": [
            "Pending",
            "InFlight",
            "AuthoritativeAccepted",
            "Rejected",
            "Conflict",
            "Superseded"
          ]
        },
        {
          "name": "RetryClass",
          "docs": "Stable retry classification for application policy and FFI consumers.",
          "variants": [
            "Retryable",
            "UserActionRequired",
            "NonRetryable"
          ]
        },
        {
          "name": "ScopeSubscriptionState",
          "docs": "Public result of a scope subscription request.",
          "variants": [
            "Requested",
            "Bootstrapping",
            "Active"
          ]
        },
        {
          "name": "ServerOperationOutcome",
          "docs": "Stable server-side operation outcome. Business rejection is not a system failure.",
          "variants": [
            "Accepted",
            "BusinessRejected",
            "Conflict"
          ]
        },
        {
          "name": "StableServerError",
          "docs": "Stable high-level server error.",
          "variants": [
            "MissingConfiguration",
            "UnknownOperation",
            "SchemaMismatch",
            "Adapter",
            "UnsupportedOutcome"
          ]
        },
        {
          "name": "SyncEvent",
          "docs": "Best-effort UI notification. Missing an event never loses durable state.",
          "variants": [
            "StatusChanged",
            "DataChanged",
            "ConflictCreated",
            "OperationUpdated",
            "BootstrapProgress",
            "SyncRequested",
            "Closed"
          ]
        },
        {
          "name": "SyncNextAction",
          "docs": "Next safe action after a bounded synchronization attempt.",
          "variants": [
            "Idle",
            "RetryAfter",
            "NeedsBootstrap",
            "UpgradeRequired",
            "AuthenticationRequired"
          ]
        },
        {
          "name": "SyncReason",
          "docs": "Bounded scheduler hint. It cannot bypass admission or retry limits.",
          "variants": [
            "UserInitiated",
            "ConnectivityChanged",
            "AppResumed",
            "ServerHint"
          ]
        },
        {
          "name": "SyncStatus",
          "docs": "Observable transport-independent background synchronization state.",
          "variants": [
            "Idle",
            "Offline",
            "Synchronizing",
            "Conflict",
            "Error",
            "Shutdown"
          ]
        }
      ],
      "functions": [],
      "types": [
        {
          "name": "ScopeId",
          "docs": "Public name used by application-facing SDK documentation."
        }
      ],
      "totalTraits": 1,
      "totalStructs": 28,
      "totalEnums": 13,
      "totalFunctions": 0,
      "totalTypes": 1,
      "cargoToml": "aequora = \"0.1.0\"",
      "exampleCode": "use aequora::*;"
    },
    {
      "name": "aequora-adapter-sdk",
      "version": "0.1.0",
      "layerId": "layer-3",
      "layerName": "Layer 3: storage-contracts",
      "description": "Stable extension contracts for third-party Aequora adapters",
      "docHeader": "Stable extension contracts for storage, transport, identity, and domain providers. Implementors receive semantic requests rather than internal cursors, journal transactions, or framework types. Core cursor ordering, authority, idempotency, and identity semantics are not extension points.",
      "dependencies": [
        "aequora-conformance",
        "aequora-operation",
        "aequora-registry-types",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "Authenticator",
          "docs": "Server authentication extension point. Transports adapt their credentials into this boundary.",
          "methods": [
            "fn authenticate<'life0, 'life1, 'async_trait>( &'life0 self, credential: &'life1 Credential, ) -> Pin<Box<dyn Future<Output = Result<ClientIdentity, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "AuthorityService",
          "docs": "Server-side authority extension point intentionally independent from HTTP and database types.",
          "methods": [
            "fn commit<'life0, 'async_trait>( &'life0 self, identity: ClientIdentity, operation: EncodedOperation, outcome: Vec<u8>, ) -> Pin<Box<dyn Future<Output = Result<Vec<u8>, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "ClientStore",
          "docs": "Stable storage extension point used by the high-level client SDK.",
          "methods": [
            "fn commit_operation<'life0, 'async_trait>( &'life0 self, operation: EncodedOperation, ) -> Pin<Box<dyn Future<Output = Result<LocalCommitStatus, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn operation<'life0, 'async_trait>( &'life0 self, operation_id: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<OperationSnapshot>, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn status<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<DurableClientStatus, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn conflicts<'life0, 'async_trait>( &'life0 self, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<ConflictSummary>, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn conflict<'life0, 'async_trait>( &'life0 self, conflict_id: ConflictId, ) -> Pin<Box<dyn Future<Output = Result<Option<ConflictSummary>, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn resolve_conflict<'life0, 'async_trait>( &'life0 self, conflict_id: ConflictId, resolution: ConflictResolution, ) -> Pin<Box<dyn Future<Output = Result<OperationId, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn subscribe_scope<'life0, 'async_trait>( &'life0 self, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<(), AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn unsubscribe_scope<'life0, 'async_trait>( &'life0 self, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<(), AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn diagnostic_summary<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<Arc<str>, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "CredentialProvider",
          "docs": "Stable credential extension point.",
          "methods": [
            "fn credential<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<Credential, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "DomainHandler",
          "docs": "Open, storage-neutral domain-handler extension point.",
          "methods": [
            "fn operation_kind(&self) -> OperationKind",
            "fn schema_version(&self) -> u16",
            "fn profile(&self) -> Option<&'static str>",
            "fn handle<'life0, 'life1, 'async_trait>( &'life0 self, context: DomainContext, payload: &'life1 [u8], ) -> Pin<Box<dyn Future<Output = Result<DomainOutcome, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "ObservationSink",
          "docs": "Stable observability hook. Hook failure must never alter synchronization correctness.",
          "methods": [
            "fn on_status(&self, status: &'static str)",
            "fn on_diagnostic(&self, code: &'static str)"
          ]
        },
        {
          "name": "SyncTransport",
          "docs": "Stable transport extension point. HTTP headers and wire framing remain implementation details.",
          "methods": [
            "fn exchange<'life0, 'life1, 'async_trait>( &'life0 self, context: ExchangeContext<'life1>, ) -> Pin<Box<dyn Future<Output = Result<ExchangeSummary, AdapterError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "AdapterError",
          "docs": "Stable error crossing a public adapter boundary.",
          "methods": [
            "pub const fn kind(&self) -> AdapterErrorKind",
            "pub const fn with_retry(self, retry: RetryDisposition) -> Self",
            "pub fn with_diagnostic(self, diagnostic: AdapterDiagnostic) -> Self",
            "pub const fn retry_disposition(&self) -> RetryDisposition",
            "pub const fn diagnostic(&self) -> Option<&AdapterDiagnostic>"
          ]
        },
        {
          "name": "ClientIdentity",
          "docs": "Explicit client identity. Tenant context is never hidden in a global."
        },
        {
          "name": "ConflictId",
          "docs": "Opaque conflict identifier, independent from storage representation.",
          "methods": [
            "pub const fn from_operation(operation_id: OperationId) -> Self"
          ]
        },
        {
          "name": "ConflictResolution",
          "docs": "Semantic conflict resolution selected by application code."
        },
        {
          "name": "ConflictSummary",
          "docs": "Public conflict summary without local persistence records."
        },
        {
          "name": "Credential",
          "docs": "Non-secret credential material consumed by a transport implementation.",
          "methods": [
            "pub fn expose(&self) -> &str"
          ]
        },
        {
          "name": "DomainContext",
          "docs": "Validated server-side handler context with no transport or database internals."
        },
        {
          "name": "DomainId",
          "docs": "Application registry/domain identity required during client construction.",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "DurableClientStatus",
          "docs": "High-level durable client status. It contains no cursor or transaction state."
        },
        {
          "name": "ExchangeContext",
          "docs": "Input to a public transport. Internal protocol framing remains private."
        },
        {
          "name": "ExchangeSummary",
          "docs": "High-level result of one bounded adapter exchange."
        },
        {
          "name": "NoopObservationSink",
          "docs": "No-op observability sink used by default."
        },
        {
          "name": "OperationSnapshot",
          "docs": "Durable operation snapshot returned by public inspection APIs."
        }
      ],
      "enums": [
        {
          "name": "AdapterErrorKind",
          "docs": "Stable adapter error category. New categories may be added compatibly.",
          "variants": [
            "Unavailable",
            "Conflict",
            "DiskFull",
            "ReadOnly",
            "Corruption",
            "ConstraintViolation",
            "SerializationFailure",
            "Timeout",
            "CommitOutcomeUnknown",
            "Storage",
            "Transport",
            "Authentication",
            "Validation",
            "Backpressure",
            "UnsupportedCapability"
          ]
        },
        {
          "name": "DomainOutcome",
          "docs": "Semantic domain outcome, distinct from transport and storage failure.",
          "variants": [
            "Accepted",
            "BusinessRejected",
            "Conflict"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 7,
      "totalStructs": 13,
      "totalEnums": 2,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-adapter-sdk = \"0.1.0\"",
      "exampleCode": "use aequora_adapter_sdk::*;"
    },
    {
      "name": "aequora-admin",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Database-neutral operational control-plane contracts for Aequora",
      "docHeader": "Runtime-, transport-, and database-neutral operational control-plane contracts. Mutations enter through AdminService, which binds authorization, stable idempotency, reviewed plans, approvals, subsystem execution, postcondition verification, and audit. Storage adapters implement AdminStore; HTTP, CLI, and UI layers only map typed DTOs to this API.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [
        {
          "name": "AdminAuditSink",
          "docs": "Durable Part 13 security-audit boundary. Success means the event is durably accepted.",
          "methods": [
            "fn record(&self, event: AdminAuditEvent) -> Result<(), AdminError>"
          ]
        },
        {
          "name": "AdminCommandExecutor",
          "docs": "",
          "methods": [
            "fn safety_snapshot( &self, command: &AdminCommand, ) -> Result<SafetySnapshot, AdminError>",
            "fn execute(&self, action: &AdminAction) -> Result<ExecutionResult, AdminError>"
          ]
        },
        {
          "name": "AdminReadProvider",
          "docs": "",
          "methods": [
            "fn read(&self, query: &AdminQuery) -> Result<AdminView, AdminError>"
          ]
        },
        {
          "name": "AdminStore",
          "docs": "",
          "methods": [
            "fn begin_operation( &self, record: AdminOperationRecord, ) -> Result<BeginOperation, AdminError>",
            "fn operation( &self, id: AdminOperationId, ) -> Result<Option<AdminOperationRecord>, AdminError>",
            "fn update_operation( &self, record: AdminOperationRecord, ) -> Result<(), AdminError>",
            "fn put_plan(&self, plan: AdminPlan) -> Result<(), AdminError>",
            "fn plan(&self, id: PlanId) -> Result<Option<AdminPlan>, AdminError>",
            "fn put_approval(&self, approval: AdminApproval) -> Result<(), AdminError>",
            "fn approval(&self, id: ApprovalId) -> Result<Option<AdminApproval>, AdminError>"
          ]
        },
        {
          "name": "MaintenanceStateStore",
          "docs": "",
          "methods": [
            "fn current(&self) -> Result<MaintenanceState, AdminError>",
            "fn compare_and_swap( &self, expected_generation: ConfigGeneration, next: MaintenanceState, ) -> Result<MaintenanceState, AdminError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "AdminAction",
          "docs": "",
          "methods": [
            "pub fn validate(&self, now_unix_ms: u64) -> Result<(), AdminError>",
            "pub fn digest(&self) -> Result<[u8; 32], AdminError>"
          ]
        },
        {
          "name": "AdminApproval",
          "docs": ""
        },
        {
          "name": "AdminAuditEvent",
          "docs": ""
        },
        {
          "name": "AdminCapabilities",
          "docs": ""
        },
        {
          "name": "AdminListenerPolicy",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), AdminError>"
          ]
        },
        {
          "name": "AdminOperationId",
          "docs": "Stable idempotency identity of one privileged mutation.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "AdminOperationRecord",
          "docs": ""
        },
        {
          "name": "AdminPlan",
          "docs": ""
        },
        {
          "name": "AdminPrincipal",
          "docs": "",
          "methods": [
            "pub fn validate(&self, now_unix_ms: u64) -> Result<(), AdminError>"
          ]
        },
        {
          "name": "AdminReadService",
          "docs": "",
          "methods": [
            "pub const fn new(provider: Arc<P>) -> Self",
            "pub fn read( &self, actor: &AdminPrincipal, query: &AdminQuery, now_unix_ms: u64, ) -> Result<AdminView, AdminError>"
          ]
        },
        {
          "name": "AdminService",
          "docs": "",
          "methods": [
            "pub fn new(store: Arc<S>, executor: Arc<E>, audit: Arc<A>) -> Self",
            "pub fn plan( &self, actor: &AdminPrincipal, command: &AdminCommand, now_unix_ms: u64, ) -> Result<AdminPlan, AdminError>",
            "pub fn submit( &self, action: AdminAction, now_unix_ms: u64, ) -> Result<AdminOperationRecord, AdminError>",
            "pub fn approve( &self, operation_id: AdminOperationId, approver: &AdminPrincipal, now_unix_ms: u64, ) -> Result<AdminOperationRecord, AdminError>"
          ]
        },
        {
          "name": "AdminTarget",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), AdminError>"
          ]
        },
        {
          "name": "ApprovalId",
          "docs": "Stable identity of one exact-action approval.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "AuthorityStatusView",
          "docs": ""
        },
        {
          "name": "BreakGlassSessionId",
          "docs": "Audited identity of one emergency elevation session.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ConfigGeneration",
          "docs": "",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, AdminError>",
            "pub const fn get(self) -> u64",
            "pub const fn next(self) -> Option<Self>"
          ]
        },
        {
          "name": "CryptoKeyView",
          "docs": ""
        },
        {
          "name": "DynamicConfigRecord",
          "docs": ""
        },
        {
          "name": "DynamicConfigRegistry",
          "docs": "",
          "methods": [
            "pub fn new(initial: DynamicConfigRecord) -> Self",
            "pub fn current(&self) -> Result<DynamicConfigRecord, AdminError>",
            "pub fn compare_and_swap( &self, expected: ConfigGeneration, policy: DynamicPolicy, actor: String, now_unix_ms: u64, ) -> Result<DynamicConfigRecord, AdminError>",
            "pub fn rollback( &self, expected: ConfigGeneration, restore: ConfigGeneration, actor: String, now_unix_ms: u64, ) -> Result<DynamicConfigRecord, AdminError>"
          ]
        },
        {
          "name": "ExecutionResult",
          "docs": ""
        },
        {
          "name": "HealthCheckView",
          "docs": ""
        },
        {
          "name": "InMemoryAdminStore",
          "docs": ""
        },
        {
          "name": "InMemoryMaintenanceStateStore",
          "docs": "",
          "methods": [
            "pub const fn new(initial: MaintenanceState) -> Self"
          ]
        },
        {
          "name": "JobStatusView",
          "docs": ""
        },
        {
          "name": "MaintenanceId",
          "docs": "Stable identity of one maintenance window.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "MaintenanceState",
          "docs": ""
        },
        {
          "name": "PlanId",
          "docs": "Stable identity of one reviewed operational plan.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "PlanReference",
          "docs": ""
        },
        {
          "name": "RegionStatusView",
          "docs": ""
        },
        {
          "name": "SafetySnapshot",
          "docs": ""
        },
        {
          "name": "SnapshotStatusView",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "AdminActionKind",
          "docs": "",
          "variants": [
            "PromoteAuthority",
            "ForcePromoteAuthority",
            "RetryJob",
            "ReconcileJob",
            "CancelJob",
            "QuarantineJob",
            "BuildSnapshot",
            "VerifySnapshot",
            "ExpireSnapshot",
            "ScanIntegrity",
            "RepairIntegrity",
            "ExecuteGovernancePlan",
            "CreateLegalHold",
            "ReleaseLegalHold",
            "RotateKey"
          ]
        },
        {
          "name": "AdminAuditEventKind",
          "docs": "",
          "variants": [
            "Requested",
            "Denied",
            "ApprovalRequested",
            "Approved",
            "Executing",
            "Completed",
            "Failed",
            "BreakGlassUsed"
          ]
        },
        {
          "name": "AdminAuthConfiguration",
          "docs": "",
          "variants": [
            "Unconfigured",
            "StrongAuthAndPermissionRegistry"
          ]
        },
        {
          "name": "AdminBindScope",
          "docs": "",
          "variants": [
            "Loopback",
            "PrivateNetwork",
            "Public"
          ]
        },
        {
          "name": "AdminCommand",
          "docs": "",
          "methods": [
            "pub const fn kind(&self) -> AdminActionKind",
            "pub const fn target(&self) -> &AdminTarget",
            "pub const fn risk(&self) -> RiskClass",
            "pub const fn permission(&self) -> PermissionId",
            "pub const fn required_assurance(&self) -> AssuranceLevel"
          ],
          "variants": [
            "PromoteAuthority",
            "ForcePromoteAuthority",
            "RetryJob",
            "ReconcileJob",
            "CancelJob",
            "QuarantineJob",
            "BuildSnapshot",
            "VerifySnapshot",
            "ExpireSnapshot",
            "ScanIntegrity",
            "RepairIntegrity",
            "ExecuteGovernancePlan",
            "CreateLegalHold",
            "ReleaseLegalHold",
            "RotateKey"
          ]
        },
        {
          "name": "AdminError",
          "docs": "",
          "methods": [
            "pub const fn code(&self) -> AdminErrorCode",
            "pub const fn http_status(&self) -> u16"
          ],
          "variants": [
            "Unauthorized",
            "Forbidden",
            "InsufficientAssurance",
            "StaleStepUpAuthentication",
            "InvalidBreakGlassSession",
            "InvalidTarget",
            "ReasonTooLong",
            "ReasonRequired",
            "TenantScopeViolation",
            "CanonicalEncoding",
            "IdempotencyPayloadMismatch",
            "PlanRequired",
            "PlanNotFound",
            "PlanExpired",
            "PlanDigestMismatch"
          ]
        },
        {
          "name": "AdminErrorCode",
          "docs": "",
          "variants": [
            "Unauthorized",
            "Forbidden",
            "ApprovalRequired",
            "PlanExpired",
            "PlanStale",
            "UnsafeOperation",
            "AuthorityNotPrimary",
            "JobNotRetryable",
            "LegalHoldBlocks",
            "FleetIncompatible",
            "Conflict",
            "InvalidAction",
            "DependencyUnavailable"
          ]
        },
        {
          "name": "AdminListenerState",
          "docs": "",
          "variants": [
            "Disabled",
            "Enabled"
          ]
        },
        {
          "name": "AdminOperationStatus",
          "docs": "",
          "variants": [
            "Pending",
            "AwaitingApproval",
            "Approved",
            "Executing",
            "Completed",
            "Rejected",
            "Failed"
          ]
        },
        {
          "name": "AdminQuery",
          "docs": "",
          "methods": [
            "pub const fn permission(&self) -> PermissionId",
            "pub const fn tenant_id(&self) -> Option<TenantId>"
          ],
          "variants": [
            "Capabilities",
            "AuthorityStatus",
            "Jobs",
            "Snapshots",
            "IntegrityStatus",
            "GovernanceStatus",
            "CompatibilityStatus",
            "CryptoKeys",
            "Regions",
            "DeepHealth",
            "RuntimeDiagnostics",
            "Operation",
            "Consumers"
          ]
        },
        {
          "name": "AdminReasonCode",
          "docs": "",
          "variants": [
            "PlannedMaintenance",
            "IncidentResponse",
            "CustomerRequest",
            "SecurityCompromise",
            "Migration",
            "GovernanceRequirement",
            "CapacityManagement"
          ]
        },
        {
          "name": "AdminResultCode",
          "docs": "",
          "variants": [
            "Applied",
            "AcceptedAsJob",
            "IdempotentReplay"
          ]
        },
        {
          "name": "AdminView",
          "docs": "",
          "variants": [
            "Capabilities",
            "Authority",
            "Jobs",
            "Snapshots",
            "Integrity",
            "Governance",
            "Compatibility",
            "CryptoKeys",
            "Regions",
            "Health",
            "RuntimeDiagnostics",
            "Operation"
          ]
        },
        {
          "name": "AdminWireFormat",
          "docs": "",
          "variants": [
            "Postcard",
            "Json",
            "Ron"
          ]
        },
        {
          "name": "ApprovalStatus",
          "docs": "",
          "variants": [
            "AwaitingApproval",
            "Approved",
            "Rejected",
            "Expired"
          ]
        },
        {
          "name": "AssuranceLevel",
          "docs": "",
          "variants": [
            "Normal",
            "Mfa",
            "HardwareBacked",
            "BreakGlass"
          ]
        },
        {
          "name": "BeginOperation",
          "docs": "",
          "variants": [
            "Inserted",
            "Existing"
          ]
        },
        {
          "name": "BrowserSessionPolicy",
          "docs": "",
          "variants": [
            "NoCookieAuthentication",
            "CookieWithCsrfProtection",
            "CookieWithoutCsrfProtection"
          ]
        },
        {
          "name": "DestructiveActionPolicy",
          "docs": "",
          "variants": [
            "Disabled",
            "Enabled"
          ]
        },
        {
          "name": "DynamicPolicy",
          "docs": "",
          "variants": [
            "Admission",
            "FeatureGate",
            "Compatibility",
            "Maintenance"
          ]
        },
        {
          "name": "MaintenanceMode",
          "docs": "",
          "variants": [
            "Normal",
            "ReadOnly",
            "Drain",
            "Recovery"
          ]
        },
        {
          "name": "PermissionId",
          "docs": "",
          "variants": [
            "AuthorityView",
            "AuthorityPromote",
            "AuthorityForcePromote",
            "JobsView",
            "JobsRetry",
            "JobsReconcile",
            "JobsCancel",
            "JobsQuarantine",
            "SnapshotView",
            "SnapshotBuild",
            "SnapshotVerify",
            "SnapshotExpire",
            "IntegrityScan",
            "IntegrityRepair",
            "GovernancePlan"
          ]
        },
        {
          "name": "RiskClass",
          "docs": "",
          "variants": [
            "Routine",
            "High",
            "Destructive",
            "Override"
          ]
        }
      ],
      "functions": [
        {
          "name": "requires_approval",
          "docs": ""
        },
        {
          "name": "requires_plan",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 5,
      "totalStructs": 31,
      "totalEnums": 23,
      "totalFunctions": 2,
      "totalTypes": 0,
      "cargoToml": "aequora-admin = \"0.1.0\"",
      "exampleCode": "use aequora_admin::*;"
    },
    {
      "name": "aequora-admission",
      "version": "0.1.0",
      "layerId": "layer-4",
      "layerName": "Layer 4: sync-engines",
      "description": "Runtime-neutral hierarchical admission and overload policy for Aequora",
      "docHeader": "Runtime-neutral overload protection for every expensive Aequora resource domain. Admission state is deliberately ephemeral. Required intent must remain in a durable client outbox, server job table, or side-effect outbox; bounded queues in this crate are scheduling aids and never a durable source of truth.",
      "dependencies": [
        "aequora-scheduler",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "AdmissionController",
          "docs": "Object-safe admission boundary. Implementations reject before protected work begins.",
          "methods": [
            "fn admit<'life0, 'life1, 'async_trait>( &'life0 self, request: &'life1 WorkDescriptor, ) -> Pin<Box<dyn Future<Output = Result<AdmissionPermit, AdmissionRejection>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "AdmissionMetricsSnapshot",
          "docs": "Payload-free, bounded-cardinality operational view."
        },
        {
          "name": "AdmissionPermit",
          "docs": "RAII ownership of all counters reserved by one admitted work item."
        },
        {
          "name": "AdmissionPolicy",
          "docs": "Complete deterministic admission policy with conservative static defaults.",
          "methods": [
            "pub fn validate(&self) -> Result<(), PolicyError>",
            "pub const fn class(&self, class: WorkClass) -> ClassBudget"
          ]
        },
        {
          "name": "BrownoutPolicy",
          "docs": "Optional features that may be disabled without weakening correctness or security.",
          "methods": [
            "pub const fn for_load(state: LoadState) -> Self"
          ]
        },
        {
          "name": "ClassBudget",
          "docs": "One work-class ceiling plus capacity unavailable to other classes."
        },
        {
          "name": "CostUnits",
          "docs": "Abstract, conservative work estimate used for admission rather than billing.",
          "methods": [
            "pub const fn new(value: u32) -> Self",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "FairQueue",
          "docs": "Bounded weighted round-robin queue with class aging and tenant rotation.",
          "methods": [
            "pub fn new(config: FairQueueConfig) -> Result<Self, PolicyError>",
            "pub const fn len(&self) -> usize",
            "pub const fn is_empty(&self) -> bool",
            "pub const fn queued_bytes(&self) -> u64",
            "pub fn tenant_count(&self) -> usize",
            "pub fn enqueue( &mut self, descriptor: WorkDescriptor, value: T, enqueued_at_ms: u64, tenant_weight: u16, ) -> Result<(), QueueRejection>",
            "pub fn dequeue(&mut self, now_ms: u64) -> Option<QueuedWork<T>>"
          ]
        },
        {
          "name": "FairQueueConfig",
          "docs": "Explicit queue bounds and weighted class schedule.",
          "methods": [
            "pub const fn validate(self) -> Result<(), PolicyError>"
          ]
        },
        {
          "name": "HierarchicalAdmission",
          "docs": "Lock-atomic global, tenant, class, and resource admission with RAII release.",
          "methods": [
            "pub fn new(policy: AdmissionPolicy) -> Result<Self, PolicyError>",
            "pub fn policy(&self) -> &AdmissionPolicy",
            "pub fn set_load_state(&self, load_state: LoadState)",
            "pub fn try_admit( &self, request: &WorkDescriptor, ) -> Result<AdmissionPermit, AdmissionRejection>",
            "pub fn snapshot(&self) -> AdmissionMetricsSnapshot"
          ]
        },
        {
          "name": "LoadPolicy",
          "docs": "Capacity, shedding, and client-guidance behavior for each load state.",
          "methods": [
            "pub const fn validate(self) -> Result<(), PolicyError>",
            "pub const fn capacity_percent(self, state: LoadState) -> u8",
            "pub const fn allows(self, state: LoadState, class: WorkClass) -> bool"
          ]
        },
        {
          "name": "LoadSignals",
          "docs": "Normalized resource pressure, where every value is in 0..=1000 permille.",
          "methods": [
            "pub fn maximum(self) -> u16"
          ]
        },
        {
          "name": "LoadStateTracker",
          "docs": "Stateful hysteresis tracker. Time is supplied by the host to keep the core runtime-neutral.",
          "methods": [
            "pub fn new(thresholds: LoadThresholds) -> Result<Self, PolicyError>",
            "pub const fn state(self) -> LoadState",
            "pub fn observe(&mut self, now_ms: u64, signals: LoadSignals) -> LoadState"
          ]
        },
        {
          "name": "LoadThresholds",
          "docs": "Enter/exit thresholds and dwell time that prevent load-state flapping.",
          "methods": [
            "pub const fn validate(self) -> Result<(), PolicyError>"
          ]
        },
        {
          "name": "PriorityRule",
          "docs": "Server-owned classification rule for one logical work kind."
        },
        {
          "name": "QueuedWork",
          "docs": "One caller-owned value plus payload-free scheduling metadata."
        },
        {
          "name": "RateLimit",
          "docs": "Sustained rate and bounded burst for connection, device, principal, or tenant admission.",
          "methods": [
            "pub const fn validate(self) -> Result<(), PolicyError>"
          ]
        },
        {
          "name": "RequestLimits",
          "docs": "Hard limits for attacker-controlled request and dependency shapes.",
          "methods": [
            "pub const fn validate(self) -> Result<(), PolicyError>",
            "pub const fn check(self, shape: RequestShape) -> Result<(), AdmissionRejection>"
          ]
        },
        {
          "name": "RequestShape",
          "docs": "Cheap shape information checked before domain validation or authoritative mutation."
        },
        {
          "name": "ResourceBudget",
          "docs": "Explicit bound for one hierarchical or resource-specific admission scope.",
          "methods": [
            "pub const fn validate(self) -> Result<(), PolicyError>"
          ]
        },
        {
          "name": "ServerPriorityPolicy",
          "docs": "Bounded registry ensuring a caller hint cannot self-promote beyond server policy.",
          "methods": [
            "pub fn classify( &self, kind: WorkKind, client_hint: Option<WorkClass>, ) -> WorkClass"
          ]
        },
        {
          "name": "TenantAdmissionPolicy",
          "docs": "Default and weighted per-tenant ceilings."
        },
        {
          "name": "TokenBucket",
          "docs": "Runtime-neutral integer token bucket. The host supplies monotonic milliseconds.",
          "methods": [
            "pub fn new(policy: RateLimit, now_ms: u64) -> Result<Self, PolicyError>",
            "pub fn try_take( &mut self, now_ms: u64, tokens: u32, ) -> Result<(), AdmissionRejection>"
          ]
        },
        {
          "name": "WorkDescriptor",
          "docs": "Payload-free metadata used to make a complete hierarchical admission decision.",
          "methods": [
            "pub const fn estimated_bytes(&self) -> u64"
          ]
        }
      ],
      "enums": [
        {
          "name": "AdmissionRejection",
          "docs": "Stable reason work was rejected before entering authoritative mutation.",
          "methods": [
            "pub const fn retryable(self) -> bool",
            "pub const fn retry_after_ms(self) -> Option<u64>",
            "pub const fn scheduling_hints( self, preferred_max_batch_ops: Option<usize>, preferred_max_batch_bytes: Option<usize>, ) -> ServerSchedulingHints"
          ],
          "variants": [
            "ServerBusy",
            "TenantBusy",
            "RateLimited",
            "QueueFull",
            "ResourceBudgetExceeded",
            "RequestTooLarge",
            "TooManyDependencies",
            "LoadShed",
            "Brownout"
          ]
        },
        {
          "name": "LoadState",
          "docs": "Coarse server saturation state used for deterministic shedding policy.",
          "variants": [
            "Healthy",
            "Elevated",
            "Overloaded",
            "Critical"
          ]
        },
        {
          "name": "PolicyError",
          "docs": "Invalid or unsafe overload-policy configuration.",
          "variants": [
            "InvalidResourceBudget",
            "InvalidRequestLimits",
            "InvalidTenantPolicy",
            "InvalidClassPolicy",
            "MissingResourceBudget",
            "InvalidLoadPolicy",
            "InvalidQueuePolicy",
            "InvalidRateLimit"
          ]
        },
        {
          "name": "QueueRejection",
          "docs": "Stable bounded-queue rejection independent of authoritative execution.",
          "variants": [
            "GlobalFull",
            "ClassFull",
            "TenantFull"
          ]
        },
        {
          "name": "ResourceDomain",
          "docs": "Independently protected server resource domains.",
          "variants": [
            "HttpRequest",
            "SyncExchange",
            "DatabaseTransaction",
            "InteractiveCpu",
            "BulkCpu",
            "MaintenanceCpu",
            "SnapshotBuild",
            "SnapshotDownload",
            "BlobTransfer",
            "LiveConnection",
            "BackgroundJob"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 23,
      "totalEnums": 5,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-admission = \"0.1.0\"",
      "exampleCode": "use aequora_admission::*;"
    },
    {
      "name": "aequora-agent",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Local desktop agent ownership, authenticated IPC, and diagnostics contracts for Aequora",
      "docHeader": "Runtime-neutral state machine for a current-user Aequora desktop agent. Socket/named-pipe servers and database adapters are supplied by application crates.",
      "dependencies": [
        "aequora-coordination",
        "aequora-desktop-runtime",
        "aequora-ipc-protocol"
      ],
      "traits": [],
      "structs": [
        {
          "name": "AgentCoordinator",
          "docs": "",
          "methods": [
            "pub const fn new(grant: LeaseGrant) -> Self",
            "pub fn authorize( &self, snapshot: CoordinationSnapshot, now_unix_ms: u64, action: CoordinatorAction, ) -> Result<(), AgentError>"
          ]
        },
        {
          "name": "AgentDiagnostics",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), AgentError>"
          ]
        },
        {
          "name": "AgentSession",
          "docs": "",
          "methods": [
            "pub const fn new( expected_token: SessionToken, minimum_registry_generation: u64, ) -> Self",
            "pub fn authenticate( &self, handshake: &Handshake, peer_is_current_user: bool, ) -> Result<IpcProtocolVersion, AgentError>",
            "pub fn authorize_command( &self, command: &Command, ) -> Result<CommandRoute, AgentError>"
          ]
        },
        {
          "name": "StoreRegistration",
          "docs": ""
        },
        {
          "name": "StoreRegistry",
          "docs": "",
          "methods": [
            "pub fn register( &mut self, profile: String, registration: StoreRegistration, ) -> Result<(), AgentError>",
            "pub fn get(&self, profile: &str) -> Option<&StoreRegistration>"
          ]
        }
      ],
      "enums": [
        {
          "name": "AgentError",
          "docs": "",
          "variants": [
            "InvalidHandshake",
            "Unauthenticated",
            "AgentUpgradeRequired",
            "RegistryUpgradeRequired",
            "InvalidCommand",
            "InvalidProfile",
            "UnsafeDiagnostics",
            "Coordination"
          ]
        },
        {
          "name": "AgentState",
          "docs": "",
          "variants": [
            "Stopped",
            "Starting",
            "Running",
            "Idle",
            "Syncing",
            "Updating",
            "Stopping",
            "Failed"
          ]
        },
        {
          "name": "CommandRoute",
          "docs": "",
          "variants": [
            "StoreService",
            "DomainService",
            "SyncService",
            "DiagnosticsService",
            "LifecycleService"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 5,
      "totalEnums": 3,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-agent = \"0.1.0\"",
      "exampleCode": "use aequora_agent::*;"
    },
    {
      "name": "aequora-audit",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Canonical business audit, provenance, chaining, query, and explainability contracts for Aequora",
      "docHeader": "Canonical business-audit, provenance, tamper-evidence, query, and explanation contracts. Sync journals replicate state, operation ledgers deduplicate effects, and logs diagnose runtime behavior. This crate defines a fourth, independent history: durable business audit evidence. It owns no database, network, cryptographic signing key, localization, or UI dependency.",
      "dependencies": [
        "aequora-types",
        "proptest"
      ],
      "traits": [
        {
          "name": "AuditAnchorSink",
          "docs": "External immutable storage/signing integration. Core never owns anchor credentials.",
          "methods": [
            "fn anchor( &mut self, checkpoint: &AuditCheckpoint, ) -> Result<Self::Receipt, AuditError>"
          ]
        },
        {
          "name": "AuditArchiveSink",
          "docs": "",
          "methods": [
            "fn archive( &mut self, records: &[ChainedAuditRecord], checkpoint: &AuditCheckpoint, ) -> Result<(), AuditError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "AuditActionId",
          "docs": "Stable registered application audit action.",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, AuditError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "AuditChange",
          "docs": "One stable, policy-filtered field change."
        },
        {
          "name": "AuditCheckpoint",
          "docs": "Unsigned checkpoint suitable for an application-owned signing/immutable-anchor boundary.",
          "methods": [
            "pub fn verify_against( &self, records: &[ChainedAuditRecord], ) -> Result<(), AuditError>"
          ]
        },
        {
          "name": "AuditEvent",
          "docs": "Immutable canonical business-audit event declared by a domain decision.",
          "methods": [
            "pub fn verify(&self) -> Result<(), AuditError>",
            "pub fn digest(&self) -> Result<[u8; 32], AuditError>",
            "pub fn derive_id( operation_id: OperationId, action: AuditActionId, ordinal: u32, ) -> AuditEventId"
          ]
        },
        {
          "name": "AuditEventId",
          "docs": "Globally unique canonical business-audit event identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "AuditExportId",
          "docs": "Globally unique identity of an authorized audit export.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "AuditExportManifest",
          "docs": "Canonical export evidence; presentation formats are derived and non-authoritative.",
          "methods": [
            "pub fn verify(&self) -> Result<(), AuditError>"
          ]
        },
        {
          "name": "AuditFieldId",
          "docs": "Stable registered application field identity, independent of Rust field names.",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, AuditError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "AuditFieldPolicy",
          "docs": "Field selection policy registered with an aggregate/action."
        },
        {
          "name": "AuditPageCursor",
          "docs": "Tenant-bounded query filters. None means no filter on that dimension."
        },
        {
          "name": "AuditPolicy",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), AuditError>",
            "pub fn allows(&self, change: &AuditChange) -> Result<bool, AuditError>"
          ]
        },
        {
          "name": "AuditProvenance",
          "docs": "Technical lineage and deterministic-decision evidence referenced by a business event."
        },
        {
          "name": "AuditQuery",
          "docs": "Tenant-bounded query filters with an obligatory time window, page cursor, and hard limit.",
          "methods": [
            "pub fn verify(&self) -> Result<(), AuditError>",
            "pub fn matches(&self, event: &AuditEvent) -> bool"
          ]
        },
        {
          "name": "AuditReason",
          "docs": "Structured explanation input; localization maps codes and parameters outside this crate."
        },
        {
          "name": "AuditRetentionDecision",
          "docs": "Archive/retention decision. Legal holds always override normal purge eligibility.",
          "methods": [
            "pub const fn verify(self) -> Result<(), AuditError>"
          ]
        },
        {
          "name": "AuditSequence",
          "docs": "Per-tenant, per-partition canonical audit order. Independent from sync journal sequence."
        },
        {
          "name": "AuditTimestamp",
          "docs": "Authoritative occurrence time captured by the domain execution context, in Unix milliseconds."
        },
        {
          "name": "ChainedAuditRecord",
          "docs": "One immutable event wrapped in a contiguous tamper-evident chain.",
          "methods": [
            "pub fn append( previous: Option<&Self>, partition: AuditPartition, event: AuditEvent, ) -> Result<Self, AuditError>"
          ]
        },
        {
          "name": "FieldProvenance",
          "docs": "Authoritative pointer for the latest committed mutation of a selected field."
        },
        {
          "name": "ReasonCode",
          "docs": "Stable machine-readable explanation reason, localized outside the core.",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, AuditError>",
            "pub const fn get(self) -> u32"
          ]
        }
      ],
      "enums": [
        {
          "name": "AuditAccess",
          "docs": "Authorization already resolved by the host before canonical audit data is disclosed.",
          "methods": [
            "pub fn authorize(&self, query: &AuditQuery) -> Result<(), AuditError>"
          ],
          "variants": [
            "TenantAuditor",
            "Subjects"
          ]
        },
        {
          "name": "AuditActor",
          "docs": "Truthful initiator identity. Scheduled work must use Service or System, never a stale user.",
          "methods": [
            "pub const fn actor_id(&self) -> Option<ActorId>"
          ],
          "variants": [
            "User",
            "Service",
            "System",
            "Import"
          ]
        },
        {
          "name": "AuditCategory",
          "docs": "",
          "variants": [
            "BusinessChange",
            "Security",
            "Administrative",
            "DataAccess",
            "Migration",
            "Repair",
            "Configuration",
            "Authentication"
          ]
        },
        {
          "name": "AuditChangeKind",
          "docs": "",
          "variants": [
            "Set",
            "Cleared",
            "Added",
            "Removed"
          ]
        },
        {
          "name": "AuditDurability",
          "docs": "",
          "variants": [
            "RequiredAtomic",
            "DurableAsync",
            "BestEffort"
          ]
        },
        {
          "name": "AuditError",
          "docs": "",
          "variants": [
            "UnsupportedFormat",
            "ZeroIdentity",
            "ZeroDigest",
            "InvalidLabel",
            "EmptyChange",
            "DuplicateField",
            "SelfCorrection",
            "UnsafeDurability",
            "LimitExceeded",
            "ChainBoundaryMismatch",
            "ChainDiscontinuity",
            "DigestMismatch",
            "SequenceOverflow",
            "CheckpointMismatch",
            "InvalidTimeRange"
          ]
        },
        {
          "name": "AuditOrigin",
          "docs": "Explicit origin beyond ordinary user/service execution.",
          "variants": [
            "Import",
            "Repair",
            "ScopeChange",
            "Bootstrap"
          ]
        },
        {
          "name": "AuditOutcome",
          "docs": "",
          "variants": [
            "Accepted",
            "Rejected",
            "Conflict",
            "Compensated",
            "Revoked",
            "Repaired"
          ]
        },
        {
          "name": "AuditPartition",
          "docs": "Independent tenant/partition hash-chain identity.",
          "variants": [
            "Business",
            "Security",
            "Administrative",
            "General"
          ]
        },
        {
          "name": "AuditRetentionClass",
          "docs": "",
          "variants": [
            "Short",
            "Standard",
            "LongTerm",
            "LegalHoldEligible",
            "PermanentByPolicy"
          ]
        },
        {
          "name": "AuditSubject",
          "docs": "What one business audit event concerns.",
          "variants": [
            "Entity",
            "Aggregate",
            "Scope",
            "Device",
            "ImportJob",
            "Principal",
            "SystemResource"
          ]
        },
        {
          "name": "AuditValue",
          "docs": "Canonical policy-filtered value. Secrets should use digest, metadata, or omission.",
          "methods": [
            "pub const fn policy(&self) -> AuditValuePolicy"
          ],
          "variants": [
            "Full",
            "Redacted",
            "Digest",
            "MetadataOnly"
          ]
        },
        {
          "name": "AuditValuePolicy",
          "docs": "",
          "variants": [
            "Full",
            "Redacted",
            "Hashed",
            "MetadataOnly",
            "Omit"
          ]
        },
        {
          "name": "ExplanationLevel",
          "docs": "",
          "variants": [
            "Summary",
            "ChangeHistory",
            "Decision",
            "FullLineage"
          ]
        }
      ],
      "functions": [
        {
          "name": "verify_chain",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 2,
      "totalStructs": 20,
      "totalEnums": 14,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-audit = \"0.1.0\"",
      "exampleCode": "use aequora_audit::*;"
    },
    {
      "name": "aequora-authority",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Authority epochs, failover fencing, promotion, fork detection, and recovery policy for Aequora",
      "docHeader": "Database-neutral authority identity, failover fencing, promotion, fork detection, and recovery. Infrastructure remains responsible for physically fencing independent database copies. This crate makes that evidence explicit and enforces the application-level state machine at every authoritative write boundary.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [
        {
          "name": "ExternalEpochRegistry",
          "docs": "External monotonic epoch anchor protecting against restored database metadata rollback.",
          "methods": [
            "fn highest_epoch(&self, authority_id: AuthorityId) -> Option<AuthorityEpoch>",
            "fn record_epoch( &self, authority_id: AuthorityId, epoch: AuthorityEpoch, ) -> Result<(), AuthorityError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "AuthorityArtifactBinding",
          "docs": "Payload-free timeline binding shared by snapshot, integrity, audit, governance, and backup manifests without coupling those crates to authority control-plane implementation.",
          "methods": [
            "pub fn verify_timeline( self, authority_id: AuthorityId, epoch: AuthorityEpoch, ) -> Result<(), AuthorityError>"
          ]
        },
        {
          "name": "AuthorityCommitContext",
          "docs": "Token embedded in an authoritative store commit and verified in its transaction."
        },
        {
          "name": "AuthorityController",
          "docs": "Validates and mutates one authority’s runtime failover state.",
          "methods": [
            "pub fn new(state: AuthorityState, policy: AuthorityPromotionPolicy) -> Self",
            "pub fn state(&self) -> Result<AuthorityState, AuthorityError>",
            "pub fn set_external_highest_epoch( &self, epoch: AuthorityEpoch, ) -> Result<(), AuthorityError>",
            "pub fn validate_startup(&self) -> Result<(), AuthorityError>",
            "pub fn authorize_write(&self) -> Result<AuthorityCommitContext, AuthorityError>",
            "pub fn verify_commit_context( &self, context: AuthorityCommitContext, ) -> Result<(), AuthorityError>",
            "pub fn promote( &self, request: PromotionRequest, old_final_sequence: Option<Sequence>, new_base_sequence: Sequence, ) -> Result<PromotionOutcome, AuthorityError>",
            "pub fn demote( &self, updated_at_unix_ms: u64, ) -> Result<AuthorityState, AuthorityError>",
            "pub fn begin_recovery( &self, updated_at_unix_ms: u64, ) -> Result<(), AuthorityError>",
            "pub fn complete_recovery( &self, verification: RecoveryVerification, updated_at_unix_ms: u64, ) -> Result<(), AuthorityError>"
          ]
        },
        {
          "name": "AuthorityDescriptor",
          "docs": "Public identity of one authority instance and timeline."
        },
        {
          "name": "AuthorityFenceToken",
          "docs": "Monotonic application-level fencing value. Every promotion allocates a new token.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, AuthorityError>",
            "pub const fn get(self) -> u64"
          ]
        },
        {
          "name": "AuthorityPromotionPlan",
          "docs": "Serializable input for promotion dry-runs and host control-plane orchestration.",
          "methods": [
            "pub fn evaluate(self) -> Result<PromotionOutcome, AuthorityError>"
          ]
        },
        {
          "name": "AuthorityPromotionPolicy",
          "docs": "Promotion policy selected by a deployment."
        },
        {
          "name": "AuthorityState",
          "docs": "Current persistent identity and write-fence state.",
          "methods": [
            "pub fn new( authority_id: AuthorityId, instance_id: AuthorityInstanceId, role: AuthorityRole, updated_at_unix_ms: u64, ) -> Self",
            "pub const fn descriptor(self) -> AuthorityDescriptor",
            "pub const fn cursor(self, scope: SyncScopeId, sequence: Sequence) -> Cursor"
          ]
        },
        {
          "name": "AuthorityTransitionManifest",
          "docs": "Immutable evidence linking two authority timelines.",
          "methods": [
            "pub fn canonical_digest(self) -> [u8; 32]",
            "pub fn verify(self) -> Result<(), AuthorityError>"
          ]
        },
        {
          "name": "BackupAuthorityMetadata",
          "docs": "Backup metadata needed to assess a restore candidate without opening it for traffic."
        },
        {
          "name": "ClientAuthorityState",
          "docs": "Client trust state that prevents epoch rollback and silent authority replacement.",
          "methods": [
            "pub fn new(trusted_authority: Option<AuthorityId>) -> Self",
            "pub const fn phase(&self) -> EpochTransitionPhase",
            "pub fn highest_epoch(&self, authority: AuthorityId) -> Option<AuthorityEpoch>",
            "pub fn observe( &mut self, descriptor: AuthorityDescriptor, ) -> Result<CursorDisposition, AuthorityError>",
            "pub fn advance_transition( &mut self, ) -> Result<EpochTransitionPhase, AuthorityError>",
            "pub fn trust_reset(&mut self, authority: AuthorityId, epoch: AuthorityEpoch)"
          ]
        },
        {
          "name": "InMemoryEpochRegistry",
          "docs": "Process-local reference registry for tests and embedded control planes."
        },
        {
          "name": "JournalCheckpoint",
          "docs": "Signed/checkpointable journal state used to detect same-epoch divergence."
        },
        {
          "name": "OperationRecoveryRecord",
          "docs": "Auditable cross-epoch resolution record."
        },
        {
          "name": "PromotionEvidence",
          "docs": "Checkpoints and operator evidence used to classify a proposed promotion.",
          "methods": [
            "pub const fn proves_lossless(self) -> bool",
            "pub const fn readiness(self) -> PromotionReadiness"
          ]
        },
        {
          "name": "PromotionOutcome",
          "docs": "Result of a successful promotion state transition."
        },
        {
          "name": "PromotionRequest",
          "docs": "Explicit promotion request. Risk acceptance is never inferred from the class."
        },
        {
          "name": "RecoveryVerification",
          "docs": "All checks required before recovery mode can enable writes.",
          "methods": [
            "pub const fn is_complete(self) -> bool"
          ]
        }
      ],
      "enums": [
        {
          "name": "AuthorityArtifactKind",
          "docs": "Authority-bound artifact classes that must never be interpreted across timelines implicitly.",
          "variants": [
            "Snapshot",
            "IntegrityManifest",
            "AuditCheckpoint",
            "GovernanceCheckpoint",
            "Backup"
          ]
        },
        {
          "name": "AuthorityError",
          "docs": "Fail-closed authority state-machine error.",
          "variants": [
            "ZeroFenceToken",
            "FenceTokenExhausted",
            "EpochExhausted",
            "ControllerPoisoned",
            "NotPrimary",
            "WritesBlocked",
            "StaleFence",
            "ExternalFenceRequired",
            "LosslessContinuityUnproven",
            "DataLossApprovalRequired",
            "ManualApprovalRequired",
            "RecoveryVerificationIncomplete",
            "AuthorityRollbackDetected",
            "AuthorityIdChanged",
            "ExternalEpochRegression"
          ]
        },
        {
          "name": "AuthorityPermission",
          "docs": "Administrative permissions intentionally separated by risk.",
          "variants": [
            "View",
            "Promote",
            "ForcePromote",
            "Demote",
            "Restore",
            "Verify"
          ]
        },
        {
          "name": "AuthorityRole",
          "docs": "Operational role of one authority instance.",
          "variants": [
            "Primary",
            "Standby",
            "ReadReplica",
            "Recovering",
            "Demoted"
          ]
        },
        {
          "name": "AuthorityRuntimeMode",
          "docs": "Runtime traffic mode, independent of the persistent authority role.",
          "variants": [
            "Serving",
            "Recovering",
            "ReadOnlyVerification",
            "PromotionPending",
            "Quarantined"
          ]
        },
        {
          "name": "CheckpointComparison",
          "docs": "Result of comparing two authority checkpoints.",
          "variants": [
            "Match",
            "DifferentPosition",
            "DifferentTimeline",
            "ForkDetected"
          ]
        },
        {
          "name": "CursorDisposition",
          "docs": "Server-side cursor decision for one request.",
          "variants": [
            "Continue",
            "AuthorityChanged"
          ]
        },
        {
          "name": "EpochOperationAction",
          "docs": "Required action produced by explicit recovery policy.",
          "variants": [
            "Submit",
            "RecordRollback",
            "ReplaySameId",
            "VerifyExternalState",
            "ManualReview",
            "DropDerived",
            "RetainTerminal"
          ]
        },
        {
          "name": "EpochOperationResolution",
          "docs": "Final resolution of one ambiguous operation in the replacement timeline.",
          "variants": [
            "Replayed",
            "ConfirmedExternally",
            "Compensated",
            "DroppedDerived",
            "ManualResolved"
          ]
        },
        {
          "name": "EpochOperationState",
          "docs": "Durable knowledge the client has about an operation crossing an epoch boundary.",
          "variants": [
            "Unsent",
            "ConfirmedCommitted",
            "PossiblyCommittedOldEpoch",
            "Rejected"
          ]
        },
        {
          "name": "EpochRecoveryPolicy",
          "docs": "Per-operation policy used when an old timeline may have committed an operation.",
          "variants": [
            "SafeReplay",
            "VerifyExternalState",
            "ManualReview",
            "DropIfDerived"
          ]
        },
        {
          "name": "EpochTransitionPhase",
          "docs": "Durable phase of one client authority transition.",
          "variants": [
            "Normal",
            "FreezeAuthoritativeReconciliation",
            "ClassifyPendingOperations",
            "AcquireNewScopeManifest",
            "BootstrapNewEpoch",
            "RebaseSafeUnsentIntent",
            "ResolveAmbiguousOldEpochOperations"
          ]
        },
        {
          "name": "PromotionClass",
          "docs": "Continuity claim made by a promotion or migration.",
          "variants": [
            "LosslessContinuation",
            "PotentialDataLoss",
            "RestoredTimeline",
            "NewAuthorityMigration"
          ]
        },
        {
          "name": "PromotionReadiness",
          "docs": "Database-neutral standby readiness result.",
          "variants": [
            "LosslessReady",
            "Lagging",
            "Unknown",
            "Unsafe"
          ]
        },
        {
          "name": "TransitionReason",
          "docs": "Stable reason recorded for an authority transition.",
          "variants": [
            "PlannedMigration",
            "RegionFailover",
            "PointInTimeRestore",
            "CorruptionRecovery",
            "StandbyPromotion",
            "ForkResolution",
            "OperatorDemotion"
          ]
        }
      ],
      "functions": [
        {
          "name": "classify_epoch_operation",
          "docs": "Classifies pending intent without blindly replaying ambiguous old-epoch side effects."
        },
        {
          "name": "compare_checkpoints",
          "docs": "Compares checkpoints without ever attempting to merge histories."
        },
        {
          "name": "validate_cursor",
          "docs": "Validates authority ID, rollback, and epoch continuity before reading a cursor."
        }
      ],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 18,
      "totalEnums": 15,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-authority = \"0.1.0\"",
      "exampleCode": "use aequora_authority::*;"
    },
    {
      "name": "aequora-axum",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Official Aequora component: aequora-axum",
      "docHeader": "Thin Axum boundary for framed Postcard exchanges.",
      "dependencies": [
        "aequora-admission",
        "aequora-codec",
        "aequora-executor",
        "aequora-observability",
        "aequora-protocol",
        "aequora-server",
        "aequora-store",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "HttpAuthenticator",
          "docs": "Transport authentication boundary that normalizes credentials into server-core identity.",
          "methods": [
            "fn authenticate<'life0, 'life1, 'async_trait>( &'life0 self, credential: &'life1 PresentedCredential, ) -> Pin<Box<dyn Future<Output = Result<AuthContext, AuthenticationFailure>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "ReadinessProbe",
          "docs": "Application-owned dependency readiness boundary.",
          "methods": [
            "fn ready<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = bool> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "ApiErrorEnvelope",
          "docs": "Sanitized, stable transport error returned to an HTTP client."
        },
        {
          "name": "AxumConfig",
          "docs": "HTTP framing, decompression, and response-compression limits.",
          "methods": [
            "pub const fn new(max_body_bytes: usize) -> Self"
          ]
        },
        {
          "name": "PresentedCredential",
          "docs": "Opaque credential presented at the HTTP boundary.",
          "methods": [
            "pub fn expose_for_authentication(&self) -> &str"
          ]
        },
        {
          "name": "ReadinessFn",
          "docs": "Adapts an async application closure into a ReadinessProbe.",
          "methods": [
            "pub const fn new(probe: F) -> Self"
          ]
        },
        {
          "name": "RequestContext",
          "docs": "Canonical transport context passed to thin route orchestration."
        },
        {
          "name": "ServerLifecycle",
          "docs": "Cloneable, irreversible accepting-to-draining lifecycle for one Axum router instance.",
          "methods": [
            "pub fn maximum_in_flight(&self) -> usize",
            "pub fn maximum_in_flight_per_tenant(&self) -> usize",
            "pub fn is_draining(&self) -> bool",
            "pub fn in_flight(&self) -> usize",
            "pub fn tenant_in_flight(&self, tenant_id: TenantId) -> usize",
            "pub fn active_tenants(&self) -> usize",
            "pub fn tracked_rate_limit_tenants(&self) -> usize",
            "pub fn begin_draining(&self) -> usize",
            "pub async fn drain(&self, deadline: Duration) -> DrainOutcome"
          ]
        }
      ],
      "enums": [
        {
          "name": "AuthenticationFailure",
          "docs": "Stable reason an HTTP authentication provider rejected or could not validate a credential.",
          "variants": [
            "Invalid",
            "Expired",
            "Revoked",
            "Unavailable"
          ]
        },
        {
          "name": "DrainOutcome",
          "docs": "Result of waiting for admitted synchronization work during graceful shutdown.",
          "variants": [
            "Drained",
            "TimedOut"
          ]
        }
      ],
      "functions": [
        {
          "name": "router",
          "docs": "Builds the public sync, bootstrap, liveness, and readiness routes."
        },
        {
          "name": "router_with_authenticator",
          "docs": "Builds a production authentication boundary and returns its graceful-drain handle."
        },
        {
          "name": "router_with_config",
          "docs": "Builds endpoints with independent compression-bomb and wire-size controls."
        },
        {
          "name": "router_with_lifecycle",
          "docs": "Builds a router and returns the lifecycle handle used for graceful deployment draining."
        },
        {
          "name": "router_with_observer",
          "docs": "Builds endpoints with exact framed-byte instrumentation at the HTTP boundary."
        },
        {
          "name": "router_with_readiness",
          "docs": "Builds endpoints with bounded admission/deadlines and an application-owned readiness probe."
        }
      ],
      "types": [],
      "totalTraits": 2,
      "totalStructs": 6,
      "totalEnums": 2,
      "totalFunctions": 6,
      "totalTypes": 0,
      "cargoToml": "aequora-axum = \"0.1.0\"",
      "exampleCode": "use aequora_axum::*;"
    },
    {
      "name": "aequora-blob",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Official Aequora component: aequora-blob",
      "docHeader": "Content-addressed blob metadata kept outside normal synchronization operation batches.",
      "dependencies": [],
      "traits": [
        {
          "name": "BlobDownloadSink",
          "docs": "Consumer for one verified download chunk at a time.",
          "methods": [
            "fn write_chunk<'life0, 'async_trait>( &'life0 mut self, ordinal: u32, bytes: Bytes, ) -> Pin<Box<dyn Future<Output = Result<(), BlobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "BlobStore",
          "docs": "Separate content-addressed blob transfer capability.",
          "methods": [
            "fn missing<'life0, 'life1, 'async_trait>( &'life0 self, digests: &'life1 [BlobDigest], ) -> Pin<Box<dyn Future<Output = Result<Vec<BlobDigest>, BlobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn put_chunk<'life0, 'async_trait>( &'life0 self, digest: BlobDigest, bytes: Vec<u8>, ) -> Pin<Box<dyn Future<Output = Result<(), BlobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn commit<'life0, 'life1, 'async_trait>( &'life0 self, manifest: &'life1 BlobManifest, ) -> Pin<Box<dyn Future<Output = Result<(), BlobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn get<'life0, 'async_trait>( &'life0 self, blob: BlobRef, ) -> Pin<Box<dyn Future<Output = Result<Option<Vec<u8>>, BlobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn put_chunk_bytes<'life0, 'async_trait>( &'life0 self, digest: BlobDigest, bytes: Bytes, ) -> Pin<Box<dyn Future<Output = Result<(), BlobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "BlobUploadSource",
          "docs": "Asynchronous bounded source used by blob uploads. Each returned item is one complete chunk.",
          "methods": [
            "fn next_chunk<'life0, 'async_trait>( &'life0 mut self, ) -> Pin<Box<dyn Future<Output = Result<Option<Bytes>, BlobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "StreamingBlobStore",
          "docs": "A store that can read one immutable chunk of a committed blob without materializing the blob.",
          "methods": [
            "fn get_committed_chunk<'life0, 'async_trait>( &'life0 self, digest: BlobDigest, ) -> Pin<Box<dyn Future<Output = Result<Option<Bytes>, BlobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "BlobDigest",
          "docs": "BLAKE3 content digest.",
          "methods": [
            "pub fn of(bytes: &[u8]) -> Self",
            "pub fn verifies(self, bytes: &[u8]) -> bool"
          ]
        },
        {
          "name": "BlobManifest",
          "docs": "Chunked upload manifest for one complete blob.",
          "methods": [
            "pub fn for_bytes(bytes: &[u8], chunk_size: u32) -> Result<Self, BlobError>"
          ]
        },
        {
          "name": "BlobRef",
          "docs": "Small content-addressed reference safe to embed in a domain operation.",
          "methods": [
            "pub fn for_bytes(bytes: &[u8]) -> Self",
            "pub fn verifies(self, bytes: &[u8]) -> bool"
          ]
        },
        {
          "name": "InMemoryBlobStore",
          "docs": "Bounded in-memory reference implementation of the separate blob capability.",
          "methods": [
            "pub fn new( max_chunk_bytes: usize, max_blob_bytes: usize, ) -> Result<Self, BlobError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "BlobError",
          "docs": "Blob subsystem failure.",
          "variants": [
            "InvalidChunkSize",
            "DigestMismatch",
            "MissingChunk",
            "InvalidManifest",
            "LimitExceeded",
            "Storage",
            "ChunkLimit",
            "InvalidChunkLayout"
          ]
        }
      ],
      "functions": [
        {
          "name": "download_stream",
          "docs": "Downloads and verifies a committed blob one chunk at a time before handing each chunk to the sink. The full content is never retained by the orchestration layer."
        },
        {
          "name": "upload_stream",
          "docs": "Reads, hashes, and uploads one bounded chunk at a time, then atomically publishes the manifest. The complete blob never exists in this function’s memory."
        },
        {
          "name": "verify_chunk",
          "docs": "Verifies a chunk before it reaches storage."
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 4,
      "totalEnums": 1,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-blob = \"0.1.0\"",
      "exampleCode": "use aequora_blob::*;"
    },
    {
      "name": "aequora-blob-store",
      "version": "0.1.0",
      "layerId": "layer-3",
      "layerName": "Layer 3: storage-contracts",
      "description": "Content-addressed local blob metadata and publication contracts for Aequora",
      "docHeader": "Content-addressed blobs remain staged until their digest is verified.",
      "dependencies": [
        "aequora-storage-core"
      ],
      "traits": [],
      "structs": [
        {
          "name": "BlobMetadata",
          "docs": "",
          "methods": [
            "pub const fn storage_class(&self) -> StorageClass",
            "pub fn verify(&mut self, bytes: &[u8]) -> Result<(), LocalStorageError>",
            "pub fn publish(&mut self) -> Result<(), LocalStorageError>"
          ]
        }
      ],
      "enums": [],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 0,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-blob-store = \"0.1.0\"",
      "exampleCode": "use aequora_blob_store::*;"
    },
    {
      "name": "aequora-bootstrap",
      "version": "0.1.0",
      "layerId": "layer-4",
      "layerName": "Layer 4: sync-engines",
      "description": "Database-neutral large snapshot manifests and resumable bootstrap workflow for Aequora",
      "docHeader": "Durable, bounded, and transport-neutral large snapshot bootstrap contracts. This crate defines portable manifests, deterministic chunks, restart guards, snapshot leases, staging generations, and atomic activation evidence. Database transactions, object storage, authorization, and application payload interpretation stay in adapters.",
      "dependencies": [
        "aequora-protocol",
        "aequora-scope",
        "aequora-types",
        "proptest"
      ],
      "traits": [
        {
          "name": "SnapshotChunkSource",
          "docs": "Transfer adapter for manifests and bounded/ranged chunk reads.",
          "methods": [
            "fn manifest<'life0, 'async_trait>( &'life0 self, snapshot_id: SnapshotId, ) -> Pin<Box<dyn Future<Output = Result<SnapshotManifest, BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn read_chunk<'life0, 'life1, 'async_trait>( &'life0 self, snapshot_id: SnapshotId, chunk: &'life1 ChunkDescriptor, offset: u64, max_bytes: usize, ) -> Pin<Box<dyn Future<Output = Result<ChunkRead, BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "SnapshotLeaseStore",
          "docs": "Authority adapter contract for journal-retention lease acquisition and renewal.",
          "methods": [
            "fn acquire<'life0, 'async_trait>( &'life0 self, snapshot_id: SnapshotId, boundary: SnapshotBoundary, ) -> Pin<Box<dyn Future<Output = Result<SnapshotLease, BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn renew<'life0, 'async_trait>( &'life0 self, lease: SnapshotLease, ) -> Pin<Box<dyn Future<Output = Result<SnapshotLease, BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "SnapshotReadView",
          "docs": "Open consistent database view from which bounded canonical snapshot entities are streamed.",
          "methods": [
            "fn snapshot_id(&self) -> SnapshotId",
            "fn boundary(&self) -> SnapshotBoundary",
            "fn next_records<'life0, 'async_trait>( &'life0 mut self, max_records: usize, max_uncompressed_bytes: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<SnapshotEntity>, BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "SnapshotSink",
          "docs": "Local adapter contract for bounded staging and one atomic logical generation swap.",
          "methods": [
            "fn begin_staging<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, job: &'life1 BootstrapJob, manifest: &'life2 SnapshotManifest, pending: &'life3 PendingIntentPlan, ) -> Pin<Box<dyn Future<Output = Result<(), BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,",
            "fn install_chunk<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, job: &'life1 BootstrapJob, descriptor: &'life2 ChunkDescriptor, records: &'life3 [SnapshotEntity], ) -> Pin<Box<dyn Future<Output = Result<(), BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,",
            "fn verify_staging<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, job: &'life1 BootstrapJob, manifest: &'life2 SnapshotManifest, ) -> Pin<Box<dyn Future<Output = Result<(), BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn activate<'life0, 'async_trait>( &'life0 self, activation: VerifiedActivation, ) -> Pin<Box<dyn Future<Output = Result<ActivationOutcome, BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn quarantine_revoked<'life0, 'life1, 'async_trait>( &'life0 self, job: &'life1 BootstrapJob, ) -> Pin<Box<dyn Future<Output = Result<(), BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "SnapshotSource",
          "docs": "Authority adapter capable of opening a consistent, scoped snapshot read view.",
          "methods": [
            "fn open_snapshot<'life0, 'async_trait>( &'life0 self, request: SnapshotRequest, ) -> Pin<Box<dyn Future<Output = Result<Box<dyn SnapshotReadView>, BootstrapStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "ActivationEvidence",
          "docs": "Complete fail-closed evidence required by the atomic activation transaction."
        },
        {
          "name": "ActivationOutcome",
          "docs": "Result of the one atomic activation transaction."
        },
        {
          "name": "AuthorityEpoch",
          "docs": "Monotonic identity of one authoritative history for an AuthorityId.",
          "methods": [
            "pub const INITIAL: AuthorityEpoch",
            "pub const fn new(value: u64) -> Result<AuthorityEpoch, ValueError>",
            "pub const fn get(self) -> u64",
            "pub const fn checked_next(self) -> Option<AuthorityEpoch>"
          ]
        },
        {
          "name": "AuthorityId",
          "docs": "Stable identity of one logical authoritative deployment.",
          "methods": [
            "pub fn new() -> AuthorityId",
            "pub const fn from_uuid(value: Uuid) -> AuthorityId",
            "pub const fn as_uuid(self) -> Uuid",
            "pub const LEGACY_UNBOUND: AuthorityId",
            "pub const LOCAL_DEVELOPMENT: AuthorityId"
          ]
        },
        {
          "name": "BootstrapJob",
          "docs": "Complete durable job record; manifest identity and scope cannot drift on resume.",
          "methods": [
            "pub fn new( manifest: &SnapshotManifest, staging_generation: ReplicaGeneration, mutation_policy: BootstrapMutationPolicy, pending: &PendingIntentPlan, ) -> Result<Self, BootstrapError>",
            "pub fn transition(&mut self, next: BootstrapState) -> Result<(), BootstrapError>",
            "pub fn validate_resume( &self, manifest: &SnapshotManifest, ) -> Result<(), BootstrapError>",
            "pub fn record_chunk_read( &mut self, descriptor: &ChunkDescriptor, read: &ChunkRead, ) -> Result<ChunkProgress, BootstrapError>",
            "pub fn mark_chunk_verified( &mut self, descriptor: &ChunkDescriptor, ) -> Result<(), BootstrapError>",
            "pub fn mark_chunk_installed( &mut self, descriptor: &ChunkDescriptor, ) -> Result<(), BootstrapError>",
            "pub fn status(&self) -> BootstrapStatus"
          ]
        },
        {
          "name": "BootstrapJobId",
          "docs": "Durable identity for one local bootstrap attempt.",
          "methods": [
            "pub fn new() -> Self"
          ]
        },
        {
          "name": "BootstrapPreflight",
          "docs": "Disk and memory budgets checked before transfer begins.",
          "methods": [
            "pub fn verify(self, manifest: &SnapshotManifest) -> Result<(), BootstrapError>"
          ]
        },
        {
          "name": "BootstrapStatus",
          "docs": "Payload-free job status."
        },
        {
          "name": "BootstrapStoreError",
          "docs": "Payload-free adapter failure classification."
        },
        {
          "name": "BuiltSnapshot",
          "docs": "Verified build result; adapters publish the manifest only after every chunk is durable."
        },
        {
          "name": "ChunkDescriptor",
          "docs": "One ordered, independently verifiable manifest entry."
        },
        {
          "name": "ChunkId",
          "docs": "Stable content-bound chunk identity, independent from a temporary URL."
        },
        {
          "name": "ChunkProgress",
          "docs": "Persisted resume metadata; object identity prevents cross-object range append."
        },
        {
          "name": "ChunkRead",
          "docs": "One bounded read from a service, HTTP range endpoint, object store, or CDN."
        },
        {
          "name": "ChunkingConfig",
          "docs": "Deterministic chunking and hard resource limits."
        },
        {
          "name": "EntityRange",
          "docs": "Inclusive deterministic entity range represented by one chunk."
        },
        {
          "name": "PendingIntentPlan",
          "docs": "Payload-free commitment to pending intent preserved across activation.",
          "methods": [
            "pub fn build( operation_ids: Vec<OperationId>, immutable_sent: BTreeSet<OperationId>, ) -> Result<Self, BootstrapError>"
          ]
        },
        {
          "name": "ProjectionSchemaVersion",
          "docs": "Application projection schema understood by the snapshot payload codec.",
          "methods": [
            "pub const fn new(value: u64) -> Result<Self, BootstrapError>",
            "pub const fn get(self) -> u64"
          ]
        },
        {
          "name": "RangeResumeGuard",
          "docs": "Stable identity required before appending bytes to a partial chunk.",
          "methods": [
            "pub fn verify( &self, snapshot_id: SnapshotId, descriptor: &ChunkDescriptor, object_identity: &str, ) -> Result<(), BootstrapError>"
          ]
        },
        {
          "name": "ReplicaGeneration",
          "docs": "Monotonic local replica generation; staging and active data never share a generation.",
          "methods": [
            "pub const fn new(value: u64) -> Result<Self, BootstrapError>",
            "pub const fn get(self) -> u64"
          ]
        },
        {
          "name": "SnapshotBoundary",
          "docs": "One immutable authoritative state boundary."
        },
        {
          "name": "SnapshotChunk",
          "docs": "Bounded encoded chunk produced alongside a manifest.",
          "methods": [
            "pub fn decode_verified( &self, expected: &ChunkDescriptor, max_uncompressed_bytes: usize, ) -> Result<Vec<SnapshotEntity>, BootstrapError>"
          ]
        },
        {
          "name": "SnapshotInstallCapability",
          "docs": "Explicit local adapter snapshot capabilities.",
          "methods": [
            "pub fn is_tier_a(&self) -> bool"
          ]
        },
        {
          "name": "SnapshotLease",
          "docs": "Server guarantee that the journal delta after a snapshot boundary remains readable.",
          "methods": [
            "pub fn verify( self, snapshot_id: SnapshotId, boundary: SnapshotBoundary, now_unix_ms: u64, ) -> Result<(), BootstrapError>"
          ]
        },
        {
          "name": "SnapshotManifest",
          "docs": "Immutable, versioned description of a complete snapshot.",
          "methods": [
            "pub fn build( snapshot_id: SnapshotId, boundary: SnapshotBoundary, schema_version: ProjectionSchemaVersion, records: &[SnapshotEntity], config: ChunkingConfig, ) -> Result<BuiltSnapshot, BootstrapError>",
            "pub fn build_streaming<I, F>( snapshot_id: SnapshotId, boundary: SnapshotBoundary, schema_version: ProjectionSchemaVersion, records: I, config: ChunkingConfig, sink: F, ) -> Result<Self, BootstrapError>where I: IntoIterator<Item = SnapshotEntity>, F: FnMut(SnapshotChunk) -> Result<(), BootstrapError>,",
            "pub fn verify(&self) -> Result<(), BootstrapError>"
          ]
        },
        {
          "name": "SnapshotRequest",
          "docs": "Request used to capture one database-neutral consistent read view."
        },
        {
          "name": "VerifiedActivation",
          "docs": "Validated activation token passed to an adapter transaction."
        }
      ],
      "enums": [
        {
          "name": "BootstrapError",
          "docs": "Portable workflow validation failure.",
          "variants": [
            "ZeroValue",
            "InvalidLimits",
            "RecordLimit",
            "ChunkLimit",
            "TotalByteLimit",
            "ChunkByteLimit",
            "DuplicateEntity",
            "UnsupportedManifestVersion",
            "ChunkOrder",
            "EntityOrder",
            "ManifestTotals",
            "RootMismatch",
            "ChunkIdentityMismatch",
            "ChunkDigestMismatch",
            "ChunkRecordCount"
          ]
        },
        {
          "name": "BootstrapMutationPolicy",
          "docs": "Policy for local mutations while a replacement generation is staged.",
          "variants": [
            "AllowQueue",
            "ReadOnly",
            "Custom"
          ]
        },
        {
          "name": "BootstrapState",
          "docs": "Durable workflow states. Only the declared transition graph is accepted.",
          "variants": [
            "Requested",
            "Planning",
            "Downloading",
            "Installing",
            "Verifying",
            "ReadyToActivate",
            "Activating",
            "CatchingUp",
            "Complete",
            "Failed",
            "Quarantined",
            "Cancelled"
          ]
        },
        {
          "name": "BootstrapStoreErrorKind",
          "docs": "Retry semantics for adapter failures.",
          "variants": [
            "Transient",
            "Permanent",
            "Conflict",
            "Unauthorized",
            "Capacity"
          ]
        },
        {
          "name": "ChunkLocation",
          "docs": "Opaque, refreshable location selected by a transport adapter.",
          "variants": [
            "Service",
            "HttpRange",
            "ObjectStore"
          ]
        },
        {
          "name": "ChunkState",
          "docs": "Durable state for one independently retryable chunk.",
          "variants": [
            "NotStarted",
            "Downloading",
            "Downloaded",
            "Verified",
            "Installed"
          ]
        },
        {
          "name": "CompressionKind",
          "docs": "Encoding applied to one chunk object.",
          "variants": [
            "None",
            "Zstd"
          ]
        },
        {
          "name": "SnapshotInstallFeature",
          "docs": "Adapter capability statement used by deployment certification.",
          "variants": [
            "GenerationSwap",
            "ResumableChunkInstall",
            "ConsistentRead",
            "PreservesPendingIntent"
          ]
        }
      ],
      "functions": [
        {
          "name": "verify_activation",
          "docs": "Checks every activation guard without mutating local state."
        }
      ],
      "types": [],
      "totalTraits": 5,
      "totalStructs": 27,
      "totalEnums": 8,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-bootstrap = \"0.1.0\"",
      "exampleCode": "use aequora_bootstrap::*;"
    },
    {
      "name": "aequora-cli",
      "version": "0.1.0",
      "layerId": "layer-7",
      "layerName": "Layer 7: applications",
      "description": "Payload-free adapter diagnostics and verification for Aequora",
      "docHeader": "Application composition for the aequora command-line client.",
      "dependencies": [
        "doc",
        "aequora-admin",
        "aequora-authority",
        "aequora-bootstrap",
        "aequora-cli-core",
        "aequora-compat",
        "aequora-config",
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
        "aequora-policy",
        "aequora"
      ],
      "traits": [],
      "structs": [],
      "enums": [],
      "functions": [
        {
          "name": "run_main",
          "docs": "Parses process arguments, executes one typed command, renders its result, and returns a stable exit category."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 0,
      "totalEnums": 0,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-cli = \"0.1.0\"",
      "exampleCode": "use aequora_cli::*;"
    },
    {
      "name": "aequora-cli-core",
      "version": "0.1.0",
      "layerId": "layer-7",
      "layerName": "Layer 7: applications",
      "description": "Typed command, policy, output, and safety contracts for the Aequora CLI",
      "docHeader": "Typed, transport-neutral contracts for Aequora command-line clients. This crate deliberately does not own synchronization, storage, migration execution, or control-plane semantics. It validates CLI intent and renders stable envelopes around results returned by the public SDK and control-plane clients.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "AdminOperationId",
          "docs": "",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "ApplyIntent",
          "docs": ""
        },
        {
          "name": "CliErrorEnvelope",
          "docs": "Stable machine error envelope. Callers must supply an already-safe public message.",
          "methods": [
            "pub fn with_details(self, details: SafeDetails) -> Self",
            "pub const fn exit_code(&self) -> CliExitCode"
          ]
        },
        {
          "name": "CliRequest",
          "docs": "",
          "methods": [
            "pub fn execution_arguments(&self) -> Vec<String>"
          ]
        },
        {
          "name": "CommandPolicy",
          "docs": "",
          "methods": [
            "pub fn for_command(name: CommandName) -> Self"
          ]
        },
        {
          "name": "DoctorCheck",
          "docs": ""
        },
        {
          "name": "DoctorReport",
          "docs": "",
          "methods": [
            "pub const fn is_read_only(&self) -> bool"
          ]
        },
        {
          "name": "GlobalOptions",
          "docs": "Global presentation and tracing options, kept out of command semantics."
        },
        {
          "name": "MachineEnvelope",
          "docs": ""
        },
        {
          "name": "MigrationIdentity",
          "docs": ""
        },
        {
          "name": "MigrationPreconditions",
          "docs": ""
        },
        {
          "name": "PlanId",
          "docs": "",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "SafeDetails",
          "docs": "Sanitized structured details. Sensitive keys are always rendered as redacted.",
          "methods": [
            "pub const fn values(&self) -> &BTreeMap<String, String>"
          ]
        }
      ],
      "enums": [
        {
          "name": "CheckStatus",
          "docs": "",
          "variants": [
            "Pass",
            "Warn",
            "Fail",
            "Skip"
          ]
        },
        {
          "name": "CliExitCode",
          "docs": "Stable process exit categories. Values are part of the automation contract.",
          "variants": [
            "Success",
            "UsageOrConfiguration",
            "AuthenticationOrAuthorization",
            "Compatibility",
            "ValidationOrConformance",
            "TemporaryUnavailable",
            "OperationFailed",
            "ManualIntervention"
          ]
        },
        {
          "name": "ColorChoice",
          "docs": "",
          "variants": [
            "Auto",
            "Always",
            "Never"
          ]
        },
        {
          "name": "Command",
          "docs": "Typed command after global parsing. Subcommand arguments remain owned and ordered for the domain-specific command executor; they are never flattened into an untyped string map.",
          "variants": [
            "Help",
            "Invoke"
          ]
        },
        {
          "name": "CommandName",
          "docs": "Stable top-level nouns. Adding a command does not change existing spellings.",
          "methods": [
            "pub const ALL: [Self; 34]",
            "pub const fn as_str(self) -> &'static str"
          ],
          "variants": [
            "Init",
            "Doctor",
            "Config",
            "Client",
            "Sync",
            "Operation",
            "Conflict",
            "Scope",
            "Registry",
            "Schema",
            "Migrate",
            "Adapter",
            "Conform",
            "Snapshot",
            "Integrity"
          ]
        },
        {
          "name": "ErrorCode",
          "docs": "Stable error categories used in machine output.",
          "methods": [
            "pub const fn exit_code(self) -> CliExitCode"
          ],
          "variants": [
            "InvalidUsage",
            "InvalidConfiguration",
            "Unauthorized",
            "Incompatible",
            "ValidationFailed",
            "DependencyUnavailable",
            "OperationFailed",
            "ManualInterventionRequired"
          ]
        },
        {
          "name": "IdentityError",
          "docs": "",
          "variants": [
            "InvalidLength",
            "InvalidCharacter"
          ]
        },
        {
          "name": "LogFormat",
          "docs": "",
          "variants": [
            "Human",
            "Json"
          ]
        },
        {
          "name": "MigrationVerificationError",
          "docs": "",
          "variants": [
            "ChecksumMismatch",
            "SourceVersionMismatch",
            "StoreIdentityMismatch",
            "MissingCapability",
            "FenceRequired"
          ]
        },
        {
          "name": "OutputFormat",
          "docs": "Output representation selected independently from command execution.",
          "variants": [
            "Human",
            "Json",
            "Ron"
          ]
        },
        {
          "name": "ParseError",
          "docs": "",
          "variants": [
            "MissingCommand",
            "UnknownCommand",
            "UnknownOption",
            "MissingOptionValue",
            "InvalidOptionValue"
          ]
        },
        {
          "name": "Permission",
          "docs": "",
          "variants": [
            "Read",
            "Mutate",
            "Admin",
            "Authority"
          ]
        },
        {
          "name": "PolicyError",
          "docs": "",
          "variants": [
            "PlanRequired",
            "ReasonRequired",
            "AuthorizationRequired",
            "StepUpRequired"
          ]
        },
        {
          "name": "RenderError",
          "docs": "",
          "variants": [
            "HumanRequiresRenderer",
            "Serialize"
          ]
        },
        {
          "name": "RetryClass",
          "docs": "Whether retrying the same semantic request is appropriate.",
          "variants": [
            "Never",
            "RetrySameIdentity",
            "AfterDependencyRecovery",
            "InspectBeforeRetry"
          ]
        },
        {
          "name": "SafetyClass",
          "docs": "Operational risk of one semantic command.",
          "variants": [
            "ReadOnly",
            "LowRiskMutation",
            "OperationalMutation",
            "Destructive",
            "AuthorityCritical"
          ]
        },
        {
          "name": "SubmissionState",
          "docs": "",
          "methods": [
            "pub const fn definitely_not_executed(&self) -> bool"
          ],
          "variants": [
            "NotSubmitted",
            "DurablySubmitted"
          ]
        },
        {
          "name": "WaitOutcome",
          "docs": "",
          "variants": [
            "Completed",
            "StoppedWaiting",
            "ResponseLost"
          ]
        }
      ],
      "functions": [
        {
          "name": "render_machine",
          "docs": "Renders a serializable result using the selected stable machine format."
        },
        {
          "name": "validate_apply",
          "docs": "Validates client-side intent metadata. The service remains the authoritative policy boundary."
        },
        {
          "name": "verify_migration",
          "docs": "Verifies immutable migration identity and runtime preconditions before service execution."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 13,
      "totalEnums": 18,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-cli-core = \"0.1.0\"",
      "exampleCode": "use aequora_cli_core::*;"
    },
    {
      "name": "aequora-client",
      "version": "0.1.0",
      "layerId": "layer-4",
      "layerName": "Layer 4: sync-engines",
      "description": "Official Aequora component: aequora-client",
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
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "AdaptiveBatchConfig",
          "docs": "Conservative additive-increase/multiplicative-decrease batch tuning."
        },
        {
          "name": "AdaptiveBatcher",
          "docs": "Stateful deterministic batch-size controller.",
          "methods": [
            "pub fn new(initial: usize, adaptive: Option<AdaptiveBatchConfig>) -> Self",
            "pub const fn limit(&self) -> usize",
            "pub fn record_success( &mut self, latency: Duration, submitted: usize, terminal: usize, )",
            "pub fn record_failure(&mut self)"
          ]
        },
        {
          "name": "AequoraClient",
          "docs": "Cheaply clonable reference to one client runtime.",
          "methods": [
            "pub fn builder() -> AequoraClientBuilder",
            "pub async fn mutate<O: Operation>( &self, operation: O, ) -> Result<MutationReceipt, AequoraError>",
            "pub async fn sync_now(&self) -> Result<SyncResult, AequoraError>",
            "pub fn request_sync(&self, reason: SyncReason) -> bool",
            "pub async fn status(&self) -> Result<SyncStatus, AequoraError>",
            "pub fn events(&self) -> EventStream",
            "pub fn operations(&self) -> OperationHandle",
            "pub fn conflicts(&self) -> ConflictHandle",
            "pub fn scopes(&self) -> ScopeHandle",
            "pub fn blobs(&self) -> BlobHandle"
          ]
        },
        {
          "name": "AequoraClientBuilder",
          "docs": "Runtime-validated builder for the stable high-level client.",
          "methods": [
            "pub fn shared_store(self, store: Arc<dyn ClientStore>) -> Self",
            "pub fn shared_transport(self, transport: Arc<dyn SyncTransport>) -> Self",
            "pub fn shared_credentials(self, provider: Arc<dyn CredentialProvider>) -> Self",
            "pub const fn identity(self, identity: ClientIdentity) -> Self",
            "pub fn domain(self, domain: DomainId) -> Self",
            "pub const fn config(self, config: ClientSdkConfig) -> Self",
            "pub async fn build(self) -> Result<AequoraClient, AequoraError>"
          ]
        },
        {
          "name": "BlobHandle",
          "docs": "Optional blob namespace. Raw storage handles are never exposed."
        },
        {
          "name": "BootstrapOutcome",
          "docs": "Result of atomically installing one resumable bootstrap snapshot."
        },
        {
          "name": "BootstrapProgress",
          "docs": "Bounded bootstrap progress hint. Durable bootstrap state remains queryable."
        },
        {
          "name": "ClientConfig",
          "docs": "Deterministic client configuration for bounded batching, retries, and bootstrap.",
          "methods": [
            "pub fn new(session: SessionMetadata) -> Self",
            "pub fn with_resource_profile(self, profile: ClientResourceProfile) -> Self",
            "pub fn apply_resource_policy(&mut self, policy: ClientResourcePolicy)"
          ]
        },
        {
          "name": "ClientReadSession",
          "docs": "Session/read-your-writes lower bound for web or nonreplicated regional API reads.",
          "methods": [
            "pub const fn watermark(self) -> Option<SessionWatermark>",
            "pub fn observe_commit( &mut self, authority_id: AuthorityId, authority_epoch: AuthorityEpoch, sequence: Sequence, ) -> Result<(), RegionError>",
            "pub fn observe_read( &mut self, metadata: ReadResponseMetadata, ) -> Result<(), RegionError>"
          ]
        },
        {
          "name": "ClientSdkConfig",
          "docs": "Bounded high-level client policy."
        },
        {
          "name": "ClientSyncEngine",
          "docs": "Transport- and database-independent client engine.",
          "methods": [
            "pub fn new(store: L, transport: T, config: ClientConfig) -> Self",
            "pub fn with_observer(self, observer: Arc<dyn Observer>) -> Self",
            "pub const fn store(&self) -> &L",
            "pub fn pause(&self)",
            "pub fn resume(&self)",
            "pub fn update_scheduling_context(&self, context: SchedulingContext)",
            "pub fn update_resource_context(&self, context: ClientResourceContext)",
            "pub fn request_work_class(&self, class: WorkClass)",
            "pub fn scheduler_state(&self) -> SchedulerState",
            "pub fn current_batch_limit(&self) -> usize"
          ]
        },
        {
          "name": "ClientSyncEngineBuilder",
          "docs": "Fluent, type-safe client assembly. Store and transport presence is enforced by the type system; the session-bearing ClientConfig is checked when building.",
          "methods": [
            "pub fn new() -> Self",
            "pub fn store<L2>(self, store: L2) -> ClientSyncEngineBuilder<L2, T>",
            "pub fn transport<T2>(self, transport: T2) -> ClientSyncEngineBuilder<L, T2>",
            "pub fn config(self, config: ClientConfig) -> Self",
            "pub fn observer(self, observer: Arc<dyn Observer>) -> Self",
            "pub fn process_mode(self, process_mode: LocalProcessMode) -> Self",
            "pub fn scheduler_state(self, scheduler_state: SchedulerState) -> Self",
            "pub fn queue_optimization( self, registry: Arc<OptimizationRegistry>, max_operations_per_pass: usize, ) -> Self",
            "pub fn build(self) -> Result<ClientSyncEngine<L, T>, ClientBuildError>",
            "pub fn build_production( self, ) -> Result<ClientSyncEngine<L, T>, ClientBuildError>"
          ]
        },
        {
          "name": "ConflictHandle",
          "docs": "Semantic conflict namespace.",
          "methods": [
            "pub async fn list(&self) -> Result<Vec<ConflictSummary>, AequoraError>",
            "pub async fn get( &self, id: ConflictId, ) -> Result<Option<ConflictSummary>, AequoraError>",
            "pub async fn resolve( &self, id: ConflictId, resolution: ConflictResolution, ) -> Result<OperationId, AequoraError>"
          ]
        },
        {
          "name": "CoordinatorClosed",
          "docs": "The background coordinator has already stopped."
        },
        {
          "name": "DataChange",
          "docs": "Redacted advisory data-change notification."
        },
        {
          "name": "DiagnosticsHandle",
          "docs": "Bounded diagnostics namespace.",
          "methods": [
            "pub async fn summary(&self) -> Result<Arc<str>, AequoraError>"
          ]
        },
        {
          "name": "EventStream",
          "docs": "Event receiver with explicit best-effort lag semantics.",
          "methods": [
            "pub async fn next(&mut self) -> Option<SyncEvent>"
          ]
        },
        {
          "name": "MultiProcessCoordinatorConfig",
          "docs": "Durable multi-process election timing and runtime identity."
        },
        {
          "name": "OperationHandle",
          "docs": "Operation inspection namespace.",
          "methods": [
            "pub async fn get( &self, operation_id: OperationId, ) -> Result<Option<OperationRef>, AequoraError>"
          ]
        },
        {
          "name": "OperationRef",
          "docs": "One operation plus bounded authoritative-confirmation helper.",
          "methods": [
            "pub const fn snapshot(&self) -> OperationSnapshot",
            "pub async fn await_authoritative( self, ) -> Result<OperationSnapshot, AequoraError>"
          ]
        },
        {
          "name": "RetryConfig",
          "docs": "Bounded exponential retry policy with symmetric jitter.",
          "methods": [
            "pub fn delay(self, retry: u32, entropy: u64) -> Duration",
            "pub fn delay_with_server( self, retry: u32, entropy: u64, server_retry_after: Option<Duration>, ) -> Duration"
          ]
        },
        {
          "name": "ScopeHandle",
          "docs": "Partial-synchronization scope namespace.",
          "methods": [
            "pub async fn subscribe( &self, scope: SyncScopeId, ) -> Result<ScopeSubscriptionState, AequoraError>",
            "pub async fn unsubscribe(&self, scope: SyncScopeId) -> Result<(), AequoraError>"
          ]
        },
        {
          "name": "SyncCoordinator",
          "docs": "Generic background worker that drains the same verified ClientSyncEngine API used by foreground callers.",
          "methods": [
            "pub fn new( engine: Arc<ClientSyncEngine<L, T>>, config: SyncCoordinatorConfig, ) -> (Self, SyncCoordinatorHandle)",
            "pub async fn run(self)",
            "pub async fn run_multi_process( self, election: MultiProcessCoordinatorConfig, ) -> Result<(), ClientError>where L: LocalCoordinationStore,"
          ]
        },
        {
          "name": "SyncCoordinatorConfig",
          "docs": "Bounded coordinator channel and optional periodic wake interval."
        },
        {
          "name": "SyncCoordinatorHandle",
          "docs": "Cloneable control and observation handle for a running SyncCoordinator.",
          "methods": [
            "pub async fn trigger( &self, trigger: SyncTrigger, ) -> Result<(), CoordinatorClosed>",
            "pub async fn observe_live_hint( &self, tracker: &HintWakeTracker, hint: SyncHint, ) -> Result<HintWakeOutcome, CoordinatorClosed>",
            "pub fn subscribe(&self) -> Receiver<SyncStatus>",
            "pub fn status(&self) -> SyncStatus",
            "pub fn subscribe_health(&self) -> Receiver<SyncHealth>",
            "pub fn health(&self) -> SyncHealth",
            "pub fn subscribe_coordinator_status(&self) -> Receiver<CoordinatorStatus>",
            "pub fn coordinator_status(&self) -> CoordinatorStatus"
          ]
        },
        {
          "name": "SyncHealth",
          "docs": "Observable UI-independent synchronization health and durable queue gauges."
        },
        {
          "name": "SyncOutcome",
          "docs": "Summary of a successfully reconciled exchange."
        },
        {
          "name": "SyncResult",
          "docs": "Stable summary of one bounded synchronization attempt."
        },
        {
          "name": "SyncSummary",
          "docs": "Aggregate result of a fully drained multi-batch synchronization run."
        }
      ],
      "enums": [
        {
          "name": "AequoraError",
          "docs": "One top-level SDK error with semver-stable categories and codes.",
          "methods": [
            "pub const fn code(&self) -> AequoraErrorCode",
            "pub const fn retry_class(&self) -> RetryClass"
          ],
          "variants": [
            "Adapter",
            "OperationEncoding",
            "MissingConfiguration",
            "ConfirmationTimeout",
            "Closed",
            "SyncInProgress"
          ]
        },
        {
          "name": "AequoraErrorCode",
          "docs": "Stable public error code, independent from error text and internal sources.",
          "methods": [
            "pub const fn as_str(self) -> &'static str"
          ],
          "variants": [
            "StorageUnavailable",
            "TransportUnavailable",
            "AuthenticationRequired",
            "AuthorizationDenied",
            "Conflict",
            "Validation",
            "Backpressure",
            "UnsupportedCapability",
            "Closed",
            "Internal"
          ]
        },
        {
          "name": "ClientBuildError",
          "docs": "Client builder validation failure.",
          "variants": [
            "MissingConfig",
            "Adapter",
            "CoordinationUnsupported",
            "Scheduler",
            "Resources"
          ]
        },
        {
          "name": "ClientError",
          "docs": "Client synchronization failure.",
          "methods": [
            "pub const fn is_transient(&self) -> bool"
          ],
          "variants": [
            "SyncInProgress",
            "CoordinationUnsupported",
            "CoordinationConfig",
            "CoordinationMode",
            "NotLocalLeader",
            "SchedulerDeferred",
            "ResourceDeferred",
            "ResourceApprovalRequired",
            "ResourceUnavailable",
            "ResourcePolicy",
            "Store",
            "Transport",
            "Protocol",
            "UpgradeRequired",
            "ResyncRequired"
          ]
        },
        {
          "name": "ClientSdkSyncStatus",
          "docs": "High-level current synchronization state. Internal planner phases are intentionally absent.",
          "variants": [
            "Offline",
            "Idle",
            "Pending",
            "Syncing",
            "Conflict",
            "NeedsBootstrap",
            "AuthenticationRequired",
            "UpgradeRequired",
            "StorageBlocked",
            "Closed"
          ]
        },
        {
          "name": "CoordinatorStatus",
          "docs": "Observable local-process election role, independent of synchronization health.",
          "variants": [
            "SingleProcess",
            "Leader",
            "Follower",
            "Observer",
            "Maintenance",
            "NoLeader",
            "Shutdown"
          ]
        },
        {
          "name": "RetryClass",
          "docs": "Stable retry classification for application policy and FFI consumers.",
          "variants": [
            "Retryable",
            "UserActionRequired",
            "NonRetryable"
          ]
        },
        {
          "name": "ScopeSubscriptionState",
          "docs": "Public result of a scope subscription request.",
          "variants": [
            "Requested",
            "Bootstrapping",
            "Active"
          ]
        },
        {
          "name": "SyncEvent",
          "docs": "Best-effort UI notification. Missing an event never loses durable state.",
          "variants": [
            "StatusChanged",
            "DataChanged",
            "ConflictCreated",
            "OperationUpdated",
            "BootstrapProgress",
            "SyncRequested",
            "Closed"
          ]
        },
        {
          "name": "SyncNextAction",
          "docs": "Next safe action after a bounded synchronization attempt.",
          "variants": [
            "Idle",
            "RetryAfter",
            "NeedsBootstrap",
            "UpgradeRequired",
            "AuthenticationRequired"
          ]
        },
        {
          "name": "SyncReason",
          "docs": "Bounded scheduler hint. It cannot bypass admission or retry limits.",
          "variants": [
            "UserInitiated",
            "ConnectivityChanged",
            "AppResumed",
            "ServerHint"
          ]
        },
        {
          "name": "SyncStatus",
          "docs": "Observable transport-independent background synchronization state.",
          "variants": [
            "Idle",
            "Offline",
            "Synchronizing",
            "Conflict",
            "Error",
            "Shutdown"
          ]
        },
        {
          "name": "SyncTrigger",
          "docs": "Event that may wake the background synchronization coordinator.",
          "variants": [
            "LocalMutation",
            "NetworkAvailable",
            "NetworkUnavailable",
            "Manual",
            "PushHint",
            "Shutdown"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 29,
      "totalEnums": 13,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-client = \"0.1.0\"",
      "exampleCode": "use aequora_client::*;"
    },
    {
      "name": "aequora-clock",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Official Aequora component: aequora-clock",
      "docHeader": "Hybrid logical clocks for causal metadata.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [
        {
          "name": "Clock",
          "docs": "Source of hybrid timestamps.",
          "methods": [
            "fn now(&self) -> HybridTimestamp",
            "fn observe(&self, remote: HybridTimestamp) -> HybridTimestamp"
          ]
        }
      ],
      "structs": [
        {
          "name": "SystemClock",
          "docs": "Thread-safe HLC backed by the system wall clock.",
          "methods": [
            "pub fn new(node: NodeId) -> Self"
          ]
        },
        {
          "name": "TestClock",
          "docs": "Deterministic clock for simulations and tests.",
          "methods": [
            "pub fn new(node: NodeId, physical_ms: i64) -> Self",
            "pub fn advance_ms(&self, amount: i64)"
          ]
        }
      ],
      "enums": [],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 2,
      "totalEnums": 0,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-clock = \"0.1.0\"",
      "exampleCode": "use aequora_clock::*;"
    },
    {
      "name": "aequora-codec",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Official Aequora component: aequora-codec",
      "docHeader": "Checksummed framing and serialization codecs.",
      "dependencies": [
        "postcard",
        "ron",
        "json",
        "zstd",
        "aequora-types",
        "serde_json"
      ],
      "traits": [],
      "structs": [
        {
          "name": "DecodeLimits",
          "docs": "Independent wire and decompressed limits used to prevent compression bombs."
        },
        {
          "name": "DecodedFrame",
          "docs": "Decoded, integrity-checked protocol frame."
        },
        {
          "name": "EncodeOptions",
          "docs": "Encoding controls for one frame."
        },
        {
          "name": "FrameHeader",
          "docs": "Validated fixed header. Reading this before the payload permits an oversized frame to be rejected without allocating its declared body."
        }
      ],
      "enums": [
        {
          "name": "CodecError",
          "docs": "Wire decoding or encoding failure.",
          "variants": [
            "Truncated",
            "Magic",
            "MessageKind",
            "Length",
            "PayloadTooLarge",
            "Integrity",
            "Flags",
            "BorrowedCompressed",
            "CompressionUnavailable",
            "Compression",
            "Postcard",
            "Ron",
            "Json"
          ]
        },
        {
          "name": "Compression",
          "docs": "Optional payload compression selected after capability negotiation.",
          "variants": [
            "None",
            "Zstd"
          ]
        },
        {
          "name": "MessageKind",
          "docs": "Frame message discriminator.",
          "variants": [
            "SyncRequest",
            "SyncResponse",
            "BootstrapRequest",
            "BootstrapResponse",
            "SnapshotStreamRequest",
            "SnapshotStreamResponse",
            "PushHint",
            "TransportError"
          ]
        }
      ],
      "functions": [
        {
          "name": "decode",
          "docs": "Decodes and deserializes a framed Postcard value of the expected kind."
        },
        {
          "name": "decode_borrowed",
          "docs": "Deserializes a borrowed typed view directly from an uncompressed stable frame buffer. The returned value cannot outlive frame, keeping borrowed lifetimes away from durable state."
        },
        {
          "name": "decode_frame",
          "docs": "Validates and splits a frame without deserializing its payload."
        },
        {
          "name": "decode_with_limits",
          "docs": "Decodes a frame with separate compressed-wire and decompressed payload limits."
        },
        {
          "name": "encode",
          "docs": "Encodes a serializable value as a checksummed Postcard Aequora frame."
        },
        {
          "name": "encode_bytes",
          "docs": "Encodes directly into immutable reference-counted bytes for transport handoff without a payload clone."
        },
        {
          "name": "encode_bytes_with_options",
          "docs": "Encodes a checksummed frame into a controlled [BytesMut] construction buffer and freezes it for immutable sharing at the transport boundary."
        },
        {
          "name": "encode_with_options",
          "docs": "Encodes a checksummed frame with thresholded negotiated compression."
        },
        {
          "name": "from_json",
          "docs": "Deserializes optional diagnostic JSON into a caller-selected DTO."
        },
        {
          "name": "inspect_header",
          "docs": "Validates the fixed frame preamble and declared length before callers allocate or read the payload body."
        },
        {
          "name": "to_json",
          "docs": "Serializes a value as optional human-readable JSON for debugging, administration, or web interoperability. JSON is never used by the primary synchronization transport."
        },
        {
          "name": "to_ron",
          "docs": "Serializes a value for human-readable diagnostics and fixtures."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 3,
      "totalFunctions": 12,
      "totalTypes": 0,
      "cargoToml": "aequora-codec = \"0.1.0\"",
      "exampleCode": "use aequora_codec::*;"
    },
    {
      "name": "aequora-compat",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Runtime-neutral protocol negotiation and compatibility governance for Aequora",
      "docHeader": "Protocol negotiation, compatibility governance, and safe evolution contracts. The crate is database-, transport-, and async-runtime-neutral. Hosts may reload immutable policy snapshots atomically, route the resulting session profile through any transport, and keep durable local intent untouched when compatibility blocks synchronization.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [
        {
          "name": "OperationUpcaster",
          "docs": "Pure deterministic one-step operation migration.",
          "methods": [
            "fn kind(&self) -> OperationKindId",
            "fn from(&self) -> OperationSchemaVersion",
            "fn to(&self) -> OperationSchemaVersion",
            "fn upcast(&self, payload: &[u8]) -> Result<Vec<u8>, CompatibilityError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "AdapterApiVersion",
          "docs": "Runtime adapter API compatibility version.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "AdapterCompatibilityManifest",
          "docs": "Runtime adapter interoperability metadata, separate from crate SemVer.",
          "methods": [
            "pub fn certify( &self, required_api: AdapterApiVersion, required_store_format: LocalStoreFormatVersion, required_capabilities: &BTreeSet<CapabilityId>, ) -> Result<(), CompatibilityError>"
          ]
        },
        {
          "name": "AuditSchemaVersion",
          "docs": "Canonical audit representation version.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "AuthorityDescriptorHint",
          "docs": "Client’s last known authority timeline; it never substitutes for authority validation."
        },
        {
          "name": "BlockedBuildRange",
          "docs": "Inclusive emergency block for one platform’s build-number range.",
          "methods": [
            "pub const fn contains(self, build: ClientBuildId) -> bool"
          ]
        },
        {
          "name": "CapabilityDescriptor",
          "docs": "One stable capability allocation."
        },
        {
          "name": "CapabilityId",
          "docs": "Stable numeric interoperability behavior identifier."
        },
        {
          "name": "CapabilitySet",
          "docs": "Bounded, deduplicated interoperability advertisement.",
          "methods": [
            "pub fn validate(&self) -> Result<(), CompatibilityError>"
          ]
        },
        {
          "name": "ClientBuildId",
          "docs": "Unambiguous client release identity."
        },
        {
          "name": "ClientBuildPolicy",
          "docs": "Platform-specific minimum-build policy.",
          "methods": [
            "pub fn validate(&self) -> Result<(), CompatibilityError>",
            "pub fn classify(&self, build: ClientBuildId) -> BuildDisposition"
          ]
        },
        {
          "name": "ClientCompatibilityRuntime",
          "docs": "Compatibility state wrapper that deliberately has no API capable of mutating local intent.",
          "methods": [
            "pub const fn new(durable_intent: DurableIntentEvidence) -> Self",
            "pub const fn state(self) -> ClientCompatibilityState",
            "pub const fn durable_intent(self) -> DurableIntentEvidence",
            "pub const fn begin_negotiation(&mut self)",
            "pub fn apply(&mut self, result: &CompatibilityResult)"
          ]
        },
        {
          "name": "ClientHello",
          "docs": "Bounded client offer. The server remains authoritative for selection.",
          "methods": [
            "pub fn validate(&self) -> Result<(), CompatibilityError>"
          ]
        },
        {
          "name": "ClientSecurityPolicy",
          "docs": "Minimum security posture a high-assurance client is willing to accept."
        },
        {
          "name": "CompatibilityFailure",
          "docs": "Incompatibility details; messages remain product-owned."
        },
        {
          "name": "CompatibilityPolicy",
          "docs": "Immutable compatibility policy snapshot suitable for atomic reload.",
          "methods": [
            "pub fn validate( &self, fleet_capabilities: Option<&BTreeSet<CapabilityId>>, ) -> Result<(), CompatibilityError>"
          ]
        },
        {
          "name": "CompatibilityPolicyGeneration",
          "docs": "Monotonic generation of the deployed compatibility policy."
        },
        {
          "name": "CompatibilityRegistry",
          "docs": "Reviewed source of truth. Removed IDs remain listed in a reserved set forever.",
          "methods": [
            "pub fn validate(&self) -> Result<(), CompatibilityError>",
            "pub fn report(&self) -> CompatibilityReport"
          ]
        },
        {
          "name": "CompatibilityReport",
          "docs": "Bounded, payload-free registry report for CLI and release evidence."
        },
        {
          "name": "DomainSchemaVersion",
          "docs": "Canonical domain-state representation version.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "DurableIntentEvidence",
          "docs": "Payload-free durable-intent evidence retained across negotiation transitions."
        },
        {
          "name": "ExtensionSection",
          "docs": "One length-delimited, explicitly optional or required extension section."
        },
        {
          "name": "FleetCapabilities",
          "docs": "Atomic control-plane observation used before feature activation.",
          "methods": [
            "pub fn common_serving_capabilities(&self) -> BTreeSet<CapabilityId>",
            "pub fn all_serving_support(&self, capability: CapabilityId) -> bool"
          ]
        },
        {
          "name": "GovernancePolicyVersion",
          "docs": "Governance policy semantics version.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "LocalStoreFormatVersion",
          "docs": "Local durable store format version.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "MessageKind",
          "docs": "Stable message-kind identifier in a versioned wire envelope."
        },
        {
          "name": "NegotiationTranscript",
          "docs": "Payload-free transcript evidence useful for anti-downgrade diagnostics.",
          "methods": [
            "pub fn digest(&self) -> [u8; 32]"
          ]
        },
        {
          "name": "NodeCapabilities",
          "docs": "One serving node’s runtime interoperability manifest."
        },
        {
          "name": "OperationDescriptor",
          "docs": "Compatibility metadata for one operation kind."
        },
        {
          "name": "OperationKindId",
          "docs": "Stable operation kind ID governed by the compatibility registry."
        },
        {
          "name": "PayloadVersion",
          "docs": "Version of one payload carried by a stable message kind.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "PlatformId",
          "docs": "Stable platform family used for platform-specific minimum builds."
        },
        {
          "name": "PossiblySentOperation",
          "docs": "Original wire form of an operation that may have reached the authority.",
          "methods": [
            "pub fn new( operation_id: OperationId, kind: OperationKindId, schema: OperationSchemaVersion, payload: Vec<u8>, ) -> Self",
            "pub const fn operation_id(&self) -> OperationId",
            "pub const fn kind(&self) -> OperationKindId",
            "pub const fn schema(&self) -> OperationSchemaVersion",
            "pub fn payload(&self) -> &[u8] ⓘ",
            "pub const fn semantic_hash(&self) -> SemanticPayloadHash",
            "pub fn validate(&self) -> Result<(), CompatibilityError>",
            "pub fn verify_retry( &self, schema: SchemaVersion, payload: &[u8], ) -> Result<(), CompatibilityError>"
          ]
        },
        {
          "name": "ProjectionSchemaVersion",
          "docs": "Client-visible projection representation version.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "ProtocolDescriptor",
          "docs": "One allocated wire protocol version."
        },
        {
          "name": "ProtocolHeader",
          "docs": "Decode context required before a payload is interpreted.",
          "methods": [
            "pub fn validate(self) -> Result<(), CompatibilityError>"
          ]
        },
        {
          "name": "ProtocolPolicy",
          "docs": "Ordered server protocol selection policy.",
          "methods": [
            "pub fn validate(&self) -> Result<(), CompatibilityError>",
            "pub fn select( &self, offered: &BTreeSet<ProtocolVersion>, ) -> Option<ProtocolVersion>"
          ]
        },
        {
          "name": "SemanticBuildVersion",
          "docs": "Human-facing semantic build version; build policy uses the monotonic build number."
        },
        {
          "name": "SemanticPayloadHash",
          "docs": "Canonical semantic payload digest retained by the operation ledger.",
          "methods": [
            "pub fn of(kind: OperationKindId, schema: SchemaVersion, payload: &[u8]) -> Self"
          ]
        },
        {
          "name": "ServerAuthorityContext",
          "docs": "Authority timeline used to construct a stateless server hello."
        },
        {
          "name": "ServerFeatureGate",
          "docs": "Server-controlled rollout; clients cannot self-select a safety-sensitive canary.",
          "methods": [
            "pub fn transition( &mut self, next: FeatureState, fleet: &FleetCapabilities, ) -> Result<(), CompatibilityError>",
            "pub fn enabled_for(&self, tenant_id: TenantId) -> bool"
          ]
        },
        {
          "name": "ServerHello",
          "docs": "Successful server response. Requests must still carry profile.protocol explicitly."
        },
        {
          "name": "SessionCacheKey",
          "docs": "Cache identity. Any field change requires renegotiation."
        },
        {
          "name": "SessionProfile",
          "docs": "Concrete server-selected interoperability profile."
        },
        {
          "name": "SnapshotSchemaVersion",
          "docs": "Snapshot manifest and chunk format version.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "UpcasterRegistry",
          "docs": "Typed upcaster chain. The registry never downcasts authority execution payloads.",
          "methods": [
            "pub fn upcast( &self, kind: OperationKindId, from: OperationSchemaVersion, current: OperationSchemaVersion, payload: &[u8], ) -> Result<Vec<u8>, CompatibilityError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "BuildDisposition",
          "docs": "Access implied by minimum-build and emergency policy.",
          "variants": [
            "Full",
            "ReadOnly",
            "UpgradeRequired",
            "Blocked"
          ]
        },
        {
          "name": "CapabilityAvailability",
          "docs": "Sendability of a client feature or operation requiring server support.",
          "variants": [
            "Available",
            "ReadOnly",
            "BlockedUntilServerUpgrade"
          ]
        },
        {
          "name": "CapabilityCategory",
          "docs": "Broad capability ownership category used in generated reports.",
          "variants": [
            "Protocol",
            "Codec",
            "Compression",
            "Snapshot",
            "LiveTransport",
            "Crypto",
            "Scope",
            "Replay",
            "Bulk",
            "Regional",
            "Resource"
          ]
        },
        {
          "name": "CapabilityRequirementKind",
          "docs": "Whether absence permits fallback or must fail closed.",
          "methods": [
            "pub const fn is_required(self) -> bool"
          ],
          "variants": [
            "OptionalWithFallback",
            "OptionalOptimization",
            "RequiredForSafety",
            "RequiredForSemantics"
          ]
        },
        {
          "name": "ClientCompatibilityState",
          "docs": "Client runtime state; incompatibility never implies local-store deletion.",
          "variants": [
            "Unknown",
            "Negotiating",
            "Compatible",
            "UpgradeRecommended",
            "UpgradeRequired"
          ]
        },
        {
          "name": "CompatibilityError",
          "docs": "Stable failures produced while validating or applying compatibility contracts.",
          "variants": [
            "InvalidProtocolAdvertisement",
            "CapabilityAdvertisementTooLarge",
            "InvalidSnapshotAdvertisement",
            "InvalidPreferredProtocol",
            "InvalidProtocolPolicy",
            "RequiredCapabilityUnavailable",
            "InvalidPolicyGeneration",
            "InvalidBuildPolicy",
            "DuplicateRegistryId",
            "ReservedRegistryIdReused",
            "InvalidRegistryEntry",
            "RegistryDecode",
            "UnknownRequiredExtension",
            "ExtensionBoundsExceeded",
            "PossiblySentOperationImmutable"
          ]
        },
        {
          "name": "CompatibilityFailureCode",
          "docs": "Stable reason code for an incompatible client.",
          "variants": [
            "UnsupportedProtocol",
            "RequiredCapabilityMissing",
            "ClientSecurityPolicyUnsatisfied",
            "ClientBuildBlocked",
            "ClientBuildTooOld",
            "SnapshotSchemaUnsupported",
            "LocalStoreMigrationRequired",
            "ProjectionIncompatible",
            "OperationSchemaUnsupported"
          ]
        },
        {
          "name": "CompatibilityMode",
          "docs": "Effective access granted to one negotiated session.",
          "methods": [
            "pub const fn allows_writes(self) -> bool"
          ],
          "variants": [
            "Full",
            "ReadOnly",
            "BootstrapOnly",
            "UpgradeRequired"
          ]
        },
        {
          "name": "CompatibilityResult",
          "docs": "Result of policy evaluation.",
          "variants": [
            "Compatible",
            "UpgradeRecommended",
            "UpgradeRequired"
          ]
        },
        {
          "name": "CompatibilityWarning",
          "docs": "Non-blocking deprecation warning.",
          "variants": [
            "DeprecatedProtocol",
            "ClientBuildApproachingMinimum"
          ]
        },
        {
          "name": "FeatureState",
          "docs": "Rollout state for one server capability.",
          "variants": [
            "Disabled",
            "Shadow",
            "EnabledForCanary",
            "Enabled",
            "Required"
          ]
        },
        {
          "name": "OperationAdmission",
          "docs": "Whether an old schema attempt can enter authority processing.",
          "variants": [
            "AcceptCurrent",
            "AcceptSupported",
            "AcceptDeprecatedWithWarning",
            "AcceptHistoricalRetry",
            "RejectNewCreation",
            "RejectRemoved",
            "RejectPayloadMismatch"
          ]
        },
        {
          "name": "RecoveryInstruction",
          "docs": "Structured recovery steps that preserve local data and user intent.",
          "variants": [
            "UpgradeClient",
            "MigrateStore",
            "Rebootstrap",
            "Reauthenticate",
            "ContactAdministrator"
          ]
        },
        {
          "name": "SupportStatus",
          "docs": "Lifecycle shared by protocols, capabilities, and operation schemas.",
          "variants": [
            "Experimental",
            "Current",
            "Supported",
            "Deprecated",
            "RetryOnly",
            "Removed"
          ]
        }
      ],
      "functions": [
        {
          "name": "canonical_registry",
          "docs": "Returns the reviewed repository registry compiled into this crate."
        },
        {
          "name": "capability_availability",
          "docs": "Prevents a new operation from entering the normal sendable outbox before support is known."
        },
        {
          "name": "classify_operation_attempt",
          "docs": "Applies the retry-only distinction using ledger first-seen evidence."
        },
        {
          "name": "negotiate",
          "docs": "Evaluates an untrusted client hello against one already validated immutable policy snapshot."
        },
        {
          "name": "validate_extensions",
          "docs": "Validates bounds and rejects unknown required semantics while allowing known-safe optional data."
        }
      ],
      "types": [
        {
          "name": "OperationSchemaVersion",
          "docs": "Version of one operation payload schema."
        }
      ],
      "totalTraits": 1,
      "totalStructs": 45,
      "totalEnums": 14,
      "totalFunctions": 5,
      "totalTypes": 1,
      "cargoToml": "aequora-compat = \"0.1.0\"",
      "exampleCode": "use aequora_compat::*;"
    },
    {
      "name": "aequora-compute",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Official Aequora component: aequora-compute",
      "docHeader": "Dedicated Rayon execution boundary for CPU-heavy work initiated by Tokio tasks.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "ComputeConfig",
          "docs": "Dedicated compute-pool settings."
        },
        {
          "name": "ComputePool",
          "docs": "Cloneable handle to a dedicated Rayon pool.",
          "methods": [
            "pub fn new(config: ComputeConfig) -> Result<Self, ComputeError>",
            "pub const fn should_parallelize(&self, item_count: usize) -> bool",
            "pub async fn run<F, R>(&self, job: F) -> Result<R, ComputeError>where F: FnOnce() -> R + Send + 'static, R: Send + 'static,",
            "pub async fn map<T, R, F>( &self, input: Vec<T>, transform: F, ) -> Result<Vec<R>, ComputeError>where T: Send + 'static, R: Send + 'static, F: Fn(T) -> R + Send + Sync + 'static,"
          ]
        }
      ],
      "enums": [
        {
          "name": "ComputeError",
          "docs": "Failure to construct or execute work on the dedicated pool.",
          "variants": [
            "ZeroWorkers",
            "Build",
            "WorkerAbandoned",
            "Saturated"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 1,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-compute = \"0.1.0\"",
      "exampleCode": "use aequora_compute::*;"
    },
    {
      "name": "aequora-config",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Official Aequora component: aequora-config",
      "docHeader": "Validated, secret-free RON configuration for Aequora runtime components.",
      "dependencies": [
        "axum",
        "http-client",
        "quic",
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
        "aequora-feature-flags",
        "aequora-policy",
        "aequora-secrets"
      ],
      "traits": [],
      "structs": [
        {
          "name": "AdapterCapabilities",
          "docs": "Certified capabilities supplied by adapter composition rather than guessed from config."
        },
        {
          "name": "AdaptivePushConfig",
          "docs": "Deterministic additive-increase/multiplicative-decrease push tuning."
        },
        {
          "name": "AequoraConfig",
          "docs": "Complete runtime tuning configuration. Authentication credentials and database URLs are deliberately owned by the host application and do not belong in this structure.",
          "methods": [
            "pub fn certification_readiness( &self, artifact: &CertificationArtifact, record: &CatalogRecord, ) -> Result<DeploymentDecision, ConformanceError>",
            "pub fn for_profile(profile: DeploymentProfile) -> Self",
            "pub fn from_ron(input: &str) -> Result<Self, ConfigError>",
            "pub fn validate(&self) -> Result<(), ConfigError>",
            "pub fn client_config( &self, session: SessionMetadata, ) -> Result<ClientConfig, ConfigError>",
            "pub fn server_config(&self) -> Result<ServerConfig, ConfigError>",
            "pub fn axum_config(&self) -> Result<AxumConfig, ConfigError>",
            "pub fn http_transport_config(&self) -> Result<HttpTransportConfig, ConfigError>",
            "pub fn quic_config(&self) -> Result<QuicConfig, ConfigError>",
            "pub fn compute_config(&self) -> Result<ComputeConfig, ConfigError>"
          ]
        },
        {
          "name": "CompressionConfig",
          "docs": "Negotiated response compression settings."
        },
        {
          "name": "ComputePoolConfig",
          "docs": "Dedicated Rayon pool configuration."
        },
        {
          "name": "ConfigChange",
          "docs": "One effective configuration change."
        },
        {
          "name": "ConfigLoader",
          "docs": "Deterministic source loader. Method call order cannot change source precedence.",
          "methods": [
            "pub fn new(defaults: RawDeploymentConfig) -> Self",
            "pub fn environment( self, values: &BTreeMap<String, String>, ) -> Result<Self, ConfigurationError>",
            "pub fn cli(self, patch: ConfigPatch) -> Self",
            "pub fn runtime_policy(self, policy: RuntimePolicy) -> Self",
            "pub fn load( self, generation: ConfigGeneration, capabilities: AdapterCapabilities, ) -> Result<EffectiveConfig, ConfigurationError>"
          ]
        },
        {
          "name": "ConfigPatch",
          "docs": "Field-level override used by one deterministic source layer."
        },
        {
          "name": "ConfigSchemaVersion",
          "docs": "Version of the human-edited configuration schema."
        },
        {
          "name": "ConfigSettingDefinition",
          "docs": "One configuration-reference entry suitable for generated documentation and config explain."
        },
        {
          "name": "CoordinatorConfig",
          "docs": "Background worker controls."
        },
        {
          "name": "DevelopmentFacilities",
          "docs": "Explicit set of enabled development-only facilities."
        },
        {
          "name": "EffectiveConfig",
          "docs": "Fully validated, immutable configuration accepted by a composition root.",
          "methods": [
            "pub fn sanitized_ron(&self) -> Result<String, ConfigurationError>"
          ]
        },
        {
          "name": "HttpDeploymentConfig",
          "docs": "Process listener and ingress trust policy."
        },
        {
          "name": "IntegrityConfig",
          "docs": "Background canonical integrity verification and automatic-repair limits."
        },
        {
          "name": "OperationalConfig",
          "docs": "Production HTTP trust-boundary controls."
        },
        {
          "name": "OutboxOptimizationConfig",
          "docs": "Bounded local outbox compaction scheduling and work limits."
        },
        {
          "name": "ProtocolConfig",
          "docs": "Wire protocol selection."
        },
        {
          "name": "PullConfig",
          "docs": "Incoming authoritative journal-page controls."
        },
        {
          "name": "PushConfig",
          "docs": "Outgoing operation-batch controls."
        },
        {
          "name": "RawDeploymentConfig",
          "docs": "Strongly typed, complete deployment configuration before capability validation.",
          "methods": [
            "pub fn from_ron( input: &str, capabilities: AdapterCapabilities, ) -> Result<ValidatedDeploymentConfig, ConfigurationError>",
            "pub fn validate( self, capabilities: AdapterCapabilities, ) -> Result<ValidatedDeploymentConfig, ConfigurationError>"
          ]
        },
        {
          "name": "ResourceLimitsConfig",
          "docs": "Bounds applied before domain execution or snapshot reconciliation."
        },
        {
          "name": "RetryPolicyConfig",
          "docs": "Retry and per-drain safety controls."
        },
        {
          "name": "Secret",
          "docs": "Secret value whose debug representation is always redacted.",
          "methods": [
            "pub const fn new(value: T) -> Self",
            "pub const fn expose(&self) -> &T",
            "pub fn into_inner(self) -> T"
          ]
        },
        {
          "name": "ValidatedDeploymentConfig",
          "docs": "Parsed, capability-validated configuration. Only this typestate can become effective.",
          "methods": [
            "pub fn effective( self, generation: ConfigGeneration, provenance: BTreeMap<String, ConfigSource>, ) -> Result<EffectiveConfig, ConfigurationError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "AuthorityAdapterConfig",
          "docs": "Logical authority adapter selection. Passwords and URLs remain secret references.",
          "variants": [
            "Postgres",
            "Neon"
          ]
        },
        {
          "name": "CompressionAlgorithm",
          "docs": "Compression algorithm selection.",
          "variants": [
            "None",
            "Zstd"
          ]
        },
        {
          "name": "ConfigError",
          "docs": "Configuration parsing or validation failure.",
          "variants": [
            "Ron",
            "Invalid"
          ]
        },
        {
          "name": "ConfigSource",
          "docs": "Non-secret origin of an effective setting.",
          "variants": [
            "CompiledDefault",
            "BaseRon",
            "EnvironmentRon",
            "EnvironmentVariable",
            "CommandLine",
            "RuntimePolicy"
          ]
        },
        {
          "name": "ConfigurationError",
          "docs": "Part 43 parsing, validation, migration, or capability failure.",
          "variants": [
            "Ron",
            "UnsupportedSchema",
            "InvalidValue",
            "UnknownEnvironmentKey",
            "ProductionSafety",
            "UnsupportedAdapterCapability",
            "Encoding",
            "Policy",
            "Feature"
          ]
        },
        {
          "name": "DeploymentProfile",
          "docs": "Named, conservative starting points for common deployment shapes.",
          "variants": [
            "Development",
            "SmallProduction",
            "Enterprise",
            "HighLatencyNetwork"
          ]
        },
        {
          "name": "DevelopmentFacility",
          "docs": "Facilities that are categorically rejected outside development/test builds and profiles.",
          "variants": [
            "AuthenticationBypass",
            "DestructiveReset",
            "FaultInjection",
            "VerbosePayloadLogging"
          ]
        },
        {
          "name": "Environment",
          "docs": "Closed set of deployment environments.",
          "variants": [
            "Development",
            "Test",
            "Staging",
            "Production"
          ]
        },
        {
          "name": "LocalAdapterConfig",
          "docs": "Logical local adapter selection. Physical adapter knobs stay in their owning crates.",
          "variants": [
            "Sqlite",
            "Stoolap"
          ]
        },
        {
          "name": "TlsMode",
          "docs": "Explicit TLS deployment mode.",
          "variants": [
            "DisabledDevelopmentOnly",
            "DirectTls",
            "BehindTrustedProxy"
          ]
        }
      ],
      "functions": [
        {
          "name": "diff_effective",
          "docs": "Classifies all supported changes without exposing secret values."
        },
        {
          "name": "explain_setting",
          "docs": "Looks up exact setting metadata."
        },
        {
          "name": "migrate_v0",
          "docs": "Migrates one supported v0 RON document to a validated current raw model."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 25,
      "totalEnums": 10,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-config = \"0.1.0\"",
      "exampleCode": "use aequora_config::*;"
    },
    {
      "name": "aequora-conflict",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Official Aequora component: aequora-conflict",
      "docHeader": "Database-independent optimistic-version conflict detection.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "ConflictResolver",
          "docs": "Generic conflict-policy hook. Applications should select policies by operation kind and aggregate semantics rather than use one global last-writer-wins policy.",
          "methods": [
            "fn policy(&self, operation_kind: u16) -> ConflictPolicy",
            "fn merge(&self, _input: MergeInput<'_>) -> Result<MergeDecision, MergeError>"
          ]
        },
        {
          "name": "FinancialOperation",
          "docs": "Marker for accounting, payment, inventory, or other value-bearing operations."
        },
        {
          "name": "MergeStrategy",
          "docs": "Application-provided deterministic merge implementation.",
          "methods": [
            "fn merge(&self, input: MergeInput<'_>) -> Result<MergeDecision, MergeError>"
          ]
        },
        {
          "name": "TypedOperation",
          "docs": "Marker implemented by an application’s strongly typed operation command."
        }
      ],
      "structs": [
        {
          "name": "ConflictPolicyRegistry",
          "docs": "Conflict policies registered by Rust operation type with a safe reject fallback.",
          "methods": [
            "pub fn new(fallback: ConflictPolicy) -> Self",
            "pub fn register<O: TypedOperation>( &mut self, policy: ConflictPolicy, ) -> &mut Self",
            "pub fn register_merger<O, M>( &mut self, policy: ConflictPolicy, merger: M, ) -> &mut Selfwhere O: TypedOperation, M: MergeStrategy + 'static,",
            "pub fn register_financial<O>( &mut self, policy: ConflictPolicy, ) -> Result<&mut Self, FinancialPolicyError>where O: FinancialOperation,",
            "pub fn register_financial_merger<O, M>(&mut self, merger: M) -> &mut Selfwhere O: FinancialOperation, M: MergeStrategy + 'static,"
          ]
        },
        {
          "name": "FieldSet",
          "docs": "Canonical field-level state representation for applications that opt into the provided merger.",
          "methods": [
            "pub fn canonical(fields: Vec<FieldValue>) -> Self",
            "pub fn merge(&self, other: &Self) -> Self"
          ]
        },
        {
          "name": "FieldSetMerger",
          "docs": "Postcard field-set merger for profile/preferences-style entities."
        },
        {
          "name": "FieldValue",
          "docs": "One independently timestamped application field used by FieldSetMerger."
        },
        {
          "name": "FinancialPolicyError",
          "docs": "An unsafe conflict policy was requested for a value-bearing operation."
        },
        {
          "name": "LastWriterWinsMerger",
          "docs": "Postcard whole-value last-writer-wins merger with a stable value tie-breaker."
        },
        {
          "name": "MergeError",
          "docs": "A registered merge could not decode or encode application state."
        },
        {
          "name": "MergeInput",
          "docs": "Current and candidate state supplied to a deterministic conflict merger."
        },
        {
          "name": "RejectConflicts",
          "docs": "Safe default that rejects every version conflict."
        },
        {
          "name": "TimestampedValue",
          "docs": "Application value carrying the causal timestamp required for explicit whole-value LWW."
        }
      ],
      "enums": [
        {
          "name": "MergeDecision",
          "docs": "Deterministic result of resolving a stale-base mutation.",
          "variants": [
            "Merged",
            "Unresolved"
          ]
        },
        {
          "name": "VersionCheck",
          "docs": "Result of comparing a client base version with authoritative state.",
          "variants": [
            "Current",
            "Missing",
            "Diverged"
          ]
        }
      ],
      "functions": [
        {
          "name": "check_version",
          "docs": "Performs strict version checking. Creation requires no base and no current entity; updates require exact equality."
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 10,
      "totalEnums": 2,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-conflict = \"0.1.0\"",
      "exampleCode": "use aequora_conflict::*;"
    },
    {
      "name": "aequora-conformance",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Database-neutral conformance and certification contracts for Aequora",
      "docHeader": "Deterministic, database-neutral conformance and certification contracts. This crate certifies observable semantics. It deliberately has no database, network, runtime, filesystem, or process dependency; adapters provide observations and applications decide how to persist or publish the resulting evidence bundle.",
      "dependencies": [
        "aequora-registry-types"
      ],
      "traits": [
        {
          "name": "SignatureVerifier",
          "docs": "",
          "methods": [
            "fn verify(&self, signature: &ArtifactSignature, message: &[u8]) -> bool"
          ]
        }
      ],
      "structs": [
        {
          "name": "ArtifactSignature",
          "docs": ""
        },
        {
          "name": "CapabilityManifest",
          "docs": ""
        },
        {
          "name": "CatalogRecord",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), ConformanceError>"
          ]
        },
        {
          "name": "CertificationArtifact",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), ConformanceError>",
            "pub fn canonical_digest(&self) -> Result<String, ConformanceError>",
            "pub fn seal(self) -> Result<Self, ConformanceError>",
            "pub fn verify_identity(&self) -> Result<(), ConformanceError>"
          ]
        },
        {
          "name": "CertificationBundle",
          "docs": "",
          "methods": [
            "pub fn unsigned( artifact: CertificationArtifact, evidence_files: Vec<EvidenceFile>, ) -> Result<Self, ConformanceError>",
            "pub fn verify( &self, verifier: Option<&dyn SignatureVerifier>, ) -> Result<(), ConformanceError>"
          ]
        },
        {
          "name": "CertificationCatalog",
          "docs": "",
          "methods": [
            "pub fn insert(&mut self, record: CatalogRecord) -> Result<(), ConformanceError>",
            "pub fn get(&self, id: &str) -> Option<&CatalogRecord>"
          ]
        },
        {
          "name": "CertificationRequest",
          "docs": "Serializable input consumed by the CLI after a harness collects observations.",
          "methods": [
            "pub fn execute(self) -> Result<CertificationArtifact, ConformanceError>"
          ]
        },
        {
          "name": "DeploymentCertificationPolicy",
          "docs": "",
          "methods": [
            "pub fn is_valid(&self) -> bool"
          ]
        },
        {
          "name": "EvidenceFile",
          "docs": "",
          "methods": [
            "pub fn verifies(&self, bytes: &[u8]) -> bool"
          ]
        },
        {
          "name": "ExecutionEnvironment",
          "docs": ""
        },
        {
          "name": "InvariantCoverage",
          "docs": ""
        },
        {
          "name": "PerformanceCharacterization",
          "docs": ""
        },
        {
          "name": "SubjectIdentity",
          "docs": ""
        },
        {
          "name": "TestDefinition",
          "docs": ""
        },
        {
          "name": "TestObservation",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "CertificationResult",
          "docs": "Overall certification result.",
          "variants": [
            "Passed",
            "PassedWithLimitations",
            "Failed",
            "Unsupported"
          ]
        },
        {
          "name": "CertificationStatus",
          "docs": "Certification lifecycle. Identity is never reused across transitions.",
          "variants": [
            "Active",
            "Superseded",
            "Suspended",
            "Revoked"
          ]
        },
        {
          "name": "CertificationTier",
          "docs": "Strength of a certification claim. Higher tiers include lower-tier requirements.",
          "methods": [
            "pub const fn id(self) -> CertificationTierId"
          ],
          "variants": [
            "Experimental",
            "CoreTransactional",
            "FullSync",
            "Enterprise"
          ]
        },
        {
          "name": "ConformanceDomain",
          "docs": "A surface with independently testable Aequora semantics.",
          "variants": [
            "StorageAdapter",
            "ClientRuntime",
            "ServerRuntime",
            "ProtocolImplementation",
            "SnapshotProvider",
            "CryptoProvider",
            "JobSideEffectProvider",
            "ChangeFeedConsumer",
            "LegacyBridge",
            "ExtensionApplication",
            "MobileRuntime",
            "DesktopRuntime",
            "DeveloperTooling"
          ]
        },
        {
          "name": "ConformanceError",
          "docs": "",
          "variants": [
            "UnsupportedFormat",
            "InvalidSubject",
            "InvalidBinding",
            "MissingRequiredTest",
            "DuplicateTest",
            "UnknownTest",
            "UnverifiedCapability",
            "ResultMismatch",
            "Encoding",
            "ArtifactTampered",
            "BundleTampered",
            "InvalidEvidenceManifest",
            "SignatureVerifierRequired",
            "InvalidSignature",
            "InvalidLifecycleTransition"
          ]
        },
        {
          "name": "ConformanceProfile",
          "docs": "Published profile names bind test selection to an intended role.",
          "methods": [
            "pub const fn id(self) -> ConformanceProfileId",
            "pub const fn minimum_tier(self) -> CertificationTier"
          ],
          "variants": [
            "StorageCore",
            "StorageFullSync",
            "ClientCore",
            "ClientFullSync",
            "ServerCore",
            "ServerEnterprise",
            "ProtocolCore",
            "Provider",
            "Integration",
            "MobileClientFull",
            "DesktopClientFull",
            "DesktopAgentFull",
            "MobileLocalStoreFull",
            "DesktopLocalStoreFull",
            "LocalAdapter"
          ]
        },
        {
          "name": "DeploymentDecision",
          "docs": "",
          "variants": [
            "Ready",
            "Warning"
          ]
        },
        {
          "name": "EnforcementMode",
          "docs": "",
          "variants": [
            "DevelopmentWarn",
            "ProductionReject"
          ]
        },
        {
          "name": "TestStatus",
          "docs": "Stable outcome for one test. Skipped and unsupported never count as passing.",
          "variants": [
            "Passed",
            "Failed",
            "Skipped",
            "Unsupported"
          ]
        },
        {
          "name": "TrustLevel",
          "docs": "Trust is about who verified an artifact, not what technical tests mean.",
          "variants": [
            "Experimental",
            "CommunityVerified",
            "MaintainerVerified",
            "Official"
          ]
        },
        {
          "name": "VerificationMethod",
          "docs": "Evidence method for one normative invariant.",
          "variants": [
            "Automated",
            "ModelChecked",
            "ManualReview",
            "DeploymentValidation"
          ]
        }
      ],
      "functions": [
        {
          "name": "certify",
          "docs": "Produces a certification artifact from externally measured observations."
        },
        {
          "name": "definitions_for",
          "docs": ""
        },
        {
          "name": "evaluate_deployment",
          "docs": "Evaluates exact subject, build, environment, suite, trust, and lifecycle binding."
        },
        {
          "name": "markdown_report",
          "docs": "Produces a deterministic, human-readable report with no secret payloads."
        },
        {
          "name": "verify_differential",
          "docs": "Compares canonical differential outputs from two implementations."
        }
      ],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 15,
      "totalEnums": 11,
      "totalFunctions": 5,
      "totalTypes": 0,
      "cargoToml": "aequora-conformance = \"0.1.0\"",
      "exampleCode": "use aequora_conformance::*;"
    },
    {
      "name": "aequora-coordination",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Database-neutral local lease and fencing contracts for Aequora",
      "docHeader": "Database-neutral identities and deterministic state transitions for local coordinator election. Storage adapters persist these transitions atomically. Wall-clock acquisition decisions use a timestamp supplied by the adapter or host; fencing tokens protect correctness after clock skew, suspension, or an ambiguous process failure.",
      "dependencies": [
        "proptest"
      ],
      "traits": [],
      "structs": [
        {
          "name": "CoordinationSnapshot",
          "docs": "Durable coordination state visible to followers and diagnostics.",
          "methods": [
            "pub fn is_active(self, now_unix_ms: u64) -> bool",
            "pub fn validate( self, grant: LeaseGrant, now_unix_ms: u64, ) -> Result<(), CoordinationError>"
          ]
        },
        {
          "name": "FencingToken",
          "docs": "Monotonic leadership epoch. A lower token is never authorized after a higher token commits.",
          "methods": [
            "pub const fn checked_next(self) -> Result<Self, CoordinationError>"
          ]
        },
        {
          "name": "LeaseGrant",
          "docs": "Durable lease grant returned by a successful acquisition."
        },
        {
          "name": "LeaseRequest",
          "docs": "One atomic acquisition request.",
          "methods": [
            "pub const fn expires_at(self) -> Result<u64, CoordinationError>"
          ]
        },
        {
          "name": "LeaseState",
          "docs": "Pure reference lease state used by adapters, simulations, and property tests.",
          "methods": [
            "pub const fn new(store_id: LocalStoreId) -> Self",
            "pub const fn snapshot(self) -> CoordinationSnapshot",
            "pub fn acquire( &mut self, request: LeaseRequest, ) -> Result<LeaseGrant, CoordinationError>",
            "pub fn renew( &mut self, grant: LeaseGrant, now_unix_ms: u64, ttl_ms: u64, ) -> Result<LeaseGrant, CoordinationError>",
            "pub fn release( &mut self, grant: LeaseGrant, now_unix_ms: u64, ) -> Result<(), CoordinationError>",
            "pub fn advance_generation( &mut self, grant: LeaseGrant, now_unix_ms: u64, ) -> Result<LocalStoreGeneration, CoordinationError>"
          ]
        },
        {
          "name": "LocalStoreGeneration",
          "docs": "Monotonic physical/logical generation of the local replica.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn checked_next(self) -> Result<Self, CoordinationError>"
          ]
        },
        {
          "name": "LocalStoreId",
          "docs": "Persistent identity of one local synchronization store.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ProcessInstanceId",
          "docs": "Ephemeral identity of one runtime process.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        }
      ],
      "enums": [
        {
          "name": "CoordinationError",
          "docs": "Stable coordination failure classification.",
          "variants": [
            "LeaseHeld",
            "StaleFence",
            "StoreMismatch",
            "GenerationChanged",
            "MaintenanceRequired",
            "InvalidTtl",
            "TimestampOverflow",
            "TokenExhausted",
            "GenerationExhausted",
            "UnsupportedProcessMode"
          ]
        },
        {
          "name": "LeaseKind",
          "docs": "Lease class. Maintenance excludes normal synchronization leadership.",
          "variants": [
            "SyncCoordinator",
            "Maintenance"
          ]
        },
        {
          "name": "LocalCoordinationSupport",
          "docs": "Whether an adapter can safely coordinate independent processes.",
          "variants": [
            "Full",
            "SingleProcessOnly"
          ]
        },
        {
          "name": "LocalProcessMode",
          "docs": "Host-selected process behavior.",
          "variants": [
            "Auto",
            "SingleProcess",
            "MultiProcess",
            "Observer"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 8,
      "totalEnums": 4,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-coordination = \"0.1.0\"",
      "exampleCode": "use aequora_coordination::*;"
    },
    {
      "name": "aequora-crdt",
      "version": "0.1.0",
      "layerId": "layer-4",
      "layerName": "Layer 4: sync-engines",
      "description": "Official Aequora component: aequora-crdt",
      "docHeader": "Small convergent data types and an opt-in Postcard conflict merger.",
      "dependencies": [
        "aequora-conflict",
        "aequora-protocol",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "Crdt",
          "docs": "State-based convergent replicated data type.",
          "methods": [
            "fn merge(&mut self, other: &Self)"
          ]
        }
      ],
      "structs": [
        {
          "name": "GCounter",
          "docs": "Grow-only counter with one monotonic component per replica.",
          "methods": [
            "pub fn increment(&mut self, replica: NodeId, amount: u64)",
            "pub fn value(&self) -> u64",
            "pub fn component(&self, replica: NodeId) -> u64"
          ]
        },
        {
          "name": "PnCounter",
          "docs": "Positive/negative counter composed from two grow-only counters.",
          "methods": [
            "pub fn increment(&mut self, replica: NodeId, amount: u64)",
            "pub fn decrement(&mut self, replica: NodeId, amount: u64)",
            "pub fn value(&self) -> i128"
          ]
        },
        {
          "name": "PostcardCrdtMerger",
          "docs": "Conflict strategy that decodes, joins, and re-encodes a state-based CRDT.",
          "methods": [
            "pub const fn new() -> Self"
          ]
        }
      ],
      "enums": [],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 3,
      "totalEnums": 0,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-crdt = \"0.1.0\"",
      "exampleCode": "use aequora_crdt::*;"
    },
    {
      "name": "aequora-crypto",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Provider-neutral cryptographic integrity, signing, encryption, and trust contracts for Aequora",
      "docHeader": "Provider-neutral cryptographic integrity and confidentiality for Aequora. This crate composes reviewed primitives. It deliberately does not own transport TLS, application authorization, cloud KMS credentials, platform keystores, or domain-specific E2E protocols. Secret key types are non-serializable, redact Debug, and zeroize on drop.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "proptest"
      ],
      "traits": [
        {
          "name": "ArtifactContent",
          "docs": ""
        },
        {
          "name": "CryptoKeyStore",
          "docs": "",
          "methods": [
            "fn destroy_for_erasure<'life0, 'async_trait>( &'life0 self, request: KeyDestructionRequest, ) -> Pin<Box<dyn Future<Output = Result<KeyDestructionReceipt, KeyLifecycleError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "EncryptionKeyProvider",
          "docs": "",
          "methods": [
            "fn encrypt<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, purpose: KeyPurpose, key_id: TenantKeyId, nonce: [u8; 24], aad: &'life1 [u8], plaintext: &'life2 [u8], ) -> Pin<Box<dyn Future<Output = Result<Vec<u8>, EncryptionError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn decrypt<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, purpose: KeyPurpose, key_id: TenantKeyId, nonce: [u8; 24], aad: &'life1 [u8], ciphertext: &'life2 [u8], ) -> Pin<Box<dyn Future<Output = Result<Vec<u8>, EncryptionError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        },
        {
          "name": "KeyProvider",
          "docs": "",
          "methods": [
            "fn sign<'life0, 'async_trait>( &'life0 self, purpose: KeyPurpose, key_id: SigningKeyId, digest: [u8; 32], ) -> Pin<Box<dyn Future<Output = Result<SignatureBytes, SigningError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn public_key<'life0, 'async_trait>( &'life0 self, key_id: SigningKeyId, ) -> Pin<Box<dyn Future<Output = Result<PublicKeyBytes, SigningError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "AequoraCrypto",
          "docs": "Validated provider-neutral cryptographic composition for one application boundary.",
          "methods": [
            "pub fn builder() -> AequoraCryptoBuilder",
            "pub const fn policy(&self) -> &CryptoPolicy",
            "pub fn signing_provider(&self) -> Option<&dyn KeyProvider>",
            "pub fn encryption_provider(&self) -> Option<&dyn EncryptionKeyProvider>"
          ]
        },
        {
          "name": "AequoraCryptoBuilder",
          "docs": "",
          "methods": [
            "pub fn policy(self, policy: CryptoPolicy) -> Self",
            "pub fn key_provider<P: KeyProvider + 'static>(self, provider: P) -> Self",
            "pub fn encryption_provider<P: EncryptionKeyProvider + 'static>( self, provider: P, ) -> Self",
            "pub fn build(self) -> Result<AequoraCrypto, CryptoBuildError>"
          ]
        },
        {
          "name": "ArtifactDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:ARTIFACT-CONTENT:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "ArtifactSigningContext",
          "docs": ""
        },
        {
          "name": "AssociatedData",
          "docs": ""
        },
        {
          "name": "AuditDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:AUDIT-CHECKPOINT:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "BlobDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:BLOB:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "CanonicalDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:CANONICAL:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]",
            "pub const fn algorithm() -> DigestAlgorithm"
          ]
        },
        {
          "name": "CiphertextDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:CIPHERTEXT:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "CryptoPolicy",
          "docs": "",
          "methods": [
            "pub fn standard() -> Self",
            "pub fn enterprise() -> Self",
            "pub fn for_profile(profile: CryptoProfile) -> Self",
            "pub const fn validate(&self) -> Result<(), PolicyError>",
            "pub fn require_digest( &self, algorithm: DigestAlgorithm, ) -> Result<(), PolicyError>",
            "pub fn require_signature( &self, algorithm: SignatureAlgorithm, ) -> Result<(), PolicyError>",
            "pub fn require_encryption( &self, algorithm: EncryptionAlgorithm, ) -> Result<(), PolicyError>",
            "pub fn validate_client_capabilities( &self, capabilities: &[Capability], ) -> Result<(), PolicyError>"
          ]
        },
        {
          "name": "CryptoPolicyVersion",
          "docs": ""
        },
        {
          "name": "CryptoTimestamp",
          "docs": ""
        },
        {
          "name": "DataEncryptionKey",
          "docs": "Non-serializable 256-bit content/envelope key with redacted debug and drop zeroization.",
          "methods": [
            "pub fn generate() -> Result<Self, EncryptionError>",
            "pub const fn from_bytes(bytes: [u8; 32]) -> Self"
          ]
        },
        {
          "name": "DeviceKeyRecord",
          "docs": ""
        },
        {
          "name": "DeviceKeyRegistry",
          "docs": "",
          "methods": [
            "pub fn register( &mut self, record: DeviceKeyRecord, ) -> Result<(), VerificationError>",
            "pub fn key(&self, key_id: SigningKeyId) -> Option<&DeviceKeyRecord>"
          ]
        },
        {
          "name": "E2eKeyEpoch",
          "docs": ""
        },
        {
          "name": "EncryptedPayload",
          "docs": ""
        },
        {
          "name": "InMemoryEncryptionKeyProvider",
          "docs": "Process-local encryption provider for tests and development only.",
          "methods": [
            "pub fn insert( &self, key_id: TenantKeyId, purpose: KeyPurpose, status: KeyStatus, key: DataEncryptionKey, )",
            "pub fn set_status( &self, key_id: TenantKeyId, next: KeyStatus, ) -> Result<(), EncryptionError>"
          ]
        },
        {
          "name": "InMemorySigningKeyProvider",
          "docs": "Process-local provider intended for tests and development, not production custody.",
          "methods": [
            "pub fn insert( &self, key_id: SigningKeyId, purpose: KeyPurpose, status: KeyStatus, secret: SigningSecret, )",
            "pub fn set_status( &self, key_id: SigningKeyId, next: KeyStatus, ) -> Result<(), SigningError>"
          ]
        },
        {
          "name": "KeyDestructionEvidence",
          "docs": "",
          "methods": [
            "pub fn evaluate(self) -> Result<KeyDestructionDecision, KeyLifecycleError>"
          ]
        },
        {
          "name": "KeyDestructionReceipt",
          "docs": ""
        },
        {
          "name": "KeyDestructionRequest",
          "docs": "",
          "methods": [
            "pub fn verify(self) -> Result<KeyDestructionDecision, KeyLifecycleError>"
          ]
        },
        {
          "name": "KeyLifecycleEvent",
          "docs": "Secret-free canonical declaration for application audit integration."
        },
        {
          "name": "KeyRecord",
          "docs": "",
          "methods": [
            "pub fn verify_authorization( &self, tenant_id: TenantId, purpose: KeyPurpose, signature_time: CryptoTimestamp, ) -> Result<(), VerificationError>"
          ]
        },
        {
          "name": "KeyReference",
          "docs": ""
        },
        {
          "name": "KeyReferenceIndex",
          "docs": "",
          "methods": [
            "pub fn insert(&mut self, reference: KeyReference) -> bool",
            "pub fn remove(&mut self, reference: &KeyReference) -> bool",
            "pub fn references(&self, key_id: TenantKeyId) -> Vec<&KeyReference>",
            "pub fn required_references(&self, key_id: TenantKeyId) -> usize"
          ]
        },
        {
          "name": "KeyRegistryGeneration",
          "docs": ""
        },
        {
          "name": "KeyRegistryManifest",
          "docs": ""
        },
        {
          "name": "OperationDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:SIGNED-OP:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "PlaintextDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:PLAINTEXT:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "ProtectedDomainPolicy",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), ProtectedPayloadError>"
          ]
        },
        {
          "name": "ProtectedPayload",
          "docs": "",
          "methods": [
            "pub fn validate_structure(&self) -> Result<(), ProtectedPayloadError>",
            "pub fn validate_membership_rotation( previous: E2eKeyEpoch, next: E2eKeyEpoch, ) -> Result<(), ProtectedPayloadError>"
          ]
        },
        {
          "name": "PublicKeyBytes",
          "docs": ""
        },
        {
          "name": "RegistryAcceptance",
          "docs": ""
        },
        {
          "name": "RegistryDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:KEY-REGISTRY:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "RootKeyId",
          "docs": "Identity of a registry/root signing key.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ServerPlaintextResponsibility",
          "docs": "",
          "methods": [
            "pub fn requires_plaintext(&self) -> bool"
          ]
        },
        {
          "name": "SignatureBytes",
          "docs": "",
          "methods": [
            "pub const ED25519_LENGTH: usize = 64"
          ]
        },
        {
          "name": "SignatureEnvelope",
          "docs": ""
        },
        {
          "name": "SignedArtifactManifest",
          "docs": ""
        },
        {
          "name": "SignedCheckpoint",
          "docs": ""
        },
        {
          "name": "SignedOperation",
          "docs": ""
        },
        {
          "name": "SigningKeyId",
          "docs": "Identity of one immutable signing-key version.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SigningSecret",
          "docs": "Non-serializable Ed25519 secret material. Debug output is always redacted.",
          "methods": [
            "pub fn generate() -> Result<Self, SigningError>",
            "pub const fn from_bytes(bytes: [u8; 32]) -> Self",
            "pub fn public_key(&self) -> PublicKeyBytes"
          ]
        },
        {
          "name": "SnapshotDigest",
          "docs": "",
          "methods": [
            "pub const DOMAIN: &'static str = \"AEQUORA:SNAPSHOT:v1\"",
            "pub fn of(bytes: &[u8]) -> Self",
            "pub const fn bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "TenantKeyId",
          "docs": "Identity of one immutable tenant encryption-key version.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "TrustContext",
          "docs": ""
        },
        {
          "name": "TrustedKeyRegistry",
          "docs": "",
          "methods": [
            "pub fn new(root_id: SigningKeyId, root: PublicKeyBytes) -> Self",
            "pub const fn highest_generation(&self) -> KeyRegistryGeneration",
            "pub fn key(&self, key_id: SigningKeyId) -> Option<&KeyRecord>",
            "pub fn active_key( &self, tenant_id: TenantId, purpose: KeyPurpose, now: CryptoTimestamp, ) -> Result<&KeyRecord, VerificationError>",
            "pub fn accept( &mut self, manifest: &KeyRegistryManifest, ) -> Result<RegistryAcceptance, RegistryError>"
          ]
        },
        {
          "name": "UnsignedArtifactManifest",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "ArtifactType",
          "docs": "",
          "methods": [
            "pub const fn required_purpose(self) -> KeyPurpose"
          ],
          "variants": [
            "Snapshot",
            "Export",
            "ReplayBundle",
            "AuditCheckpoint",
            "MigrationManifest",
            "GovernanceVerification",
            "OfflineSyncBundle"
          ]
        },
        {
          "name": "CanonicalError",
          "docs": "Stable canonical encoding failure.",
          "variants": [
            "Encode"
          ]
        },
        {
          "name": "CheckpointScope",
          "docs": "",
          "variants": [
            "Journal",
            "Audit"
          ]
        },
        {
          "name": "CryptoBuildError",
          "docs": "Invalid high-level cryptography service composition.",
          "variants": [
            "InvalidPolicy",
            "SigningProviderRequired",
            "EncryptionProviderRequired"
          ]
        },
        {
          "name": "CryptoProfile",
          "docs": "",
          "variants": [
            "Standard",
            "Enterprise",
            "HighAssurance",
            "ClientManagedE2E"
          ]
        },
        {
          "name": "CryptoRequirement",
          "docs": "",
          "variants": [
            "Required",
            "Preferred",
            "Disabled"
          ]
        },
        {
          "name": "DigestAlgorithm",
          "docs": "",
          "variants": [
            "Blake3V1"
          ]
        },
        {
          "name": "E2eScheme",
          "docs": "",
          "variants": [
            "ApplicationManagedV1"
          ]
        },
        {
          "name": "EncryptionAlgorithm",
          "docs": "",
          "variants": [
            "XChaCha20Poly1305V1"
          ]
        },
        {
          "name": "EncryptionError",
          "docs": "Authenticated-encryption or key-provider failure.",
          "variants": [
            "KeyUnknown",
            "PurposeMismatch",
            "KeyNotActive",
            "AlgorithmDisallowed",
            "DecryptFailed",
            "AssociatedDataVersion",
            "RandomnessUnavailable",
            "CanonicalEncoding",
            "KeyDerivationFailed",
            "ProviderUnavailable",
            "ProviderDenied"
          ]
        },
        {
          "name": "KeyDestructionDecision",
          "docs": "",
          "variants": [
            "SafeRotationCleanup",
            "SafeIntentionalErasure"
          ]
        },
        {
          "name": "KeyIdentity",
          "docs": "",
          "variants": [
            "Signing",
            "Encryption"
          ]
        },
        {
          "name": "KeyLifecycleError",
          "docs": "Key destruction or rotation safety failure.",
          "variants": [
            "RequiredCiphertextRemains",
            "UsableKeyCopyRemains",
            "PlaintextCacheRemains",
            "InvalidTransition",
            "AuthorizationEvidenceMissing"
          ]
        },
        {
          "name": "KeyLifecycleEventKind",
          "docs": "",
          "variants": [
            "Created",
            "Activated",
            "Rotated",
            "Retired",
            "Revoked",
            "RecoveryUsed",
            "DestroyedForErasure"
          ]
        },
        {
          "name": "KeyPurpose",
          "docs": "",
          "methods": [
            "pub const fn is_signing(self) -> bool",
            "pub const fn is_encryption(self) -> bool"
          ],
          "variants": [
            "ServerArtifactSigning",
            "DeviceOperationSigning",
            "TenantDataEncryption",
            "SnapshotEncryption",
            "ExportEncryption",
            "ReplayBundleEncryption",
            "AuditArchiveEncryption",
            "AuditCheckpointSigning",
            "RegistrySigning"
          ]
        },
        {
          "name": "KeyStatus",
          "docs": "",
          "methods": [
            "pub const fn permits_signing(self) -> bool",
            "pub const fn permits_verification(self) -> bool",
            "pub const fn transition(self, next: Self) -> Result<Self, KeyLifecycleError>"
          ],
          "variants": [
            "Pending",
            "Active",
            "Retiring",
            "VerificationOnly",
            "Revoked",
            "Destroyed"
          ]
        },
        {
          "name": "PayloadProtectionMode",
          "docs": "",
          "variants": [
            "ServerReadable",
            "TenantEncryptedAtRest",
            "ClientManagedE2E"
          ]
        },
        {
          "name": "PolicyError",
          "docs": "Invalid or insecure cryptographic policy.",
          "variants": [
            "EmptyAlgorithmSet",
            "DigestDisallowed",
            "SignatureDisallowed",
            "EncryptionDisallowed",
            "RequiredCapabilityMissing"
          ]
        },
        {
          "name": "ProtectedPayloadError",
          "docs": "Invalid use of an opaque client-managed payload.",
          "variants": [
            "ServerRequiresPlaintext",
            "InvalidEnvelope",
            "EpochDidNotAdvance"
          ]
        },
        {
          "name": "RegistryError",
          "docs": "Key registry trust and monotonicity failure.",
          "variants": [
            "Rollback",
            "DuplicateKey",
            "InvalidKey",
            "SignatureInvalid",
            "RootUnknown",
            "CanonicalEncoding"
          ]
        },
        {
          "name": "ServerPlaintextUse",
          "docs": "",
          "variants": [
            "Validation",
            "ConflictMerge",
            "Search",
            "ScopeFiltering",
            "Analytics",
            "ContentAuthorization"
          ]
        },
        {
          "name": "SignatureAlgorithm",
          "docs": "",
          "variants": [
            "Ed25519V1"
          ]
        },
        {
          "name": "SigningError",
          "docs": "Signing-key lookup or signing failure.",
          "variants": [
            "KeyUnknown",
            "PurposeMismatch",
            "KeyNotActive",
            "RandomnessUnavailable",
            "CanonicalEncoding",
            "ProviderUnavailable",
            "ProviderDenied"
          ]
        },
        {
          "name": "VerificationError",
          "docs": "Fail-closed signature, artifact, or trust verification failure.",
          "variants": [
            "DigestMismatch",
            "SignatureInvalid",
            "KeyUnknown",
            "KeyRevoked",
            "KeyExpired",
            "PurposeMismatch",
            "AlgorithmDisallowed",
            "TenantMismatch",
            "ArtifactTypeMismatch",
            "CanonicalEncoding",
            "DeviceMismatch",
            "DeviceKeyUnavailable"
          ]
        }
      ],
      "functions": [
        {
          "name": "canonical_bytes",
          "docs": "Canonically encodes a signed/hashed structure using the repository’s stable postcard format."
        },
        {
          "name": "decrypt_payload",
          "docs": "Authenticates and decrypts a payload under caller-supplied expected context."
        },
        {
          "name": "derive_export_key",
          "docs": "Derives a one-time export key with Argon2id. Callers persist salt and parameters, not password."
        },
        {
          "name": "domain_digest",
          "docs": "Computes an unambiguous BLAKE3 digest with length-framed domain separation."
        },
        {
          "name": "encrypt_payload",
          "docs": "Encrypts plaintext with random-nonce XChaCha20-Poly1305 and canonical tenant-bound AAD."
        },
        {
          "name": "sign_artifact",
          "docs": "Signs canonical artifact content with an authorized provider key."
        },
        {
          "name": "sign_checkpoint",
          "docs": "Signs a tenant-bound journal or audit checkpoint."
        },
        {
          "name": "sign_digest",
          "docs": "Signs a domain-separated digest with purpose and time metadata."
        },
        {
          "name": "sign_key_registry",
          "docs": "Signs a complete monotonic key-registry generation with a pinned root key."
        },
        {
          "name": "sign_operation",
          "docs": "Signs the retry-stable semantic operation envelope, excluding volatile trace metadata."
        },
        {
          "name": "verify_artifact",
          "docs": "Verifies tenant binding, policy, content digest, key authorization, and signature."
        },
        {
          "name": "verify_checkpoint",
          "docs": "Verifies a signed checkpoint against its explicit trust context."
        },
        {
          "name": "verify_digest",
          "docs": "Verifies an Ed25519 signature over an already domain-separated digest."
        },
        {
          "name": "verify_operation_signature",
          "docs": "Verifies device binding, key lifecycle, policy, semantic digest, and signature."
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 49,
      "totalEnums": 24,
      "totalFunctions": 14,
      "totalTypes": 0,
      "cargoToml": "aequora-crypto = \"0.1.0\"",
      "exampleCode": "use aequora_crypto::*;"
    },
    {
      "name": "aequora-desktop-runtime",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Platform-neutral desktop lifecycle, coordination, and OS integration contracts for Aequora",
      "docHeader": "Database-, runtime-, transport-, and UI-neutral desktop integration contracts. Hosts translate operating-system signals into these values. Durable adapters remain responsible for atomically persisting coordinator leases, outbox entries, and cursors.",
      "dependencies": [
        "aequora-coordination"
      ],
      "traits": [
        {
          "name": "DesktopAutostart",
          "docs": "",
          "methods": [
            "fn enabled(&self) -> bool"
          ]
        },
        {
          "name": "DesktopFileIntegration",
          "docs": "",
          "methods": [
            "fn enqueue_validated_import(&self, path: &Path) -> Result<(), DesktopError>"
          ]
        },
        {
          "name": "DesktopLifecycleSource",
          "docs": "",
          "methods": [
            "fn current_lifecycle(&self) -> DesktopLifecycle"
          ]
        },
        {
          "name": "DesktopNetworkMonitor",
          "docs": "",
          "methods": [
            "fn current_network(&self) -> NetworkContext"
          ]
        },
        {
          "name": "DesktopNotificationHost",
          "docs": "",
          "methods": [
            "fn notify_private(&self, category: &str) -> Result<(), DesktopError>"
          ]
        },
        {
          "name": "DesktopSecureStore",
          "docs": "",
          "methods": [
            "fn put<'life0, 'life1, 'async_trait>( &'life0 self, key: &'life1 str, value: SecretBytes, ) -> Pin<Box<dyn Future<Output = Result<(), DesktopError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn get<'life0, 'life1, 'async_trait>( &'life0 self, key: &'life1 str, ) -> Pin<Box<dyn Future<Output = Result<SecretBytes, DesktopError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn delete<'life0, 'life1, 'async_trait>( &'life0 self, key: &'life1 str, ) -> Pin<Box<dyn Future<Output = Result<(), DesktopError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "DesktopCoordinator",
          "docs": "",
          "methods": [
            "pub const fn new(grant: LeaseGrant) -> Self",
            "pub const fn fencing_token(self) -> FencingToken",
            "pub fn authorize( self, current: CoordinationSnapshot, now_unix_ms: u64, _action: CoordinatorAction, ) -> Result<FencingToken, DesktopError>"
          ]
        },
        {
          "name": "DesktopPolicy",
          "docs": "",
          "methods": [
            "pub const fn decide( self, class: WorkClass, network: NetworkContext, power: PowerContext, storage: StoragePressure, ) -> WorkDecision"
          ]
        },
        {
          "name": "DesktopSession",
          "docs": "",
          "methods": [
            "pub const fn new(policy: DesktopPolicy) -> Self",
            "pub const fn lifecycle(self) -> DesktopLifecycle",
            "pub const fn network_generation(self) -> u64",
            "pub fn transition( &mut self, next: DesktopLifecycle, ) -> Result<ResumeAction, DesktopError>"
          ]
        },
        {
          "name": "NetworkContext",
          "docs": "",
          "methods": [
            "pub const fn usable(self) -> bool"
          ]
        },
        {
          "name": "PowerContext",
          "docs": ""
        },
        {
          "name": "SecretBytes",
          "docs": "",
          "methods": [
            "pub fn new(value: Vec<u8>) -> Result<Self, DesktopError>",
            "pub fn expose(&self) -> &[u8] ⓘ"
          ]
        },
        {
          "name": "StoreBinding",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "CoordinatorAction",
          "docs": "",
          "variants": [
            "AdvanceCursor",
            "CheckpointBootstrap",
            "MigrateStore",
            "MaintainStore"
          ]
        },
        {
          "name": "DesktopError",
          "docs": "",
          "variants": [
            "InvalidInput",
            "StaleCoordinator",
            "GenerationExhausted",
            "SecureStoreUnavailable",
            "Denied"
          ]
        },
        {
          "name": "DesktopLifecycle",
          "docs": "",
          "variants": [
            "Active",
            "Idle",
            "Sleeping",
            "SessionLocked",
            "SessionUnlocked",
            "Terminating"
          ]
        },
        {
          "name": "NetworkAvailability",
          "docs": "",
          "variants": [
            "Unavailable",
            "Degraded",
            "Available"
          ]
        },
        {
          "name": "NetworkCost",
          "docs": "",
          "variants": [
            "Unmetered",
            "Metered"
          ]
        },
        {
          "name": "NetworkPath",
          "docs": "",
          "variants": [
            "Direct",
            "Vpn",
            "Proxy",
            "CaptivePortal"
          ]
        },
        {
          "name": "ResumeAction",
          "docs": "",
          "variants": [
            "None",
            "WakeScheduler",
            "RefreshCredentialsAndAuthority"
          ]
        },
        {
          "name": "RuntimeMode",
          "docs": "",
          "variants": [
            "InProcess",
            "Agent"
          ]
        },
        {
          "name": "StoragePressure",
          "docs": "",
          "variants": [
            "Healthy",
            "Low",
            "Critical",
            "Unavailable"
          ]
        },
        {
          "name": "StoreOpenDisposition",
          "docs": "",
          "variants": [
            "Open",
            "RebindAsNewDevice",
            "RejectRollback"
          ]
        },
        {
          "name": "ThermalState",
          "docs": "",
          "variants": [
            "Nominal",
            "Elevated",
            "Critical"
          ]
        },
        {
          "name": "WorkClass",
          "docs": "",
          "variants": [
            "Interactive",
            "Background",
            "Bulk",
            "Maintenance",
            "SecurityCritical"
          ]
        },
        {
          "name": "WorkDecision",
          "docs": "",
          "variants": [
            "Run",
            "WaitForNetwork",
            "DeferForPower",
            "DeferForStorage",
            "RejectNotDurable"
          ]
        }
      ],
      "functions": [
        {
          "name": "classify_store_open",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 6,
      "totalStructs": 7,
      "totalEnums": 13,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-desktop-runtime = \"0.1.0\"",
      "exampleCode": "use aequora_desktop_runtime::*;"
    },
    {
      "name": "aequora-dev",
      "version": "0.1.0",
      "layerId": "layer-8",
      "layerName": "Layer 8: tooling-verification",
      "description": "Token-efficient dependency context and architecture checks for Aequora contributors",
      "docHeader": "Aequora workspace verification CLI, Guppy boundary validation, and architecture policy enforcement.",
      "dependencies": [
        "publish",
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
        "aequora-scope"
      ],
      "traits": [],
      "structs": [
        {
          "name": "DevCli",
          "docs": "Main CLI execution context for workspace tools.",
          "methods": [
            "pub fn parse() -> Self",
            "pub fn execute(self) -> Result<(), Box<dyn Error>>"
          ]
        },
        {
          "name": "ArchitecturePolicy",
          "docs": "Guppy graph layer policy assertions.",
          "methods": [
            "pub fn check_boundaries(workspace: &Workspace) -> Result<(), Vec<Violation>>"
          ]
        }
      ],
      "enums": [],
      "functions": [
        {
          "name": "run_architecture_check",
          "docs": "Enforces 22 Guppy boundary rules across all 94 crates.",
          "signature": "pub fn run_architecture_check() -> Result<(), DevError>"
        },
        {
          "name": "run_dependency_graph",
          "docs": "Prints dependency DAG for specified crate or workspace.",
          "signature": "pub fn run_dependency_graph(crate_name: Option<&str>) -> Result<(), DevError>"
        },
        {
          "name": "run_workspace_summary",
          "docs": "Computes total crates, internal edges, and external package counts.",
          "signature": "pub fn run_workspace_summary() -> WorkspaceSummary"
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 0,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-dev = \"0.1.0\"",
      "exampleCode": "use aequora_dev::*;"
    },
    {
      "name": "aequora-devtools",
      "version": "0.1.0",
      "layerId": "layer-7",
      "layerName": "Layer 7: applications",
      "description": "Deterministic and production-guarded project scaffolding for Aequora",
      "docHeader": "Deterministic development scaffolding and production safety guards. This crate only builds plans. The CLI composition layer owns filesystem writes and must present collisions and planned changes before applying them.",
      "dependencies": [
        "test-failpoints"
      ],
      "traits": [],
      "structs": [
        {
          "name": "PlannedFile",
          "docs": ""
        },
        {
          "name": "ScaffoldPlan",
          "docs": "",
          "methods": [
            "pub fn can_apply_without_overwrite(&self) -> bool"
          ]
        }
      ],
      "enums": [
        {
          "name": "DevelopmentAction",
          "docs": "",
          "variants": [
            "Reset",
            "Seed",
            "FaultInjection",
            "Fixture",
            "Benchmark"
          ]
        },
        {
          "name": "DevelopmentGuardError",
          "docs": "",
          "variants": [
            "ProductionTarget",
            "FailpointsNotBuilt"
          ]
        },
        {
          "name": "EnvironmentClass",
          "docs": "",
          "variants": [
            "Development",
            "Test",
            "Staging",
            "Production"
          ]
        },
        {
          "name": "FileOwnership",
          "docs": "",
          "variants": [
            "Generated",
            "DeveloperOwned"
          ]
        },
        {
          "name": "Template",
          "docs": "",
          "methods": [
            "pub const VERSION: u16 = 1"
          ],
          "variants": [
            "RustClient",
            "RustServer",
            "DioxusClient",
            "AxumServer",
            "PostgresAuthority",
            "StoolapLocal",
            "FullLocalFirst"
          ]
        }
      ],
      "functions": [
        {
          "name": "authorize_development_action",
          "docs": "Verifies explicit environment markers and build capabilities before a development action."
        },
        {
          "name": "plan_scaffold",
          "docs": "Creates a deterministic scaffold plan without touching the filesystem."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 5,
      "totalFunctions": 2,
      "totalTypes": 0,
      "cargoToml": "aequora-devtools = \"0.1.0\"",
      "exampleCode": "use aequora_devtools::*;"
    },
    {
      "name": "aequora-diagnostics",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Official Aequora component: aequora-diagnostics",
      "docHeader": "Runtime-, transport-, database-, and provider-neutral incident diagnostics. This crate models bounded evidence collection and sandboxed reproduction. It never treats diagnostic artifacts as authoritative business state and deliberately contains no filesystem, archive, networking, database, cryptographic-key, or production side-effect implementation.",
      "dependencies": [
        "aequora-registry-generated",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "BundleEncryptor",
          "docs": "",
          "methods": [
            "fn encrypt( &self, recipient_key_id: &str, plaintext: &[u8], ) -> Result<Vec<u8>, DiagnosticError>"
          ]
        },
        {
          "name": "BundleSignatureVerifier",
          "docs": "",
          "methods": [
            "fn verify_signature( &self, key_id: &str, digest: &[u8; 32], signature: &[u8], ) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "BundleSigner",
          "docs": "",
          "methods": [
            "fn sign( &self, key_id: &str, digest: &[u8; 32], ) -> Result<Vec<u8>, DiagnosticError>"
          ]
        },
        {
          "name": "DiagnosticProvider",
          "docs": "",
          "methods": [
            "fn diagnostics<'life0, 'life1, 'async_trait>( &'life0 self, request: &'life1 DiagnosticRequest, section: DiagnosticSectionId, ) -> Pin<Box<dyn Future<Output = Result<DiagnosticSection, DiagnosticError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "DiagnosticSanitizer",
          "docs": "",
          "methods": [
            "fn sanitize( &self, section: DiagnosticSection, policy: &DiagnosticPolicy, ) -> Result<DiagnosticSection, DiagnosticError>"
          ]
        },
        {
          "name": "FailureTraceMinimizer",
          "docs": "",
          "methods": [
            "fn still_reproduces( &mut self, faults: &[FaultAction], ) -> Result<bool, DiagnosticError>"
          ]
        },
        {
          "name": "ForensicQueryProvider",
          "docs": "",
          "methods": [
            "fn query<'life0, 'life1, 'async_trait>( &'life0 self, tenant_id: TenantId, selector: &'life1 DiagnosticSelector, max_records: u32, ) -> Pin<Box<dyn Future<Output = Result<ForensicView, DiagnosticError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "IncidentRegistry",
          "docs": "",
          "methods": [
            "fn put_incident(&self, incident: IncidentRecord) -> Result<(), DiagnosticError>",
            "fn put_bundle( &self, bundle: IncidentBundleRecord, ) -> Result<(), DiagnosticError>",
            "fn incident( &self, id: IncidentId, ) -> Result<Option<IncidentRecord>, DiagnosticError>",
            "fn bundle( &self, id: IncidentBundleId, ) -> Result<Option<IncidentBundleRecord>, DiagnosticError>"
          ]
        },
        {
          "name": "ReplaySandbox",
          "docs": "",
          "methods": [
            "fn replay( &mut self, manifest: &ReplayManifest, ) -> Result<ReplayOutcome, DiagnosticError>",
            "fn is_production_attached(&self) -> bool"
          ]
        }
      ],
      "structs": [
        {
          "name": "ArchiveObservation",
          "docs": "",
          "methods": [
            "pub fn validate(self, policy: &DiagnosticPolicy) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "AuthorityForensicView",
          "docs": ""
        },
        {
          "name": "BuildIdentity",
          "docs": ""
        },
        {
          "name": "BundleBoundary",
          "docs": ""
        },
        {
          "name": "BundlePlan",
          "docs": "",
          "methods": [
            "pub fn new( request: DiagnosticRequest, estimated_bytes: u64, sensitivity: BTreeSet<DataClassification>, production: bool, ) -> Result<Self, DiagnosticError>",
            "pub fn verify_binding(&self) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "BundleVerification",
          "docs": ""
        },
        {
          "name": "ClassifiedValue",
          "docs": ""
        },
        {
          "name": "DefaultDiagnosticSanitizer",
          "docs": ""
        },
        {
          "name": "DeviceForensicView",
          "docs": ""
        },
        {
          "name": "DiagnosticEvent",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), DiagnosticError>",
            "pub fn estimated_bytes(&self) -> usize"
          ]
        },
        {
          "name": "DiagnosticEventId",
          "docs": "Stable UUIDv7 identity of one diagnostic event.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "DiagnosticPolicy",
          "docs": "",
          "methods": [
            "pub const fn support_minimal() -> Self",
            "pub const fn support_standard() -> Self",
            "pub const fn forensic(max_bytes: u64) -> Self",
            "pub fn validate(&self, production: bool) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "DiagnosticRecord",
          "docs": ""
        },
        {
          "name": "DiagnosticRequest",
          "docs": "",
          "methods": [
            "pub fn validate(&self, production: bool) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "DiagnosticRing",
          "docs": "",
          "methods": [
            "pub fn new(limits: DiagnosticRingLimits) -> Result<Self, DiagnosticError>",
            "pub fn push(&mut self, event: DiagnosticEvent) -> Result<(), DiagnosticError>",
            "pub fn snapshot(&self) -> Vec<DiagnosticEvent>",
            "pub const fn byte_len(&self) -> usize"
          ]
        },
        {
          "name": "DiagnosticRingLimits",
          "docs": "",
          "methods": [
            "pub fn validate(self) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "DiagnosticSection",
          "docs": "",
          "methods": [
            "pub fn validate(&self, policy: &DiagnosticPolicy) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "DurableRegistryProvenance",
          "docs": "Build provenance for the canonical durable registry, safe for authenticated diagnostics."
        },
        {
          "name": "EntityForensicView",
          "docs": ""
        },
        {
          "name": "EvidenceRef",
          "docs": ""
        },
        {
          "name": "HashEntry",
          "docs": "",
          "methods": [
            "pub fn validate_path(&self) -> Result<(), DiagnosticError>",
            "pub fn from_bytes(relative_path: String, bytes: &[u8]) -> Self",
            "pub fn verify(&self, bytes: &[u8]) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "HashInventory",
          "docs": "",
          "methods": [
            "pub fn validate(&self, policy: &DiagnosticPolicy) -> Result<(), DiagnosticError>",
            "pub fn canonical_digest(&self) -> [u8; 32]"
          ]
        },
        {
          "name": "IncidentBundleId",
          "docs": "Stable UUIDv7 identity of one incident bundle.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "IncidentBundleManifest",
          "docs": "",
          "methods": [
            "pub fn validate(&self, policy: &DiagnosticPolicy) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "IncidentBundleRecord",
          "docs": ""
        },
        {
          "name": "IncidentBundleSchemaVersion",
          "docs": "",
          "methods": [
            "pub const fn new(value: u16) -> Self",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "IncidentId",
          "docs": "Stable UUIDv7 identity of one incident.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "IncidentRecord",
          "docs": ""
        },
        {
          "name": "IncidentSummary",
          "docs": ""
        },
        {
          "name": "JobForensicView",
          "docs": ""
        },
        {
          "name": "OperationExplanationInput",
          "docs": ""
        },
        {
          "name": "OperationForensicView",
          "docs": ""
        },
        {
          "name": "ProtectedBundle",
          "docs": ""
        },
        {
          "name": "ReplayManifest",
          "docs": ""
        },
        {
          "name": "ReplayOutcome",
          "docs": ""
        },
        {
          "name": "ReplayReport",
          "docs": ""
        },
        {
          "name": "RuntimeInventory",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "ScopeForensicView",
          "docs": ""
        },
        {
          "name": "SectionCompleteness",
          "docs": "",
          "methods": [
            "pub fn is_complete(&self) -> bool",
            "pub fn validate(&self) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "SimulatedSideEffectIntent",
          "docs": ""
        },
        {
          "name": "TimeRange",
          "docs": "",
          "methods": [
            "pub fn validate(self, max_window_ms: u64) -> Result<(), DiagnosticError>"
          ]
        },
        {
          "name": "TimelineEvent",
          "docs": ""
        },
        {
          "name": "TimelineRefs",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "BundleProducer",
          "docs": "",
          "variants": [
            "Client",
            "Server",
            "Combined"
          ]
        },
        {
          "name": "BundleRetentionDecision",
          "docs": "",
          "variants": [
            "RetainForLegalHold",
            "RetainUntilExpiry",
            "ExpireAndDelete"
          ]
        },
        {
          "name": "BundleState",
          "docs": "",
          "variants": [
            "Planning",
            "Collecting",
            "Sanitizing",
            "Verifying",
            "Ready",
            "ReadyWithWarnings",
            "Failed",
            "Expired"
          ]
        },
        {
          "name": "ClientReconcileState",
          "docs": "",
          "variants": [
            "Pending",
            "Reconciled"
          ]
        },
        {
          "name": "ClientSendState",
          "docs": "",
          "variants": [
            "NeverSent",
            "Sent"
          ]
        },
        {
          "name": "ClockSource",
          "docs": "",
          "variants": [
            "ClientWallClock",
            "ServerAuthorityTime",
            "MonotonicRelative"
          ]
        },
        {
          "name": "ConclusionConfidence",
          "docs": "",
          "variants": [
            "Confirmed",
            "Likely",
            "Unknown"
          ]
        },
        {
          "name": "DataClassification",
          "docs": "",
          "variants": [
            "Public",
            "Operational",
            "Personal",
            "Restricted",
            "Secret"
          ]
        },
        {
          "name": "DataInclusion",
          "docs": "",
          "methods": [
            "pub const fn is_included(self) -> bool"
          ],
          "variants": [
            "Excluded",
            "Included"
          ]
        },
        {
          "name": "DiagnosticError",
          "docs": "",
          "variants": [
            "InvalidLimits",
            "InvalidTimeRange",
            "InvalidSelectorCount",
            "InvalidSectionCount",
            "InvalidDetailKey",
            "InvalidRecordKind",
            "InvalidSchemaVersion",
            "InvalidInventory",
            "InvalidManifest",
            "InvalidCompleteness",
            "DeveloperModeInProduction",
            "EncryptionRequired",
            "SignatureRequired",
            "SignatureVerifierUnavailable",
            "PlanDigestMismatch"
          ]
        },
        {
          "name": "DiagnosticEventKind",
          "docs": "",
          "variants": [
            "SyncStarted",
            "SyncBatchSent",
            "SyncResponseReceived",
            "CursorAdvanced",
            "RetryScheduled",
            "AuthorityChanged",
            "BootstrapStarted",
            "BootstrapCheckpoint",
            "ConflictRecorded",
            "ResourceDeferred",
            "Error"
          ]
        },
        {
          "name": "DiagnosticMode",
          "docs": "",
          "variants": [
            "SupportMinimal",
            "SupportStandard",
            "Forensic",
            "Developer"
          ]
        },
        {
          "name": "DiagnosticSectionId",
          "docs": "",
          "variants": [
            "Runtime",
            "Outbox",
            "Journal",
            "Ledger",
            "Scope",
            "Authority",
            "Job",
            "Audit",
            "Integrity",
            "Crypto",
            "Compatibility",
            "Trace",
            "Logs",
            "Replay"
          ]
        },
        {
          "name": "DiagnosticSelector",
          "docs": "",
          "variants": [
            "Operation",
            "Entity",
            "Scope",
            "Device",
            "Job",
            "TimeWindow"
          ]
        },
        {
          "name": "DiagnosticValue",
          "docs": "",
          "methods": [
            "pub fn sanitized(self, class: DataClassification, allow_sensitive: bool) -> Self"
          ],
          "variants": [
            "Text",
            "Number",
            "Id",
            "Digest",
            "Redacted"
          ]
        },
        {
          "name": "EvidenceConfidence",
          "docs": "",
          "variants": [
            "Authoritative",
            "DurableLocal",
            "Derived",
            "BestEffort"
          ]
        },
        {
          "name": "FaultAction",
          "docs": "",
          "variants": [
            "DropResponse",
            "DelayResponse",
            "DuplicateRequest",
            "CrashAfterCommit",
            "ReorderMessage",
            "RestartClient"
          ]
        },
        {
          "name": "ForensicView",
          "docs": "",
          "variants": [
            "Operation",
            "Entity",
            "Scope",
            "Device",
            "Authority",
            "Job"
          ]
        },
        {
          "name": "IncidentClass",
          "docs": "",
          "variants": [
            "SyncFailure",
            "Divergence",
            "ConflictAnomaly",
            "BootstrapFailure",
            "AuthorityTransition",
            "JobFailure",
            "DataIntegrity",
            "Performance",
            "Security",
            "Governance",
            "Unknown"
          ]
        },
        {
          "name": "IncidentState",
          "docs": "",
          "variants": [
            "Open",
            "Investigating",
            "Mitigated",
            "Resolved",
            "Closed"
          ]
        },
        {
          "name": "MissingSectionReason",
          "docs": "",
          "variants": [
            "Unavailable",
            "NotAuthorized",
            "NotApplicable",
            "CollectionFailed",
            "Truncated"
          ]
        },
        {
          "name": "ProtectionRequirement",
          "docs": "",
          "methods": [
            "pub const fn is_required(self) -> bool"
          ],
          "variants": [
            "Optional",
            "Required"
          ]
        },
        {
          "name": "ReproductionLevel",
          "docs": "",
          "variants": [
            "MetadataOnly",
            "ProtocolReplay",
            "DomainReplay",
            "FullLocalSimulation"
          ]
        },
        {
          "name": "RootCauseClassification",
          "docs": "",
          "variants": [
            "TransportLossAfterCommit",
            "ClientReconcileFailure",
            "CursorExpired",
            "ProtocolIncompatible",
            "AuthorityChanged",
            "ProviderAmbiguity",
            "InsufficientEvidence"
          ]
        },
        {
          "name": "TimelineSource",
          "docs": "",
          "variants": [
            "Client",
            "Authority",
            "Journal",
            "Audit",
            "Job",
            "Adapter"
          ]
        }
      ],
      "functions": [
        {
          "name": "durable_registry_provenance",
          "docs": "Returns the immutable registry identity embedded into this binary."
        },
        {
          "name": "evaluate_bundle_retention",
          "docs": ""
        },
        {
          "name": "explain_operation",
          "docs": ""
        },
        {
          "name": "minimize_fault_script",
          "docs": ""
        },
        {
          "name": "protect_bundle",
          "docs": ""
        },
        {
          "name": "replay_in_sandbox",
          "docs": ""
        },
        {
          "name": "validate_relative_path",
          "docs": ""
        },
        {
          "name": "verify_bundle",
          "docs": ""
        }
      ],
      "types": [
        {
          "name": "DiagnosticDetails",
          "docs": ""
        }
      ],
      "totalTraits": 9,
      "totalStructs": 43,
      "totalEnums": 25,
      "totalFunctions": 8,
      "totalTypes": 1,
      "cargoToml": "aequora-diagnostics = \"0.1.0\"",
      "exampleCode": "use aequora_diagnostics::*;"
    },
    {
      "name": "aequora-dioxus",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Official Aequora component: aequora-dioxus",
      "docHeader": "Dioxus hooks over Aequora’s durable, local-first client SDK. Reactive values in this crate are views and bounded wake-up hints. Durable application state, outbox intent, operation status, conflicts, scopes, and bootstrap truth remain owned by the configured aequora_client::AequoraClient and its local store.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-client",
        "aequora-operation",
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "AequoraHandle",
          "docs": "Cheap cloneable Dioxus-facing reference to one Aequora client and local store.",
          "methods": [
            "pub fn new(client: AequoraClient, namespace: QueryNamespace) -> Self",
            "pub fn client(&self) -> AequoraClient",
            "pub fn namespace(&self) -> &QueryNamespace",
            "pub fn invalidate(&self, invalidation: Invalidation)",
            "pub fn invalidations(&self) -> InvalidationReceiver",
            "pub async fn refresh_status(&self) -> Result<SyncStatus, AequoraError>",
            "pub fn notify_platform(&self, event: PlatformEvent)"
          ]
        },
        {
          "name": "InvalidationReceiver",
          "docs": "Latest-value invalidation receiver. If intermediate notices are coalesced, it conservatively refreshes the query rather than risking a stale cache decision.",
          "methods": [
            "pub async fn changed(&mut self, key: &QueryKey) -> bool"
          ]
        },
        {
          "name": "QueryError",
          "docs": "Error returned by an application-owned local query.",
          "methods": [
            "pub const fn kind(&self) -> UiErrorKind",
            "pub fn code(&self) -> &str"
          ]
        },
        {
          "name": "QueryNamespace",
          "docs": "Unique identity of one active local-store/query-cache boundary.",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "UiError",
          "docs": "Redacted presentation error suitable for localization by stable code and category.",
          "methods": [
            "pub const fn kind(&self) -> UiErrorKind",
            "pub fn code(&self) -> &str"
          ]
        }
      ],
      "enums": [
        {
          "name": "Connectivity",
          "docs": "Advisory connectivity as observed by the platform bridge.",
          "variants": [
            "Unknown",
            "Online",
            "Offline"
          ]
        },
        {
          "name": "Invalidation",
          "docs": "Bounded advisory reason for rereading durable local state.",
          "variants": [
            "All",
            "Key",
            "Scope",
            "Conflicts",
            "Diagnostics"
          ]
        },
        {
          "name": "LifecycleState",
          "docs": "Advisory application lifecycle state.",
          "variants": [
            "Foreground",
            "Background",
            "Suspended"
          ]
        },
        {
          "name": "PlatformEvent",
          "docs": "Thin platform notification forwarded to the client-facing integration boundary.",
          "variants": [
            "Foreground",
            "Background",
            "Resume",
            "Suspend",
            "Connectivity"
          ]
        },
        {
          "name": "UiErrorKind",
          "docs": "Stable UI-facing error category. Raw database and transport errors are not retained.",
          "variants": [
            "Storage",
            "Validation",
            "Authentication",
            "Permission",
            "Network",
            "Overload",
            "Conflict",
            "UpgradeRequired",
            "RebootstrapRequired",
            "Closed",
            "Internal"
          ]
        }
      ],
      "functions": [
        {
          "name": "provide_aequora",
          "docs": "Provides one shared client handle at the current Dioxus application/store boundary."
        },
        {
          "name": "provide_aequora_with_namespace",
          "docs": "Provides one shared client using an explicit stable store/account cache namespace."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 5,
      "totalEnums": 5,
      "totalFunctions": 2,
      "totalTypes": 0,
      "cargoToml": "aequora-dioxus = \"0.1.0\"",
      "exampleCode": "use aequora_dioxus::*;"
    },
    {
      "name": "aequora-executor",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Official Aequora component: aequora-executor",
      "docHeader": "Application-owned authorization and domain execution boundary.",
      "dependencies": [
        "aequora-protocol",
        "aequora-security",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "DomainOperation",
          "docs": "Strongly typed domain command registered with OperationRegistry."
        },
        {
          "name": "OperationExecutor",
          "docs": "Application operation registry/dispatcher.",
          "methods": [
            "fn authorize_scope<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, auth: &'life1 AuthContext, session: &'life2 SessionMetadata, ) -> Pin<Box<dyn Future<Output = Result<(), ExecutionError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn authorize<'a, 'life0, 'life1, 'async_trait>( &'life0 self, auth: &'life1 AuthContext, operation: AuthenticatedOperation<'a>, ) -> Pin<Box<dyn Future<Output = Result<AuthorizedOperation<'a>, ExecutionError>> + Send + 'async_trait>>where Self: 'async_trait, 'a: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn execute<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, auth: &'life1 AuthContext, operation: ExecutableOperation<'life2>, current: Option<&'life3 CurrentEntity>, ) -> Pin<Box<dyn Future<Output = Result<AuthoritativeMutation, ExecutionError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,"
          ]
        },
        {
          "name": "OperationHandler",
          "docs": "Authorization and execution logic for one typed domain command.",
          "methods": [
            "fn authorize<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, auth: &'life1 AuthContext, operation: &'life2 O, envelope: &'life3 OperationEnvelope, ) -> Pin<Box<dyn Future<Output = Result<(), ExecutionError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,",
            "fn execute<'life0, 'life1, 'life2, 'life3, 'life4, 'async_trait>( &'life0 self, auth: &'life1 AuthContext, operation: &'life2 O, envelope: &'life3 OperationEnvelope, current: Option<&'life4 CurrentEntity>, ) -> Pin<Box<dyn Future<Output = Result<AuthoritativeMutation, ExecutionError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait, 'life4: 'async_trait,"
          ]
        },
        {
          "name": "PayloadMigrator",
          "docs": "Pure adapter that upgrades one supported historical payload directly to the handler’s current schema. Database migrations remain separate.",
          "methods": [
            "fn migrate( &self, from: SchemaVersion, payload: &[u8], ) -> Result<Vec<u8>, ExecutionError>"
          ]
        },
        {
          "name": "ScopeAuthorizer",
          "docs": "Application authorization for a requested partial synchronization scope.",
          "methods": [
            "fn authorize_scope<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, auth: &'life1 AuthContext, session: &'life2 SessionMetadata, ) -> Pin<Box<dyn Future<Output = Result<(), ExecutionError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "AuthContext",
          "docs": "Server-derived authenticated identity. Client claims must match it.",
          "methods": [
            "pub fn from_validated_security( context: &ValidatedAuthContext, ) -> Result<Self, SecurityError>"
          ]
        },
        {
          "name": "AuthenticatedOperation",
          "docs": "Operation whose identity claims match the authenticated connection.",
          "methods": [
            "pub const fn envelope(self) -> &'a OperationEnvelope",
            "pub fn provenance(self, auth: &AuthContext) -> TrustedProvenance",
            "pub const fn authorize(self) -> AuthorizedOperation<'a>"
          ]
        },
        {
          "name": "AuthoritativeMutation",
          "docs": "Mutation produced only after application authorization and validation."
        },
        {
          "name": "AuthorizedOperation",
          "docs": "Authenticated operation approved by application authorization policy.",
          "methods": [
            "pub const fn envelope(self) -> &'a OperationEnvelope",
            "pub const fn validate(self) -> ValidatedOperation<'a>"
          ]
        },
        {
          "name": "CurrentEntity",
          "docs": "Current authoritative snapshot passed into an application handler."
        },
        {
          "name": "DependencyPlan",
          "docs": "Deterministic topological execution plan.",
          "methods": [
            "pub fn ordered_indices(&self) -> &[usize]",
            "pub fn groups(&self) -> &[Vec<usize>]"
          ]
        },
        {
          "name": "DerivedEventProvenance",
          "docs": "Identity and inherited lineage for a server-derived authoritative event.",
          "methods": [
            "pub const fn derive(self, event_id: EventId) -> Self"
          ]
        },
        {
          "name": "ExecutableOperation",
          "docs": "Fully planned operation accepted by OperationExecutor::execute.",
          "methods": [
            "pub const fn envelope(self) -> &'a OperationEnvelope"
          ]
        },
        {
          "name": "ExecutionError",
          "docs": "Typed application rejection."
        },
        {
          "name": "IncomingOperation",
          "docs": "Untrusted operation before authenticated identity claims are checked.",
          "methods": [
            "pub const fn new(operation: &'a OperationEnvelope) -> Self",
            "pub fn authenticate( self, auth: &AuthContext, ) -> Result<AuthenticatedOperation<'a>, ExecutionError>"
          ]
        },
        {
          "name": "JobProvenance",
          "docs": "Required durable metadata for a job/outbox record derived from an authenticated operation."
        },
        {
          "name": "OperationRegistry",
          "docs": "Typed operation dispatcher with an explicit scope authorizer and schema compatibility window.",
          "methods": [
            "pub fn new<A>(scope_authorizer: A) -> Selfwhere A: ScopeAuthorizer + 'static,",
            "pub fn register<O, H>( &mut self, handler: H, ) -> Result<&mut Self, RegistrationError>where O: DomainOperation, H: OperationHandler<O> + 'static,",
            "pub fn register_with_migration<O, H, M>( &mut self, minimum_schema: u16, handler: H, migrator: M, ) -> Result<&mut Self, RegistrationError>where O: DomainOperation, H: OperationHandler<O> + 'static, M: PayloadMigrator + 'static,"
          ]
        },
        {
          "name": "TrustedProvenance",
          "docs": "Server-trusted provenance created only from an authenticated operation and connection context.",
          "methods": [
            "pub const fn actor_id(self) -> ActorId",
            "pub const fn tenant_id(self) -> TenantId",
            "pub const fn device_id(self) -> DeviceId",
            "pub const fn operation_id(self) -> OperationId",
            "pub const fn operation_lineage(self) -> LineageContext",
            "pub const fn primary_event(self, event_id: EventId) -> DerivedEventProvenance",
            "pub const fn job(self, job_id: JobId, caused_by: LineageRef) -> JobProvenance"
          ]
        },
        {
          "name": "ValidatedOperation",
          "docs": "Authorized operation whose authoritative preconditions were validated.",
          "methods": [
            "pub const fn executable(self) -> ExecutableOperation<'a>"
          ]
        }
      ],
      "enums": [
        {
          "name": "DependencyError",
          "docs": "Invalid intra-batch operation dependency graph.",
          "variants": [
            "Duplicate",
            "Cycle"
          ]
        },
        {
          "name": "RegistrationError",
          "docs": "Invalid typed registration configuration.",
          "variants": [
            "Duplicate",
            "SchemaWindow"
          ]
        }
      ],
      "functions": [
        {
          "name": "plan_dependencies",
          "docs": "Builds a stable O(V + E) dependency plan for operations contained in one batch. Dependencies outside the batch remain server-ledger prerequisites and are not graph edges."
        }
      ],
      "types": [],
      "totalTraits": 5,
      "totalStructs": 14,
      "totalEnums": 2,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-executor = \"0.1.0\"",
      "exampleCode": "use aequora_executor::*;"
    },
    {
      "name": "aequora-feature-flags",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Deterministic, semantics-preserving runtime feature rollout for Aequora",
      "docHeader": "Deterministic runtime feature rollout separated from Cargo features and business entitlement.",
      "dependencies": [],
      "traits": [
        {
          "name": "FeatureEvaluator",
          "docs": "Stable feature evaluation boundary.",
          "methods": [
            "fn evaluate( &self, feature: &FeatureId, context: &FeatureContext, ) -> FeatureDecision"
          ]
        }
      ],
      "structs": [
        {
          "name": "CapabilityId",
          "docs": "negotiated capability identifier",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "EntitlementId",
          "docs": "authoritative entitlement identifier",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "FeatureCache",
          "docs": "Offline cache metadata. Expired or mismatched caches must fail to disabled decisions.",
          "methods": [
            "pub fn valid_policy( &self, expected_generation: u64, now_unix_ms: u64, ) -> Option<&FeaturePolicy>"
          ]
        },
        {
          "name": "FeatureContext",
          "docs": "Evaluation inputs. Entitlements are supplied from authoritative business state."
        },
        {
          "name": "FeatureDecision",
          "docs": "Complete feature decision."
        },
        {
          "name": "FeatureDefinition",
          "docs": "Versioned feature declaration. It contains no business entitlement grants.",
          "methods": [
            "pub fn validate(&self) -> Result<(), FeatureError>"
          ]
        },
        {
          "name": "FeatureId",
          "docs": "stable feature identifier",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "FeaturePolicy",
          "docs": "Immutable map-backed evaluator suitable for one feature-policy generation."
        },
        {
          "name": "Percentage",
          "docs": "Valid percentage in the inclusive range 0..=100.",
          "methods": [
            "pub fn new(value: u8) -> Result<Self, FeatureError>",
            "pub const fn get(self) -> u8"
          ]
        },
        {
          "name": "TenantKey",
          "docs": "tenant rollout key",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        }
      ],
      "enums": [
        {
          "name": "DecisionReason",
          "docs": "Reason for a safe enable/disable decision.",
          "variants": [
            "Enabled",
            "StageDisabled",
            "MissingTenant",
            "MissingCapability",
            "MissingEntitlement",
            "InvalidDefinition"
          ]
        },
        {
          "name": "FeatureError",
          "docs": "Feature definition or policy error.",
          "variants": [
            "InvalidIdentifier",
            "InvalidPercentage",
            "InvalidGeneration",
            "SecurityPolicyIsNotAFlag",
            "SemanticMigrationRequired",
            "DifferentialEvidenceRequired",
            "DuplicateFeature"
          ]
        },
        {
          "name": "FeatureSafety",
          "docs": "Safety review class for a runtime feature.",
          "variants": [
            "PresentationOnly",
            "Optimization",
            "CompatibleBehavior",
            "SemanticMigrationRequired",
            "SecurityCritical"
          ]
        },
        {
          "name": "RolloutStage",
          "docs": "Governed rollout stage.",
          "variants": [
            "Off",
            "Internal",
            "Canary",
            "Percentage",
            "TenantAllowlist",
            "On"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 10,
      "totalEnums": 4,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-feature-flags = \"0.1.0\"",
      "exampleCode": "use aequora_feature_flags::*;"
    },
    {
      "name": "aequora-feed",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Database-neutral multi-consumer authoritative change-feed contracts for Aequora",
      "docHeader": "Database-, runtime-, broker-, and projection-neutral multi-consumer change feeds. The authoritative journal remains the only source of truth. This crate gives each downstream consumer an independent epoch-bound cursor, bounded filtering and batching, fenced work claims, explicit ordering/retention/failure policies, and fail-closed checkpoint/reset/rebuild rules.",
      "dependencies": [
        "aequora-metadata",
        "aequora-protocol",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "BrokerAdapter",
          "docs": "",
          "methods": [
            "fn publish<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, manifest: &'life1 FeedBatchManifest, events: &'life2 [IntegrationEvent], ) -> Pin<Box<dyn Future<Output = Result<BrokerReceipt, FeedError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        },
        {
          "name": "ChangeFeedSource",
          "docs": "",
          "methods": [
            "fn scan<'life0, 'life1, 'async_trait>( &'life0 self, registration: &'life1 ConsumerRegistration, cursor: ConsumerCursor, limits: BatchLimits, ) -> Pin<Box<dyn Future<Output = Result<FeedBatch, FeedError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "ConsumerProjector",
          "docs": "",
          "methods": [
            "fn project( &self, event: &ChangeFeedEvent, ) -> Result<Option<Self::Output>, ProjectionError>"
          ]
        },
        {
          "name": "ConsumerStore",
          "docs": "",
          "methods": [
            "fn registration<'life0, 'async_trait>( &'life0 self, consumer: ConsumerId, ) -> Pin<Box<dyn Future<Output = Result<Option<ConsumerRegistration>, FeedError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn cursor<'life0, 'async_trait>( &'life0 self, consumer: ConsumerId, ) -> Pin<Box<dyn Future<Output = Result<Option<ConsumerCursor>, FeedError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn claim<'life0, 'async_trait>( &'life0 self, consumer: ConsumerId, worker: ConsumerWorkerId, now_unix_ms: u64, lease_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<ConsumerLease, FeedError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn checkpoint<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, request: AckRequest, batch: &'life1 FeedBatch, lease: &'life2 ConsumerLease, now_unix_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<ConsumerCursor, FeedError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn quarantine<'life0, 'async_trait>( &'life0 self, record: ConsumerQuarantineRecord, fencing_token: ConsumerFencingToken, ) -> Pin<Box<dyn Future<Output = Result<(), FeedError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "AckRequest",
          "docs": "",
          "methods": [
            "pub fn validate( &self, batch: &FeedBatch, lease: &ConsumerLease, now_unix_ms: u64, ) -> Result<ConsumerCursor, FeedError>"
          ]
        },
        {
          "name": "BatchLimits",
          "docs": "",
          "methods": [
            "pub fn validate(self) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "BrokerReceipt",
          "docs": "",
          "methods": [
            "pub fn validate(&self, events: &[IntegrationEvent]) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ChangeFeedEvent",
          "docs": ""
        },
        {
          "name": "ConsumerAdminView",
          "docs": ""
        },
        {
          "name": "ConsumerAuthorization",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ConsumerCapabilities",
          "docs": "",
          "methods": [
            "pub fn activate_for( &self, required: &BTreeMap<EventKind, EventSchemaVersion>, ) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ConsumerCheckpoint",
          "docs": "",
          "methods": [
            "pub fn verify_two_sided(self) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ConsumerCheckpointId",
          "docs": "Stable identity of one durable checkpoint.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ConsumerCursor",
          "docs": ""
        },
        {
          "name": "ConsumerFencingToken",
          "docs": "",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, FeedError>",
            "pub const fn get(self) -> u64",
            "pub const fn next(self) -> Option<Self>"
          ]
        },
        {
          "name": "ConsumerFilter",
          "docs": "",
          "methods": [
            "pub fn validate( &self, authorization: &ConsumerAuthorization, ) -> Result<(), FeedError>",
            "pub fn matches( &self, event: &ChangeFeedEvent, authorization: &ConsumerAuthorization, ) -> bool"
          ]
        },
        {
          "name": "ConsumerFilterVersion",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, FeedError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "ConsumerGroupId",
          "docs": "Stable identity of cooperating consumer workers.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ConsumerId",
          "docs": "Stable identity of one logical downstream consumer.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ConsumerIdempotencyLedger",
          "docs": "Bounded reference deduplication ledger; production stores persist the same EventId contract.",
          "methods": [
            "pub fn new(max_entries: usize) -> Result<Self, FeedError>",
            "pub fn observe( &mut self, event: &ChangeFeedEvent, ) -> Result<DeliveryDisposition, FeedError>"
          ]
        },
        {
          "name": "ConsumerIncidentView",
          "docs": "",
          "methods": [
            "pub fn validate(&self, maximum_quarantine_refs: usize) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ConsumerKind",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, FeedError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "ConsumerLease",
          "docs": "",
          "methods": [
            "pub fn validate( &self, consumer: ConsumerId, token: ConsumerFencingToken, ) -> Result<(), FeedError>",
            "pub fn is_active(self, now_unix_ms: u64) -> bool"
          ]
        },
        {
          "name": "ConsumerPartitionCursor",
          "docs": ""
        },
        {
          "name": "ConsumerPartitionId",
          "docs": "Stable identity of one consumer partition.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ConsumerProjectionVersion",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, FeedError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "ConsumerQuarantineRecord",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ConsumerRebuildPlan",
          "docs": "",
          "methods": [
            "pub fn activate( &self, built_through: Sequence, actual_digest: Option<[u8; 32]>, ) -> Result<ConsumerCursor, FeedError>"
          ]
        },
        {
          "name": "ConsumerRegistration",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ConsumerRegistry",
          "docs": "",
          "methods": [
            "pub fn new() -> Self",
            "pub fn register( &mut self, registration: ConsumerRegistration, ) -> Result<(), FeedError>",
            "pub fn transition( &mut self, id: ConsumerId, status: ConsumerStatus, ) -> Result<(), FeedError>",
            "pub fn retire( &mut self, id: ConsumerId, ) -> Result<ConsumerRegistration, FeedError>",
            "pub fn get(&self, id: ConsumerId) -> Option<&ConsumerRegistration>"
          ]
        },
        {
          "name": "ConsumerResetPlan",
          "docs": "",
          "methods": [
            "pub fn validate( &self, authorization: &ConsumerAuthorization, now_unix_ms: u64, ) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ConsumerResetPlanId",
          "docs": "Audited identity of one reviewed reset plan.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ConsumerRuleVersion",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, FeedError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "ConsumerStorageSurface",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "ConsumerWorkerId",
          "docs": "Operational identity of one consumer worker.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "DurableEventReceipt",
          "docs": ""
        },
        {
          "name": "EventKind",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, FeedError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "EventSchemaVersion",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, FeedError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "FeedArchiveSegment",
          "docs": "",
          "methods": [
            "pub fn digest(events: &[ChangeFeedEvent]) -> [u8; 32]",
            "pub fn verify(&self, events: &[ChangeFeedEvent]) -> Result<(), FeedError>"
          ]
        },
        {
          "name": "FeedArchiveSegmentId",
          "docs": "Stable identity of one verified archive segment.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "FeedBatch",
          "docs": "",
          "methods": [
            "pub fn through(&self) -> Sequence"
          ]
        },
        {
          "name": "FeedBatchManifest",
          "docs": "",
          "methods": [
            "pub fn from_batch(batch: &FeedBatch) -> Self"
          ]
        },
        {
          "name": "FeedInvariant",
          "docs": ""
        },
        {
          "name": "FeedLag",
          "docs": ""
        },
        {
          "name": "IntegrationEvent",
          "docs": "",
          "methods": [
            "pub fn validate( &self, registration: &ConsumerRegistration, ) -> Result<(), FeedError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "ConsumerBootstrapMode",
          "docs": "",
          "variants": [
            "FromBeginning",
            "SnapshotAndTail",
            "CurrentOnly"
          ]
        },
        {
          "name": "ConsumerEpochRecoveryPolicy",
          "docs": "",
          "variants": [
            "ContinueIfMapped",
            "Rebuild",
            "ReplayFromRecoveryBoundary",
            "Manual"
          ]
        },
        {
          "name": "ConsumerFailurePolicy",
          "docs": "",
          "variants": [
            "Stop",
            "Retry",
            "Quarantine",
            "SkipWithAudit"
          ]
        },
        {
          "name": "ConsumerOrderingPolicy",
          "docs": "",
          "variants": [
            "Global",
            "PerTenant",
            "PerEntity",
            "Unordered"
          ]
        },
        {
          "name": "ConsumerReadPolicy",
          "docs": "",
          "variants": [
            "Authority",
            "ReplicaAllowed",
            "ArchivePreferred"
          ]
        },
        {
          "name": "ConsumerReplaySource",
          "docs": "",
          "variants": [
            "HotJournal",
            "Archive",
            "SnapshotPlusJournal"
          ]
        },
        {
          "name": "ConsumerResetMode",
          "docs": "",
          "variants": [
            "ReplayFrom",
            "RebuildFromSnapshot",
            "SkipToCurrent"
          ]
        },
        {
          "name": "ConsumerResult",
          "docs": "",
          "variants": [
            "Applied",
            "Ignored",
            "Retryable",
            "Quarantine"
          ]
        },
        {
          "name": "ConsumerRetentionPolicy",
          "docs": "",
          "variants": [
            "PinJournal",
            "RebuildIfBehind",
            "BestEffort"
          ]
        },
        {
          "name": "ConsumerStatus",
          "docs": "",
          "methods": [
            "pub fn transition(self, next: Self) -> Result<Self, FeedError>"
          ],
          "variants": [
            "Registered",
            "Bootstrapping",
            "Active",
            "Paused",
            "Draining",
            "Lagging",
            "Failed",
            "Rebuilding",
            "Disabled"
          ]
        },
        {
          "name": "DeliveryDisposition",
          "docs": "",
          "variants": [
            "FirstDelivery",
            "Duplicate"
          ]
        },
        {
          "name": "DeliveryMode",
          "docs": "",
          "variants": [
            "OrderedPull",
            "InternalDirect",
            "BrokerPublication"
          ]
        },
        {
          "name": "EpochRecoveryDecision",
          "docs": "",
          "variants": [
            "ContinueMapped",
            "ReplayFromBoundary",
            "Rebuild",
            "ManualRecovery"
          ]
        },
        {
          "name": "FailureAction",
          "docs": "",
          "variants": [
            "Stop",
            "Retry",
            "Quarantine",
            "SkipWithAudit"
          ]
        },
        {
          "name": "FeedError",
          "docs": "",
          "variants": [
            "ZeroIdentity",
            "InvalidRegistration",
            "TenantDenied",
            "VisibilityDenied",
            "LimitExceeded",
            "ConsumerIdentityReused",
            "UnknownConsumer",
            "InvalidStatusTransition",
            "ConsumerNotDisabled",
            "CursorConsumerMismatch",
            "WrongEpochOrOrder",
            "ArithmeticOverflow",
            "CheckpointConflict",
            "EffectNotDurable",
            "StaleWorker"
          ]
        },
        {
          "name": "FeedVisibility",
          "docs": "",
          "variants": [
            "InternalOnly",
            "TenantIntegration",
            "PublicIntegration"
          ]
        },
        {
          "name": "ProjectionError",
          "docs": "",
          "variants": [
            "UnsupportedRequiredEvent",
            "Rejected"
          ]
        },
        {
          "name": "QuarantineState",
          "docs": "",
          "variants": [
            "Pending",
            "RetryApproved",
            "IgnoredWithAudit",
            "ResolvedByRebuild"
          ]
        },
        {
          "name": "Rebuildability",
          "docs": "",
          "variants": [
            "CanRebuild",
            "CannotRebuild"
          ]
        },
        {
          "name": "RetentionDecision",
          "docs": "",
          "variants": [
            "Continue",
            "PinFloor",
            "Rebuild",
            "SkipTo",
            "ManualRecovery"
          ]
        },
        {
          "name": "TenantSelector",
          "docs": "",
          "variants": [
            "Explicit",
            "AllAuthorized"
          ]
        }
      ],
      "functions": [
        {
          "name": "calculate_lag",
          "docs": ""
        },
        {
          "name": "evaluate_retention",
          "docs": ""
        },
        {
          "name": "failure_action",
          "docs": ""
        },
        {
          "name": "partition_for",
          "docs": ""
        },
        {
          "name": "recover_epoch",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 41,
      "totalEnums": 21,
      "totalFunctions": 5,
      "totalTypes": 0,
      "cargoToml": "aequora-feed = \"0.1.0\"",
      "exampleCode": "use aequora_feed::*;"
    },
    {
      "name": "aequora-governance",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Database-neutral retention, legal hold, erasure, lifecycle, and purge contracts for Aequora",
      "docHeader": "Database-neutral data lifecycle, retention, legal-hold, erasure, and purge contracts. This crate plans and verifies destructive transitions. It never directly deletes application data, chooses jurisdiction-specific durations, owns encryption keys, or claims that an offline uncontrolled device was physically erased.",
      "dependencies": [
        "aequora-types",
        "proptest"
      ],
      "traits": [
        {
          "name": "DataSubjectResolver",
          "docs": "",
          "methods": [
            "fn resolve( &self, tenant: TenantId, subject: &DataSubjectRef, ) -> Result<DataSubjectGraph, GovernanceError>"
          ]
        },
        {
          "name": "GovernanceStore",
          "docs": "",
          "methods": [
            "fn surface(&self) -> StorageSurfaceId",
            "fn plan(&self, plan: &PurgePlan) -> Result<[u8; 32], GovernanceError>",
            "fn execute(&mut self, plan: &PurgePlan) -> Result<(), GovernanceError>",
            "fn verify(&self, plan: &PurgePlan) -> Result<StoreVerification, GovernanceError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "DataSubjectGraph",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), GovernanceError>"
          ]
        },
        {
          "name": "DeviceWatermark",
          "docs": ""
        },
        {
          "name": "DurationPolicy",
          "docs": "",
          "methods": [
            "pub const fn new(millis: u64) -> Result<Self, GovernanceError>"
          ]
        },
        {
          "name": "ErasureAction",
          "docs": ""
        },
        {
          "name": "ErasureLedgerEntry",
          "docs": ""
        },
        {
          "name": "ErasurePlan",
          "docs": "",
          "methods": [
            "pub fn build( request_id: ErasureRequestId, tenant_id: TenantId, subject: DataSubjectRef, policy_version: RetentionPolicyVersion, correlation_id: CorrelationId, actions: Vec<ErasureAction>, blockers: Vec<ErasureBlocker>, ) -> Result<Self, GovernanceError>",
            "pub fn verify(&self) -> Result<(), GovernanceError>",
            "pub fn executable(&self) -> bool"
          ]
        },
        {
          "name": "ErasureRequestId",
          "docs": "Stable subject-erasure request identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "FieldGovernancePolicy",
          "docs": ""
        },
        {
          "name": "GovernanceCapabilities",
          "docs": ""
        },
        {
          "name": "GovernancePolicyGeneration",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, GovernanceError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "GovernanceRegistry",
          "docs": "",
          "methods": [
            "pub fn register( &mut self, surface: StorageSurface, ) -> Result<(), GovernanceError>",
            "pub fn required(&self) -> BTreeSet<StorageSurfaceId>",
            "pub fn verify_coverage( &self, copies: &[GovernedCopyRef], ) -> Result<(), GovernanceError>"
          ]
        },
        {
          "name": "GovernedCopyRef",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), GovernanceError>"
          ]
        },
        {
          "name": "JournalFloor",
          "docs": "",
          "methods": [
            "pub const fn cursor_valid(self, cursor: Sequence, generation: u64) -> bool",
            "pub const fn verify(self) -> Result<(), GovernanceError>"
          ]
        },
        {
          "name": "LegalHold",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), GovernanceError>",
            "pub const fn blocks_purge(&self) -> bool"
          ]
        },
        {
          "name": "LegalHoldId",
          "docs": "Stable legal-hold identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "OperationLedgerPolicy",
          "docs": "",
          "methods": [
            "pub const fn verify(self) -> Result<(), GovernanceError>",
            "pub const fn retry_supported(self, created_at_unix_ms: u64) -> bool"
          ]
        },
        {
          "name": "PurgeAck",
          "docs": ""
        },
        {
          "name": "PurgeDirective",
          "docs": ""
        },
        {
          "name": "PurgeDirectiveId",
          "docs": "Stable server-issued client purge identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "PurgeId",
          "docs": "Stable destructive plan identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "PurgePlan",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), GovernanceError>",
            "pub fn may_execute(&self) -> bool"
          ]
        },
        {
          "name": "PurgeVerificationReport",
          "docs": "",
          "methods": [
            "pub fn state( &self, required: &BTreeSet<StorageSurfaceId>, ) -> Result<GovernanceJobState, GovernanceError>"
          ]
        },
        {
          "name": "RestoreGovernanceGate",
          "docs": "",
          "methods": [
            "pub const fn may_serve(self) -> bool"
          ]
        },
        {
          "name": "RetentionClassId",
          "docs": "",
          "methods": [
            "pub const fn new(value: u16) -> Result<Self, GovernanceError>",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "RetentionPolicy",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), GovernanceError>"
          ]
        },
        {
          "name": "RetentionPolicyVersion",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, GovernanceError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "StorageSurface",
          "docs": ""
        },
        {
          "name": "StorageSurfaceId",
          "docs": "",
          "methods": [
            "pub const fn new(value: u16) -> Result<Self, GovernanceError>",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "StoreVerification",
          "docs": ""
        },
        {
          "name": "SubjectGraphNode",
          "docs": ""
        },
        {
          "name": "TombstoneGcCandidate",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "ApprovalState",
          "docs": "",
          "variants": [
            "PendingApproval",
            "Approved",
            "Rejected"
          ]
        },
        {
          "name": "DataSubjectRef",
          "docs": "",
          "variants": [
            "Principal",
            "Entity",
            "Pseudonymous",
            "Custom"
          ]
        },
        {
          "name": "DeletionMode",
          "docs": "",
          "variants": [
            "HardDeleteWhenSafe",
            "TombstoneThenGc",
            "Pseudonymize",
            "CryptographicErase",
            "PermanentByPolicy"
          ]
        },
        {
          "name": "DeviceLifecycle",
          "docs": "",
          "variants": [
            "Active",
            "RequiresRebootstrap",
            "Retired",
            "Revoked",
            "Expired"
          ]
        },
        {
          "name": "ErasureActionKind",
          "docs": "",
          "variants": [
            "DeleteEntity",
            "PseudonymizeFields",
            "RemoveBlob",
            "RevokeScope",
            "PurgeGovernedCopy",
            "CompactAuditIdentity",
            "RotateEncryptionKey",
            "RetainMinimizedEvidence"
          ]
        },
        {
          "name": "ErasureBlocker",
          "docs": "",
          "variants": [
            "LegalHold",
            "RequiredRetention",
            "OpenDispute",
            "PendingExport",
            "ActiveMigration",
            "SharedReference"
          ]
        },
        {
          "name": "FieldErasureMode",
          "docs": "",
          "variants": [
            "Null",
            "ReplaceWithPseudonym",
            "Hash",
            "KeepRequired"
          ]
        },
        {
          "name": "GovernanceCapability",
          "docs": "",
          "variants": [
            "HardDelete",
            "TransactionalBatchDelete",
            "GenerationDrop",
            "CryptographicErase"
          ]
        },
        {
          "name": "GovernanceError",
          "docs": "",
          "variants": [
            "ZeroIdentity",
            "ZeroDuration",
            "InvalidRetentionRange",
            "PermanentHasMaximum",
            "InvalidText",
            "InvalidTimeRange",
            "InvalidHoldTransition",
            "LimitExceeded",
            "DuplicateObject",
            "EmptyAction",
            "DuplicateAction",
            "UnsupportedFormat",
            "DigestMismatch",
            "ZeroDigest",
            "UnsafeJournalFloor"
          ]
        },
        {
          "name": "GovernanceJobState",
          "docs": "",
          "variants": [
            "Requested",
            "Planned",
            "AwaitingApproval",
            "Executing",
            "Verifying",
            "Completed",
            "Blocked",
            "Failed",
            "PartiallyCompleted",
            "Canceled"
          ]
        },
        {
          "name": "GovernanceRelation",
          "docs": "",
          "variants": [
            "Owned",
            "Referenced",
            "Shared",
            "Derived",
            "AuditOnly"
          ]
        },
        {
          "name": "GovernedCopyKind",
          "docs": "",
          "variants": [
            "Snapshot",
            "Blob",
            "Export",
            "ReplayBundle",
            "ImportSource",
            "RepairBundle",
            "ColdArchive",
            "Backup"
          ]
        },
        {
          "name": "GovernedDataClass",
          "docs": "",
          "variants": [
            "AuthoritativeBusinessData",
            "JournalHistory",
            "OperationLedger",
            "AuditTrail",
            "ConflictRecord",
            "Tombstone",
            "Snapshot",
            "ReplayArtifact",
            "ImportArtifact",
            "RepairArtifact",
            "Blob",
            "ClientReplica",
            "DerivedCache",
            "Export",
            "ColdArchive"
          ]
        },
        {
          "name": "GovernedObjectRef",
          "docs": "",
          "variants": [
            "Entity",
            "Blob",
            "AuditEvent",
            "GovernedCopy",
            "Credential",
            "Scope"
          ]
        },
        {
          "name": "HoldSelector",
          "docs": "",
          "variants": [
            "Tenant",
            "Subject",
            "Entity",
            "DataClass",
            "TimeRange",
            "LegalMatter"
          ]
        },
        {
          "name": "HoldState",
          "docs": "",
          "variants": [
            "Active",
            "Released"
          ]
        },
        {
          "name": "LifecycleState",
          "docs": "",
          "variants": [
            "Active",
            "SoftDeleted",
            "Tombstoned",
            "Archived",
            "Held",
            "ErasurePending",
            "Purged"
          ]
        },
        {
          "name": "LocalPurgeState",
          "docs": "",
          "variants": [
            "Planned",
            "WaitingForSafePoint",
            "Purging",
            "RebuildingIndexes",
            "Complete",
            "Restricted"
          ]
        },
        {
          "name": "PurgeReason",
          "docs": "",
          "variants": [
            "ScopeRevoked",
            "TenantOffboarded",
            "RetentionExpired",
            "ErasureApproved",
            "CredentialRevoked"
          ]
        },
        {
          "name": "SurfaceOutcome",
          "docs": "",
          "variants": [
            "Planned",
            "Executed",
            "Verified",
            "Failed",
            "Unreachable"
          ]
        },
        {
          "name": "TenantLifecycle",
          "docs": "",
          "methods": [
            "pub const fn allows_authoritative_writes(self) -> bool",
            "pub const fn transition(self, next: Self) -> Result<Self, GovernanceError>"
          ],
          "variants": [
            "Active",
            "Suspended",
            "ReadOnly",
            "ExportPending",
            "DeletionScheduled",
            "Held",
            "Purging",
            "Purged"
          ]
        },
        {
          "name": "TombstoneGcDecision",
          "docs": "",
          "variants": [
            "Eligible",
            "RetainForClient",
            "RetainForHold",
            "RetainForIdentityGuard",
            "RebootstrapUnavailable"
          ]
        }
      ],
      "functions": [
        {
          "name": "evaluate_tombstone_gc",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 2,
      "totalStructs": 31,
      "totalEnums": 22,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-governance = \"0.1.0\"",
      "exampleCode": "use aequora_governance::*;"
    },
    {
      "name": "aequora-http",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Official Aequora component: aequora-http",
      "docHeader": "Bounded Postcard-over-HTTP client transport for the Axum integration.",
      "dependencies": [
        "aequora-codec",
        "aequora-observability",
        "aequora-protocol",
        "aequora-transport",
        "aequora-types",
        "aequora-axum",
        "aequora-executor",
        "aequora-server"
      ],
      "traits": [
        {
          "name": "RequestHeaders",
          "docs": "Per-request headers supplied by the host, typically authorization and trace context. Implementations may refresh credentials on every call.",
          "methods": [
            "fn headers(&self) -> Result<HeaderMap, TransportError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "HttpTransport",
          "docs": "Cloneable HTTP transport with bounded response accumulation.",
          "methods": [
            "pub fn new<H>( client: ClientBuilder, base_url: &Url, headers: H, config: HttpTransportConfig, ) -> Result<Self, HttpTransportConfigError>where H: RequestHeaders + 'static,",
            "pub fn with_observer(self, observer: Arc<dyn Observer>) -> Self"
          ]
        },
        {
          "name": "HttpTransportConfig",
          "docs": "HTTP response and decompression limits."
        },
        {
          "name": "NoRequestHeaders",
          "docs": "Empty headers for deployments whose client authentication is handled elsewhere."
        },
        {
          "name": "StaticRequestHeaders",
          "docs": "Cloneable immutable header set. Its debug representation intentionally omits values.",
          "methods": [
            "pub const fn new(headers: HeaderMap) -> Self"
          ]
        }
      ],
      "enums": [
        {
          "name": "HttpTransportConfigError",
          "docs": "Invalid HTTP transport construction.",
          "variants": [
            "BaseUrl",
            "Limits",
            "Client"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 4,
      "totalEnums": 1,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-http = \"0.1.0\"",
      "exampleCode": "use aequora_http::*;"
    },
    {
      "name": "aequora-inspect",
      "version": "0.1.0",
      "layerId": "layer-7",
      "layerName": "Layer 7: applications",
      "description": "Read-only and ownership-aware inspection contracts for Aequora stores",
      "docHeader": "Adapter-neutral, ownership-aware inspection policy. Physical adapters implement the actual reads. This crate decides whether a CLI should use authenticated agent IPC, direct read-only access, or a fenced offline maintenance session.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "FenceToken",
          "docs": ""
        },
        {
          "name": "InspectedField",
          "docs": "",
          "methods": [
            "pub fn render(&self, reveal_sensitive: bool, authorized: bool) -> String"
          ]
        },
        {
          "name": "InspectionRequest",
          "docs": ""
        },
        {
          "name": "StoreIdentity",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "FieldClassification",
          "docs": "",
          "variants": [
            "Public",
            "Sensitive",
            "Secret",
            "Pii",
            "Financial"
          ]
        },
        {
          "name": "InspectionError",
          "docs": "",
          "variants": [
            "ConflictingWriter",
            "FenceRequired"
          ]
        },
        {
          "name": "InspectionMode",
          "docs": "",
          "variants": [
            "ReadOnly",
            "FencedMaintenance"
          ]
        },
        {
          "name": "InspectionRoute",
          "docs": "Safe route selected before opening physical storage.",
          "variants": [
            "AuthenticatedAgentIpc",
            "DirectReadOnly",
            "DirectFenced"
          ]
        },
        {
          "name": "StoreOwnership",
          "docs": "Current durable-store ownership observed through the coordination API.",
          "variants": [
            "AgentOwned",
            "CliOwned",
            "OtherProcess",
            "Offline"
          ]
        }
      ],
      "functions": [
        {
          "name": "route",
          "docs": "Chooses an inspection route without opening or mutating the store."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 5,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-inspect = \"0.1.0\"",
      "exampleCode": "use aequora_inspect::*;"
    },
    {
      "name": "aequora-integrity",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Canonical anti-entropy, divergence detection, and repair planning for Aequora",
      "docHeader": "Database-neutral canonical integrity verification and replica repair planning. Digests cover synchronized semantic state, never database pages, row encodings, local caches, pending overlays, or the normal synchronization cursor. The server remains authoritative.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "CanonicalEntity",
          "docs": "Canonical authoritative entity input, independent of a database’s physical encoding.",
          "methods": [
            "pub fn digest(&self) -> EntityDigest"
          ]
        },
        {
          "name": "EntityDigest",
          "docs": "Canonical digest and metadata for one entity."
        },
        {
          "name": "EntityDivergence",
          "docs": "One localized mismatch, without including application payloads."
        },
        {
          "name": "HashSchemaVersion",
          "docs": "Version of the explicit canonical entity writer."
        },
        {
          "name": "IntegrityDigest",
          "docs": "BLAKE3 digest of canonical synchronized state.",
          "methods": [
            "pub const fn from_bytes(bytes: [u8; 32]) -> Self",
            "pub const fn as_bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "IntegrityGeneration",
          "docs": "Version of the complete hash algorithm, canonical writer, and partition rules."
        },
        {
          "name": "IntegrityManifest",
          "docs": "Root manifest valid for one explicit authoritative cursor boundary."
        },
        {
          "name": "IntegrityMetadata",
          "docs": "Client integrity metadata deliberately separate from its synchronization cursor."
        },
        {
          "name": "IntegrityPartitionId",
          "docs": "Deterministic hash bucket inside one tenant and synchronization scope."
        },
        {
          "name": "IntegrityRootRequest",
          "docs": "Bounded root verification request, transport-independent."
        },
        {
          "name": "IntegrityRootResponse",
          "docs": "Bounded root response that either matches or directs partition comparison."
        },
        {
          "name": "IntegritySnapshot",
          "docs": "Complete bounded digest snapshot used by adapters, verification, and certification.",
          "methods": [
            "pub fn proof( &self, partition: IntegrityPartitionId, ) -> Result<MerkleProof, IntegrityError>",
            "pub fn compare( &self, other: &Self, ) -> Result<IntegrityComparison, IntegrityError>",
            "pub fn verify_structure(&self) -> Result<(), IntegrityError>"
          ]
        },
        {
          "name": "MerkleProof",
          "docs": "Merkle proof for one deterministic partition leaf.",
          "methods": [
            "pub fn verifies(&self, expected_root: IntegrityDigest) -> bool"
          ]
        },
        {
          "name": "PartitionDigest",
          "docs": "Digest of one deterministic partition."
        },
        {
          "name": "PartitionScheme",
          "docs": "Validated deterministic partition configuration.",
          "methods": [
            "pub const MAX_BUCKETS: u32 = 4_096",
            "pub const fn new(bucket_count: u32) -> Result<Self, IntegrityError>",
            "pub const fn bucket_count(self) -> u32",
            "pub fn partition(self, entity: EntityRef) -> IntegrityPartitionId"
          ]
        },
        {
          "name": "PendingIntent",
          "docs": "Exact pending operation intent captured before authoritative-base repair."
        },
        {
          "name": "ProofStep",
          "docs": "One sibling in a deterministic Merkle authentication path."
        },
        {
          "name": "RepairApplication",
          "docs": "Result of atomically replacing local authoritative base while retaining optimistic intent."
        },
        {
          "name": "RepairPlan",
          "docs": "Explicit immutable repair plan. It can never authorize mutation of server state."
        },
        {
          "name": "RepairPolicy",
          "docs": "Policy bounds for automatic repair escalation."
        }
      ],
      "enums": [
        {
          "name": "DivergenceKind",
          "docs": "Entity-level divergence classification after partition localization.",
          "variants": [
            "MissingLocal",
            "ExtraLocal",
            "VersionMismatch",
            "SameVersionPayloadMismatch",
            "TombstoneMismatch",
            "SchemaMismatch"
          ]
        },
        {
          "name": "IntegrityComparison",
          "docs": "Root comparison outcome at one compatible generation and boundary.",
          "variants": [
            "Match",
            "Mismatch"
          ]
        },
        {
          "name": "IntegrityError",
          "docs": "Stable integrity failure.",
          "variants": [
            "InvalidPartitionCount",
            "BoundaryScopeMismatch",
            "EntityLimitExceeded",
            "DuplicateEntity",
            "UnknownPartition",
            "GenerationMismatch",
            "ScopeMismatch",
            "BoundaryMismatch",
            "PartitionLayoutMismatch",
            "MalformedSnapshot",
            "InvalidStateTransition"
          ]
        },
        {
          "name": "IntegritySupport",
          "docs": "Anti-entropy capability advertised by a database adapter.",
          "variants": [
            "Full",
            "SnapshotOnly",
            "None"
          ]
        },
        {
          "name": "RepairStrategy",
          "docs": "Replica-only repair strategy selected from localized evidence.",
          "variants": [
            "ReplaceEntities",
            "ReplacePartitions",
            "BootstrapScope",
            "Quarantine"
          ]
        },
        {
          "name": "VerificationEvent",
          "docs": "Events accepted by the verification state machine.",
          "variants": [
            "Start",
            "CaughtUp",
            "BoundaryAcquired",
            "RootMatched",
            "RootMismatched",
            "Localized",
            "PlanReady",
            "RepairCommitted",
            "Reverified",
            "Quarantine",
            "Reset"
          ]
        },
        {
          "name": "VerificationState",
          "docs": "Durable verification lifecycle, independent of normal replication state.",
          "methods": [
            "pub const fn transition( self, event: VerificationEvent, ) -> Result<Self, IntegrityError>"
          ],
          "variants": [
            "Idle",
            "CatchUp",
            "AcquireBoundary",
            "CompareRoot",
            "ComparePartitions",
            "RepairPlan",
            "Repair",
            "Reverify",
            "Verified",
            "Quarantined"
          ]
        }
      ],
      "functions": [
        {
          "name": "apply_authoritative_repair",
          "docs": "Pure reference repair transaction used by adapters and model tests."
        },
        {
          "name": "classify_divergence",
          "docs": "Compares canonical authoritative bases and returns payload-free mismatch classifications."
        },
        {
          "name": "plan_repair",
          "docs": "Builds a conservative replica repair plan from payload-free divergence evidence."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 20,
      "totalEnums": 7,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-integrity = \"0.1.0\"",
      "exampleCode": "use aequora_integrity::*;"
    },
    {
      "name": "aequora-invariants",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Normative correctness invariant registry for Aequora",
      "docHeader": "Stable, normative identifiers for Aequora’s cross-layer correctness invariants. The registry is intentionally independent of databases, transports, and runtime frameworks. Model checks, adapter suites, diagnostics, and public documentation should refer to the same identifiers instead of inventing layer-specific names for equivalent guarantees.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "InvariantEntry",
          "docs": "Cross-layer evidence expected for one normative invariant."
        },
        {
          "name": "UnknownInvariant",
          "docs": "Error returned when a trace or diagnostic names an unknown invariant."
        }
      ],
      "enums": [
        {
          "name": "InvariantId",
          "docs": "A stable identifier from the normative Part 01 invariant registry.",
          "methods": [
            "pub const ALL: [Self; 361]",
            "pub const fn as_str(self) -> &'static str",
            "pub const fn description(self) -> &'static str",
            "pub const fn entry(self) -> InvariantEntry"
          ],
          "variants": [
            "IdempotentAuthority",
            "LocalIntentAtomicity",
            "AuthoritativePublicationAtomicity",
            "CursorSafety",
            "VersionMonotonicity",
            "NoUnauthorizedCommit",
            "RetryPreservation",
            "ReconciliationIdempotency",
            "TombstoneSafety",
            "TimelineSafety",
            "UniqueEventIdentity",
            "EventCorrelation",
            "RetryLineagePreservation",
            "DerivedLineagePreservation",
            "TenantLineageSafety"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 1,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-invariants = \"0.1.0\"",
      "exampleCode": "use aequora_invariants::*;"
    },
    {
      "name": "aequora-ipc-protocol",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Versioned authenticated local IPC messages and bounded framing for Aequora desktop agents",
      "docHeader": "Transport-neutral local IPC protocol for desktop application surfaces and an Aequora agent.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "Frame",
          "docs": ""
        },
        {
          "name": "Handshake",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), IpcError>"
          ]
        },
        {
          "name": "IpcProtocolVersion",
          "docs": ""
        },
        {
          "name": "SessionToken",
          "docs": "",
          "methods": [
            "pub fn new(value: Vec<u8>) -> Result<Self, IpcError>",
            "pub fn matches(&self, expected: &Self) -> bool"
          ]
        }
      ],
      "enums": [
        {
          "name": "Command",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), IpcError>"
          ],
          "variants": [
            "OpenStore",
            "Mutate",
            "Query",
            "SyncNow",
            "GetStatus",
            "Subscribe",
            "ResolveConflict",
            "ExportDiagnostics",
            "ShutdownAgent"
          ]
        },
        {
          "name": "Event",
          "docs": "",
          "variants": [
            "SyncStatusChanged",
            "DataChanged",
            "ConflictCreated",
            "AgentStateChanged",
            "UpdateAvailable"
          ]
        },
        {
          "name": "IpcError",
          "docs": "",
          "variants": [
            "InvalidToken",
            "InvalidHandshake",
            "InvalidCommand",
            "FrameTooLarge",
            "InvalidLength",
            "Truncated",
            "UnsupportedVersion",
            "Encoding"
          ]
        },
        {
          "name": "MessageKind",
          "docs": "",
          "variants": [
            "Request",
            "Response",
            "Event"
          ]
        },
        {
          "name": "VersionNegotiation",
          "docs": "",
          "variants": [
            "Compatible",
            "AgentUpgradeRequired"
          ]
        }
      ],
      "functions": [
        {
          "name": "decode_frame",
          "docs": "Decodes exactly one bounded length-prefixed Postcard frame."
        },
        {
          "name": "encode_frame",
          "docs": "Encodes one length-prefixed Postcard frame."
        },
        {
          "name": "negotiate",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 5,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-ipc-protocol = \"0.1.0\"",
      "exampleCode": "use aequora_ipc_protocol::*;"
    },
    {
      "name": "aequora-jobs",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Database-neutral durable job, lease, retry, and recurring schedule contracts for Aequora",
      "docHeader": "Database-neutral contracts for durable background jobs. A queue notification is only a wake hint. Implementations of JobStore own the durable source of truth and must enforce compare-and-swap state transitions and fencing atomically.",
      "dependencies": [
        "aequora-scheduler",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "JobHandler",
          "docs": "",
          "methods": [
            "fn run<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, context: &'life1 JobHandlerContext, payload: &'life2 JobPayloadRef, checkpoint: Option<&'life3 JobCheckpoint>, ) -> Pin<Box<dyn Future<Output = Result<JobRunOutcome, JobError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,"
          ]
        },
        {
          "name": "JobPayloadUpcaster",
          "docs": "",
          "methods": [
            "fn kind(&self) -> JobKind",
            "fn source_version(&self) -> JobPayloadSchemaVersion",
            "fn target_version(&self) -> JobPayloadSchemaVersion",
            "fn upcast(&self, payload: &[u8]) -> Result<Vec<u8>, JobError>"
          ]
        },
        {
          "name": "JobStore",
          "docs": "",
          "methods": [
            "fn insert<'life0, 'async_trait>( &'life0 self, job: NewJob, ) -> Pin<Box<dyn Future<Output = Result<(), JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn claim_ready<'life0, 'async_trait>( &'life0 self, request: ClaimRequest, ) -> Pin<Box<dyn Future<Output = Result<Vec<ClaimedJob>, JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn renew_lease<'life0, 'async_trait>( &'life0 self, update: FencedUpdate, expires_at_unix_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<JobLease, JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn checkpoint<'life0, 'async_trait>( &'life0 self, update: FencedUpdate, checkpoint: JobCheckpoint, ) -> Pin<Box<dyn Future<Output = Result<(), JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn finish<'life0, 'async_trait>( &'life0 self, update: FencedUpdate, outcome: JobRunOutcome, ) -> Pin<Box<dyn Future<Output = Result<(), JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn request_cancel<'life0, 'async_trait>( &'life0 self, job_id: JobId, tenant_id: TenantId, ) -> Pin<Box<dyn Future<Output = Result<(), JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn admin_transition<'life0, 'async_trait>( &'life0 self, job_id: JobId, tenant_id: TenantId, action: AdminAction, reason_code: u32, ) -> Pin<Box<dyn Future<Output = Result<(), JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn status<'life0, 'async_trait>( &'life0 self, job_id: JobId, tenant_id: TenantId, ) -> Pin<Box<dyn Future<Output = Result<JobStatus, JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "ScheduleStore",
          "docs": "",
          "methods": [
            "fn put<'life0, 'async_trait>( &'life0 self, schedule: RecurringSchedule, ) -> Pin<Box<dyn Future<Output = Result<(), JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn due<'life0, 'async_trait>( &'life0 self, now_unix_ms: u64, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<RecurringSchedule>, JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn materialize_occurrence<'life0, 'async_trait>( &'life0 self, occurrence: OccurrenceId, scheduled_at_unix_ms: u64, job: NewJob, ) -> Pin<Box<dyn Future<Output = Result<bool, JobStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "ClaimRequest",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>"
          ]
        },
        {
          "name": "ClaimedJob",
          "docs": ""
        },
        {
          "name": "FencedUpdate",
          "docs": ""
        },
        {
          "name": "FencingToken",
          "docs": "",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, JobError>",
            "pub const fn get(self) -> u64",
            "pub const fn next(self) -> Option<Self>"
          ]
        },
        {
          "name": "JobAttemptRecord",
          "docs": ""
        },
        {
          "name": "JobCheckpoint",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>"
          ]
        },
        {
          "name": "JobDependency",
          "docs": ""
        },
        {
          "name": "JobDescriptor",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>"
          ]
        },
        {
          "name": "JobGovernanceMetadata",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>"
          ]
        },
        {
          "name": "JobHandlerContext",
          "docs": ""
        },
        {
          "name": "JobKind",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, JobError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "JobLease",
          "docs": "",
          "methods": [
            "pub const fn is_current_at(self, now_unix_ms: u64) -> bool"
          ]
        },
        {
          "name": "JobPayloadSchemaVersion",
          "docs": "",
          "methods": [
            "pub const fn new(value: u16) -> Result<Self, JobError>",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "JobProgress",
          "docs": ""
        },
        {
          "name": "JobRecord",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>"
          ]
        },
        {
          "name": "JobRegistry",
          "docs": "",
          "methods": [
            "pub const fn new() -> Self",
            "pub fn register(&mut self, descriptor: JobDescriptor) -> Result<(), JobError>",
            "pub fn descriptor(&self, kind: JobKind) -> Option<&JobDescriptor>",
            "pub fn supported_kinds(&self) -> BTreeSet<JobKind>"
          ]
        },
        {
          "name": "JobStatus",
          "docs": ""
        },
        {
          "name": "NewJob",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>"
          ]
        },
        {
          "name": "OccurrenceId",
          "docs": "",
          "methods": [
            "pub fn derive(schedule_id: ScheduleId, scheduled_at_unix_ms: u64) -> Self",
            "pub const fn as_bytes(&self) -> &[u8; 32]"
          ]
        },
        {
          "name": "RecurringSchedule",
          "docs": ""
        },
        {
          "name": "RetryPolicy",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>",
            "pub fn permits(&self, attempt: u32, class: ErrorClass) -> bool",
            "pub fn delay_ms(&self, attempt: u32, entropy: u64) -> Result<u64, JobError>"
          ]
        },
        {
          "name": "ScheduleId",
          "docs": "Stable identity of one recurring schedule.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ScheduleRule",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>"
          ]
        },
        {
          "name": "TenantFairnessPolicy",
          "docs": "",
          "methods": [
            "pub fn verify(self) -> Result<(), JobError>"
          ]
        },
        {
          "name": "WorkerCapability",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, JobError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "WorkerId",
          "docs": "Operational identity of one worker process.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "WorkflowId",
          "docs": "Stable identity of one durable workflow.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        }
      ],
      "enums": [
        {
          "name": "AdminAction",
          "docs": "",
          "variants": [
            "Retry",
            "Cancel",
            "Quarantine",
            "Release"
          ]
        },
        {
          "name": "ConcurrencyClass",
          "docs": "",
          "variants": [
            "DatabaseLight",
            "CpuHeavy",
            "ExternalHttp",
            "SnapshotBuild",
            "PaymentProvider",
            "EmailProvider",
            "Custom"
          ]
        },
        {
          "name": "DependencyCondition",
          "docs": "",
          "variants": [
            "Completed",
            "CompletedOrSkipped",
            "Terminal"
          ]
        },
        {
          "name": "EpochRecoveryAction",
          "docs": "",
          "variants": [
            "Continue",
            "Revalidate",
            "ReconcileExternal",
            "CancelDerived",
            "ManualReview"
          ]
        },
        {
          "name": "ErrorClass",
          "docs": "",
          "variants": [
            "InfrastructureTransient",
            "ProviderTransient",
            "RateLimited",
            "InvalidPayload",
            "AuthorizationRevoked",
            "ProviderPermanent",
            "InvariantViolation"
          ]
        },
        {
          "name": "JitterPolicy",
          "docs": "",
          "variants": [
            "None",
            "Full",
            "Equal"
          ]
        },
        {
          "name": "JobAttemptOutcome",
          "docs": "",
          "variants": [
            "Completed",
            "RetryableFailure",
            "TerminalFailure",
            "Waiting",
            "Canceled",
            "Quarantined",
            "LeaseLost"
          ]
        },
        {
          "name": "JobEpochPolicy",
          "docs": "",
          "variants": [
            "Continue",
            "Revalidate",
            "Reconcile",
            "Cancel",
            "Manual"
          ]
        },
        {
          "name": "JobError",
          "docs": "",
          "variants": [
            "ZeroIdentity",
            "PayloadTooLarge",
            "InvalidReference",
            "PayloadDigestMismatch",
            "CheckpointTooLarge",
            "InvalidProgress",
            "InvalidTimestampOrder",
            "InvalidInitialState",
            "InvalidDependency",
            "DependencyLimit",
            "DependencyCycle",
            "InvalidClaim",
            "ClaimLimit",
            "InvalidRetryPolicy",
            "JitterRequired"
          ]
        },
        {
          "name": "JobExecutionRegionPolicy",
          "docs": "",
          "variants": [
            "AuthorityOnly",
            "AnyAllowedRegion",
            "SpecificRegion"
          ]
        },
        {
          "name": "JobPayloadRef",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), JobError>",
            "pub fn digest(&self) -> [u8; 32]"
          ],
          "variants": [
            "Inline",
            "ObjectRef",
            "BlobRef",
            "ArtifactRef"
          ]
        },
        {
          "name": "JobRunOutcome",
          "docs": "",
          "variants": [
            "Completed",
            "Retryable",
            "TerminalFailure",
            "Waiting",
            "Quarantined"
          ]
        },
        {
          "name": "JobState",
          "docs": "",
          "methods": [
            "pub const fn is_terminal(self) -> bool",
            "pub fn can_transition_to(self, next: Self) -> bool"
          ],
          "variants": [
            "Pending",
            "Ready",
            "Running",
            "Waiting",
            "RetryScheduled",
            "CancelRequested",
            "Completed",
            "Failed",
            "Canceled",
            "Quarantined"
          ]
        },
        {
          "name": "JobStoreError",
          "docs": "",
          "variants": [
            "Duplicate",
            "NotFound",
            "StateConflict",
            "LeaseLost",
            "StaleFence",
            "Unavailable",
            "Invalid",
            "Adapter"
          ]
        },
        {
          "name": "MissedOccurrencePolicy",
          "docs": "",
          "variants": [
            "RunImmediately",
            "Skip",
            "Coalesce",
            "RunAll"
          ]
        },
        {
          "name": "WaitCondition",
          "docs": "",
          "variants": [
            "Until",
            "Job",
            "ExternalCallback",
            "ManualApproval"
          ]
        }
      ],
      "functions": [
        {
          "name": "epoch_recovery_action",
          "docs": ""
        },
        {
          "name": "validate_fenced_update",
          "docs": ""
        },
        {
          "name": "verify_dependency_dag",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 27,
      "totalEnums": 16,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-jobs = \"0.1.0\"",
      "exampleCode": "use aequora_jobs::*;"
    },
    {
      "name": "aequora-journal",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Official Aequora component: aequora-journal",
      "docHeader": "Cursor watermarks and conservative tombstone-retention decisions.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "CompactionInputs",
          "docs": "Inputs proving how far a synchronization journal may be compacted."
        },
        {
          "name": "CompactionPlan",
          "docs": "Conservative inclusive journal-deletion boundary."
        },
        {
          "name": "CursorWatermarks",
          "docs": "Tracks per-device scoped cursors for retention and resynchronization decisions.",
          "methods": [
            "pub fn update( &mut self, device: DeviceId, cursor: Cursor, last_seen_ms: i64, ) -> Result<(), WatermarkError>",
            "pub fn minimum_active_cursor( &self, scope: SyncScopeId, now_ms: i64, inactive_after: Duration, ) -> Option<Sequence>"
          ]
        },
        {
          "name": "TombstoneRetention",
          "docs": "Conservative tombstone garbage-collection policy."
        }
      ],
      "enums": [
        {
          "name": "WatermarkError",
          "docs": "Invalid device cursor transition.",
          "variants": [
            "Regression"
          ]
        }
      ],
      "functions": [
        {
          "name": "plan_compaction",
          "docs": "Plans compaction only when a snapshot and every active device make deletion safe."
        },
        {
          "name": "tombstone_collectable",
          "docs": "Returns whether a tombstone is old enough and observed by every active device."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 1,
      "totalFunctions": 2,
      "totalTypes": 0,
      "cargoToml": "aequora-journal = \"0.1.0\"",
      "exampleCode": "use aequora_journal::*;"
    },
    {
      "name": "aequora-legacy",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Official Aequora component: aequora-legacy",
      "docHeader": "Database-neutral compatibility primitives for incrementally adopting Aequora, including bridge commits, shadow execution, and cutover.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [
        {
          "name": "LegacyBridgeSource",
          "docs": "Pulls historical and CDC operations from legacy systems.",
          "methods": [
            "async fn next_batch(&mut self) -> Result<LegacyChangeBatch, MappingError>"
          ]
        },
        {
          "name": "LegacyBridgeSink",
          "docs": "Writes authoritative sync events back to a legacy database.",
          "methods": [
            "async fn apply_changes(&mut self, batch: &LegacyChangeBatch) -> Result<(), MappingError>"
          ]
        },
        {
          "name": "IdMapper",
          "docs": "Bi-directional mapping between legacy primary keys and Aequora UUIDs.",
          "methods": [
            "async fn map_to_aequora(&self, legacy_key: &str) -> Option<EntityId>",
            "async fn map_to_legacy(&self, entity_id: EntityId) -> Option<String>"
          ]
        }
      ],
      "structs": [
        {
          "name": "LegacyChange",
          "docs": "One granular legacy record change.",
          "methods": [
            "pub fn new(provenance: LegacyProvenance, kind: LegacyChangeKind) -> Self"
          ]
        },
        {
          "name": "LegacyChangeBatch",
          "docs": "Ordered batch of legacy mutations with resume position.",
          "methods": [
            "pub fn len(&self) -> usize"
          ]
        },
        {
          "name": "CutoverCoordinator",
          "docs": "Governs dual-write and phased traffic cutover from legacy to Aequora.",
          "methods": [
            "pub fn new(mode: CutoverPhase) -> Self",
            "pub fn advance_phase(&mut self) -> CutoverPhase"
          ]
        },
        {
          "name": "ShadowExecutionEngine",
          "docs": "Executes mutations in shadow mode without side effects to verify parity.",
          "methods": [
            "pub fn verify_parity(&self, legacy: &[u8], aequora: &[u8]) -> bool"
          ]
        }
      ],
      "enums": [
        {
          "name": "LegacyChangeKind",
          "docs": "Change operation type.",
          "variants": [
            "Insert",
            "Update",
            "Delete"
          ]
        },
        {
          "name": "CutoverPhase",
          "docs": "Current rollout phase for legacy modernization.",
          "variants": [
            "ShadowOnly",
            "DualWriteLegacyAuthoritative",
            "DualWriteAequoraAuthoritative",
            "AequoraExclusive"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 3,
      "totalStructs": 4,
      "totalEnums": 2,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-legacy = \"0.1.0\"",
      "exampleCode": "use aequora_legacy::*;"
    },
    {
      "name": "aequora-legacy-api",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Official Aequora component: aequora-legacy-api",
      "docHeader": "Edge-only translation of legacy API contracts into typed Aequora operations. Legacy JSON, XML, authentication claims, roles, and error strings do not enter domain core.",
      "dependencies": [
        "aequora-legacy",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "CanonicalOperationHandler",
          "docs": "",
          "methods": [
            "fn execute<'life0, 'async_trait>( &'life0 self, operation: Operation, ) -> Pin<Box<dyn Future<Output = Result<Self::Output, Self::Error>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "LegacyErrorMapper",
          "docs": "",
          "methods": [
            "fn to_legacy_error(&self, error: &DomainError) -> LegacyErrorResponse"
          ]
        },
        {
          "name": "LegacyIdentityMapper",
          "docs": "",
          "methods": [
            "fn map_identity( &self, principal: &LegacyPrincipal, ) -> Result<LegacyAuthContext, CompatibilityError>"
          ]
        },
        {
          "name": "LegacyRequestTranslator",
          "docs": "Translation is typed: the request and operation are application-owned DTOs, not raw payloads.",
          "methods": [
            "fn translate( &self, request: Request, auth: LegacyAuthContext, operation_id: OperationId, ) -> Result<Operation, CompatibilityError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "DerivedOperationId",
          "docs": ""
        },
        {
          "name": "LegacyAuthContext",
          "docs": ""
        },
        {
          "name": "LegacyErrorResponse",
          "docs": ""
        },
        {
          "name": "LegacyPrincipal",
          "docs": ""
        },
        {
          "name": "LegacyRequestContext",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "CompatibilityError",
          "docs": "",
          "variants": [
            "IdentityNotMapped",
            "PermissionNotMapped",
            "InvalidRequest",
            "UnsupportedState",
            "Operation"
          ]
        },
        {
          "name": "RetryGuarantee",
          "docs": "",
          "variants": [
            "StableOperationId",
            "BestEffortOnly"
          ]
        }
      ],
      "functions": [
        {
          "name": "derive_operation_id",
          "docs": ""
        },
        {
          "name": "execute_legacy_request",
          "docs": "Facade pipeline which always routes translated requests through the canonical handler."
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 5,
      "totalEnums": 2,
      "totalFunctions": 2,
      "totalTypes": 0,
      "cargoToml": "aequora-legacy-api = \"0.1.0\"",
      "exampleCode": "use aequora_legacy_api::*;"
    },
    {
      "name": "aequora-live",
      "version": "0.1.0",
      "layerId": "layer-4",
      "layerName": "Layer 4: sync-engines",
      "description": "Official Aequora component: aequora-live",
      "docHeader": "Transport-neutral, best-effort live acceleration for durable Aequora synchronization. Nothing in this crate advances a cursor or applies domain state. Live messages can only wake the normal authenticated reconciliation path. Loss, duplication, reordering, broker failure, and restart are therefore latency events rather than correctness failures.",
      "dependencies": [
        "aequora-coordination",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "HintBroker",
          "docs": "Replaceable fan-out provider, for example in-memory, PostgreSQL NOTIFY, Redis, or NATS.",
          "methods": [
            "fn publish<'life0, 'async_trait>( &'life0 self, hint: SyncHint, ) -> Pin<Box<dyn Future<Output = Result<(), LiveError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn subscribe<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<Box<dyn HintSubscription>, LiveError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "HintSubscription",
          "docs": "Cross-node ephemeral fan-out. Implementations must never be used as a durable journal.",
          "methods": [
            "fn next_hint<'life0, 'async_trait>( &'life0 mut self, ) -> Pin<Box<dyn Future<Output = Result<Option<SyncHint>, LiveError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "LiveHintStream",
          "docs": "Transport-neutral stream produced by WebSocket, SSE, platform push, IPC, or future adapters.",
          "methods": [
            "fn next_hint<'life0, 'async_trait>( &'life0 mut self, ) -> Pin<Box<dyn Future<Output = Result<Option<SyncHint>, LiveError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "LiveHintTransport",
          "docs": "Optional edge transport. Connecting must authenticate and authorize every requested scope.",
          "methods": [
            "fn connect<'life0, 'life1, 'async_trait>( &'life0 self, session: LiveSession, scopes: &'life1 [SyncScopeId], ) -> Pin<Box<dyn Future<Output = Result<Box<dyn LiveHintStream>, LiveError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "LiveScopeAuthorizer",
          "docs": "Scope authorization performed on connect and every dynamic subscription change.",
          "methods": [
            "fn authorize<'life0, 'async_trait>( &'life0 self, session: LiveSession, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = bool> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "PostCommitHintPublisher",
          "docs": "Post-commit notifier boundary. Publication failure is reported but cannot undo the commit.",
          "methods": [
            "fn publish_after_commit<'life0, 'async_trait>( &'life0 self, hint: SyncHint, ) -> Pin<Box<dyn Future<Output = Result<(), LiveError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "FanoutOutcome",
          "docs": "Aggregate node-local fan-out decision, suitable for payload-free metrics."
        },
        {
          "name": "HintTopic",
          "docs": "Coarse, tenant-isolated broker routing key. Entity identifiers are intentionally absent."
        },
        {
          "name": "HintWakeTracker",
          "docs": "Bounded coalescing state for races between live arrival and a normal exchange.",
          "methods": [
            "pub fn observe(&self, hint: SyncHint) -> HintWakeOutcome",
            "pub fn begin_exchange(&self) -> u64",
            "pub fn needs_follow_up(&self, started_at: u64) -> bool"
          ]
        },
        {
          "name": "InMemoryHintBroker",
          "docs": "Bounded in-process fan-out for single-node deployments and deterministic tests.",
          "methods": [
            "pub fn new(capacity: usize) -> Self"
          ]
        },
        {
          "name": "LatestHintQueue",
          "docs": "Latest-only per-scope queue with a hard cardinality bound.",
          "methods": [
            "pub fn new(limit: usize) -> Self",
            "pub fn push(&mut self, hint: SyncHint) -> QueueOutcome",
            "pub fn pop(&mut self) -> Option<SyncHint>",
            "pub fn len(&self) -> usize",
            "pub fn is_empty(&self) -> bool",
            "pub const fn dropped(&self) -> u64"
          ]
        },
        {
          "name": "LiveConnection",
          "docs": "One node-local authorized connection and its bounded output queue.",
          "methods": [
            "pub fn is_subscribed(&self, topic: HintTopic) -> bool",
            "pub fn next_hint(&mut self) -> Option<SyncHint>",
            "pub fn queued(&self) -> usize"
          ]
        },
        {
          "name": "LiveConnectionId",
          "docs": "Ephemeral identity of one accepted live connection.",
          "methods": [
            "pub fn new() -> Self"
          ]
        },
        {
          "name": "LiveError",
          "docs": "Payload-free live feature failure. Durable sync health is independent."
        },
        {
          "name": "LiveLeadership",
          "docs": "Exact leadership epoch that may own one shared-store live connection.",
          "methods": [
            "pub const fn is_current(self, current: FencingToken) -> bool"
          ]
        },
        {
          "name": "LiveLimits",
          "docs": "Admission limits applied independently of durable synchronization availability."
        },
        {
          "name": "LiveRouter",
          "docs": "Node-local connection routing. Cross-node delivery is supplied by HintBroker.",
          "methods": [
            "pub fn new(authorizer: Arc<A>, limits: LiveLimits) -> Self",
            "pub async fn connect( &mut self, session: LiveSession, scopes: &[SyncScopeId], ) -> Result<LiveConnectionId, LiveError>",
            "pub fn route(&mut self, hint: SyncHint) -> FanoutOutcome",
            "pub async fn subscribe_scopes( &mut self, id: LiveConnectionId, scopes: &[SyncScopeId], ) -> Result<(), LiveError>",
            "pub fn unsubscribe_scopes( &mut self, id: LiveConnectionId, scopes: &[SyncScopeId], ) -> Result<(), LiveError>",
            "pub fn revoke_scope( &mut self, tenant_id: TenantId, scope_id: SyncScopeId, ) -> usize",
            "pub fn disconnect(&mut self, id: LiveConnectionId) -> Option<LiveConnection>",
            "pub fn connection_mut( &mut self, id: LiveConnectionId, ) -> Option<&mut LiveConnection>",
            "pub fn connection_count(&self) -> usize"
          ]
        },
        {
          "name": "LiveSession",
          "docs": "Authenticated identity attached by the host before subscription authorization."
        },
        {
          "name": "PresenceDirectory",
          "docs": "Bounded ephemeral presence directory. Restart intentionally clears all records.",
          "methods": [
            "pub fn new(limit: usize) -> Self",
            "pub fn refresh( &mut self, record: PresenceRecord, now_ms: u64, ) -> Result<(), LiveError>",
            "pub fn expire(&mut self, now_ms: u64) -> usize",
            "pub fn len(&self) -> usize",
            "pub fn is_empty(&self) -> bool"
          ]
        },
        {
          "name": "PresenceRecord",
          "docs": "TTL-bound presence record using a host-supplied monotonic millisecond domain."
        },
        {
          "name": "ReconnectPolicy",
          "docs": "Bounded exponential reconnect schedule. Hosts supply jitter to avoid an RNG dependency.",
          "methods": [
            "pub const fn delay_ms(self, attempt: u32, jitter_ms: u64) -> u64"
          ]
        },
        {
          "name": "SyncHint",
          "docs": "Payload-free, transport-neutral advisory notification.",
          "methods": [
            "pub const fn v1( tenant_id: TenantId, scope_id: SyncScopeId, latest_sequence: Option<Sequence>, reason: SyncHintReason, ) -> Self"
          ]
        }
      ],
      "enums": [
        {
          "name": "HintWakeOutcome",
          "docs": "Client-side wake result. No cursor or replica state appears in this API.",
          "variants": [
            "Wake",
            "Coalesced",
            "Unauthorized",
            "ProtocolMismatch"
          ]
        },
        {
          "name": "LiveFailureKind",
          "docs": "Failure class for an optional live channel.",
          "variants": [
            "OptionalUnavailable",
            "AuthFailed",
            "ProtocolMismatch",
            "RateLimited",
            "PermanentConfig",
            "Disconnected"
          ]
        },
        {
          "name": "LiveMessage",
          "docs": "One typed control-plane message. Domain payload replication is deliberately unrepresentable.",
          "variants": [
            "Hello",
            "Subscribe",
            "Unsubscribe",
            "SyncHint",
            "Ping",
            "Pong",
            "ServerNotice"
          ]
        },
        {
          "name": "PresenceState",
          "docs": "Advisory presence state. It is neither durable business state nor a lock.",
          "variants": [
            "Online",
            "Active",
            "Idle",
            "Away"
          ]
        },
        {
          "name": "PublicationOutcome",
          "docs": "Best-effort post-commit result. Degraded changes latency only and is never a transaction error.",
          "variants": [
            "Published",
            "Degraded"
          ]
        },
        {
          "name": "QueueOutcome",
          "docs": "Result of inserting into a latest-only connection queue.",
          "variants": [
            "Inserted",
            "Coalesced",
            "OverflowDropped"
          ]
        },
        {
          "name": "SyncHintReason",
          "docs": "Small semantic reason for an advisory wake-up.",
          "variants": [
            "NewAuthoritativeChange",
            "ScopeChanged",
            "Revocation",
            "MaintenanceChanged",
            "UpgradeNotice",
            "SyncRequired"
          ]
        }
      ],
      "functions": [
        {
          "name": "publish_best_effort",
          "docs": "Publishes after commit without exposing broker failure as a rollback-capable error."
        }
      ],
      "types": [],
      "totalTraits": 6,
      "totalStructs": 16,
      "totalEnums": 7,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-live = \"0.1.0\"",
      "exampleCode": "use aequora_live::*;"
    },
    {
      "name": "aequora-macros",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Derive macros for Aequora domain integration",
      "docHeader": "Compile-time procedural macros for Aequora domain operation registration and aggregate derivation.",
      "dependencies": [
        "proc-macro"
      ],
      "traits": [],
      "structs": [
        {
          "name": "AequoraOperation",
          "docs": "Derive macro for domain operations with wire metadata attributes (kind, schema, entity).",
          "methods": [
            "#[derive(AequoraOperation)]",
            "#[aequora(kind = 0x1001, schema = 1, entity = \"student\")]"
          ]
        },
        {
          "name": "AequoraAggregate",
          "docs": "Derive macro implementing stable aggregate identity and built-in consistency profile.",
          "methods": [
            "#[derive(AequoraAggregate)]",
            "#[aequora(aggregate = \"account\", consistency = \"Strong\")]"
          ]
        }
      ],
      "enums": [],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 0,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-macros = \"0.1.0\"",
      "exampleCode": "use aequora_macros::*;"
    },
    {
      "name": "aequora-mapping",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Explicit physical schema mapping validation for optional Aequora record sync",
      "docHeader": "Explicit canonical-to-physical schema maps for generic record and migration workflows. This crate validates declarations only. Database adapters remain responsible for native query, transaction, and conversion implementations. No mapping is inferred from similar names.",
      "dependencies": [
        "aequora-schema"
      ],
      "traits": [
        {
          "name": "CanonicalValueConverter",
          "docs": "Adapter-owned conversion hook between one canonical value and one physical representation.",
          "methods": [
            "fn encode( &self, value: &CanonicalValue, ) -> Result<Self::Physical, MappingConversionError>",
            "fn decode( &self, value: &Self::Physical, ) -> Result<CanonicalValue, MappingConversionError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "ConversionFixture",
          "docs": "One explicit golden fixture for a concrete adapter conversion."
        },
        {
          "name": "CustomTypeMap",
          "docs": "Named application conversion whose semantics are implemented by an adapter extension."
        },
        {
          "name": "EntityMap",
          "docs": "Mapping for one canonical entity into an adapter-owned physical structure."
        },
        {
          "name": "FieldMap",
          "docs": "Mapping for one canonical field into an adapter-owned physical field/path."
        },
        {
          "name": "LossyRule",
          "docs": "Required acknowledgement for a conversion that can lose information."
        },
        {
          "name": "MappingConversionError",
          "docs": "Payload-free failure from a concrete adapter value conversion."
        },
        {
          "name": "SchemaMap",
          "docs": "Complete mapping manifest for one adapter role and physical schema version.",
          "methods": [
            "pub fn validate(&self, registry: &SchemaRegistry) -> Result<(), MappingError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "ConversionContractError",
          "docs": "Failure from golden conversion-hook certification.",
          "variants": [
            "Mapping",
            "EmptyFixtures",
            "Conversion",
            "PhysicalMismatch",
            "RoundTripMismatch",
            "UndeclaredLoss"
          ]
        },
        {
          "name": "MappingError",
          "docs": "Fail-closed mapping-manifest validation failure.",
          "variants": [
            "BlankName",
            "ZeroPhysicalSchemaVersion",
            "UnknownEntity",
            "UnknownField",
            "DuplicateEntity",
            "DuplicateField",
            "DuplicatePhysicalName",
            "MissingRequiredField",
            "IncompatibleTypeMap",
            "UnapprovedLossyConversion"
          ]
        },
        {
          "name": "TypeMap",
          "docs": "Explicit conversion between one canonical type and a physical database representation.",
          "methods": [
            "pub fn validate(&self) -> Result<(), MappingError>",
            "pub const fn is_lossy(&self) -> bool"
          ],
          "variants": [
            "NativeLossless",
            "DecimalText",
            "UnixMilliseconds",
            "UuidText",
            "Utf8Bytes",
            "Custom"
          ]
        }
      ],
      "functions": [
        {
          "name": "verify_conversion_fixtures",
          "docs": "Verifies a concrete conversion hook against explicit canonical/physical golden fixtures."
        }
      ],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 7,
      "totalEnums": 3,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-mapping = \"0.1.0\"",
      "exampleCode": "use aequora_mapping::*;"
    },
    {
      "name": "aequora-metadata",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Canonical database-neutral synchronization metadata and persistence contracts for Aequora",
      "docHeader": "Canonical logical persistence contracts for Aequora synchronization metadata. This crate deliberately contains no SQL, storage-engine, runtime, or ORM dependency. It defines the records, identities, ordering rules, transaction boundaries, and adapter-facing capability traits that PostgreSQL, Stoolap, SQLite, KV, and other stores must implement with equivalent semantics.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "AuditStore",
          "docs": "",
          "methods": [
            "fn append_audit<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, transaction: &'life1 mut dyn AuditWrite, event: &'life2 AuditEventRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn update_provenance<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, transaction: &'life1 mut dyn AuditWrite, provenance: &'life2 [FieldProvenanceRecord], ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        },
        {
          "name": "AuditWrite",
          "docs": "",
          "methods": [
            "fn write_audit<'life0, 'life1, 'async_trait>( &'life0 mut self, record: &'life1 AuditEventRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "AuthoritativeTransaction",
          "docs": ""
        },
        {
          "name": "AuthoritativeUnitOfWork",
          "docs": "",
          "methods": [
            "fn begin<'life0, 'async_trait>( &'life0 self, group: MetadataTransactionGroup, ) -> Pin<Box<dyn Future<Output = Result<Self::Transaction, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn commit<'life0, 'async_trait>( &'life0 self, transaction: Self::Transaction, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn rollback<'life0, 'async_trait>( &'life0 self, transaction: Self::Transaction, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "BootstrapMetadataStore",
          "docs": "",
          "methods": [
            "fn job<'life0, 'async_trait>( &'life0 self, id: BootstrapJobId, ) -> Pin<Box<dyn Future<Output = Result<Option<BootstrapJobRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn chunks<'life0, 'async_trait>( &'life0 self, id: BootstrapJobId, ) -> Pin<Box<dyn Future<Output = Result<Vec<BootstrapChunkRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "BusinessWrite",
          "docs": "",
          "methods": [
            "fn write_business_state<'life0, 'life1, 'async_trait>( &'life0 mut self, opaque_change: &'life1 [u8], ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "ClientScopeStore",
          "docs": "",
          "methods": [
            "fn cursor<'life0, 'async_trait>( &'life0 self, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<Option<ScopeCursorRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn subscription<'life0, 'async_trait>( &'life0 self, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<Option<SubscriptionRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "ConflictStore",
          "docs": "",
          "methods": [
            "fn unresolved<'life0, 'async_trait>( &'life0 self, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<ConflictRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "ConflictWrite",
          "docs": "",
          "methods": [
            "fn write_conflict<'life0, 'life1, 'async_trait>( &'life0 mut self, conflict: &'life1 ConflictRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "CoordinatorLeaseStore",
          "docs": "",
          "methods": [
            "fn current_lease<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<Option<CoordinatorLeaseRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn compare_and_set_lease<'life0, 'async_trait>( &'life0 self, expected_fence: u64, next: CoordinatorLeaseRecord, ) -> Pin<Box<dyn Future<Output = Result<bool, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "CursorWrite",
          "docs": "",
          "methods": [
            "fn write_cursor<'life0, 'async_trait>( &'life0 mut self, cursor: ScopeCursorRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "GovernanceStore",
          "docs": "",
          "methods": [
            "fn active_holds<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, ) -> Pin<Box<dyn Future<Output = Result<Vec<LegalHoldRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn storage_surfaces<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<Vec<StorageSurfaceRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "JobStore",
          "docs": "",
          "methods": [
            "fn claim<'life0, 'async_trait>( &'life0 self, worker: WorkerId, now: Timestamp, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<JobRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn checkpoint<'life0, 'life1, 'async_trait>( &'life0 self, job: JobId, expected_row_version: u64, lease: JobLeaseRecord, checkpoint: &'life1 [u8], ) -> Pin<Box<dyn Future<Output = Result<bool, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "JournalStore",
          "docs": "",
          "methods": [
            "fn append<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, transaction: &'life1 mut dyn JournalWrite, record: &'life2 JournalRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn scan_after<'life0, 'async_trait>( &'life0 self, request: JournalScan, ) -> Pin<Box<dyn Future<Output = Result<Vec<JournalRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn floor<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<JournalFloorRecord, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn lookup_event<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, event: EventId, ) -> Pin<Box<dyn Future<Output = Result<Option<JournalRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "JournalWrite",
          "docs": "",
          "methods": [
            "fn write_journal<'life0, 'life1, 'async_trait>( &'life0 mut self, record: &'life1 JournalRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "LedgerStore",
          "docs": "",
          "methods": [
            "fn lookup<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, operation: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<OperationLedgerRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn insert_result<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, transaction: &'life1 mut dyn LedgerWrite, record: &'life2 OperationLedgerRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        },
        {
          "name": "LedgerWrite",
          "docs": "",
          "methods": [
            "fn write_ledger<'life0, 'life1, 'async_trait>( &'life0 mut self, record: &'life1 OperationLedgerRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "LocalBusinessWrite",
          "docs": "",
          "methods": [
            "fn write_local_business_state<'life0, 'life1, 'async_trait>( &'life0 mut self, opaque_change: &'life1 [u8], ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "LocalTransaction",
          "docs": "One native local transaction capable of both required client transaction groups."
        },
        {
          "name": "LocalUnitOfWork",
          "docs": "",
          "methods": [
            "fn begin<'life0, 'async_trait>( &'life0 self, group: MetadataTransactionGroup, ) -> Pin<Box<dyn Future<Output = Result<Self::Transaction, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn commit<'life0, 'async_trait>( &'life0 self, transaction: Self::Transaction, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn rollback<'life0, 'async_trait>( &'life0 self, transaction: Self::Transaction, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "OperationLedgerStore",
          "docs": "",
          "methods": [
            "fn lookup<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, operation: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<OperationLedgerRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn insert_result<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, transaction: &'life1 mut dyn LedgerWrite, record: &'life2 OperationLedgerRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        },
        {
          "name": "OutboxStore",
          "docs": "Durable ordered local operation queue.",
          "methods": [
            "fn enqueue<'life0, 'async_trait>( &'life0 self, operation: OutboxRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn lookup<'life0, 'async_trait>( &'life0 self, operation: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<OutboxRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn claim_batch<'life0, 'async_trait>( &'life0 self, request: ClaimBatch, ) -> Pin<Box<dyn Future<Output = Result<Vec<OutboxRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn compare_and_set<'life0, 'async_trait>( &'life0 self, transition: StateTransition, ) -> Pin<Box<dyn Future<Output = Result<bool, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn mark_retry<'life0, 'async_trait>( &'life0 self, operation: OperationId, expected: OutboxState, next_retry_at: Timestamp, fencing_token: Option<u64>, ) -> Pin<Box<dyn Future<Output = Result<bool, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn reconcile<'life0, 'async_trait>( &'life0 self, result: OutboxReconciliation, ) -> Pin<Box<dyn Future<Output = Result<bool, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "OutboxWrite",
          "docs": "",
          "methods": [
            "fn write_outbox<'life0, 'life1, 'async_trait>( &'life0 mut self, record: &'life1 OutboxRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "PersistentState",
          "docs": "Stable numeric state IDs are encoded explicitly by adapters, never from Rust discriminants.",
          "methods": [
            "fn persistent_id(self) -> u16"
          ]
        },
        {
          "name": "ScopeStore",
          "docs": "",
          "methods": [
            "fn descriptor<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<Option<ScopeRegistryRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn membership_page<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, scope: SyncScopeId, after_entity: Option<EntityRef>, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<ScopeMembershipRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "SideEffectWrite",
          "docs": "",
          "methods": [
            "fn write_side_effect<'life0, 'life1, 'async_trait>( &'life0 mut self, record: &'life1 SideEffectIntentRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "SnapshotStore",
          "docs": "",
          "methods": [
            "fn catalog<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, snapshot: SnapshotId, ) -> Pin<Box<dyn Future<Output = Result<Option<SnapshotRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn chunks<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, snapshot: SnapshotId, ) -> Pin<Box<dyn Future<Output = Result<Vec<SnapshotChunkRecord>, PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn lease<'life0, 'async_trait>( &'life0 self, tenant: TenantContext, lease: SnapshotLeaseRecord, ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn publish<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, transaction: &'life1 mut dyn SnapshotWrite, snapshot: &'life2 SnapshotRecord, chunks: &'life3 [SnapshotChunkRecord], ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,"
          ]
        },
        {
          "name": "SnapshotWrite",
          "docs": "",
          "methods": [
            "fn write_snapshot<'life0, 'life1, 'life2, 'async_trait>( &'life0 mut self, snapshot: &'life1 SnapshotRecord, chunks: &'life2 [SnapshotChunkRecord], ) -> Pin<Box<dyn Future<Output = Result<(), PersistenceError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        },
        {
          "name": "TransactionHandle",
          "docs": "Common native transaction handle. Adapters may wrap a SQL transaction, KV batch, or embedded transaction without exposing its physical representation.",
          "methods": [
            "fn group(&self) -> MetadataTransactionGroup",
            "fn is_active(&self) -> bool"
          ]
        }
      ],
      "structs": [
        {
          "name": "AccessPattern",
          "docs": ""
        },
        {
          "name": "AdapterCertificationRequirement",
          "docs": "Behavioral evidence required from each advertised adapter capability."
        },
        {
          "name": "AdapterMappingContract",
          "docs": "Provider-neutral mapping declaration used by certification and generated docs.",
          "methods": [
            "pub fn validate(&self) -> Result<(), &'static str>"
          ]
        },
        {
          "name": "AdapterRecordMapping",
          "docs": "Evidence supplied by an adapter for one logical record mapping."
        },
        {
          "name": "AuditCheckpointRecord",
          "docs": ""
        },
        {
          "name": "AuditEventRecord",
          "docs": ""
        },
        {
          "name": "AuthorityStateRecord",
          "docs": ""
        },
        {
          "name": "AuthorityTransitionRecord",
          "docs": ""
        },
        {
          "name": "BootstrapChunkRecord",
          "docs": ""
        },
        {
          "name": "BootstrapJobId",
          "docs": "Durable bootstrap attempt identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "BootstrapJobRecord",
          "docs": ""
        },
        {
          "name": "ClaimBatch",
          "docs": "",
          "methods": [
            "pub fn validate(self) -> Result<(), PersistenceError>"
          ]
        },
        {
          "name": "ClientKeyMetadataRecord",
          "docs": ""
        },
        {
          "name": "ClientMigrationEvidence",
          "docs": "Evidence that a local migration preserved unsynchronized intent or rolled back entirely.",
          "methods": [
            "pub fn validate(self) -> Result<(), PersistenceError>"
          ]
        },
        {
          "name": "ClientStartupStatus",
          "docs": "A bounded startup scan result; normal startup must not full-scan large metadata collections."
        },
        {
          "name": "CompatibilityPolicyRecord",
          "docs": ""
        },
        {
          "name": "ConflictId",
          "docs": "Durable local conflict identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ConflictRecord",
          "docs": ""
        },
        {
          "name": "CoordinatorLeaseRecord",
          "docs": ""
        },
        {
          "name": "CryptoPolicyRecord",
          "docs": ""
        },
        {
          "name": "DeviceRecord",
          "docs": ""
        },
        {
          "name": "DeviceScopeWatermarkRecord",
          "docs": ""
        },
        {
          "name": "EntityScopeRefRecord",
          "docs": ""
        },
        {
          "name": "ErasureLedgerRecord",
          "docs": ""
        },
        {
          "name": "ErasureRequestId",
          "docs": "Erasure request identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ErasureRequestRecord",
          "docs": ""
        },
        {
          "name": "ExplainLink",
          "docs": ""
        },
        {
          "name": "ExplainRecord",
          "docs": ""
        },
        {
          "name": "ExportJobId",
          "docs": "Export workflow identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ExportJobRecord",
          "docs": ""
        },
        {
          "name": "FieldProvenanceRecord",
          "docs": ""
        },
        {
          "name": "ImportIdentityMapRecord",
          "docs": ""
        },
        {
          "name": "ImportJobId",
          "docs": "Import workflow identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ImportJobRecord",
          "docs": ""
        },
        {
          "name": "ImportQuarantineRecord",
          "docs": ""
        },
        {
          "name": "ImportRecord",
          "docs": ""
        },
        {
          "name": "IntegrityNodeRecord",
          "docs": ""
        },
        {
          "name": "JobLeaseRecord",
          "docs": ""
        },
        {
          "name": "JobRecord",
          "docs": ""
        },
        {
          "name": "JournalCheckpointRecord",
          "docs": ""
        },
        {
          "name": "JournalFloorRecord",
          "docs": ""
        },
        {
          "name": "JournalRecord",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), PersistenceError>"
          ]
        },
        {
          "name": "JournalScan",
          "docs": ""
        },
        {
          "name": "KeyId",
          "docs": "Opaque public key identity; private material is never represented here.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "KeyRegistryRecord",
          "docs": ""
        },
        {
          "name": "LegalHoldId",
          "docs": "Legal hold identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "LegalHoldRecord",
          "docs": ""
        },
        {
          "name": "LocalOperationSeq",
          "docs": "Monotonic operation ordering within one local store.",
          "methods": [
            "pub const fn new(value: u64) -> Self",
            "pub const fn get(self) -> u64",
            "pub const fn checked_next(self) -> Result<Self, VersionError>"
          ]
        },
        {
          "name": "LocalStoreGeneration",
          "docs": "Monotonic local store replacement generation.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, VersionError>",
            "pub const fn get(self) -> u64",
            "pub const fn checked_next(self) -> Result<Self, VersionError>"
          ]
        },
        {
          "name": "LocalStoreMetadata",
          "docs": "Durable metadata available on every local store."
        },
        {
          "name": "LogicalIndex",
          "docs": ""
        },
        {
          "name": "MetadataExport",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), PersistenceError>",
            "pub fn semantically_equivalent(&self, other: &Self) -> bool"
          ]
        },
        {
          "name": "MetadataExportRecord",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), PersistenceError>"
          ]
        },
        {
          "name": "MetadataFeatures",
          "docs": "Logical metadata subsystems an adapter may advertise independently.",
          "methods": [
            "pub const OUTBOX: Self",
            "pub const CURSORS: Self",
            "pub const SUBSCRIPTIONS: Self",
            "pub const CONFLICTS: Self",
            "pub const BOOTSTRAP: Self",
            "pub const REPAIR: Self",
            "pub const SCOPE_MEMBERSHIP: Self",
            "pub const LEDGER: Self",
            "pub const JOURNAL: Self",
            "pub const DEVICES: Self"
          ]
        },
        {
          "name": "MetadataFieldSpec",
          "docs": "Stable logical description of one persistent field."
        },
        {
          "name": "MetadataFinding",
          "docs": ""
        },
        {
          "name": "MetadataInvariantEntry",
          "docs": ""
        },
        {
          "name": "MetadataMetricsSnapshot",
          "docs": "Cached/approximate counts and byte totals suitable for bounded metrics scrapes."
        },
        {
          "name": "MetadataMigration",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), PersistenceError>"
          ]
        },
        {
          "name": "MetadataMigrationId",
          "docs": "Monotonic internal migration identifier.",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, VersionError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "MetadataMigrationRecord",
          "docs": ""
        },
        {
          "name": "MetadataRoot",
          "docs": "The one root record every metadata store must contain."
        },
        {
          "name": "MetadataSchemaRegistry",
          "docs": "Versioned registry used by migrations, generated docs, and adapter certification.",
          "methods": [
            "pub fn new(current: MetadataSchemaVersion) -> Self",
            "pub fn register(&mut self, spec: MetadataFieldSpec) -> Result<(), VersionError>",
            "pub fn validate(&self) -> Result<(), VersionError>"
          ]
        },
        {
          "name": "MetadataSchemaVersion",
          "docs": "Internal Aequora persistence schema version, independent of domain and wire schemas.",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, VersionError>",
            "pub const fn new_const(value: u32) -> Self",
            "pub const fn get(self) -> u32",
            "pub const fn checked_next(self) -> Result<Self, VersionError>"
          ]
        },
        {
          "name": "MetadataVerificationReport",
          "docs": "",
          "methods": [
            "pub fn is_clean(&self) -> bool"
          ]
        },
        {
          "name": "MigrationJournal",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), PersistenceError>",
            "pub fn verify_checksum( &self, migration: &MetadataMigration, ) -> Result<(), PersistenceError>"
          ]
        },
        {
          "name": "OperationLedgerRecord",
          "docs": ""
        },
        {
          "name": "OperationRecoveryRecord",
          "docs": ""
        },
        {
          "name": "OutboxHistoryRecord",
          "docs": ""
        },
        {
          "name": "OutboxReconciliation",
          "docs": ""
        },
        {
          "name": "OutboxRecord",
          "docs": "Canonical client outbox record. Queryable fields remain separate from opaque payload bytes.",
          "methods": [
            "pub fn validate(&self) -> Result<(), PersistenceError>"
          ]
        },
        {
          "name": "ProcessInstanceId",
          "docs": "Stable identity of one local coordinator process instance.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ProjectionVersion",
          "docs": "Version of the projection schema represented by scope and cursor metadata."
        },
        {
          "name": "PurgeDirectiveId",
          "docs": "Client purge directive identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "PurgeDirectiveRecord",
          "docs": ""
        },
        {
          "name": "PurgeJobId",
          "docs": "Purge workflow identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "PurgeJobRecord",
          "docs": ""
        },
        {
          "name": "RegionalReplicaWatermarkRecord",
          "docs": ""
        },
        {
          "name": "RepairJobRecord",
          "docs": ""
        },
        {
          "name": "ReplayArtifactId",
          "docs": "Replay artifact identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ReplayArtifactRecord",
          "docs": ""
        },
        {
          "name": "ReplicaId",
          "docs": "Replica identity for regional control-plane watermarks.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "RetentionPolicyRecord",
          "docs": ""
        },
        {
          "name": "RetentionRule",
          "docs": ""
        },
        {
          "name": "RetiredEntityRecord",
          "docs": ""
        },
        {
          "name": "SchedulerStateRecord",
          "docs": ""
        },
        {
          "name": "ScopeCursorRecord",
          "docs": ""
        },
        {
          "name": "ScopeDescriptorRecord",
          "docs": ""
        },
        {
          "name": "ScopeGeneration",
          "docs": "Incompatible generation of one synchronization scope.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, VersionError>",
            "pub const fn get(self) -> u64",
            "pub const fn checked_next(self) -> Result<Self, VersionError>"
          ]
        },
        {
          "name": "ScopeMembershipRecord",
          "docs": ""
        },
        {
          "name": "ScopeRegistryRecord",
          "docs": ""
        },
        {
          "name": "ScopeVersion",
          "docs": "Version of server-owned rules for one synchronization scope.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, VersionError>",
            "pub const fn get(self) -> u64",
            "pub const fn checked_next(self) -> Result<Self, VersionError>"
          ]
        },
        {
          "name": "SideEffectIntentId",
          "docs": "Durable side-effect intent identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SideEffectIntentRecord",
          "docs": ""
        },
        {
          "name": "SideEffectResultRecord",
          "docs": ""
        },
        {
          "name": "SnapshotBuildJobRecord",
          "docs": ""
        },
        {
          "name": "SnapshotChunkRecord",
          "docs": ""
        },
        {
          "name": "SnapshotLeaseId",
          "docs": "Durable snapshot lease identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SnapshotLeaseRecord",
          "docs": ""
        },
        {
          "name": "SnapshotRecord",
          "docs": ""
        },
        {
          "name": "StateTransition",
          "docs": ""
        },
        {
          "name": "StorageSurfaceId",
          "docs": "Stable metadata storage-surface identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "StorageSurfaceRecord",
          "docs": ""
        },
        {
          "name": "StoreId",
          "docs": "Stable identity of one local or authority metadata store.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SubscriptionId",
          "docs": "Durable subscription identity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SubscriptionRecord",
          "docs": ""
        },
        {
          "name": "TenantContext",
          "docs": ""
        },
        {
          "name": "Timestamp",
          "docs": "Canonical UTC timestamp for metadata. It never carries a local timezone.",
          "methods": [
            "pub const fn new( unix_seconds: i64, nanoseconds: u32, ) -> Result<Self, VersionError>"
          ]
        },
        {
          "name": "WorkerId",
          "docs": "Worker identity for durable jobs.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        }
      ],
      "enums": [
        {
          "name": "AuthoritativeCrashPoint",
          "docs": "Fault points every authoritative adapter must exercise for all-or-none commit behavior.",
          "variants": [
            "AfterBusinessBeforeJournal",
            "AfterJournalBeforeLedger",
            "AfterLedgerBeforeCommit",
            "AfterCommitBeforeResponse"
          ]
        },
        {
          "name": "AuthorityRole",
          "docs": "",
          "variants": [
            "Primary",
            "Standby",
            "ReadReplica",
            "Recovering",
            "Demoted"
          ]
        },
        {
          "name": "BootstrapState",
          "docs": "",
          "variants": [
            "Requested",
            "Downloading",
            "Installing",
            "Verifying",
            "Active",
            "Failed",
            "Quarantined"
          ]
        },
        {
          "name": "CachePolicy",
          "docs": "",
          "variants": [
            "Minimal",
            "Standard",
            "Full"
          ]
        },
        {
          "name": "ChunkState",
          "docs": "",
          "variants": [
            "Pending",
            "Downloading",
            "Downloaded",
            "Verified",
            "Installed",
            "Failed"
          ]
        },
        {
          "name": "CircuitState",
          "docs": "",
          "variants": [
            "Closed",
            "Open",
            "HalfOpen"
          ]
        },
        {
          "name": "CommitResult",
          "docs": "Outcome of a commit whose response may have been lost after the native transaction boundary.",
          "variants": [
            "Committed",
            "NotCommitted",
            "Ambiguous"
          ]
        },
        {
          "name": "ConflictResolutionState",
          "docs": "",
          "variants": [
            "Open",
            "Resolving",
            "Resolved",
            "Expired"
          ]
        },
        {
          "name": "DeviceStatus",
          "docs": "",
          "variants": [
            "Active",
            "Retired",
            "Revoked",
            "Expired"
          ]
        },
        {
          "name": "JobState",
          "docs": "",
          "variants": [
            "Queued",
            "Running",
            "Waiting",
            "Complete",
            "Failed",
            "Cancelled",
            "Quarantined"
          ]
        },
        {
          "name": "LedgerStatus",
          "docs": "",
          "variants": [
            "Accepted",
            "Rejected",
            "Conflict",
            "Superseded"
          ]
        },
        {
          "name": "LocalCrashPoint",
          "docs": "Fault points every local adapter must exercise for intent and cursor safety.",
          "variants": [
            "AfterBusinessBeforeOutbox",
            "AfterEventApplyBeforeCursor",
            "AfterCursorBeforeCommit"
          ]
        },
        {
          "name": "LogicalIndexId",
          "docs": "",
          "variants": [
            "OutboxOperationUnique",
            "OutboxStateRetry",
            "OutboxStatePrioritySequence",
            "OutboxEntity",
            "OutboxCompactionState",
            "ScopeCursorIdentity",
            "EntityScopeMembership",
            "ConflictOperation",
            "BootstrapChunkIdentity",
            "BootstrapChunkOrder",
            "AuthorityStateSingleton",
            "LedgerOperationUnique",
            "JournalTimelineOrder",
            "JournalEventUnique",
            "JournalTenantOrder"
          ]
        },
        {
          "name": "LogicalRecord",
          "docs": "",
          "variants": [
            "MetadataRoot",
            "LocalStore",
            "Outbox",
            "ScopeCursor",
            "Subscription",
            "ScopeDescriptor",
            "EntityScopeRef",
            "Conflict",
            "BootstrapJob",
            "BootstrapChunk",
            "RepairJob",
            "IntegrityNode",
            "SchedulerState",
            "CoordinatorLease",
            "PurgeDirective"
          ]
        },
        {
          "name": "MembershipState",
          "docs": "",
          "variants": [
            "Present",
            "PendingEviction"
          ]
        },
        {
          "name": "MetadataInvariantId",
          "docs": "",
          "methods": [
            "pub const ALL: [Self; 9]",
            "pub const fn as_str(self) -> &'static str"
          ],
          "variants": [
            "StoreSchemaDeclaration",
            "LedgerOperationIdentity",
            "ClientCursorAtomicity",
            "AuthoritativeMetadataAtomicity",
            "SnapshotPublicationSafety",
            "AdapterSemanticEquivalence",
            "StaleFenceRejection",
            "MigrationIntentPreservation",
            "SecretKeyExclusion"
          ]
        },
        {
          "name": "MetadataStoreProfile",
          "docs": "",
          "methods": [
            "pub const fn required_features(self) -> MetadataFeatures"
          ],
          "variants": [
            "MinimalClient",
            "StandardClient",
            "FullClient",
            "MinimalServer",
            "EnterpriseServer"
          ]
        },
        {
          "name": "MetadataTransactionGroup",
          "docs": "The transaction groups mandated by Part 22.",
          "variants": [
            "ClientMutationAndOutbox",
            "ClientReconciliation",
            "AuthoritativeCommit",
            "AuthorityTransition",
            "ScopePublication",
            "SnapshotPublication",
            "LegalHold",
            "KeyRotation"
          ]
        },
        {
          "name": "MetadataValueType",
          "docs": "Database-neutral types permitted in logical metadata.",
          "variants": [
            "U64",
            "I64",
            "Bool",
            "Bytes",
            "String",
            "Uuid",
            "Timestamp",
            "Enum",
            "Opaque"
          ]
        },
        {
          "name": "MigrationPhase",
          "docs": "",
          "variants": [
            "Expand",
            "Backfill",
            "Switch",
            "Contract"
          ]
        },
        {
          "name": "OutboxState",
          "docs": "",
          "methods": [
            "pub const fn is_claimable(self) -> bool",
            "pub const fn is_terminal(self) -> bool"
          ],
          "variants": [
            "Pending",
            "InFlight",
            "Retryable",
            "Blocked",
            "Conflict",
            "Committed",
            "Rejected",
            "Superseded"
          ]
        },
        {
          "name": "PersistenceError",
          "docs": "Database-neutral persistence failures shared by all metadata repositories.",
          "methods": [
            "pub const fn retry_class(&self) -> RetryClass"
          ],
          "variants": [
            "ConstraintViolation",
            "VersionConflict",
            "DuplicateOperation",
            "PayloadDigestMismatch",
            "StorageUnavailable",
            "TransactionAborted",
            "MigrationRequired",
            "SchemaTooNew",
            "CorruptionDetected",
            "InvalidTransition",
            "InvalidRecord",
            "LimitExceeded"
          ]
        },
        {
          "name": "PublicKeyStatus",
          "docs": "",
          "variants": [
            "Pending",
            "Active",
            "Retiring",
            "VerificationOnly",
            "Revoked",
            "Destroyed"
          ]
        },
        {
          "name": "PurgeDirectiveState",
          "docs": "",
          "variants": [
            "Received",
            "WaitingForSafePoint",
            "Purging",
            "Complete",
            "Restricted"
          ]
        },
        {
          "name": "RepairState",
          "docs": "",
          "variants": [
            "Detected",
            "Planned",
            "Applying",
            "Verifying",
            "Complete",
            "Failed",
            "Quarantined"
          ]
        },
        {
          "name": "RetryClass",
          "docs": "Classification used by adapters when deciding whether a failed operation may be retried.",
          "variants": [
            "Retryable",
            "NonRetryable",
            "Ambiguous"
          ]
        },
        {
          "name": "ScopeRegistryState",
          "docs": "",
          "variants": [
            "Active",
            "Paused",
            "Retired"
          ]
        },
        {
          "name": "SnapshotState",
          "docs": "",
          "variants": [
            "Building",
            "Verifying",
            "Published",
            "Expired",
            "Failed"
          ]
        },
        {
          "name": "StoreOpenDisposition",
          "docs": "",
          "variants": [
            "Ready",
            "MigrationRequired"
          ]
        },
        {
          "name": "SubscriptionState",
          "docs": "",
          "variants": [
            "Requested",
            "Active",
            "Paused",
            "Revoked"
          ]
        },
        {
          "name": "VersionError",
          "docs": "Version and schema failures that are safe to surface before normal operation starts.",
          "variants": [
            "Zero",
            "Exhausted",
            "InvalidNanoseconds",
            "BlankField",
            "FutureField",
            "DuplicateField",
            "FieldKeyMismatch"
          ]
        }
      ],
      "functions": [
        {
          "name": "classify_ledger_insert",
          "docs": "Returns the retained result for an exact retry or rejects semantic identity drift."
        },
        {
          "name": "migration_record",
          "docs": ""
        },
        {
          "name": "payload_digest",
          "docs": "A bounded canonical digest for opaque durable metadata payloads."
        },
        {
          "name": "validate_fencing_token",
          "docs": ""
        },
        {
          "name": "validate_published_snapshot",
          "docs": ""
        },
        {
          "name": "validate_root",
          "docs": ""
        },
        {
          "name": "validate_snapshot_publication",
          "docs": "Checks the snapshot publication transaction before an adapter writes it."
        },
        {
          "name": "validate_store_open",
          "docs": "Fails closed before normal operation when schema compatibility is unknown."
        }
      ],
      "types": [
        {
          "name": "Digest",
          "docs": "Stable semantic digest used for immutable payload comparison."
        },
        {
          "name": "LedgerRecord",
          "docs": ""
        }
      ],
      "totalTraits": 29,
      "totalStructs": 109,
      "totalEnums": 31,
      "totalFunctions": 8,
      "totalTypes": 2,
      "cargoToml": "aequora-metadata = \"0.1.0\"",
      "exampleCode": "use aequora_metadata::*;"
    },
    {
      "name": "aequora-migration",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Canonical verified export artifacts for database-neutral Aequora migrations",
      "docHeader": "Canonical, chunk-verified record export artifacts for explicit database migrations. Adapters export and import canonical records through their own native transactions. This crate defines the portable artifact and verification boundary; it never opens a database, guesses a schema map, resets an authority timeline, or overwrites a target store.",
      "dependencies": [
        "aequora-schema",
        "aequora-types",
        "proptest"
      ],
      "traits": [
        {
          "name": "AuthorityImportSink",
          "docs": "Database-neutral authority migration boundary.",
          "methods": [
            "fn apply_authority_batch<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, job: &'life1 ImportJob, kind: AuthorityImportKind, expected: &'life2 ImportCheckpoint, batch: &'life3 ImportBatch, ) -> Pin<Box<dyn Future<Output = Result<BatchCommitOutcome, ImportWorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,",
            "fn publish_baseline<'life0, 'life1, 'async_trait>( &'life0 self, plan: &'life1 BaselinePlan, ) -> Pin<Box<dyn Future<Output = Result<(), ImportWorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn activate_cutover<'life0, 'life1, 'async_trait>( &'life0 self, job_id: ImportJobId, final_watermark: Option<&'life1 MigrationWatermark>, ) -> Pin<Box<dyn Future<Output = Result<(), ImportWorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "CanonicalRecordSink",
          "docs": "Database-specific, resumable target transaction boundary for canonical migration artifacts.",
          "methods": [
            "fn begin_import<'life0, 'life1, 'async_trait>( &'life0 self, descriptor: &'life1 ImportDescriptor, ) -> Pin<Box<dyn Future<Output = Result<(), MigrationStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn stage_chunk<'life0, 'life1, 'async_trait>( &'life0 self, root_digest: [u8; 32], chunk: VerifiedChunk<'life1>, ) -> Pin<Box<dyn Future<Output = Result<(), MigrationStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn commit_import<'life0, 'async_trait>( &'life0 self, root_digest: [u8; 32], ) -> Pin<Box<dyn Future<Output = Result<ImportOutcome, MigrationStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "CanonicalRecordSource",
          "docs": "Database-specific consistent source boundary for canonical record export.",
          "methods": [
            "fn read_canonical_page<'life0, 'async_trait>( &'life0 self, after_offset: u64, max_records: usize, ) -> Pin<Box<dyn Future<Output = Result<CanonicalRecordPage, MigrationStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "CanonicalTransformer",
          "docs": "Converts mapped fields into the canonical schema without database writes.",
          "methods": [
            "fn transform( &self, mapped: MappedRecord, ) -> Result<CanonicalRecord, ImportRecordError>"
          ]
        },
        {
          "name": "CheckpointedImportSink",
          "docs": "Adapter transaction that commits records, import ledger, and checkpoint atomically.",
          "methods": [
            "fn commit_batch_and_checkpoint<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, job: &'life1 ImportJob, expected: &'life2 ImportCheckpoint, batch: &'life3 ImportBatch, ) -> Pin<Box<dyn Future<Output = Result<BatchCommitOutcome, ImportWorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,",
            "fn quarantine<'life0, 'life1, 'async_trait>( &'life0 self, entry: &'life1 QuarantineEntry, ) -> Pin<Box<dyn Future<Output = Result<(), ImportWorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "ImportRecordValidator",
          "docs": "Applies schema plus application/domain validation after transformation.",
          "methods": [
            "fn validate( &self, record: &CanonicalRecord, registry: &SchemaRegistry, ) -> Result<(), ImportRecordError>"
          ]
        },
        {
          "name": "LegacyChangeSource",
          "docs": "Legacy writer catch-up boundary for CDC, outbox, or monotonic polling adapters.",
          "methods": [
            "fn changes_after<'life0, 'life1, 'async_trait>( &'life0 self, watermark: Option<&'life1 MigrationWatermark>, max_records: usize, ) -> Pin<Box<dyn Future<Output = Result<LegacyChangePage, ImportWorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "SourceRecordMapper",
          "docs": "Mapping and transformation are deliberately distinct, testable phases.",
          "methods": [
            "fn map_source( &self, source: &S, identities: &IdentityPlan, ) -> Result<MappedRecord, ImportRecordError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "BaselinePlan",
          "docs": "Baseline snapshot contract. Historical rows do not require synthetic journal events."
        },
        {
          "name": "CanonicalExport",
          "docs": "Complete portable export artifact.",
          "methods": [
            "pub fn verify( &self, registry: &SchemaRegistry, limits: ExportLimits, ) -> Result<VerifiedExport<'_>, ExportError>",
            "pub fn encode(&self, limits: ExportLimits) -> Result<Vec<u8>, ExportError>",
            "pub fn decode(encoded: &[u8], limits: ExportLimits) -> Result<Self, ExportError>"
          ]
        },
        {
          "name": "CanonicalRecordPage",
          "docs": "Bounded, deterministic page produced by an adapter-owned canonical record source."
        },
        {
          "name": "CutoverEvidence",
          "docs": "Complete evidence required before the single-writer cutover transaction."
        },
        {
          "name": "ExportBundleManifest",
          "docs": "Operational manifest surrounding one canonical export artifact.",
          "methods": [
            "pub fn verify( &self, artifact: &CanonicalExport, require_encryption: bool, ) -> Result<(), ImportWorkflowError>"
          ]
        },
        {
          "name": "ExportChunk",
          "docs": "Independently verifiable record chunk."
        },
        {
          "name": "ExportHeader",
          "docs": "Payload-free provenance attached to one canonical export."
        },
        {
          "name": "ExportLimits",
          "docs": "Resource bounds applied before an artifact is accepted for verification/import."
        },
        {
          "name": "IdentityPlan",
          "docs": "Two-pass stable source-to-target identity plan.",
          "methods": [
            "pub fn assign( &mut self, strategy: IdMappingStrategy, namespace: Uuid, entity: CanonicalEntityId, source_key: SourceRecordKey, persisted: Option<EntityId>, ) -> Result<EntityId, ImportWorkflowError>",
            "pub fn resolve( &self, entity: CanonicalEntityId, source_key: &SourceRecordKey, ) -> Option<EntityId>",
            "pub fn len(&self) -> usize",
            "pub fn is_empty(&self) -> bool"
          ]
        },
        {
          "name": "ImportBatch",
          "docs": "Bounded batch and the checkpoint that must commit with it.",
          "methods": [
            "pub fn validate( &self, current: &ImportCheckpoint, limits: ImportBatchLimits, ) -> Result<(), ImportWorkflowError>"
          ]
        },
        {
          "name": "ImportBatchLimits",
          "docs": "Hard limits checked before adapter transaction entry."
        },
        {
          "name": "ImportCheckpoint",
          "docs": "Checkpoint that may advance only with the corresponding committed target batch.",
          "methods": [
            "pub fn validate_successor(&self, next: &Self) -> Result<(), ImportWorkflowError>"
          ]
        },
        {
          "name": "ImportDescriptor",
          "docs": "Stable identity and expected totals for a resumable canonical import."
        },
        {
          "name": "ImportEntityGroup",
          "docs": "Entity-class dependency node used for topological import ordering."
        },
        {
          "name": "ImportJob",
          "docs": "Durable job metadata without source credentials or raw quarantined payloads.",
          "methods": [
            "pub fn new( mode: MigrationMode, source: SourceSystemId, fingerprint: SourceFingerprint, mapping_version: u32, policy_version: u32, now_unix_ms: u64, ) -> Result<Self, ImportWorkflowError>",
            "pub fn transition( &mut self, next: ImportJobState, now_unix_ms: u64, ) -> Result<(), ImportWorkflowError>",
            "pub fn validate_resume( &self, fingerprint: &SourceFingerprint, mapping_version: u32, policy_version: u32, ) -> Result<(), ImportWorkflowError>"
          ]
        },
        {
          "name": "ImportJobId",
          "docs": "Stable identity of one durable import job.",
          "methods": [
            "pub fn new() -> Self"
          ]
        },
        {
          "name": "ImportPlan",
          "docs": "Dry-run counts and resource estimate. Planning does not authorize writes."
        },
        {
          "name": "ImportRecordError",
          "docs": "Stable error code retained without requiring raw rejected values."
        },
        {
          "name": "ImportWorkflowStoreError",
          "docs": "Adapter persistence failure classified for exact-root retry."
        },
        {
          "name": "LegacyChangePage",
          "docs": "Bounded source delta page; checkpointing its watermark occurs with target commit."
        },
        {
          "name": "MappedRecord",
          "docs": "Source mapping result before canonical transformation and validation."
        },
        {
          "name": "MigrationStoreError",
          "docs": "Payload-free migration adapter failure."
        },
        {
          "name": "MigrationWatermark",
          "docs": "Adapter-specific monotonic CDC or polling boundary.",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "PreparedImportRecord",
          "docs": "One transformed, checksummed, dependency-aware target record."
        },
        {
          "name": "QuarantineEntry",
          "docs": "Payload-minimized durable rejection reference."
        },
        {
          "name": "SourceFingerprint",
          "docs": "Immutable resume guard binding source bytes, schema, and snapshot/change boundary.",
          "methods": [
            "pub fn calculate( source: &SourceSystemId, source_schema_version: u32, snapshot_token: Option<String>, content: &[u8], ) -> Result<Self, ImportWorkflowError>"
          ]
        },
        {
          "name": "SourceRecordKey",
          "docs": "Retry-stable source record reference used for identity, ledger, and quarantine.",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "SourceSystemId",
          "docs": "Stable deployment-assigned source-system identity.",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "VerifiedChunk",
          "docs": "Borrowed chunk that can only be obtained from a fully VerifiedExport.",
          "methods": [
            "pub const fn index(self) -> u64",
            "pub fn records(self) -> &'artifact [CanonicalRecord]",
            "pub const fn digest(self) -> [u8; 32]"
          ]
        },
        {
          "name": "VerifiedExport",
          "docs": "Proof that an export passed all structural, schema, record, and digest checks.",
          "methods": [
            "pub const fn len(self) -> u64",
            "pub const fn is_empty(self) -> bool",
            "pub const fn root_digest(self) -> [u8; 32]",
            "pub fn descriptor(self) -> ImportDescriptor"
          ]
        }
      ],
      "enums": [
        {
          "name": "AuthorityImportKind",
          "docs": "Authority write semantics for each migration mode.",
          "methods": [
            "pub const fn requires_journal(self) -> bool"
          ],
          "variants": [
            "SeedBaseline",
            "ImportedOperations",
            "LiveBridgeChange"
          ]
        },
        {
          "name": "BatchCommitOutcome",
          "docs": "Retry-safe target batch result.",
          "variants": [
            "Applied",
            "Duplicate"
          ]
        },
        {
          "name": "CutoverBlocker",
          "docs": "Reason cutover cannot safely activate a new authority writer.",
          "variants": [
            "SourceChanged",
            "VerificationFailed",
            "SourceLag",
            "QuarantineThreshold",
            "RecoveryEvidence",
            "ClientBootstrap",
            "SplitBrainRisk"
          ]
        },
        {
          "name": "CutoverStrategy",
          "docs": "Live cutover strategy selected during planning.",
          "variants": [
            "MaintenanceWindow",
            "DualWriteBridge",
            "CdcBridge",
            "IncrementalCatchup"
          ]
        },
        {
          "name": "DuplicatePolicy",
          "docs": "Duplicate handling must be explicit; high-assurance default is rejection.",
          "variants": [
            "Reject",
            "KeepFirst",
            "KeepLast",
            "MergeCustom"
          ]
        },
        {
          "name": "EvidenceCheck",
          "docs": "One explicit verification result used by the cutover gate.",
          "variants": [
            "Failed",
            "Passed"
          ]
        },
        {
          "name": "ExportError",
          "docs": "Fail-closed canonical export construction or verification failure.",
          "variants": [
            "BlankSourceAdapter",
            "ZeroSourceSchemaVersion",
            "ZeroChunkSize",
            "UnsupportedFormat",
            "SchemaDigestMismatch",
            "ByteLimit",
            "ChunkLimit",
            "RecordLimit",
            "RecordsPerChunkLimit",
            "NonContiguousChunk",
            "ChunkDigestMismatch",
            "RecordCountMismatch",
            "RootDigestMismatch",
            "CountOverflow",
            "Schema"
          ]
        },
        {
          "name": "ExportMode",
          "docs": "Canonical export use case; all modes retain the same verified artifact core.",
          "variants": [
            "CanonicalSnapshot",
            "DomainExport",
            "PendingClientOperations",
            "MigrationBundle"
          ]
        },
        {
          "name": "IdMappingStrategy",
          "docs": "Identity assignment policy for source records.",
          "variants": [
            "PreserveExistingUuid",
            "DeterministicNamespace",
            "MappingTable",
            "NewUuidWithMap"
          ]
        },
        {
          "name": "ImportJobState",
          "docs": "Durable legal state of one import job.",
          "methods": [
            "pub const fn may_transition_to(self, next: Self) -> bool"
          ],
          "variants": [
            "Planned",
            "Scanning",
            "Transforming",
            "Importing",
            "Verifying",
            "ReadyForCutover",
            "Completed",
            "Failed",
            "Quarantined"
          ]
        },
        {
          "name": "ImportOutcome",
          "docs": "Result of atomically publishing a completely staged canonical import.",
          "variants": [
            "Applied",
            "Duplicate"
          ]
        },
        {
          "name": "ImportStrictness",
          "docs": "Strict or explicitly thresholded import acceptance policy.",
          "methods": [
            "pub fn permits( self, total: u64, quarantined: u64, ) -> Result<bool, ImportWorkflowError>"
          ],
          "variants": [
            "Strict",
            "Tolerant"
          ]
        },
        {
          "name": "ImportWorkflowError",
          "docs": "Pure workflow validation failure.",
          "variants": [
            "InvalidText",
            "ZeroVersion",
            "InvalidStateTransition",
            "TimeRegression",
            "SourceFingerprintChanged",
            "PolicyChanged",
            "CheckpointRegression",
            "InvalidUuid",
            "MissingPersistedMapping",
            "IdentityMappingChanged",
            "InvalidCounts",
            "InvalidPercentage",
            "BatchRecordLimit",
            "BatchByteLimit",
            "Serialization"
          ]
        },
        {
          "name": "MigrationError",
          "docs": "Failure from a complete source export or target import workflow.",
          "variants": [
            "Store",
            "Export"
          ]
        },
        {
          "name": "MigrationMode",
          "docs": "Semantically distinct migration paths. One job uses exactly one mode.",
          "variants": [
            "SeedAuthority",
            "ImportAsOperations",
            "ImportSnapshot",
            "LegacyBridge",
            "StoreToStoreMigration"
          ]
        },
        {
          "name": "MigrationStoreErrorKind",
          "docs": "Retry classification for adapter-owned migration staging/publication failures.",
          "variants": [
            "Transient",
            "Permanent"
          ]
        },
        {
          "name": "QuarantineStatus",
          "docs": "Durable quarantine workflow state.",
          "variants": [
            "Open",
            "Corrected",
            "Waived",
            "Reimported"
          ]
        },
        {
          "name": "SeedVersionPolicy",
          "docs": "Initial concurrency-version treatment for seeded state.",
          "methods": [
            "pub fn resolve( self, trusted_version: Option<EntityVersion>, ) -> Result<EntityVersion, ImportWorkflowError>"
          ],
          "variants": [
            "Initial",
            "PreserveTrusted",
            "DeriveFromImportedHistory"
          ]
        }
      ],
      "functions": [
        {
          "name": "export_source",
          "docs": "Exports one bounded consistent source into a verified canonical artifact."
        },
        {
          "name": "import_verified",
          "docs": "Runs a verified artifact through an adapter-owned resumable staging boundary."
        },
        {
          "name": "plan_entity_order",
          "docs": "Builds a deterministic parent-before-child order."
        },
        {
          "name": "verify_cutover",
          "docs": "Fail-closed cutover gate."
        }
      ],
      "types": [],
      "totalTraits": 8,
      "totalStructs": 30,
      "totalEnums": 18,
      "totalFunctions": 4,
      "totalTypes": 0,
      "cargoToml": "aequora-migration = \"0.1.0\"",
      "exampleCode": "use aequora_migration::*;"
    },
    {
      "name": "aequora-mobile-bindings",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Stable panic-contained Kotlin and Swift binding contract for Aequora mobile",
      "docHeader": "Stable high-level binding surface for generated Kotlin and Swift wrappers. Native generators may map MobileCommand to Kotlin suspending functions/Flows or Swift async functions/AsyncStreams. Raw journal events, cursor mutation, and operation-ledger access are intentionally absent. A concrete C/JNI generator lives in the application release pipeline.",
      "dependencies": [
        "aequora-mobile-runtime"
      ],
      "traits": [
        {
          "name": "MobileBindingHost",
          "docs": "",
          "methods": [
            "fn execute<'life0, 'async_trait>( &'life0 self, command: MobileCommand, ) -> Pin<Box<dyn Future<Output = Result<MobileOutcome, BindingError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "BindingError",
          "docs": "",
          "methods": [
            "pub const fn new(code: BindingErrorCode) -> Self"
          ]
        },
        {
          "name": "MobileBinding",
          "docs": "Panic-contained owner of one logical Rust client/local store.",
          "methods": [
            "pub fn new(host: H, identity: MobileBuildIdentity) -> Result<Self, BindingError>",
            "pub const fn identity(&self) -> &MobileBuildIdentity",
            "pub async fn call( &self, command: MobileCommand, ) -> Result<MobileOutcome, BindingError>"
          ]
        },
        {
          "name": "MobileBuildIdentity",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), BindingError>"
          ]
        },
        {
          "name": "MobileEventBuffer",
          "docs": "Bounded event buffer that coalesces data invalidations by scope.",
          "methods": [
            "pub fn push(&mut self, event: MobileEvent) -> Result<(), BindingError>",
            "pub fn drain(&mut self) -> Vec<MobileEvent>"
          ]
        }
      ],
      "enums": [
        {
          "name": "BindingErrorCode",
          "docs": "",
          "variants": [
            "InvalidInput",
            "IncompatibleAbi",
            "StorageUnavailable",
            "AuthenticationRequired",
            "UpgradeRequired",
            "Busy",
            "Internal"
          ]
        },
        {
          "name": "MobileCommand",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), BindingError>"
          ],
          "variants": [
            "Open",
            "Mutate",
            "SyncNow",
            "SyncOnce",
            "QueryStatus",
            "ResolveConflict",
            "ExportSanitizedDiagnostics"
          ]
        },
        {
          "name": "MobileOutcome",
          "docs": "",
          "variants": [
            "Opened",
            "SavedLocally",
            "SyncCheckpointed",
            "Status",
            "ConflictResolutionQueued",
            "SanitizedDiagnostics"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 4,
      "totalEnums": 3,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-mobile-bindings = \"0.1.0\"",
      "exampleCode": "use aequora_mobile_bindings::*;"
    },
    {
      "name": "aequora-mobile-runtime",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Platform-neutral mobile lifecycle and bounded synchronization contracts for Aequora",
      "docHeader": "Platform-neutral Android and iOS lifecycle, resource, and recovery contracts. This crate deliberately contains no JNI, Apple framework, networking, async runtime, or database dependency. Platform hosts report execution opportunities; durable Aequora storage and synchronization implementations execute the resulting bounded work plan.",
      "dependencies": [],
      "traits": [
        {
          "name": "AppLifecycleSource",
          "docs": "",
          "methods": [
            "fn current_lifecycle(&self) -> AppLifecycle"
          ]
        },
        {
          "name": "BackgroundExecutionHost",
          "docs": "",
          "methods": [
            "fn schedule<'life0, 'async_trait>( &'life0 self, request: BackgroundRequest, ) -> Pin<Box<dyn Future<Output = Result<(), PlatformError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn complete<'life0, 'async_trait>( &'life0 self, retry: bool, ) -> Pin<Box<dyn Future<Output = Result<(), PlatformError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn granted_budget(&self) -> Option<MobileSyncBudget>"
          ]
        },
        {
          "name": "CredentialProvider",
          "docs": "",
          "methods": [
            "fn access_token<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<SecretBytes, PlatformError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "MobileRecoveryStore",
          "docs": "",
          "methods": [
            "fn inspect<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<(StoreVersions, RecoverySnapshot), RecoveryError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn recover_stale_in_flight<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<(), RecoveryError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn migrate_preserving_intent<'life0, 'async_trait>( &'life0 self, from: u32, to: u32, ) -> Pin<Box<dyn Future<Output = Result<(), RecoveryError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn checkpoint_budget_expiration<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<(), RecoveryError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "NetworkMonitor",
          "docs": "",
          "methods": [
            "fn current_network(&self) -> NetworkContext"
          ]
        },
        {
          "name": "PowerMonitor",
          "docs": "",
          "methods": [
            "fn current_power(&self) -> PowerContext"
          ]
        },
        {
          "name": "PushHintSource",
          "docs": "",
          "methods": [
            "fn take_hint(&self) -> Option<PushHint>"
          ]
        },
        {
          "name": "SecureStore",
          "docs": "",
          "methods": [
            "fn create_signing_key<'life0, 'life1, 'async_trait>( &'life0 self, alias: &'life1 str, ) -> Pin<Box<dyn Future<Output = Result<SecureKeyHandle, PlatformError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn store_secret<'life0, 'life1, 'async_trait>( &'life0 self, key: &'life1 SecureKeyHandle, value: SecretBytes, ) -> Pin<Box<dyn Future<Output = Result<(), PlatformError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn load_secret<'life0, 'life1, 'async_trait>( &'life0 self, key: &'life1 SecureKeyHandle, ) -> Pin<Box<dyn Future<Output = Result<SecretBytes, PlatformError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn delete<'life0, 'life1, 'async_trait>( &'life0 self, key: &'life1 SecureKeyHandle, ) -> Pin<Box<dyn Future<Output = Result<(), PlatformError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "MobileCoordinator",
          "docs": "Single-owner, trigger-coalescing mobile scheduler state machine.",
          "methods": [
            "pub fn new(policy: MobilePolicy, context: MobileResourceContext) -> Self",
            "pub const fn state(&self) -> CoordinatorState",
            "pub fn pending_trigger_count(&self) -> usize",
            "pub fn update_context(&mut self, context: MobileResourceContext)",
            "pub fn request_sync(&mut self, trigger: SyncTrigger)",
            "pub fn apply_platform_event( &mut self, event: MobilePlatformEvent, ) -> Result<(), CoordinatorError>",
            "pub fn grant( &mut self, transfer: TransferKind, platform_budget: Option<MobileSyncBudget>, ) -> Result<Option<SyncGrant>, CoordinatorError>",
            "pub fn complete( &mut self, grant: SyncGrant, completion: Completion, ) -> Result<(), CoordinatorError>"
          ]
        },
        {
          "name": "MobileMemoryBudget",
          "docs": "Memory bounds used by streaming sync and coalesced UI delivery.",
          "methods": [
            "pub const STANDARD: Self",
            "pub fn validate(self) -> Result<(), BudgetError>"
          ]
        },
        {
          "name": "MobilePolicy",
          "docs": "",
          "methods": [
            "pub fn decide( self, context: MobileResourceContext, transfer: TransferKind, granted: Option<MobileSyncBudget>, ) -> PolicyDecision",
            "pub const fn may_evict_scope( cache_policy: ScopeCachePolicy, pending_intent: bool, pinned_offline: bool, ) -> bool"
          ]
        },
        {
          "name": "MobileResourceContext",
          "docs": ""
        },
        {
          "name": "MobileSyncBudget",
          "docs": "Hard limits for one opportunistic mobile execution window.",
          "methods": [
            "pub const FOREGROUND: Self",
            "pub const BACKGROUND: Self",
            "pub const LOW_POWER: Self",
            "pub fn validate(self) -> Result<(), BudgetError>",
            "pub fn contains(self, consumption: SyncConsumption) -> bool",
            "pub const fn constrained_by(self, ceiling: Self) -> Self"
          ]
        },
        {
          "name": "NetworkContext",
          "docs": "",
          "methods": [
            "pub const fn available(self) -> bool",
            "pub const fn metered(self) -> bool",
            "pub const fn expensive(self) -> bool",
            "pub const fn constrained(self) -> bool",
            "pub const fn roaming(self) -> bool"
          ]
        },
        {
          "name": "PowerContext",
          "docs": ""
        },
        {
          "name": "PushHint",
          "docs": "Untrusted payload-free scheduling input. It cannot represent domain state or authorization.",
          "methods": [
            "pub fn validate(&self) -> Result<(), PlatformError>"
          ]
        },
        {
          "name": "RecoverySnapshot",
          "docs": ""
        },
        {
          "name": "SecretBytes",
          "docs": "Secret bytes are zeroized on drop and intentionally cannot be serialized or debug-printed.",
          "methods": [
            "pub fn new(value: Vec<u8>) -> Result<Self, PlatformError>",
            "pub fn expose(&self) -> &[u8] ⓘ"
          ]
        },
        {
          "name": "SecureKeyHandle",
          "docs": "",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "StoreVersions",
          "docs": ""
        },
        {
          "name": "SyncConsumption",
          "docs": ""
        },
        {
          "name": "SyncGrant",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "AppLifecycle",
          "docs": "",
          "variants": [
            "Foreground",
            "Background",
            "Suspended",
            "Terminating"
          ]
        },
        {
          "name": "BackgroundRequest",
          "docs": "",
          "variants": [
            "Sync",
            "Maintenance",
            "BlobTransfer"
          ]
        },
        {
          "name": "BatteryClass",
          "docs": "",
          "variants": [
            "Critical",
            "Low",
            "Normal",
            "High"
          ]
        },
        {
          "name": "BudgetError",
          "docs": "",
          "variants": [
            "InvalidSyncBudget",
            "InvalidMemoryBudget"
          ]
        },
        {
          "name": "Completion",
          "docs": "",
          "variants": [
            "Checkpointed",
            "MoreWorkCheckpointed",
            "RetryCheckpointed",
            "NeedsBootstrap",
            "CompatibilityBlocked"
          ]
        },
        {
          "name": "CoordinatorError",
          "docs": "",
          "variants": [
            "AlreadyRunning",
            "StaleGrant",
            "InvalidBudget",
            "GenerationExhausted",
            "InvalidPlatformEvent"
          ]
        },
        {
          "name": "CoordinatorState",
          "docs": "",
          "variants": [
            "Idle",
            "SyncRequested",
            "Running",
            "Backoff",
            "WaitingForNetwork",
            "WaitingForBudget",
            "WaitingForCredentials",
            "NeedsBootstrap",
            "CompatibilityBlocked",
            "StorageBlocked"
          ]
        },
        {
          "name": "MobileEvent",
          "docs": "Coarse events invalidate local views without exposing raw journal records.",
          "variants": [
            "SyncStatusChanged",
            "ConflictCreated",
            "BootstrapProgress",
            "DataChanged",
            "AuthenticationRequired",
            "UpgradeRequired"
          ]
        },
        {
          "name": "MobilePlatformEvent",
          "docs": "All Android/iOS signals enter the Rust scheduler through this normalized boundary.",
          "variants": [
            "LifecycleChanged",
            "NetworkChanged",
            "PowerChanged",
            "StorageChanged",
            "SecureKeysAvailabilityChanged",
            "PushHint",
            "BackgroundBudgetGranted"
          ]
        },
        {
          "name": "MobileStatus",
          "docs": "",
          "variants": [
            "SavedLocally",
            "WaitingForNetwork",
            "Syncing",
            "ServerConfirmed",
            "Conflict",
            "NeedsRebootstrap",
            "UpgradeRequired",
            "StorageCritical",
            "AuthenticationRequired"
          ]
        },
        {
          "name": "NetworkAvailability",
          "docs": "",
          "variants": [
            "Unavailable",
            "Available"
          ]
        },
        {
          "name": "NetworkConstraint",
          "docs": "",
          "variants": [
            "Unconstrained",
            "Constrained"
          ]
        },
        {
          "name": "NetworkCost",
          "docs": "",
          "variants": [
            "Unmetered",
            "Metered",
            "Expensive"
          ]
        },
        {
          "name": "PlatformError",
          "docs": "",
          "variants": [
            "InvalidInput",
            "KeyLocked",
            "Unavailable",
            "Denied",
            "Failed"
          ]
        },
        {
          "name": "PolicyDecision",
          "docs": "",
          "variants": [
            "Run",
            "WaitForNetwork",
            "WaitForBudget",
            "WaitForCredentials",
            "DeferForResources",
            "StorageUnavailable"
          ]
        },
        {
          "name": "PushHintReason",
          "docs": "",
          "variants": [
            "AuthoritativeChange",
            "ScopeChanged",
            "Revocation",
            "UpgradeNotice",
            "SyncRequired"
          ]
        },
        {
          "name": "RecoveryAction",
          "docs": "",
          "variants": [
            "OpenCurrent",
            "RunMigration",
            "RecoverInFlight",
            "ResumeBootstrap",
            "ResumeCoordinator"
          ]
        },
        {
          "name": "RecoveryError",
          "docs": "",
          "variants": [
            "InvalidMetadata",
            "DowngradeRefused",
            "UnsupportedLegacyStore",
            "CursorAheadOfDurability",
            "Store"
          ]
        },
        {
          "name": "RoamingState",
          "docs": "",
          "variants": [
            "Home",
            "Roaming"
          ]
        },
        {
          "name": "ScopeCachePolicy",
          "docs": "",
          "variants": [
            "Required",
            "Recent",
            "OnDemand",
            "NeverPersist"
          ]
        },
        {
          "name": "StoragePressure",
          "docs": "",
          "variants": [
            "Healthy",
            "Low",
            "Critical",
            "Unavailable"
          ]
        },
        {
          "name": "StoreOpenDisposition",
          "docs": "",
          "variants": [
            "Current",
            "Migrate",
            "RefuseDowngrade",
            "UnsupportedLegacy"
          ]
        },
        {
          "name": "SyncClass",
          "docs": "",
          "variants": [
            "Foreground",
            "Background",
            "LowPower"
          ]
        },
        {
          "name": "SyncTrigger",
          "docs": "",
          "variants": [
            "Foreground",
            "NetworkRestored",
            "PushHint",
            "BackgroundTask",
            "Manual",
            "ScheduledMaintenance"
          ]
        },
        {
          "name": "ThermalState",
          "docs": "",
          "variants": [
            "Nominal",
            "Fair",
            "Serious",
            "Critical"
          ]
        },
        {
          "name": "TransferKind",
          "docs": "",
          "variants": [
            "SecurityMetadata",
            "StructuredSync",
            "Snapshot",
            "Blob",
            "Maintenance"
          ]
        }
      ],
      "functions": [
        {
          "name": "classify_startup",
          "docs": "Computes fail-closed startup order from durable metadata."
        }
      ],
      "types": [],
      "totalTraits": 8,
      "totalStructs": 14,
      "totalEnums": 26,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-mobile-runtime = \"0.1.0\"",
      "exampleCode": "use aequora_mobile_runtime::*;"
    },
    {
      "name": "aequora-model",
      "version": "0.1.0",
      "layerId": "layer-8",
      "layerName": "Layer 8: tooling-verification",
      "description": "Database-neutral executable state-machine model for Aequora correctness",
      "docHeader": "Executable, database- and transport-neutral model of Aequora’s semantic protocol. This crate models commits, retries, lost responses, duplicate delivery, client crashes, and two-client conflicts. It deliberately does not model HTTP, SQL, Axum, or a particular local database. Every transition checks the normative invariant registry.",
      "dependencies": [
        "aequora-invariants",
        "proptest"
      ],
      "traits": [],
      "structs": [
        {
          "name": "CanonicalEntity",
          "docs": "Semantic entity state used by the abstract model."
        },
        {
          "name": "ClientId",
          "docs": "Bounded model client identity."
        },
        {
          "name": "ClientModel",
          "docs": "Abstract durable client state."
        },
        {
          "name": "FailureTrace",
          "docs": "Replayable, payload-free RON failure artifact.",
          "methods": [
            "pub fn to_ron(&self) -> Result<String, Error>",
            "pub fn from_ron(encoded: &str) -> Result<Self, SpannedError>",
            "pub fn replay(&self) -> Result<InvariantViolation, ReplayError>"
          ]
        },
        {
          "name": "InvariantViolation",
          "docs": "Stable invariant failure produced after a transition."
        },
        {
          "name": "Model",
          "docs": "Complete semantic state explored by deterministic and exhaustive checks.",
          "methods": [
            "pub fn new(client_count: u8) -> Self",
            "pub fn apply(&mut self, action: ModelAction) -> Result<(), ModelError>",
            "pub fn deterministic_hash(&self) -> Result<[u8; 32], Error>",
            "pub fn check_invariants(&self) -> Result<(), InvariantViolation>",
            "pub fn enabled_actions(&self, bounds: SearchBounds) -> Vec<ModelAction>"
          ]
        },
        {
          "name": "ModelAuthorityTransition",
          "docs": "Minimal failover evidence retained by the executable model."
        },
        {
          "name": "ModelCorrelationId",
          "docs": "Bounded root correlation identity."
        },
        {
          "name": "ModelEntityId",
          "docs": "Bounded model entity identity."
        },
        {
          "name": "ModelEvent",
          "docs": "One immutable authoritative journal event."
        },
        {
          "name": "ModelEventId",
          "docs": "Bounded authoritative event identity."
        },
        {
          "name": "ModelOperation",
          "docs": "Typed local operation retained until an authoritative outcome is reconciled."
        },
        {
          "name": "ModelOperationId",
          "docs": "Bounded model operation identity."
        },
        {
          "name": "ModelRequest",
          "docs": "Request delayed in the intentionally unreliable abstract network."
        },
        {
          "name": "ModelResponse",
          "docs": "Response delayed in the intentionally unreliable abstract network."
        },
        {
          "name": "NetworkModel",
          "docs": "Network state with explicit delay, duplication, dropping, and reordering queues."
        },
        {
          "name": "SearchBounds",
          "docs": "Resource limits for one exhaustive search."
        },
        {
          "name": "SearchReport",
          "docs": "Successful bounded exhaustive-search summary."
        },
        {
          "name": "ServerModel",
          "docs": "Abstract durable authority state."
        }
      ],
      "enums": [
        {
          "name": "ActionError",
          "docs": "Error indicating an action whose preconditions are not met.",
          "variants": [
            "UnknownClient",
            "ClientUnavailable",
            "EmptyOutbox",
            "DuplicateLocalOperation",
            "RetryLineageChanged",
            "WrongExpectedVersion",
            "MissingRequest",
            "MissingResponse",
            "NetworkDisconnected",
            "ServerUnavailable",
            "IncompatibleEpoch",
            "NonContiguousResponse",
            "AmbiguousOldEpoch",
            "InvalidPromotionInstance",
            "FenceExhausted"
          ]
        },
        {
          "name": "ExploreError",
          "docs": "Failure produced by exhaustive exploration.",
          "variants": [
            "Invariant",
            "Serialize"
          ]
        },
        {
          "name": "ModelAction",
          "docs": "Deterministic state transition available to model searches and replay fixtures.",
          "variants": [
            "LocalMutate",
            "SendOperation",
            "Pull",
            "DuplicateRequest",
            "DeliverRequest",
            "DropResponse",
            "DeliverResponse",
            "CrashClient",
            "RestartClient",
            "CrashServer",
            "RestartServer",
            "DisconnectNetwork",
            "ReconnectNetwork",
            "PromoteLossless",
            "PromoteWithDataLoss"
          ]
        },
        {
          "name": "ModelError",
          "docs": "Invalid model action or violated safety invariant.",
          "variants": [
            "Action",
            "Invariant"
          ]
        },
        {
          "name": "ModelOutcome",
          "docs": "Durable outcome recorded by the authority operation ledger.",
          "variants": [
            "Accepted",
            "Conflict"
          ]
        },
        {
          "name": "ReplayError",
          "docs": "Failure to reproduce a versioned model trace exactly.",
          "variants": [
            "UnsupportedModelVersion",
            "InitialStateHashMismatch",
            "Serialize",
            "Action",
            "EarlyViolation",
            "InvariantMismatch",
            "NoViolation"
          ]
        }
      ],
      "functions": [
        {
          "name": "explore",
          "docs": "Exhaustively explores enabled failure interleavings from one initialized model."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 19,
      "totalEnums": 6,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-model = \"0.1.0\"",
      "exampleCode": "use aequora_model::*;"
    },
    {
      "name": "aequora-observability",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Official Aequora component: aequora-observability",
      "docHeader": "Payload-free metrics and optional structured tracing hooks.",
      "dependencies": [
        "tracing",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "Observer",
          "docs": "Application-provided metrics/tracing boundary.",
          "methods": [
            "fn record(&self, event: MetricEvent)",
            "fn record_with_context(&self, _context: TraceContext, event: MetricEvent)"
          ]
        }
      ],
      "structs": [
        {
          "name": "AtomicMetrics",
          "docs": "Lock-free aggregate counters suitable for health/admin endpoints.",
          "methods": [
            "pub fn snapshot(&self) -> MetricsSnapshot"
          ]
        },
        {
          "name": "MetricsSnapshot",
          "docs": "Point-in-time aggregate values."
        },
        {
          "name": "NoopObserver",
          "docs": "Observer used when instrumentation is not configured."
        },
        {
          "name": "TraceContext",
          "docs": "Non-sensitive identifiers that correlate one synchronization request across layers."
        },
        {
          "name": "TracingObserver",
          "docs": "Structured tracing observer that deliberately excludes domain payloads and IDs."
        }
      ],
      "enums": [
        {
          "name": "AuditEventKind",
          "docs": "Payload-free canonical audit and explainability lifecycle category.",
          "variants": [
            "Committed",
            "QueryAuthorized",
            "QueryForbidden",
            "IntegrityFailure",
            "AnchorCreated"
          ]
        },
        {
          "name": "CryptoEventKind",
          "docs": "Payload-free cryptographic lifecycle and verification category.",
          "variants": [
            "ArtifactVerified",
            "SignatureVerifyFailed",
            "DecryptFailed",
            "KeyRotated",
            "KeyRevoked",
            "PolicyRejected"
          ]
        },
        {
          "name": "GovernanceEventKind",
          "docs": "Payload-free data-governance lifecycle category.",
          "variants": [
            "CandidatePlanned",
            "Purged",
            "Held",
            "ErasureBlocked",
            "PartiallyCompleted",
            "Verified",
            "RestoreBlocked"
          ]
        },
        {
          "name": "ImportEventKind",
          "docs": "Payload-free bulk migration lifecycle category.",
          "variants": [
            "Planned",
            "BatchCommitted",
            "BatchDuplicate",
            "Quarantined",
            "Verified",
            "CutoverBlocked",
            "Completed",
            "Failed"
          ]
        },
        {
          "name": "IntegrityOutcomeKind",
          "docs": "Stable anti-entropy verification and repair result category.",
          "variants": [
            "Match",
            "Mismatch",
            "Repaired",
            "Quarantined",
            "Failed"
          ]
        },
        {
          "name": "LargeBootstrapEventKind",
          "docs": "Payload-free large snapshot bootstrap lifecycle category.",
          "variants": [
            "Started",
            "Resumed",
            "ChunkVerified",
            "ChunkRetry",
            "ActivationBlocked",
            "Activated",
            "Completed",
            "Failed"
          ]
        },
        {
          "name": "LiveEventKind",
          "docs": "Payload-free live acceleration and ephemeral-presence lifecycle category.",
          "variants": [
            "Connected",
            "Disconnected",
            "HintPublished",
            "HintReceived",
            "HintCoalesced",
            "HintDropped",
            "BrokerError",
            "FallbackPoll",
            "PresenceUpdated",
            "PresenceExpired"
          ]
        },
        {
          "name": "LocalCoordinationEventKind",
          "docs": "Payload-free durable local leadership lifecycle category.",
          "variants": [
            "Acquired",
            "Renewed",
            "Lost",
            "StaleFenceRejected",
            "Released"
          ]
        },
        {
          "name": "MetricEvent",
          "docs": "Payload-free synchronization lifecycle event.",
          "variants": [
            "ClientState",
            "ClientExchange",
            "ServerExchange",
            "TransportBytes",
            "ServerPhase",
            "ServerTransaction",
            "BootstrapPage",
            "ClientRetry",
            "ServerJournalLag",
            "ComputeOffload",
            "ServerOverloaded",
            "ServerTenantOverloaded",
            "ServerTenantRateLimited",
            "ServerBodyReadTimedOut",
            "ServerBodyTooLarge"
          ]
        },
        {
          "name": "OutcomeKind",
          "docs": "Stable result category for metrics and retry analysis.",
          "variants": [
            "Success",
            "TransientFailure",
            "PermanentFailure"
          ]
        },
        {
          "name": "ProfileEventKind",
          "docs": "Payload-free consistency-profile registration and compatibility lifecycle category.",
          "variants": [
            "Registered",
            "ManifestVerified",
            "CapabilityRejected",
            "CompatibilityRejected"
          ]
        },
        {
          "name": "ReplayEventKind",
          "docs": "Payload-free deterministic execution and replay lifecycle category.",
          "variants": [
            "BundleVerified",
            "DecisionVerified",
            "DecisionDiverged",
            "HandlerVersionMismatch",
            "Unsupported"
          ]
        },
        {
          "name": "SchedulerEventKind",
          "docs": "Payload-free client scheduler lifecycle category.",
          "variants": [
            "Selected",
            "Deferred",
            "BatchIncreased",
            "OverloadBackoff"
          ]
        },
        {
          "name": "ScopeEventKind",
          "docs": "Payload-free subscription/scope lifecycle category.",
          "variants": [
            "Resolved",
            "Expanded",
            "Contracted",
            "Revoked",
            "TransitionFailed"
          ]
        },
        {
          "name": "ServerPhaseKind",
          "docs": "Timed server pipeline phase.",
          "variants": [
            "Validation",
            "Execution",
            "Database"
          ]
        },
        {
          "name": "TransactionOutcomeKind",
          "docs": "Result of one authoritative operation transaction attempt.",
          "variants": [
            "Applied",
            "Duplicate",
            "VersionChanged",
            "Failed"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 5,
      "totalEnums": 16,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-observability = \"0.1.0\"",
      "exampleCode": "use aequora_observability::*;"
    },
    {
      "name": "aequora-operation",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Stable application operation contracts for Aequora",
      "docHeader": "Stable, storage- and transport-neutral application operation contracts. This crate is the manual API behind any operation derive macro. It deliberately does not expose journal records, cursors, database transactions, or protocol envelopes.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [
        {
          "name": "Operation",
          "docs": "Application operation submitted through the high-level SDK.",
          "methods": [
            "fn encode(&self) -> Result<Vec<u8>, OperationEncodingError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "EncodedOperation",
          "docs": "Encoded operation accepted by adapter SDK implementations.",
          "methods": [
            "pub fn from_operation<O: Operation>( operation: &O, ) -> Result<Self, OperationEncodingError>",
            "pub const fn operation_id(&self) -> OperationId",
            "pub const fn kind(&self) -> OperationKind",
            "pub const fn schema_version(&self) -> OperationSchemaVersion",
            "pub fn payload(&self) -> &[u8] ⓘ"
          ]
        },
        {
          "name": "EntityRef",
          "docs": "Stable reference to an application entity involved in a conflict."
        },
        {
          "name": "MutationReceipt",
          "docs": "Receipt returned only after the local adapter reports durable intent.",
          "methods": [
            "pub const fn new( operation_id: OperationId, local_status: LocalCommitStatus, ) -> Self",
            "pub const fn operation_id(self) -> OperationId",
            "pub const fn local_status(self) -> LocalCommitStatus"
          ]
        },
        {
          "name": "OperationEncodingError",
          "docs": "Bounded failure returned by an application payload encoder."
        },
        {
          "name": "OperationKind",
          "docs": "Stable registry identity for an application operation kind. Zero is reserved.",
          "methods": [
            "pub const fn from_static(value: u32) -> Self",
            "pub const fn new(value: u32) -> Result<Self, OperationContractError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "OperationSchemaVersion",
          "docs": "Version of one application operation’s payload schema. Zero is reserved.",
          "methods": [
            "pub const fn from_static(value: u16) -> Self",
            "pub const fn new(value: u16) -> Result<Self, OperationContractError>",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "OperationUpdate",
          "docs": "Advisory operation-state notification. Durable state remains queryable."
        }
      ],
      "enums": [
        {
          "name": "LocalCommitStatus",
          "docs": "Local durability result. It never implies authoritative acceptance.",
          "variants": [
            "SavedLocally",
            "Superseded"
          ]
        },
        {
          "name": "OperationContractError",
          "docs": "Failure while creating or validating a public operation contract.",
          "variants": [
            "ReservedKind",
            "ReservedSchemaVersion"
          ]
        },
        {
          "name": "OperationState",
          "docs": "Stable, high-level lifecycle of a submitted operation.",
          "variants": [
            "Pending",
            "InFlight",
            "AuthoritativeAccepted",
            "Rejected",
            "Conflict",
            "Superseded"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 7,
      "totalEnums": 3,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-operation = \"0.1.0\"",
      "exampleCode": "use aequora_operation::*;"
    },
    {
      "name": "aequora-partition",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Official Aequora component: aequora-partition",
      "docHeader": "Server-owned policy expressions for opaque partial-synchronization partitions.",
      "dependencies": [
        "aequora-protocol"
      ],
      "traits": [],
      "structs": [
        {
          "name": "PartitionHierarchy",
          "docs": "Acyclic parent/child relationships between otherwise opaque selectors.",
          "methods": [
            "pub fn add_child( &mut self, parent: Partition, child: Partition, ) -> Result<(), PartitionPolicyError>",
            "pub fn is_descendant(&self, ancestor: &Partition, candidate: &Partition) -> bool"
          ]
        },
        {
          "name": "PartitionPolicy",
          "docs": "Validated bounded expression and optional application hierarchy.",
          "methods": [
            "pub fn new( expression: PartitionExpression, hierarchy: PartitionHierarchy, maximum_nodes: usize, ) -> Result<Self, PartitionPolicyError>",
            "pub fn allows(&self, requested: &[Partition]) -> bool"
          ]
        }
      ],
      "enums": [
        {
          "name": "PartitionExpression",
          "docs": "Boolean policy expression evaluated against client-requested partition selectors.",
          "variants": [
            "Any",
            "Exact",
            "Kind",
            "DescendantOf",
            "All",
            "AnyOf",
            "Not"
          ]
        },
        {
          "name": "PartitionPolicyError",
          "docs": "Invalid server-side partition policy configuration.",
          "variants": [
            "TooComplex",
            "HierarchyCycle"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 2,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-partition = \"0.1.0\"",
      "exampleCode": "use aequora_partition::*;"
    },
    {
      "name": "aequora-performance",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Runtime-neutral performance, memory-budget, and benchmark policy for Aequora",
      "docHeader": "Runtime-neutral performance and memory policy for Aequora hot paths. This crate deliberately owns limits, reproducible workload descriptions, and bounded data structures, but no Tokio executor, Rayon pool, transport, or database adapter. Edge crates map the policy into their runtime-specific implementations.",
      "dependencies": [
        "aequora-invariants"
      ],
      "traits": [],
      "structs": [
        {
          "name": "BenchmarkEnvironment",
          "docs": "Environment metadata required for reproducible reports."
        },
        {
          "name": "BoundedQueue",
          "docs": "FIFO queue with independent item and byte caps. Callers supply retained weight explicitly.",
          "methods": [
            "pub fn new(max_items: usize, max_bytes: usize) -> Result<Self, PerformanceError>",
            "pub fn try_push( &mut self, value: T, retained_bytes: usize, ) -> Result<(), PerformanceError>",
            "pub fn pop(&mut self) -> Option<T>",
            "pub fn len(&self) -> usize",
            "pub const fn used_bytes(&self) -> usize",
            "pub fn is_empty(&self) -> bool"
          ]
        },
        {
          "name": "CpuBudget",
          "docs": "Dedicated CPU-pool and submission bounds."
        },
        {
          "name": "HotQueryContract",
          "docs": "Provider-neutral query shape; adapter certification maps these logical columns to its schema."
        },
        {
          "name": "ImmutableRegistry",
          "docs": "Immutable, versioned registry snapshot for lock-free shared hot-path reads.",
          "methods": [
            "pub fn new( generation: u64, values: BTreeMap<K, V>, ) -> Result<Self, PerformanceError>",
            "pub const fn generation(&self) -> u64",
            "pub fn get(&self, key: &K) -> Option<&V>",
            "pub fn len(&self) -> usize",
            "pub fn is_empty(&self) -> bool"
          ]
        },
        {
          "name": "InvalidationCoalescer",
          "docs": "Coalesces repeated UI invalidations and falls back to one full refresh when its bound fills.",
          "methods": [
            "pub fn new(maximum: usize) -> Result<Self, PerformanceError>",
            "pub fn invalidate(&mut self, key: K)",
            "pub fn drain(&mut self) -> Option<Vec<K>>"
          ]
        },
        {
          "name": "MemoryBudget",
          "docs": "Explicit peak budgets for each independently retained memory domain."
        },
        {
          "name": "PagedView",
          "docs": "One query-derived UI page. It cannot grow beyond its configured page size.",
          "methods": [
            "pub fn new(maximum: usize) -> Result<Self, PerformanceError>",
            "pub fn replace( &mut self, items: Vec<T>, next_offset: Option<u64>, ) -> Result<(), PerformanceError>",
            "pub fn items(&self) -> &[T]"
          ]
        },
        {
          "name": "PerformancePolicy",
          "docs": "Complete runtime-neutral Part 19 policy.",
          "methods": [
            "pub const fn for_profile(profile: PerformanceProfile) -> Self",
            "pub const fn validate(self) -> Result<(), PerformanceError>"
          ]
        },
        {
          "name": "PerformanceReport",
          "docs": "Reproducible performance result bound to one workload digest.",
          "methods": [
            "pub fn validate(&self) -> Result<(), PerformanceError>"
          ]
        },
        {
          "name": "PhaseMeasurement",
          "docs": "One phase’s aggregate metrics. IDs and tenant labels are intentionally absent."
        },
        {
          "name": "PressureDecision",
          "docs": "Deterministic optional-work response to memory pressure."
        },
        {
          "name": "ReactiveViewBudget",
          "docs": "Bounds for query-derived reactive view state."
        },
        {
          "name": "Regression",
          "docs": "One attributed threshold failure."
        },
        {
          "name": "RegressionPolicy",
          "docs": "Noise-tolerant relative regression thresholds in basis points (10_000 = 100%)."
        },
        {
          "name": "StreamBudget",
          "docs": "Limits for a streaming large-object pipeline.",
          "methods": [
            "pub const fn pipeline_bytes(self) -> usize"
          ]
        },
        {
          "name": "WorkloadManifest",
          "docs": "Fixed-seed, bounded performance workload description.",
          "methods": [
            "pub fn validate(&self) -> Result<(), PerformanceError>",
            "pub fn digest(&self) -> Result<[u8; 32], PerformanceError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "BenchmarkKind",
          "docs": "Benchmark layers are deliberately separate so microbenchmark speed cannot certify semantics.",
          "variants": [
            "Micro",
            "Component",
            "Database",
            "EndToEnd",
            "Soak"
          ]
        },
        {
          "name": "HotQuery",
          "docs": "Required database query/index characteristics for a production adapter.",
          "variants": [
            "JournalAfterCursor",
            "PendingOutbox",
            "DueRetry",
            "EntityVersion",
            "SnapshotPage"
          ]
        },
        {
          "name": "MeasuredPhase",
          "docs": "Low-cardinality measured phase.",
          "variants": [
            "Decode",
            "Authorization",
            "Validation",
            "Planning",
            "Database",
            "Encode",
            "Reconciliation",
            "Snapshot",
            "Blob"
          ]
        },
        {
          "name": "MemoryPressure",
          "docs": "Memory pressure is a scheduling hint, never permission to weaken correctness.",
          "methods": [
            "pub const fn decision(self) -> PressureDecision"
          ],
          "variants": [
            "Normal",
            "Elevated",
            "Critical"
          ]
        },
        {
          "name": "PerformanceError",
          "docs": "Failure from a bounded performance-policy primitive.",
          "variants": [
            "InvalidPolicy",
            "ItemTooLarge",
            "QueueFull",
            "ViewPageTooLarge",
            "ZeroGeneration",
            "InvalidWorkload",
            "InvalidReport",
            "InvalidRegressionPolicy"
          ]
        },
        {
          "name": "PerformanceProfile",
          "docs": "Conservative runtime shapes. A profile chooses defaults, never an unbounded mode.",
          "variants": [
            "MobileLowMemory",
            "Desktop",
            "ServerStandard",
            "ServerHighThroughput"
          ]
        },
        {
          "name": "RegressionMetric",
          "docs": "",
          "variants": [
            "LatencyPerOperation",
            "AllocationPerOperation",
            "PeakResidentMemory",
            "IoPerOperation"
          ]
        },
        {
          "name": "WorkloadProfile",
          "docs": "Stable workload scenarios from Part 19.",
          "variants": [
            "SchoolDayMorning",
            "FeePaymentPeak",
            "MassReconnect",
            "LargeBootstrap",
            "BulkImport",
            "LowBandwidthMobile"
          ]
        }
      ],
      "functions": [
        {
          "name": "compare_reports",
          "docs": "Compares reports from the same fixed workload and attributes each regression to a phase."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 17,
      "totalEnums": 8,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-performance = \"0.1.0\"",
      "exampleCode": "use aequora_performance::*;"
    },
    {
      "name": "aequora-platform-android",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Thin Android host normalization contracts for the Aequora mobile runtime",
      "docHeader": "Android-specific normalization and packaging policy. JNI, Context, WorkManager, ConnectivityManager, and Keystore objects remain in the Android host. This crate validates their inputs and translates them to platform-neutral Rust values.",
      "dependencies": [
        "aequora-mobile-runtime"
      ],
      "traits": [],
      "structs": [
        {
          "name": "AndroidNetworkState",
          "docs": ""
        },
        {
          "name": "AndroidPowerState",
          "docs": ""
        },
        {
          "name": "AndroidStorePolicy",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), AndroidAdapterError>"
          ]
        },
        {
          "name": "WorkManagerGrant",
          "docs": "",
          "methods": [
            "pub fn budget(self) -> Result<MobileSyncBudget, AndroidAdapterError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "AndroidAdapterError",
          "docs": "",
          "variants": [
            "InvalidGrant",
            "UnsafeStorePolicy"
          ]
        },
        {
          "name": "AndroidCongestion",
          "docs": "",
          "variants": [
            "NotCongested",
            "Congested"
          ]
        },
        {
          "name": "AndroidConnectivity",
          "docs": "",
          "variants": [
            "Unavailable",
            "Validated"
          ]
        },
        {
          "name": "AndroidLifecycle",
          "docs": "",
          "variants": [
            "Resumed",
            "Started",
            "Stopped",
            "Destroyed"
          ]
        },
        {
          "name": "AndroidNetworkCost",
          "docs": "",
          "variants": [
            "Unmetered",
            "Metered"
          ]
        },
        {
          "name": "AndroidTransport",
          "docs": "",
          "variants": [
            "Direct",
            "Vpn"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 6,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-platform-android = \"0.1.0\"",
      "exampleCode": "use aequora_platform_android::*;"
    },
    {
      "name": "aequora-platform-ios",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Thin iOS host normalization contracts for the Aequora mobile runtime",
      "docHeader": "iOS-specific normalization and packaging policy. Swift/Objective-C owns BGTaskScheduler, NWPathMonitor, Keychain, file-protection, and share sheet calls. This crate keeps those framework types outside synchronization semantics.",
      "dependencies": [
        "aequora-mobile-runtime"
      ],
      "traits": [],
      "structs": [
        {
          "name": "BgTaskGrant",
          "docs": "",
          "methods": [
            "pub fn budget(self) -> Result<MobileSyncBudget, IosAdapterError>"
          ]
        },
        {
          "name": "IosNetworkPath",
          "docs": ""
        },
        {
          "name": "IosPowerState",
          "docs": ""
        },
        {
          "name": "IosStorePolicy",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), IosAdapterError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "FileProtection",
          "docs": "",
          "variants": [
            "Complete",
            "CompleteUnlessOpen",
            "CompleteUntilFirstAuthentication",
            "None"
          ]
        },
        {
          "name": "IosAdapterError",
          "docs": "",
          "variants": [
            "InvalidGrant",
            "UnsafeStorePolicy"
          ]
        },
        {
          "name": "IosLifecycle",
          "docs": "",
          "variants": [
            "Active",
            "Inactive",
            "Background",
            "Suspended",
            "Terminating"
          ]
        },
        {
          "name": "IosNetworkCost",
          "docs": "",
          "variants": [
            "Unmetered",
            "Metered",
            "Expensive"
          ]
        },
        {
          "name": "IosPathConstraint",
          "docs": "",
          "variants": [
            "Unconstrained",
            "Constrained"
          ]
        },
        {
          "name": "IosPathStatus",
          "docs": "",
          "variants": [
            "Unsatisfied",
            "Satisfied"
          ]
        },
        {
          "name": "IosThermalState",
          "docs": "",
          "variants": [
            "Nominal",
            "Fair",
            "Serious",
            "Critical"
          ]
        },
        {
          "name": "IosTransport",
          "docs": "",
          "variants": [
            "Wifi",
            "Cellular",
            "Other"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 8,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-platform-ios = \"0.1.0\"",
      "exampleCode": "use aequora_platform_ios::*;"
    },
    {
      "name": "aequora-platform-linux",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Linux desktop integration policy normalization for Aequora",
      "docHeader": "Linux XDG, Secret Service, local socket, and user-autostart policy contracts.",
      "dependencies": [
        "aequora-desktop-runtime"
      ],
      "traits": [],
      "structs": [
        {
          "name": "LinuxNetwork",
          "docs": ""
        },
        {
          "name": "LinuxPaths",
          "docs": "",
          "methods": [
            "pub fn from_xdg( app: &str, data: &Path, cache: &Path, config: &Path, runtime: &Path, ) -> Result<Self, LinuxError>",
            "pub fn socket_path(&self) -> PathBuf"
          ]
        },
        {
          "name": "LinuxReleasePolicy",
          "docs": "",
          "methods": [
            "pub const fn validate(self) -> Result<(), LinuxError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "LinuxAutostart",
          "docs": "",
          "variants": [
            "Disabled",
            "XdgAutostart",
            "UserSystemd"
          ]
        },
        {
          "name": "LinuxConnectivity",
          "docs": "",
          "variants": [
            "Disconnected",
            "Connected"
          ]
        },
        {
          "name": "LinuxCost",
          "docs": "",
          "variants": [
            "Unmetered",
            "Metered"
          ]
        },
        {
          "name": "LinuxError",
          "docs": "",
          "variants": [
            "UnsafePath",
            "SecureStoreUnavailable",
            "UnsignedPackage"
          ]
        },
        {
          "name": "LinuxPackage",
          "docs": "",
          "variants": [
            "AppImage",
            "Flatpak",
            "NativePackage",
            "PortableTarball"
          ]
        },
        {
          "name": "LinuxRoute",
          "docs": "",
          "variants": [
            "Direct",
            "Vpn",
            "CaptivePortal"
          ]
        },
        {
          "name": "LinuxSecureStore",
          "docs": "",
          "methods": [
            "pub const fn require_secure(self) -> Result<(), LinuxError>"
          ],
          "variants": [
            "SecretService",
            "PassphraseEncrypted",
            "Unavailable"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 3,
      "totalEnums": 7,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-platform-linux = \"0.1.0\"",
      "exampleCode": "use aequora_platform_linux::*;"
    },
    {
      "name": "aequora-platform-macos",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "macOS desktop integration policy normalization for Aequora",
      "docHeader": "macOS Application Support, Keychain, local socket, and LaunchAgent policy contracts.",
      "dependencies": [
        "aequora-desktop-runtime"
      ],
      "traits": [],
      "structs": [
        {
          "name": "MacosNetwork",
          "docs": ""
        },
        {
          "name": "MacosPaths",
          "docs": "",
          "methods": [
            "pub fn from_home(bundle_id: &str, home: &Path) -> Result<Self, MacosError>"
          ]
        },
        {
          "name": "MacosReleasePolicy",
          "docs": "",
          "methods": [
            "pub const fn validate(self) -> Result<(), MacosError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "MacosAutostart",
          "docs": "",
          "variants": [
            "Disabled",
            "LaunchAgent",
            "LoginItem"
          ]
        },
        {
          "name": "MacosConnectivity",
          "docs": "",
          "variants": [
            "Unsatisfied",
            "Satisfied"
          ]
        },
        {
          "name": "MacosCost",
          "docs": "",
          "variants": [
            "Unmetered",
            "Expensive"
          ]
        },
        {
          "name": "MacosError",
          "docs": "",
          "variants": [
            "UnsafePath",
            "UntrustedPackage"
          ]
        },
        {
          "name": "MacosPackage",
          "docs": "",
          "variants": [
            "AppBundle",
            "Dmg",
            "Pkg"
          ]
        },
        {
          "name": "MacosRoute",
          "docs": "",
          "variants": [
            "Direct",
            "Vpn",
            "CaptivePortal"
          ]
        },
        {
          "name": "MacosSecureStore",
          "docs": "",
          "variants": [
            "KeychainThisUser"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 3,
      "totalEnums": 7,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-platform-macos = \"0.1.0\"",
      "exampleCode": "use aequora_platform_macos::*;"
    },
    {
      "name": "aequora-platform-windows",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Windows desktop integration policy normalization for Aequora",
      "docHeader": "Windows LocalAppData, Credential Manager/DPAPI, named-pipe, and startup policy contracts.",
      "dependencies": [
        "aequora-desktop-runtime"
      ],
      "traits": [],
      "structs": [
        {
          "name": "WindowsNetwork",
          "docs": ""
        },
        {
          "name": "WindowsPaths",
          "docs": "",
          "methods": [
            "pub fn from_user_roots( app: &str, local_app_data: &Path, roaming_app_data: &Path, ) -> Result<Self, WindowsError>"
          ]
        },
        {
          "name": "WindowsReleasePolicy",
          "docs": "",
          "methods": [
            "pub const fn validate(self) -> Result<(), WindowsError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "WindowsAutostart",
          "docs": "",
          "variants": [
            "Disabled",
            "StartupTask",
            "UserService"
          ]
        },
        {
          "name": "WindowsConnectivity",
          "docs": "",
          "variants": [
            "Disconnected",
            "Connected"
          ]
        },
        {
          "name": "WindowsCost",
          "docs": "",
          "variants": [
            "Unmetered",
            "Metered"
          ]
        },
        {
          "name": "WindowsError",
          "docs": "",
          "variants": [
            "UnsafePath",
            "UnsafeIdentity",
            "UnsignedPackage"
          ]
        },
        {
          "name": "WindowsPackage",
          "docs": "",
          "variants": [
            "Msix",
            "Msi",
            "PortableZip"
          ]
        },
        {
          "name": "WindowsRoute",
          "docs": "",
          "variants": [
            "Direct",
            "Vpn",
            "CaptivePortal"
          ]
        },
        {
          "name": "WindowsSecureStore",
          "docs": "",
          "variants": [
            "CredentialManager",
            "DpapiCurrentUser"
          ]
        }
      ],
      "functions": [
        {
          "name": "named_pipe",
          "docs": "Returns a per-user named pipe; its host must apply an owner-only ACL."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 3,
      "totalEnums": 7,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-platform-windows = \"0.1.0\"",
      "exampleCode": "use aequora_platform_windows::*;"
    },
    {
      "name": "aequora-policy",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Validated runtime policy snapshots and safe policy merge rules for Aequora",
      "docHeader": "Runtime-operational policy, coherent generations, and field-specific safe merge rules.",
      "dependencies": [],
      "traits": [
        {
          "name": "RuntimeConfigStore",
          "docs": "Read boundary for a coherent runtime configuration snapshot.",
          "methods": [
            "fn current(&self) -> Arc<PolicySnapshot>"
          ]
        }
      ],
      "structs": [
        {
          "name": "AtomicRuntimeConfigStore",
          "docs": "Lock-backed atomic publication of immutable Arc snapshots.",
          "methods": [
            "pub fn new(initial: PolicySnapshot) -> Self",
            "pub fn reload( &self, candidate: RuntimePolicy, ) -> Result<Arc<PolicySnapshot>, PolicyError>"
          ]
        },
        {
          "name": "BatchSize",
          "docs": "Validated batch bound in the inclusive range 1..=4096.",
          "methods": [
            "pub fn new(value: u16) -> Result<Self, PolicyError>",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "ConfigDigest",
          "docs": "Digest of non-secret effective semantic policy.",
          "methods": [
            "pub const fn from_bytes(bytes: [u8; 32]) -> Self",
            "pub const fn as_bytes(&self) -> &[u8; 32]"
          ]
        },
        {
          "name": "ConfigGeneration",
          "docs": "Monotonically increasing identifier for one complete effective policy snapshot.",
          "methods": [
            "pub fn next(self) -> Result<Self, PolicyError>"
          ]
        },
        {
          "name": "LayerPolicy",
          "docs": "Layered product/runtime policy. Merge semantics are field-specific and deny-wins."
        },
        {
          "name": "PolicyChange",
          "docs": "One changed setting and its activation class."
        },
        {
          "name": "PolicySnapshot",
          "docs": "One complete immutable runtime-policy generation.",
          "methods": [
            "pub fn new( generation: ConfigGeneration, policy: RuntimePolicy, ) -> Result<Self, PolicyError>"
          ]
        },
        {
          "name": "RuntimePolicy",
          "docs": "Runtime settings that tune progress and resource use without changing correctness semantics.",
          "methods": [
            "pub fn validate(&self) -> Result<(), PolicyError>"
          ]
        },
        {
          "name": "TimeoutMillis",
          "docs": "Explicit millisecond duration bounded to seven days.",
          "methods": [
            "pub fn new(value: u64) -> Result<Self, PolicyError>",
            "pub const fn get(self) -> u64"
          ]
        },
        {
          "name": "WorkerLimit",
          "docs": "Validated non-zero worker count in the inclusive range 1..=1024.",
          "methods": [
            "pub fn new(value: u16) -> Result<Self, PolicyError>",
            "pub const fn get(self) -> u16"
          ]
        }
      ],
      "enums": [
        {
          "name": "ChangeClass",
          "docs": "Safety classification applied to a candidate change.",
          "variants": [
            "Reloadable",
            "RestartRequired",
            "Forbidden",
            "SecuritySensitive"
          ]
        },
        {
          "name": "LogLevel",
          "docs": "Safe log-level choices.",
          "variants": [
            "Error",
            "Warn",
            "Info",
            "Debug",
            "Trace"
          ]
        },
        {
          "name": "MutabilityClass",
          "docs": "Lifecycle class of one configuration setting.",
          "variants": [
            "Reloadable",
            "RestartRequired",
            "StartupOnly",
            "ImmutableAfterInitialization"
          ]
        },
        {
          "name": "PolicyError",
          "docs": "Runtime policy validation or publication failure.",
          "variants": [
            "OutOfBounds",
            "Encoding",
            "GenerationExhausted",
            "RestartRequired",
            "StaleGeneration",
            "StorePoisoned"
          ]
        }
      ],
      "functions": [
        {
          "name": "diff_runtime_policy",
          "docs": "Classifies changes between two policy values."
        },
        {
          "name": "merge_policy",
          "docs": "Computes the safe intersection of a higher and lower policy layer."
        }
      ],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 10,
      "totalEnums": 4,
      "totalFunctions": 2,
      "totalTypes": 0,
      "cargoToml": "aequora-policy = \"0.1.0\"",
      "exampleCode": "use aequora_policy::*;"
    },
    {
      "name": "aequora-profile",
      "version": "0.1.0",
      "layerId": "layer-3",
      "layerName": "Layer 3: storage-contracts",
      "description": "Validated aggregate and operation consistency profiles for Aequora",
      "docHeader": "Coherent, validated consistency profiles for aggregates and operations. Profiles bind versioning, conflict, rebase, compaction, deletion, ordering, audit, snapshot, scope, retry, and adapter requirements into one semantic contract. They are not database isolation levels, scheduler classes, authorization roles, or UI modes.",
      "dependencies": [
        "aequora-protocol",
        "aequora-queue",
        "aequora-store",
        "proptest"
      ],
      "traits": [
        {
          "name": "AggregateDefinition",
          "docs": "Trait implemented by AequoraAggregate derive and usable by custom builders."
        },
        {
          "name": "OperationProfileDefinition",
          "docs": "Optional operation-profile metadata emitted by AequoraOperation derive."
        }
      ],
      "structs": [
        {
          "name": "AdapterProfileCapabilities",
          "docs": "Deployment declaration checked before a registry becomes active.",
          "methods": [
            "pub fn from_transactions(transactions: TransactionCapabilities) -> Self",
            "pub fn with(self, capability: ProfileCapability) -> Self"
          ]
        },
        {
          "name": "AggregateProfile",
          "docs": "Registered aggregate contract and its domain-risk classification.",
          "methods": [
            "pub fn validate(&self) -> Result<(), ProfileError>"
          ]
        },
        {
          "name": "AggregateProfileBuilder",
          "docs": "Builder ergonomics for one aggregate registration.",
          "methods": [
            "pub const fn risk(self, risk: DomainRisk) -> Self",
            "pub const fn version(self, version: ProfileVersion) -> Self",
            "pub fn custom_profile(self, profile: ConsistencyProfile) -> Self",
            "pub fn build(self) -> Result<AggregateProfile, ProfileError>"
          ]
        },
        {
          "name": "AggregateProfileId",
          "docs": "Stable non-zero application aggregate identity.",
          "methods": [
            "pub const fn from_static(value: u16) -> Self",
            "pub const fn new(value: u16) -> Result<Self, ProfileError>",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "ConsistencyProfile",
          "docs": "Complete aggregate-level semantic contract.",
          "methods": [
            "pub fn built_in(kind: ConsistencyProfileKind) -> Self",
            "pub fn validate(&self) -> Result<(), ProfileError>"
          ]
        },
        {
          "name": "CustomProfileBuilder",
          "docs": "Builder that requires explicit advanced opt-in before overriding a built-in profile.",
          "methods": [
            "pub const fn new(base: ConsistencyProfileKind) -> Self",
            "pub const fn advanced_opt_in(self) -> Self",
            "pub fn overrides(self, overrides: ProfileOverrides) -> Self",
            "pub fn build(self) -> Result<ConsistencyProfile, ProfileError>"
          ]
        },
        {
          "name": "OperationProfileBuilder",
          "docs": "Builder ergonomics for one operation registration.",
          "methods": [
            "pub const fn compaction(self, value: CompactionPolicy) -> Self",
            "pub const fn rebase(self, value: RebasePolicy) -> Self",
            "pub const fn ordering(self, value: OrderingPolicy) -> Self",
            "pub const fn origin(self, value: OperationOrigin) -> Self",
            "pub const fn audit(self, value: AuditPolicy) -> Self",
            "pub const fn version(self, value: ProfileVersion) -> Self",
            "pub fn build(self) -> OperationSemanticProfile"
          ]
        },
        {
          "name": "OperationSemanticProfile",
          "docs": "Operation-level semantics that inherit aggregate conflict/delete/version/snapshot policy."
        },
        {
          "name": "ProfileManifest",
          "docs": "Sorted, checksummed protocol/CI artifact.",
          "methods": [
            "pub fn verify(&self) -> Result<(), ProfileError>",
            "pub fn verify_compatible_successor( &self, next: &Self, ) -> Result<(), ProfileError>"
          ]
        },
        {
          "name": "ProfileOverrides",
          "docs": "Advanced validated overrides. Setting any field makes the profile custom."
        },
        {
          "name": "ProfileRegistry",
          "docs": "Fail-closed aggregate/operation semantic registry.",
          "methods": [
            "pub const fn new() -> Self",
            "pub fn register_aggregate( &mut self, aggregate: AggregateProfile, ) -> Result<(), ProfileError>",
            "pub fn register_operation( &mut self, operation: OperationSemanticProfile, ) -> Result<(), ProfileError>",
            "pub fn require_operation( &self, kind: OperationKind, ) -> Result<&OperationSemanticProfile, ProfileError>",
            "pub fn validate_capabilities( &self, capabilities: &AdapterProfileCapabilities, ) -> Result<(), ProfileError>",
            "pub fn manifest(&self) -> Result<ProfileManifest, ProfileError>"
          ]
        },
        {
          "name": "ProfileRequirements",
          "docs": "Capabilities required by a profile."
        },
        {
          "name": "ProfileVersion",
          "docs": "Semantic version of one aggregate or operation profile declaration.",
          "methods": [
            "pub const V1: Self",
            "pub const fn new(value: u16) -> Result<Self, ProfileError>",
            "pub const fn get(self) -> u16"
          ]
        }
      ],
      "enums": [
        {
          "name": "AuditPolicy",
          "docs": "Required audit treatment.",
          "variants": [
            "Optional",
            "Recommended",
            "Required",
            "Derived"
          ]
        },
        {
          "name": "ConsistencyProfileKind",
          "docs": "Recommended stable built-in aggregate profiles.",
          "variants": [
            "ImmutableAppendOnly",
            "OptimisticVersioned",
            "Commutative",
            "LastWriterWins",
            "ManualConflict",
            "StrongAggregate",
            "ServerOnly",
            "DeviceLocal",
            "DerivedProjection"
          ]
        },
        {
          "name": "DeletePolicy",
          "docs": "Meaning of removing data from the aggregate model.",
          "variants": [
            "Forbidden",
            "Tombstone",
            "CompensatingEvent",
            "ScopeEvictionOnly",
            "RebuildableDrop"
          ]
        },
        {
          "name": "DomainRisk",
          "docs": "Domain risk tightens otherwise valid semantic choices.",
          "variants": [
            "General",
            "Finance",
            "Workflow",
            "SecuritySensitive"
          ]
        },
        {
          "name": "OperationOrigin",
          "docs": "Where an operation is permitted to originate.",
          "variants": [
            "ClientOrServer",
            "ServerOnly",
            "DeviceLocal"
          ]
        },
        {
          "name": "OperationSemanticClass",
          "docs": "Coarse operation semantic class, separate from the aggregate profile.",
          "variants": [
            "SetValue",
            "PatchFields",
            "AppendEvent",
            "Increment",
            "SetMembership",
            "Transition",
            "Command",
            "DerivedOnly"
          ]
        },
        {
          "name": "OrderingPolicy",
          "docs": "Required semantic ordering boundary.",
          "variants": [
            "Independent",
            "PerEntity",
            "PerAggregate",
            "DependencyOnly",
            "GlobalWithinScope"
          ]
        },
        {
          "name": "ProfileCapability",
          "docs": "Explicit adapter feature required by one or more profiles.",
          "variants": [
            "DurableAppend",
            "IdempotentCommit",
            "CompareAndSwap",
            "AtomicAggregate",
            "DurableConflictInbox",
            "ConsistentSnapshot",
            "AuthoritativeClock"
          ]
        },
        {
          "name": "ProfileError",
          "docs": "Fail-closed profile and compatibility diagnostics.",
          "variants": [
            "ZeroIdentity",
            "ZeroVersion",
            "InvalidName",
            "BuiltInOverrideRequiresCustom",
            "CustomProfileRequiresOptIn",
            "DeviceLocalReplicated",
            "DerivedClaimsAuthority",
            "ImmutableMutation",
            "StrongAggregateLastWriterWins",
            "RetryScopeMismatch",
            "IncompleteRequirements",
            "UnsafeFinanceProfile",
            "UnsafeSensitiveProfile",
            "DuplicateAggregate",
            "UnknownAggregate"
          ]
        },
        {
          "name": "ProfileRetryPolicy",
          "docs": "Retry meaning selected by authority/origin semantics, not by scheduler timing.",
          "variants": [
            "StableOperationIdentity",
            "ServerManaged",
            "NotReplicated",
            "RebuildFromAuthority"
          ]
        },
        {
          "name": "ScopePolicy",
          "docs": "Authority and scope behavior for an aggregate.",
          "variants": [
            "Replicated",
            "ServerOnly",
            "DeviceLocal",
            "Derived"
          ]
        },
        {
          "name": "SnapshotPolicy",
          "docs": "Representation and restoration behavior in snapshots.",
          "variants": [
            "Included",
            "EventRebuilt",
            "DerivedRebuildable",
            "Excluded"
          ]
        },
        {
          "name": "VersioningPolicy",
          "docs": "Version boundary used by the aggregate.",
          "variants": [
            "None",
            "EntityVersion",
            "AggregateVersion",
            "StreamSequence",
            "ServerSequenceOnly"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 2,
      "totalStructs": 13,
      "totalEnums": 13,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-profile = \"0.1.0\"",
      "exampleCode": "use aequora_profile::*;"
    },
    {
      "name": "aequora-protocol",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Official Aequora component: aequora-protocol",
      "docHeader": "Stable wire data-transfer objects for synchronization exchanges.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "BootstrapRequest",
          "docs": "Request to begin or resume a consistent snapshot bootstrap."
        },
        {
          "name": "BootstrapResponse",
          "docs": "One resumable page from a consistent bootstrap snapshot."
        },
        {
          "name": "ClientLimits",
          "docs": "Client-enforced response limits advertised to the server."
        },
        {
          "name": "Conflict",
          "docs": "A stale-base conflict surfaced to the client."
        },
        {
          "name": "OperationAck",
          "docs": "Result retained by the server operation ledger and returned for retries."
        },
        {
          "name": "OperationEnvelope",
          "docs": "A domain operation and the synchronization metadata needed to process it safely."
        },
        {
          "name": "OperationKind",
          "docs": "Numeric identifier registered by an application for an operation payload."
        },
        {
          "name": "OperationMetadata",
          "docs": "Metadata that is useful to the application but independent of its payload."
        },
        {
          "name": "OperationRejection",
          "docs": "A permanent operation rejection that should not be retried unchanged."
        },
        {
          "name": "Partition",
          "docs": "One opaque partial-synchronization partition selector."
        },
        {
          "name": "PushHint",
          "docs": "Payload-free notification that prompts a client to use the normal pull protocol. Hints are advisory and never carry authoritative business state."
        },
        {
          "name": "RemoteChange",
          "docs": "An authoritative journal entry pulled by a client."
        },
        {
          "name": "SessionMetadata",
          "docs": "Authenticated session metadata sent on every exchange."
        },
        {
          "name": "SnapshotEntity",
          "docs": "One authoritative entity in a consistent bootstrap snapshot."
        },
        {
          "name": "SnapshotLimits",
          "docs": "Client limits for one bootstrap snapshot page."
        },
        {
          "name": "SyncRequest",
          "docs": "One bidirectional push/pull synchronization request."
        },
        {
          "name": "SyncResponse",
          "docs": "One response containing push results and incremental pull changes."
        }
      ],
      "enums": [
        {
          "name": "Capability",
          "docs": "A feature that can be negotiated additively.",
          "methods": [
            "pub const fn stable_id(self) -> u32"
          ],
          "variants": [
            "PostcardV1",
            "Zstd",
            "SnapshotV1",
            "Tombstones",
            "StreamingSnapshots",
            "PushHints",
            "Quic",
            "MultiRegion",
            "LineageV1",
            "IntegrityV1",
            "ScopeV1",
            "LiveV1",
            "SignedSnapshotV1",
            "EncryptedSnapshotV1",
            "DeviceSignatureV1"
          ]
        },
        {
          "name": "ChangeKind",
          "docs": "Kind of authoritative state transition.",
          "variants": [
            "Upsert",
            "Tombstone"
          ]
        },
        {
          "name": "ConflictPolicy",
          "docs": "Conflict behavior selected by application policy.",
          "variants": [
            "Reject",
            "ServerWins",
            "ClientWins",
            "CustomMerge",
            "ManualResolution",
            "FieldMerge",
            "CommutativeOperation",
            "Crdt",
            "LastWriterWins"
          ]
        },
        {
          "name": "PushHintReason",
          "docs": "Reason a server suggests that the client perform a normal synchronization exchange.",
          "variants": [
            "JournalAdvanced",
            "SnapshotInvalidated",
            "RegionChanged"
          ]
        },
        {
          "name": "RejectionCode",
          "docs": "Stable machine-readable rejection categories.",
          "variants": [
            "IdentityMismatch",
            "Unauthorized",
            "InvalidOperation",
            "BusinessRule",
            "Dependency",
            "SchemaIncompatible"
          ]
        },
        {
          "name": "ResyncReason",
          "docs": "Reason incremental synchronization must restart from a consistent snapshot.",
          "variants": [
            "CursorExpired",
            "ScopeChanged",
            "SchemaIncompatible",
            "DeviceInactive",
            "CorruptionDetected"
          ]
        },
        {
          "name": "SyncDirective",
          "docs": "Typed server instruction accompanying every synchronization response.",
          "variants": [
            "Continue",
            "UpgradeRequired",
            "ResyncRequired",
            "AuthorityChanged"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 17,
      "totalEnums": 7,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-protocol = \"0.1.0\"",
      "exampleCode": "use aequora_protocol::*;"
    },
    {
      "name": "aequora-queue",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Deterministic offline outbox compaction and rebase planning for Aequora",
      "docHeader": "Deterministic, database-neutral planning for offline outbox compaction and rebase. Planning never performs network I/O or mutates authority state. Unknown and audit-sensitive operations fail closed to non-compactable behavior.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types",
        "proptest"
      ],
      "traits": [
        {
          "name": "OperationCompactor",
          "docs": "Application boundary for Merge and Custom compaction policies.",
          "methods": [
            "fn compact( &self, prior: &OperationEnvelope, next: &OperationEnvelope, ) -> Result<CompactionDecision, QueueError>"
          ]
        },
        {
          "name": "OperationRebaser",
          "docs": "Application boundary for custom payload-aware rebase semantics.",
          "methods": [
            "fn rebase( &self, operation: &OperationEnvelope, target: &RebaseTarget, ) -> Result<RebaseDecision, QueueError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "CancellationDescriptor",
          "docs": "Pair token and direction supplied by an application decoder."
        },
        {
          "name": "CompactionPlan",
          "docs": "Deterministic bounded queue rewrite plan."
        },
        {
          "name": "FieldGroupId",
          "docs": "Optional semantic field group used for safe grouping and field-aware rebase."
        },
        {
          "name": "LocalOperationSeq",
          "docs": "Stable local ordering, distinct from an authoritative journal sequence."
        },
        {
          "name": "OperationClassId",
          "docs": "Stable application-defined operation class used in a compaction key."
        },
        {
          "name": "OperationOptimization",
          "docs": "Complete optimization descriptor for one operation kind."
        },
        {
          "name": "OptimizationRegistry",
          "docs": "Fail-closed operation optimization registry.",
          "methods": [
            "pub fn register( &mut self, kind: OperationKind, descriptor: OperationOptimization, )",
            "pub fn descriptor(&self, kind: OperationKind) -> OperationOptimization"
          ]
        },
        {
          "name": "QueueEntry",
          "docs": "Durable queue input supplied by a local database adapter."
        },
        {
          "name": "RebasePlan",
          "docs": "Payload-free rebase analysis."
        },
        {
          "name": "RebaseRewrite",
          "docs": "Safe in-place rewrite of an operation that has never been sent."
        },
        {
          "name": "RebaseTarget",
          "docs": "One current authority version used to analyze pending rebase."
        },
        {
          "name": "Supersession",
          "docs": "Durable payload-free supersession evidence."
        }
      ],
      "enums": [
        {
          "name": "CompactionDecision",
          "docs": "Result returned by an application-certified semantic compactor.",
          "variants": [
            "KeepBoth",
            "KeepPrior",
            "KeepNext",
            "CancelBoth",
            "Replace"
          ]
        },
        {
          "name": "CompactionPolicy",
          "docs": "Semantic compaction behavior declared for one operation kind.",
          "variants": [
            "Never",
            "ReplaceLatest",
            "Merge",
            "CancelPairs",
            "Custom"
          ]
        },
        {
          "name": "MutationMutability",
          "docs": "Explicit mutability boundary for one durable outbox row.",
          "variants": [
            "MutableUnsent",
            "ImmutablePossiblyDelivered",
            "Finalized"
          ]
        },
        {
          "name": "OperationAccess",
          "docs": "Explicit access description for field-aware rebase.",
          "variants": [
            "AggregateWide",
            "Fields"
          ]
        },
        {
          "name": "OperationRisk",
          "docs": "Audit and semantic risk category used to enforce safe defaults.",
          "variants": [
            "Ordinary",
            "AppendOnly",
            "FinancialAuditSensitive"
          ]
        },
        {
          "name": "OperationShape",
          "docs": "Coarse semantic shape used to document and enforce conservative queue defaults.",
          "variants": [
            "Create",
            "Update",
            "Delete",
            "Append",
            "Other"
          ]
        },
        {
          "name": "PairAction",
          "docs": "Opposite-pair classification for explicitly certified cancellation.",
          "variants": [
            "Add",
            "Remove"
          ]
        },
        {
          "name": "QueueError",
          "docs": "Deterministic queue planning failure.",
          "variants": [
            "OperationLimitExceeded",
            "DuplicateOperation",
            "DuplicateLocalSequence",
            "ImmutablePayloadChanged",
            "RequiredOperationRemoved",
            "DependencyCycle",
            "Encoding"
          ]
        },
        {
          "name": "RebaseDecision",
          "docs": "Result returned by an application-certified semantic rebaser.",
          "variants": [
            "Conflict",
            "Unchanged",
            "Replace"
          ]
        },
        {
          "name": "RebasePolicy",
          "docs": "Semantic rebase behavior declared for one operation kind.",
          "variants": [
            "Never",
            "ReapplyIntent",
            "FieldAware",
            "Custom"
          ]
        },
        {
          "name": "SupersessionReason",
          "docs": "Why a local-only operation was superseded.",
          "variants": [
            "ReplacedByLatest",
            "CanceledPair"
          ]
        }
      ],
      "functions": [
        {
          "name": "plan_compaction",
          "docs": "Plans one O(N + E) dependency-aware compaction pass."
        },
        {
          "name": "plan_rebase",
          "docs": "Plans rebase after bootstrap, pull, or anti-entropy repair."
        },
        {
          "name": "semantic_envelope_hash",
          "docs": "Computes the immutable semantic envelope hash persisted before possible delivery."
        }
      ],
      "types": [],
      "totalTraits": 2,
      "totalStructs": 12,
      "totalEnums": 11,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-queue = \"0.1.0\"",
      "exampleCode": "use aequora_queue::*;"
    },
    {
      "name": "aequora-quic",
      "version": "0.1.0",
      "layerId": "layer-6",
      "layerName": "Layer 6: integration-platform",
      "description": "Official Aequora component: aequora-quic",
      "docHeader": "Optional Quinn transport using one framed request per bidirectional QUIC stream. TLS endpoint construction and certificate policy remain application-owned. A server must authenticate the QUIC connection before supplying its AuthContext to QuicServer.",
      "dependencies": [
        "aequora-codec",
        "aequora-executor",
        "aequora-protocol",
        "aequora-server",
        "aequora-store",
        "aequora-transport",
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "QuicConfig",
          "docs": "Wire-size, decompression, and response-compression controls."
        },
        {
          "name": "QuicServer",
          "docs": "Server adapter over an application-owned Quinn endpoint.",
          "methods": [
            "pub const fn new(service: Arc<dyn ExchangeService>, config: QuicConfig) -> Self",
            "pub async fn serve_connection( &self, connection: Connection, auth: AuthContext, ) -> Result<(), QuicServerError>",
            "pub async fn send_push_hint( &self, connection: &Connection, hint: &PushHint, ) -> Result<(), QuicServerError>"
          ]
        },
        {
          "name": "QuicServerError",
          "docs": "Failure in the server-side QUIC connection loop."
        },
        {
          "name": "QuicTransport",
          "docs": "Client transport over an already authenticated Quinn connection.",
          "methods": [
            "pub const fn new(connection: Connection, config: QuicConfig) -> Self",
            "pub const fn connection(&self) -> &Connection"
          ]
        }
      ],
      "enums": [],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 0,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-quic = \"0.1.0\"",
      "exampleCode": "use aequora_quic::*;"
    },
    {
      "name": "aequora-region",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Epoch-safe regional read routing, residency, and tenant authority discovery for Aequora",
      "docHeader": "Database- and runtime-neutral multi-region read contracts. This crate distributes read latency without distributing write authority. It does not open sockets, inspect PostgreSQL WAL, provision replicas, or execute domain commands. Adapters feed it verified apply watermarks and execute the resulting bounded routing decision.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "AuthorityLocation",
          "docs": "Trusted writer discovery record. The endpoint is opaque to the core.",
          "methods": [
            "pub fn validate(&self) -> Result<(), RegionError>"
          ]
        },
        {
          "name": "AuthorityShardId",
          "docs": "Stable identity of one tenant authority shard. Each shard has exactly one writer."
        },
        {
          "name": "DirectoryGeneration",
          "docs": "Monotonic control-plane generation protecting cached tenant assignments from rollback."
        },
        {
          "name": "EndpointReadPolicy",
          "docs": "Endpoint-owned read semantics; callers cannot silently weaken this declaration.",
          "methods": [
            "pub const fn session() -> Self",
            "pub const fn authority() -> Self"
          ]
        },
        {
          "name": "ProjectionId",
          "docs": "Stable identity of one regional projection."
        },
        {
          "name": "ProjectionSchemaVersion",
          "docs": "Schema generation understood by a regional read API."
        },
        {
          "name": "ProjectionWatermark",
          "docs": "Durable apply position for a journal-derived regional projection."
        },
        {
          "name": "ReadResponseMetadata",
          "docs": "Metadata a regional response or cache entry must return to session-aware clients."
        },
        {
          "name": "ReadRouteDecision",
          "docs": "Auditable routing result, including any explicitly authorized consistency downgrade."
        },
        {
          "name": "RegionalArtifactEvidence",
          "docs": "Verification evidence required before activating bytes delivered by an untrusted edge.",
          "methods": [
            "pub fn verify( self, authority_id: AuthorityId, authority_epoch: AuthorityEpoch, residency: &ResidencyPolicy, ) -> Result<(), RegionError>"
          ]
        },
        {
          "name": "RegionalCacheMetadata",
          "docs": "Epoch-aware cache generation. TTL alone is insufficient for consistency-sensitive reads.",
          "methods": [
            "pub fn satisfies( self, request: RegionalReadRequest, ) -> Result<bool, RegionError>"
          ]
        },
        {
          "name": "RegionalCopyId",
          "docs": "Diagnostics identity of one governed regional copy.",
          "methods": [
            "pub fn new() -> Self"
          ]
        },
        {
          "name": "RegionalCopyRecord",
          "docs": "One deployment-registered copy requiring regional erasure accounting."
        },
        {
          "name": "RegionalGovernanceRegistry",
          "docs": "Registry of all known regional copies for one governed erasure scope.",
          "methods": [
            "pub fn register(&mut self, record: RegionalCopyRecord)",
            "pub fn transition( &mut self, copy_id: RegionalCopyId, next: RegionalPurgeState, ) -> Result<(), RegionError>",
            "pub fn report(&self) -> RegionalGovernanceReport"
          ]
        },
        {
          "name": "RegionalGovernanceReport",
          "docs": "Coverage result used by the Part 14 erasure completion gate."
        },
        {
          "name": "RegionalReadRequest",
          "docs": "Read request passed through both router and selected replica guard."
        },
        {
          "name": "RegionalRouter",
          "docs": "Deterministic router fed by deployment health and durable watermark observations.",
          "methods": [
            "pub fn new( authority: AuthorityLocation, authority_available: bool, config: RegionalRouterConfig, ) -> Result<Self, RegionError>",
            "pub fn observe( &mut self, observation: ReplicaObservation, ) -> Result<(), RegionError>",
            "pub fn remove(&mut self, replica_id: ReplicaId) -> Option<ReplicaObservation>",
            "pub fn update_authority( &mut self, authority: AuthorityLocation, available: bool, ) -> Result<(), RegionError>",
            "pub fn route( &self, request: RegionalReadRequest, ) -> Result<ReadRouteDecision, RegionError>"
          ]
        },
        {
          "name": "RegionalRouterConfig",
          "docs": "Validated regional router configuration.",
          "methods": [
            "pub fn validate(self) -> Result<(), RegionError>"
          ]
        },
        {
          "name": "ReplicaId",
          "docs": "Diagnostics-only identity of one regional read replica.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ReplicaObservation",
          "docs": "One observed regional replica. Watermarks must come from durable apply progress, never time.",
          "methods": [
            "pub const fn sequence_lag(&self) -> u64"
          ]
        },
        {
          "name": "ReplicaReadGuard",
          "docs": "Defense-in-depth validation run by a replica even after edge routing.",
          "methods": [
            "pub fn validate( observation: &ReplicaObservation, request: RegionalReadRequest, ) -> Result<ReadResponseMetadata, RegionError>"
          ]
        },
        {
          "name": "ReplicaWait",
          "docs": "Optional bounded replica catch-up attempt before authority fallback."
        },
        {
          "name": "ReplicaWatermark",
          "docs": "Highest contiguous authoritative journal position durably visible on a replica.",
          "methods": [
            "pub fn covers( self, authority_id: AuthorityId, authority_epoch: AuthorityEpoch, sequence: Sequence, ) -> bool"
          ]
        },
        {
          "name": "ResidencyPolicy",
          "docs": "Tenant residency constraint covering every regional durable or cached copy.",
          "methods": [
            "pub fn validate(&self) -> Result<(), RegionError>",
            "pub fn verify_placement( &self, kind: RegionalPlacementKind, region: RegionId, ) -> Result<(), RegionError>"
          ]
        },
        {
          "name": "SessionWatermark",
          "docs": "Caller-observed lower bound for session-consistent reads.",
          "methods": [
            "pub const fn new( authority_id: AuthorityId, authority_epoch: AuthorityEpoch, min_sequence: Sequence, ) -> Self",
            "pub fn observe( &mut self, authority_id: AuthorityId, authority_epoch: AuthorityEpoch, sequence: Sequence, ) -> Result<(), RegionError>"
          ]
        },
        {
          "name": "TenantAuthorityAssignment",
          "docs": "Trusted control-plane mapping for one tenant’s single authoritative writer."
        },
        {
          "name": "TenantAuthorityDirectory",
          "docs": "Rollback-protected in-memory view of trusted tenant authority assignments.",
          "methods": [
            "pub fn install( &mut self, assignment: TenantAuthorityAssignment, trust: AssignmentTrust, ) -> Result<(), RegionError>",
            "pub fn resolve(&self, tenant_id: TenantId) -> Option<&TenantAuthorityAssignment>",
            "pub fn route_write( &self, tenant_id: TenantId, location: &AuthorityLocation, role: RegionalRole, ) -> Result<RegionId, RegionError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "AssignmentTrust",
          "docs": "Result of deployment-owned signature/trust verification for a directory record.",
          "variants": [
            "Verified",
            "Unverified"
          ]
        },
        {
          "name": "ProjectionApplyDecision",
          "docs": "Apply decision for an idempotent regional projection consumer.",
          "variants": [
            "Apply",
            "Duplicate"
          ]
        },
        {
          "name": "ReadConsistency",
          "docs": "Read guarantee requested by an endpoint or caller.",
          "variants": [
            "Eventual",
            "AtLeast",
            "Session",
            "Authority"
          ]
        },
        {
          "name": "ReadFallbackPolicy",
          "docs": "Explicit policy controlling whether an unsatisfied read may weaken its guarantee.",
          "variants": [
            "NeverDowngrade",
            "AllowEventual",
            "AllowBoundedStale"
          ]
        },
        {
          "name": "ReadTarget",
          "docs": "Selected read execution target.",
          "variants": [
            "RegionalReplica",
            "Authority"
          ]
        },
        {
          "name": "RegionError",
          "docs": "Typed regional correctness and availability failures.",
          "variants": [
            "AuthorityMismatch",
            "EpochRollback",
            "WrongEpoch",
            "MissingSessionWatermark",
            "ReplicaTooStale",
            "AuthorizationTooStale",
            "StalenessBudgetExceeded",
            "NotReadReplica",
            "NotAuthorityWriter",
            "ReplicaUnavailable",
            "NoEligibleReplica",
            "AuthorityUnavailable",
            "ProjectionUnavailable",
            "ProjectionIncompatible",
            "ProjectionGap"
          ]
        },
        {
          "name": "RegionHealth",
          "docs": "Coarse health used for deterministic routing order.",
          "variants": [
            "Healthy",
            "Degraded",
            "Unavailable"
          ]
        },
        {
          "name": "RegionMode",
          "docs": "Availability mode exposed by regional control-plane observations.",
          "variants": [
            "Healthy",
            "ReadOnlyStale",
            "Disconnected",
            "PromotionCandidate"
          ]
        },
        {
          "name": "RegionalArtifactKind",
          "docs": "Regional content type whose transport location may differ from its authority origin.",
          "variants": [
            "SnapshotManifest",
            "SnapshotChunk",
            "Blob"
          ]
        },
        {
          "name": "RegionalCopyKind",
          "docs": "Regional copy category participating in governance coverage.",
          "variants": [
            "Replica",
            "Projection",
            "Snapshot",
            "Blob",
            "Cache",
            "SearchIndex",
            "Backup"
          ]
        },
        {
          "name": "RegionalDeploymentProfile",
          "docs": "Deployment progression that does not alter protocol or authority semantics.",
          "variants": [
            "SingleRegion",
            "DualRegion",
            "GlobalRead",
            "TenantShardedGlobal"
          ]
        },
        {
          "name": "RegionalEventKind",
          "docs": "Payload-free event categories suitable for low-cardinality metrics and structured logs.",
          "variants": [
            "ReadRoutedReplica",
            "ReadFallbackAuthority",
            "ReadDowngraded",
            "ReplicaTooStale",
            "WrongEpochReplica",
            "RegionDegraded",
            "AuthorityRegionChanged",
            "ResidencyViolation",
            "ProjectionStalled",
            "GovernanceIncomplete"
          ]
        },
        {
          "name": "RegionalPlacementKind",
          "docs": "Region-constrained placement kind.",
          "variants": [
            "Authority",
            "Replica",
            "Projection",
            "Snapshot",
            "Blob",
            "Cache",
            "Backup",
            "EncryptionKey"
          ]
        },
        {
          "name": "RegionalPurgeState",
          "docs": "Erasure progress for one registered regional copy.",
          "variants": [
            "Registered",
            "Purged",
            "Verified",
            "PolicyExempt"
          ]
        },
        {
          "name": "RegionalRole",
          "docs": "Serving responsibility of one deployed region.",
          "variants": [
            "AuthorityWriter",
            "ReadReplica",
            "EdgeOnly",
            "RecoveryStandby"
          ]
        },
        {
          "name": "StalenessBudget",
          "docs": "Additional staleness allowed by an endpoint.",
          "variants": [
            "None",
            "MaxSequenceLag",
            "MaxDuration"
          ]
        }
      ],
      "functions": [
        {
          "name": "validate_projection_apply",
          "docs": "Validates idempotent, contiguous projection apply and crash-recovery cursors."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 27,
      "totalEnums": 16,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-region = \"0.1.0\"",
      "exampleCode": "use aequora_region::*;"
    },
    {
      "name": "aequora-registry-cli",
      "version": "0.1.0",
      "layerId": "layer-7",
      "layerName": "Layer 7: applications",
      "description": "Developer governance CLI for Aequora durable registries",
      "docHeader": "CLI developer tool for validating operation registries, checking lockfiles, and generating typed Rust bindings.",
      "dependencies": [
        "aequora-registry-codegen",
        "aequora-registry-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "RegistryCli",
          "docs": "CLI arguments and commands for schema registry governance.",
          "methods": [
            "pub fn execute() -> Result<(), Box<dyn Error>>"
          ]
        }
      ],
      "enums": [],
      "functions": [
        {
          "name": "verify",
          "docs": "Validates operation registry lockfile and invariants.",
          "signature": "pub fn verify(root: &Path) -> Result<(), Box<dyn Error>>"
        },
        {
          "name": "docs",
          "docs": "Generates or verifies markdown documentation for all registered operations.",
          "signature": "pub fn docs(root: &Path, check: bool) -> Result<(), Box<dyn Error>>"
        },
        {
          "name": "rust",
          "docs": "Generates or verifies typed Rust bindings in aequora-registry-generated.",
          "signature": "pub fn rust(root: &Path, check: bool) -> Result<(), Box<dyn Error>>"
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 0,
      "totalFunctions": 3,
      "totalTypes": 0,
      "cargoToml": "aequora-registry-cli = \"0.1.0\"",
      "exampleCode": "use aequora_registry_cli::*;"
    },
    {
      "name": "aequora-registry-codegen",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Build-time validation and generation for Aequora durable registries",
      "docHeader": "Deterministic loader, validator, compatibility checker, and generator.",
      "dependencies": [
        "aequora-registry-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "RegistryChange",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "CodegenError",
          "docs": "",
          "variants": [
            "Io",
            "Ron",
            "Registry",
            "Drift",
            "Limit",
            "InvalidFile",
            "Symlink"
          ]
        }
      ],
      "functions": [
        {
          "name": "artifact",
          "docs": "Writes or checks a deterministic artifact."
        },
        {
          "name": "diff",
          "docs": "Produces a stable, payload-free compatibility report."
        },
        {
          "name": "generated_markdown",
          "docs": ""
        },
        {
          "name": "generated_rust",
          "docs": "Generates immutable Rust lookup tables."
        },
        {
          "name": "load_lock",
          "docs": "Reads the committed lockfile."
        },
        {
          "name": "load_registry",
          "docs": "Loads and merges all canonical fragments under registry/core, registry/app, and registry/extensions in lexical order."
        },
        {
          "name": "make_lock",
          "docs": ""
        },
        {
          "name": "registry_digest",
          "docs": ""
        },
        {
          "name": "semantic_digest",
          "docs": "Computes the stable digest of semantic fields; prose and ownership changes are intentionally excluded."
        },
        {
          "name": "validate",
          "docs": "Validates collisions, ranges, lifecycle metadata, dependency references, schema metadata, and fail-closed security policy."
        },
        {
          "name": "verify_lock",
          "docs": "Verifies that all published IDs retain their original meaning and that generation/schema versions do not regress."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 1,
      "totalFunctions": 11,
      "totalTypes": 0,
      "cargoToml": "aequora-registry-codegen = \"0.1.0\"",
      "exampleCode": "use aequora_registry_codegen::*;"
    },
    {
      "name": "aequora-registry-generated",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Build-generated immutable Aequora durable registry",
      "docHeader": "Immutable, build-validated durable registry lookup tables.",
      "dependencies": [
        "build",
        "aequora-registry-types",
        "aequora-registry-codegen"
      ],
      "traits": [],
      "structs": [
        {
          "name": "GeneratedEntry",
          "docs": "Compact runtime descriptor generated from canonical RON sources."
        }
      ],
      "enums": [
        {
          "name": "AdmissionError",
          "docs": "",
          "variants": [
            "Unknown",
            "CreationForbidden"
          ]
        },
        {
          "name": "BindingError",
          "docs": "",
          "variants": [
            "UnknownHandler",
            "MissingOperationHandler",
            "UnknownConsumerProjector"
          ]
        },
        {
          "name": "RegistryDomain",
          "docs": "All compiled durable contract domains governed by Part 29.",
          "methods": [
            "pub const fn as_str(self) -> &'static str"
          ],
          "variants": [
            "Entity",
            "Operation",
            "Event",
            "Field",
            "Capability",
            "ConsistencyProfile",
            "Error",
            "Job",
            "Consumer",
            "AuditAction",
            "Migration",
            "Protocol",
            "Message",
            "Permission",
            "AdminAction"
          ]
        },
        {
          "name": "SupportStatus",
          "docs": "Durable contract lifecycle. Retired IDs remain represented forever.",
          "methods": [
            "pub const fn allows_new_creation(self) -> bool",
            "pub const fn is_historical(self) -> bool"
          ],
          "variants": [
            "Experimental",
            "Current",
            "Supported",
            "Deprecated",
            "RetryOnly",
            "Reserved",
            "Removed"
          ]
        }
      ],
      "functions": [
        {
          "name": "admit_historical_retry",
          "docs": "Resolves a historical retry without permitting a new logical effect. Removed and reserved entries remain explainable but are not executable."
        },
        {
          "name": "admit_new",
          "docs": "Rejects unknown durable IDs and IDs whose lifecycle forbids new creation."
        },
        {
          "name": "admit_new_with_policy",
          "docs": "Performs admission with an explicit opt-in for experimental durable history."
        },
        {
          "name": "resolve",
          "docs": ""
        },
        {
          "name": "resolve_name",
          "docs": ""
        },
        {
          "name": "validate_bindings",
          "docs": "Verifies startup handler/projector bindings against all compiled current and retry-only contracts. Current consumers are required only when explicitly configured."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 4,
      "totalFunctions": 6,
      "totalTypes": 0,
      "cargoToml": "aequora-registry-generated = \"0.1.0\"",
      "exampleCode": "use aequora_registry_generated::*;"
    },
    {
      "name": "aequora-registry-types",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Database-neutral durable registry contracts for Aequora",
      "docHeader": "Runtime-, transport-, and database-neutral durable registry contracts.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "AdminActionId",
          "docs": "Stable control-plane action identifier."
        },
        {
          "name": "ArtifactFormatId",
          "docs": "Stable artifact-format identifier."
        },
        {
          "name": "AuditActionId",
          "docs": "Stable audit-action identifier."
        },
        {
          "name": "CapabilityId",
          "docs": "Stable compatibility capability identifier."
        },
        {
          "name": "CertificationTierId",
          "docs": "Stable certification-tier identifier."
        },
        {
          "name": "ConformanceProfileId",
          "docs": "Stable conformance-profile identifier."
        },
        {
          "name": "ConformanceTestId",
          "docs": "Stable conformance-test identifier."
        },
        {
          "name": "ConsistencyProfileId",
          "docs": "Stable consistency-profile family identifier."
        },
        {
          "name": "ConsumerKind",
          "docs": "Stable feed consumer-kind identifier."
        },
        {
          "name": "DecisionRuleId",
          "docs": "Stable decision-rule identifier."
        },
        {
          "name": "EntityTypeId",
          "docs": "Stable entity-type identifier."
        },
        {
          "name": "ErrorCode",
          "docs": "Stable machine-readable error identifier."
        },
        {
          "name": "EventKind",
          "docs": "Stable event-kind identifier."
        },
        {
          "name": "ExtensionManifest",
          "docs": "Compile-time extension namespace contract. Runtime mutation is deliberately unsupported."
        },
        {
          "name": "FieldId",
          "docs": "Stable semantic field identifier."
        },
        {
          "name": "JobKind",
          "docs": "Stable durable job-kind identifier."
        },
        {
          "name": "LockEntry",
          "docs": "Published semantic identity retained in registry.lock."
        },
        {
          "name": "MessageKind",
          "docs": "Stable wire-message identifier."
        },
        {
          "name": "MigrationId",
          "docs": "Stable migration identifier."
        },
        {
          "name": "OperationKind",
          "docs": "Stable operation-kind identifier."
        },
        {
          "name": "OwnerRef",
          "docs": "Stable ownership metadata; owners are groups or modules, not individuals."
        },
        {
          "name": "PermissionId",
          "docs": "Stable permission identifier."
        },
        {
          "name": "ProtocolVersion",
          "docs": "Stable protocol version identifier."
        },
        {
          "name": "ReasonCode",
          "docs": "Stable machine-readable reason identifier."
        },
        {
          "name": "RegistryChangeProposal",
          "docs": "Required evidence for a Level 2 or Level 3 durable-contract proposal."
        },
        {
          "name": "RegistryEntry",
          "docs": "Canonical source entry. Domain-specific semantics live in named, validated attributes rather than in runtime reflection.",
          "methods": [
            "pub const fn allocation_class(&self) -> AllocationClass",
            "pub fn attribute(&self, name: &str) -> Option<&str>"
          ]
        },
        {
          "name": "RegistryFragment",
          "docs": "One source file fragment. Fragments are merged at build time."
        },
        {
          "name": "RegistryLock",
          "docs": "Immutable published-ID ledger."
        },
        {
          "name": "RegistryManifest",
          "docs": "Canonical registry-set metadata."
        },
        {
          "name": "RegistryRef",
          "docs": "A typed cross-registry reference."
        },
        {
          "name": "RegistryReleaseManifest",
          "docs": "Payload-free release evidence generated from reviewed registry changes."
        },
        {
          "name": "RegistrySet",
          "docs": "Fully merged registry used by build tooling."
        },
        {
          "name": "VendorNamespaceId",
          "docs": "Registered extension namespace identifier."
        }
      ],
      "enums": [
        {
          "name": "AllocationClass",
          "docs": "Allocation class inferred from the numeric ID range.",
          "methods": [
            "pub const fn for_id(id: u32) -> Self"
          ],
          "variants": [
            "Core",
            "RegisteredExtension",
            "VendorPrivate",
            "Experimental"
          ]
        },
        {
          "name": "ChangeClassification",
          "docs": "Governance classification for a registry change.",
          "variants": [
            "NonBreaking",
            "Additive",
            "Deprecated",
            "BreakingWithMigration",
            "SecurityRequired"
          ]
        },
        {
          "name": "GovernanceLevel",
          "docs": "Review strength required for a durable contract.",
          "variants": [
            "InternalImplementation",
            "PublicApi",
            "DurableContract",
            "CriticalSemanticContract"
          ]
        },
        {
          "name": "RegistryDomain",
          "docs": "All compiled durable contract domains governed by Part 29.",
          "methods": [
            "pub const fn as_str(self) -> &'static str"
          ],
          "variants": [
            "Entity",
            "Operation",
            "Event",
            "Field",
            "Capability",
            "ConsistencyProfile",
            "Error",
            "Job",
            "Consumer",
            "AuditAction",
            "Migration",
            "Protocol",
            "Message",
            "Permission",
            "AdminAction"
          ]
        },
        {
          "name": "RegistryError",
          "docs": "Stable validation failure categories suitable for CI output.",
          "variants": [
            "ZeroGeneration",
            "InvalidManifest",
            "RegistryLimit",
            "DuplicateId",
            "DuplicateName",
            "InvalidEntry",
            "UnresolvedReference",
            "PublishedIdChanged",
            "SchemaRegression",
            "MissingSecurityReview"
          ]
        },
        {
          "name": "SupportStatus",
          "docs": "Durable contract lifecycle. Retired IDs remain represented forever.",
          "methods": [
            "pub const fn allows_new_creation(self) -> bool",
            "pub const fn is_historical(self) -> bool"
          ],
          "variants": [
            "Experimental",
            "Current",
            "Supported",
            "Deprecated",
            "RetryOnly",
            "Reserved",
            "Removed"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 33,
      "totalEnums": 6,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-registry-types = \"0.1.0\"",
      "exampleCode": "use aequora_registry_types::*;"
    },
    {
      "name": "aequora-replay",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Official Aequora component: aequora-replay",
      "docHeader": "Deterministic domain-decision inputs, plans, replay artifacts, and side-effect-safe sandboxing. This crate deliberately has no async runtime, network client, filesystem, database adapter, or framework dependency. Production edges capture real-world inputs before decision execution; handlers consume only the canonical values represented here.",
      "dependencies": [
        "aequora-audit",
        "aequora-protocol",
        "aequora-types",
        "proptest"
      ],
      "traits": [
        {
          "name": "DomainClock",
          "docs": "Only boundary allowed to obtain authoritative wall time for a deterministic decision.",
          "methods": [
            "fn now(&self) -> Result<DomainTimestamp, ReplayError>"
          ]
        },
        {
          "name": "PlanCommitter",
          "docs": "Persistence boundary kept separate from pure decision construction.",
          "methods": [
            "fn commit( &mut self, operation_id: OperationId, handler_version: HandlerVersion, inputs_digest: [u8; 32], plan: &ExecutionPlan, ) -> Result<Self::Outcome, ReplayError>"
          ]
        },
        {
          "name": "ReplayHandler",
          "docs": "Pure handler boundary used for first execution, verification, and differential replay.",
          "methods": [
            "fn version(&self) -> HandlerVersion",
            "fn decide( &self, operation: &CanonicalOperation, canonical_pre_state: &[u8], context: &ExecutionContext, ) -> Result<ExecutionPlan, ReplayError>"
          ]
        },
        {
          "name": "SideEffectSink",
          "docs": "Side-effect persistence boundary. Replay uses a recorder and never a real worker SDK.",
          "methods": [
            "fn record(&mut self, intent: &SideEffectIntent) -> Result<(), ReplayError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "AllocatedId",
          "docs": "One captured, domain-labelled server-derived identity."
        },
        {
          "name": "CanonicalOperation",
          "docs": "Captured validated operation. Payload schema remains separate from handler version."
        },
        {
          "name": "CapturedExternalResult",
          "docs": "Canonical external response captured before it becomes new authoritative input.",
          "methods": [
            "pub fn verify(&self) -> Result<(), ReplayError>"
          ]
        },
        {
          "name": "DeterministicIdAllocator",
          "docs": "Deterministic server-derived ID policy.",
          "methods": [
            "pub const fn new(operation_id: OperationId, seed: ExecutionSeed) -> Self",
            "pub fn entity_id( self, label: &str, ordinal: u32, ) -> Result<EntityId, ReplayError>",
            "pub fn event_id(self, label: &str, ordinal: u32) -> Result<EventId, ReplayError>",
            "pub fn job_id(self, label: &str, ordinal: u32) -> Result<JobId, ReplayError>"
          ]
        },
        {
          "name": "DeterministicRandom",
          "docs": "Stateless deterministic pseudo-random derivation. Labels and ordinals are stable domain input.",
          "methods": [
            "pub const fn new(seed: ExecutionSeed) -> Self",
            "pub fn bytes(self, label: &str, ordinal: u32) -> [u8; 32]",
            "pub fn u64(self, label: &str, ordinal: u32) -> u64"
          ]
        },
        {
          "name": "DifferentialReport",
          "docs": "Old/new handler comparison over exactly the same bundle."
        },
        {
          "name": "DomainTimestamp",
          "docs": "Server-captured authoritative decision time in Unix milliseconds."
        },
        {
          "name": "ExecutionContext",
          "docs": "Only source of time, IDs, randomness, policy/config, and external results visible to a handler.",
          "methods": [
            "pub fn new( operation_id: OperationId, correlation_id: CorrelationId, principal: OriginPrincipal, inputs: ExecutionInputs, ) -> Result<Self, ReplayError>",
            "pub fn randomness(&self) -> Result<DeterministicRandom, ReplayError>",
            "pub const fn ids(&self) -> DeterministicIdAllocator"
          ]
        },
        {
          "name": "ExecutionInputs",
          "docs": "Complete captured nondeterministic input set for one operation decision.",
          "methods": [
            "pub fn verify(&self, operation_id: OperationId) -> Result<(), ReplayError>",
            "pub fn digest(&self) -> Result<[u8; 32], ReplayError>"
          ]
        },
        {
          "name": "ExecutionPlan",
          "docs": "Pure decision result. Persistence adapters commit this atomically after validation.",
          "methods": [
            "pub fn verify(&self) -> Result<(), ReplayError>",
            "pub fn digest(&self) -> Result<ExecutionPlanDigest, ReplayError>"
          ]
        },
        {
          "name": "ExecutionPlanDigest",
          "docs": "Canonical semantic digest of a decision plan."
        },
        {
          "name": "ExecutionSeed",
          "docs": "Reproducible seed. It is sensitive input and should follow replay retention policy.",
          "methods": [
            "pub const fn from_bytes(bytes: [u8; 32]) -> Self",
            "pub fn derive(operation_id: OperationId, label: &str) -> Self",
            "pub const fn as_bytes(self) -> [u8; 32]"
          ]
        },
        {
          "name": "FixedClock",
          "docs": "Fixed test/replay clock."
        },
        {
          "name": "HandlerVersion",
          "docs": "Stable semantic implementation version, independent from payload schema and Git revisions.",
          "methods": [
            "pub const V1: Self",
            "pub const fn new(value: u32) -> Result<Self, ReplayError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "OriginPrincipal",
          "docs": "Authenticated principal captured without trusting client identity claims."
        },
        {
          "name": "PlannedEvent",
          "docs": "Explicit authoritative domain event decided by a handler."
        },
        {
          "name": "PlannedMutation",
          "docs": "Explicit authoritative state mutation decided by a handler."
        },
        {
          "name": "PolicySnapshot",
          "docs": "Versioned mutable business inputs that can change a handler decision.",
          "methods": [
            "pub fn validate(&self) -> Result<(), ReplayError>"
          ]
        },
        {
          "name": "RecordingSideEffectSink",
          "docs": "In-memory replay sink that records intent only."
        },
        {
          "name": "ReplayBundle",
          "docs": "Portable, integrity-bound replay artifact.",
          "methods": [
            "pub fn build( operation: CanonicalOperation, execution_inputs: ExecutionInputs, pre_state: ReplayStateRef, handler_version: HandlerVersion, profile_version: u16, expected_plan: ExecutionPlanDigest, ) -> Result<Self, ReplayError>",
            "pub fn verify(&self) -> Result<(), ReplayError>",
            "pub fn context(&self) -> Result<ExecutionContext, ReplayError>"
          ]
        },
        {
          "name": "ReplayReport",
          "docs": "Result of verifying one handler against a captured expected plan."
        },
        {
          "name": "ReplaySandbox",
          "docs": "Isolated runner that can only read embedded canonical state and return/compare a plan.",
          "methods": [
            "pub const fn new(limits: ReplaySandboxLimits) -> Self",
            "pub fn run<H: ReplayHandler>( &self, mode: ReplayMode, bundle: &ReplayBundle, handler: &H, ) -> Result<ReplayReport, ReplayError>",
            "pub fn compare<A: ReplayHandler, B: ReplayHandler>( &self, bundle: &ReplayBundle, baseline: &A, candidate: &B, ) -> Result<DifferentialReport, ReplayError>"
          ]
        },
        {
          "name": "ReplaySandboxLimits",
          "docs": "Sandbox limits independent from production database configuration."
        },
        {
          "name": "SideEffectIntent",
          "docs": "Durable request for an external worker. Planning never performs the external call."
        },
        {
          "name": "SystemDomainClock",
          "docs": "Production clock boundary. Domain handlers receive its captured output, never this clock."
        }
      ],
      "enums": [
        {
          "name": "AllocatedIdKind",
          "docs": "Kind of stable server-derived identifier reserved for a decision.",
          "variants": [
            "Entity",
            "Event",
            "Job"
          ]
        },
        {
          "name": "ReplayError",
          "docs": "Fail-closed deterministic execution and replay diagnostics.",
          "variants": [
            "ZeroVersion",
            "ZeroDigest",
            "InvalidName",
            "LimitExceeded",
            "ClockBeforeEpoch",
            "ClockOverflow",
            "RandomnessNotCaptured",
            "DuplicateInputKey",
            "AllocatedIdMismatch",
            "DuplicatePlanIdentity",
            "DigestMismatch",
            "InvalidStateReference",
            "UnsupportedFormat",
            "ExternalStateUnavailable",
            "HandlerVersionMismatch"
          ]
        },
        {
          "name": "ReplayMode",
          "docs": "Supported isolated replay intentions. None grant production write or side-effect authority.",
          "variants": [
            "VerifyDecision",
            "RebuildProjection",
            "Simulate",
            "HistoricalDebug",
            "MigrationCheck"
          ]
        },
        {
          "name": "ReplayOutcome",
          "docs": "Semantic replay comparison category.",
          "variants": [
            "Equivalent",
            "Diverged"
          ]
        },
        {
          "name": "ReplayStateRef",
          "docs": "Canonical pre-state strategy used by a replay bundle.",
          "methods": [
            "pub fn embedded(canonical_state: Vec<u8>) -> Result<Self, ReplayError>",
            "pub fn verify(&self) -> Result<(), ReplayError>",
            "pub fn embedded_bytes(&self) -> Option<&[u8]>"
          ],
          "variants": [
            "Embedded",
            "Snapshot",
            "JournalRange"
          ]
        }
      ],
      "functions": [
        {
          "name": "verify_corpus",
          "docs": "Verifies a golden corpus and returns the first divergence."
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 25,
      "totalEnums": 5,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-replay = \"0.1.0\"",
      "exampleCode": "use aequora_replay::*;"
    },
    {
      "name": "aequora-routing",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Official Aequora component: aequora-routing",
      "docHeader": "Deterministic multi-region selection without weakening authoritative-write routing.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "NoEligibleRegion",
          "docs": "No region met the request’s availability and consistency constraints."
        },
        {
          "name": "RegionRouter",
          "docs": "Mutable catalog of regional health and lag observations.",
          "methods": [
            "pub fn observe(&mut self, state: RegionState)",
            "pub fn remove(&mut self, region_id: RegionId) -> Option<RegionState>",
            "pub fn select( &self, local_region: Option<RegionId>, intent: RoutingIntent, ) -> Result<RouteDecision, NoEligibleRegion>"
          ]
        },
        {
          "name": "RegionState",
          "docs": "One application-owned regional endpoint observation."
        },
        {
          "name": "RouteDecision",
          "docs": "Deterministic regional route."
        }
      ],
      "enums": [
        {
          "name": "RegionHealth",
          "docs": "Current routing health observation.",
          "variants": [
            "Healthy",
            "Degraded",
            "Unavailable"
          ]
        },
        {
          "name": "RegionRole",
          "docs": "Serving responsibility of a deployment region.",
          "variants": [
            "Primary",
            "Replica"
          ]
        },
        {
          "name": "RouteReason",
          "docs": "Why a region was selected.",
          "variants": [
            "Locality",
            "BestAvailable"
          ]
        },
        {
          "name": "RoutingIntent",
          "docs": "Consistency requirement for one routing decision.",
          "variants": [
            "AuthoritativeWrite",
            "ConsistentRead",
            "BoundedStaleRead"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 4,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-routing = \"0.1.0\"",
      "exampleCode": "use aequora_routing::*;"
    },
    {
      "name": "aequora-scheduler",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Deterministic platform-neutral QoS scheduling for Aequora clients",
      "docHeader": "Deterministic, platform-neutral scheduling and QoS policy. This crate is deliberately a planner. Durable intent remains in the outbox, bootstrap, integrity, blob, and maintenance stores. Scheduling can defer or bound eligible work, but it cannot mutate operation identity, payload, dependencies, authorization, or authoritative order.",
      "dependencies": [
        "proptest"
      ],
      "traits": [
        {
          "name": "SchedulingPolicy",
          "docs": "Side-effect-free application policy boundary.",
          "methods": [
            "fn version(&self) -> u32",
            "fn aging_quantum_ms(&self) -> u64",
            "fn maximum_age_boost(&self) -> u8",
            "fn maximum_retry_deferral_ms(&self) -> u64",
            "fn decide( &self, context: &SchedulingContext, work: &WorkDescriptor, inherited_priority: EffectivePriority, completed: &BTreeSet<WorkId>, ) -> SchedulingDecision"
          ]
        }
      ],
      "structs": [
        {
          "name": "AdaptiveScheduler",
          "docs": "Stateful weighted-fair selector over durable work descriptors.",
          "methods": [
            "pub fn new(policy: SchedulerPolicy) -> Result<Self, SchedulerError>",
            "pub fn new_or_default(policy: SchedulerPolicy) -> Self",
            "pub fn from_state(policy: P, state: SchedulerState) -> Self",
            "pub const fn state(&self) -> SchedulerState",
            "pub fn select( &mut self, work: &[WorkDescriptor], completed: &BTreeSet<WorkId>, context: &SchedulingContext, ) -> Option<SelectedWork>",
            "pub fn record_success(&mut self)",
            "pub fn record_overload( &mut self, now_unix_ms: u64, hints: ServerSchedulingHints, )"
          ]
        },
        {
          "name": "BatchBounds",
          "docs": "Validated adaptive batch bounds.",
          "methods": [
            "pub const fn validate(self) -> Result<(), SchedulerError>"
          ]
        },
        {
          "name": "BatchController",
          "docs": "Adaptive count/byte controller that never exceeds validated hard limits.",
          "methods": [
            "pub fn new(bounds: BatchBounds) -> Result<Self, SchedulerError>",
            "pub fn record_success(&mut self)",
            "pub fn record_overload(&mut self)",
            "pub fn apply_server_hints(&mut self, hints: ServerSchedulingHints)"
          ]
        },
        {
          "name": "CircuitBreaker",
          "docs": "Deterministic endpoint circuit breaker.",
          "methods": [
            "pub const fn new(failure_threshold: u32, cooldown_ms: u64) -> Self",
            "pub fn allow(&mut self, now_unix_ms: u64) -> bool",
            "pub fn record_success(&mut self)",
            "pub fn record_failure(&mut self, now_unix_ms: u64)"
          ]
        },
        {
          "name": "EffectivePriority",
          "docs": "Effective bounded priority after aging and dependency inheritance."
        },
        {
          "name": "NetworkContext",
          "docs": "Normalized network hints supplied by a platform integration."
        },
        {
          "name": "OperationPriorityMetadata",
          "docs": "Bounded application metadata for one operation kind.",
          "methods": [
            "pub fn classify(self, hint: Option<WorkClass>) -> WorkClass"
          ]
        },
        {
          "name": "OperationPriorityRegistry",
          "docs": "Application-owned mapping from operation kind identifiers to trusted priority metadata.",
          "methods": [
            "pub fn register(&mut self, kind: K, metadata: OperationPriorityMetadata)",
            "pub fn classify(&self, kind: &K, hint: Option<WorkClass>) -> WorkClass"
          ]
        },
        {
          "name": "PowerContext",
          "docs": "Normalized power hints; absent values retain conservative defaults."
        },
        {
          "name": "ResourcePressure",
          "docs": "Coarse local pressure input used only to reduce bounded work."
        },
        {
          "name": "RetryPolicy",
          "docs": "Deterministic retry inputs.",
          "methods": [
            "pub fn delay_ms( self, retry: u32, stable_seed: u64, server_retry_after_ms: Option<u64>, ) -> u64"
          ]
        },
        {
          "name": "SchedulerPolicy",
          "docs": "Deterministic scheduler policy and hard safety bounds.",
          "methods": [
            "pub const fn for_profile(profile: SyncProfile) -> Self",
            "pub const fn validate(self) -> Result<(), SchedulerError>"
          ]
        },
        {
          "name": "SchedulerState",
          "docs": "Durable scheduler control state; ordinary work itself is not duplicated here.",
          "methods": [
            "pub fn new(policy: SchedulerPolicy) -> Result<Self, SchedulerError>",
            "pub fn normalize(&mut self, now_unix_ms: u64, maximum_deferral_ms: u64)"
          ]
        },
        {
          "name": "SchedulingContext",
          "docs": "Complete local scheduler input for one evaluation.",
          "methods": [
            "pub fn normalized(self) -> Self"
          ]
        },
        {
          "name": "SchedulingDecision",
          "docs": "Pure policy output for one work item."
        },
        {
          "name": "SelectedWork",
          "docs": "One selected item plus its pure bounded decision."
        },
        {
          "name": "ServerSchedulingHints",
          "docs": "Optional bounded server cooperation hints."
        },
        {
          "name": "WorkDescriptor",
          "docs": "One logical durable work descriptor. Payloads deliberately do not appear here."
        },
        {
          "name": "WorkId",
          "docs": "Stable identity of one logical scheduler work item."
        }
      ],
      "enums": [
        {
          "name": "AppActivity",
          "docs": "Local application activity. This value need not be uploaded.",
          "variants": [
            "ForegroundInteractive",
            "ForegroundIdle",
            "Background",
            "SuspendedImminent"
          ]
        },
        {
          "name": "BandwidthEstimate",
          "docs": "Coarse bandwidth input; precise carrier accounting is outside the core.",
          "variants": [
            "Slow",
            "Normal",
            "Fast"
          ]
        },
        {
          "name": "CircuitState",
          "docs": "Circuit-breaker state safe to persist across restarts.",
          "variants": [
            "Closed",
            "Open",
            "HalfOpen"
          ]
        },
        {
          "name": "CompressionDecision",
          "docs": "Scheduler-selected compression behavior.",
          "variants": [
            "Disabled",
            "Balanced",
            "PreferBandwidth",
            "PreferCpu"
          ]
        },
        {
          "name": "DeferralReason",
          "docs": "Stable reason why durable work remains deferred.",
          "variants": [
            "Paused",
            "Offline",
            "NotLeader",
            "AuthenticationRequired",
            "StorageUnhealthy",
            "RetryBackoff",
            "DependencyPending",
            "MeteredPolicy",
            "RoamingPolicy",
            "LowPowerPolicy",
            "ServerBackgroundPause",
            "ExecutionBudget"
          ]
        },
        {
          "name": "SchedulerError",
          "docs": "Scheduler configuration or persisted-state error.",
          "variants": [
            "InvalidBatchBounds",
            "InvalidPolicy",
            "PolicyVersionMismatch"
          ]
        },
        {
          "name": "SyncProfile",
          "docs": "Named safe-default scheduler profiles.",
          "variants": [
            "Desktop",
            "Mobile",
            "HighLatency",
            "LowBandwidth",
            "EnterpriseLan"
          ]
        },
        {
          "name": "WorkClass",
          "docs": "Scheduling class, independent of business authorization or importance.",
          "methods": [
            "pub const fn rank(self) -> u8"
          ],
          "variants": [
            "Critical",
            "Interactive",
            "Normal",
            "Bulk",
            "Background",
            "Maintenance"
          ]
        },
        {
          "name": "WorkKind",
          "docs": "Durable source/kind of scheduler work.",
          "methods": [
            "pub const fn default_class(self) -> WorkClass"
          ],
          "variants": [
            "PushOperations",
            "PullChanges",
            "Bootstrap",
            "IntegrityCheck",
            "Repair",
            "QueueCompaction",
            "BlobTransfer",
            "Maintenance",
            "ScopeTransition",
            "LiveCatchUp",
            "BulkMigration",
            "MigrationCutover",
            "LargeBootstrapTransfer",
            "BootstrapActivation"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 19,
      "totalEnums": 9,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-scheduler = \"0.1.0\"",
      "exampleCode": "use aequora_scheduler::*;"
    },
    {
      "name": "aequora-schema",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Canonical record schema for optional database-neutral Aequora record sync",
      "docHeader": "Canonical, database-neutral record values and schema declarations. Domain-operation synchronization does not need this crate. It exists for explicit generic record, import/export, and database-migration workflows and deliberately excludes SQL types, table names, floating-point ambiguity, and automatic semantic guessing.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "CanonicalDecimal",
          "docs": "Decimal represented without database-specific precision or binary floating-point behavior.",
          "methods": [
            "pub const fn new(coefficient: i128, scale: u32) -> Self",
            "pub const fn coefficient(self) -> i128",
            "pub const fn scale(self) -> u32"
          ]
        },
        {
          "name": "CanonicalEntityId",
          "docs": "Stable canonical entity schema identifier.",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, SchemaError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "CanonicalFieldId",
          "docs": "Stable canonical field identifier that survives physical column renames.",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, SchemaError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "CanonicalRecord",
          "docs": "One canonical record independent of database row/document layout.",
          "methods": [
            "pub fn validate(&self, registry: &SchemaRegistry) -> Result<(), SchemaError>"
          ]
        },
        {
          "name": "CanonicalTimestamp",
          "docs": "UTC instant with explicit source precision and no implicit local timezone.",
          "methods": [
            "pub const fn new( unix_seconds: i64, nanoseconds: u32, ) -> Result<Self, SchemaError>"
          ]
        },
        {
          "name": "EntitySchema",
          "docs": "Canonical schema for one record-oriented entity.",
          "methods": [
            "pub fn validate(&self) -> Result<(), SchemaError>",
            "pub fn field(&self, id: CanonicalFieldId) -> Option<&FieldSchema>"
          ]
        },
        {
          "name": "FieldSchema",
          "docs": "One stable field in a canonical entity schema."
        },
        {
          "name": "SchemaRegistry",
          "docs": "Validated canonical schema registry for record-mode sync and migration tooling.",
          "methods": [
            "pub const fn new() -> Self",
            "pub fn register(&mut self, entity: EntitySchema) -> Result<(), SchemaError>",
            "pub fn validate(&self) -> Result<(), SchemaError>",
            "pub fn entity(&self, id: CanonicalEntityId) -> Option<&EntitySchema>"
          ]
        }
      ],
      "enums": [
        {
          "name": "CanonicalType",
          "docs": "Logical type expected for a canonical field.",
          "variants": [
            "Boolean",
            "Signed",
            "Unsigned",
            "Decimal",
            "Text",
            "Bytes",
            "Uuid",
            "Timestamp",
            "List",
            "Object"
          ]
        },
        {
          "name": "CanonicalValue",
          "docs": "Lossless canonical value model used only by optional record-oriented workflows.",
          "methods": [
            "pub const fn logical_type(&self) -> Option<CanonicalType>"
          ],
          "variants": [
            "Null",
            "Boolean",
            "Signed",
            "Unsigned",
            "Decimal",
            "Text",
            "Bytes",
            "Uuid",
            "Timestamp",
            "List",
            "Object"
          ]
        },
        {
          "name": "SchemaError",
          "docs": "Fail-closed canonical schema or record validation error.",
          "variants": [
            "ZeroIdentifier",
            "InvalidNanoseconds",
            "BlankName",
            "DuplicateEntityId",
            "DuplicateEntityName",
            "EntityKeyMismatch",
            "DuplicateFieldId",
            "DuplicateFieldName",
            "UnknownEntity",
            "UnknownField",
            "NullNotAllowed",
            "TypeMismatch"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 8,
      "totalEnums": 3,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-schema = \"0.1.0\"",
      "exampleCode": "use aequora_schema::*;"
    },
    {
      "name": "aequora-scope",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Database-neutral subscriptions and authorized dynamic datasets for Aequora",
      "docHeader": "Authorized, versioned, database-neutral synchronization datasets. A scope is a server-issued authorization contract, never an arbitrary client query. This crate defines identity, cursor validation, resolver, membership, projection, subscription, and transition semantics without importing a database or transport implementation.",
      "dependencies": [
        "aequora-types",
        "proptest"
      ],
      "traits": [
        {
          "name": "MembershipEvaluator",
          "docs": "Pure application membership boundary.",
          "methods": [
            "fn membership(&self, scope: &ResolvedScope, entity: &E) -> MembershipDecision"
          ]
        },
        {
          "name": "ProjectionRule",
          "docs": "Authorized projection boundary. None means the entity must not be delivered.",
          "methods": [
            "fn project(&self, scope: &ResolvedScope, entity: &E) -> Option<Self::Projected>"
          ]
        },
        {
          "name": "ScopeResolver",
          "docs": "Server-owned asynchronous scope resolution contract.",
          "methods": [
            "fn definition_id(&self) -> ScopeDefinitionId",
            "fn resolve<'life0, 'life1, 'async_trait>( &'life0 self, principal: ScopePrincipal, request: &'life1 ScopeRequest, ) -> Pin<Box<dyn Future<Output = Result<ResolvedScope, ScopeError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "ScopeResourceAuthorizer",
          "docs": "Authorization hook for blobs, integrity manifests, search indexes, or other scope-bound resources. Possessing a stale resource identifier never grants access by itself.",
          "methods": [
            "fn authorized( &self, principal: ScopePrincipal, scope: &ResolvedScope, resource: &R, ) -> bool"
          ]
        }
      ],
      "structs": [
        {
          "name": "DatasetPartitionId",
          "docs": "Stable, bounded partition selected by a server-owned scope definition.",
          "methods": [
            "pub const MAX_VALUE_BYTES: usize = 1_024",
            "pub fn validate(&self) -> Result<(), ScopeError>"
          ]
        },
        {
          "name": "EvaluatedJournalEntry",
          "docs": "One authoritative journal entry evaluated by a server-owned scope filter."
        },
        {
          "name": "FilteredScopePage",
          "docs": "Filtered delivery plus a watermark through all evaluated entries, including excluded ones."
        },
        {
          "name": "LocalScopeState",
          "docs": "Serializable reference model used by adapters and compliance tests.",
          "methods": [
            "pub fn install(&mut self, subscription: Subscription) -> Result<(), ScopeError>",
            "pub fn subscription(&self, id: SubscriptionId) -> Option<&Subscription>",
            "pub fn active_scopes( &self, projection: ProjectionVersion, entity: EntityRef, ) -> BTreeSet<SyncScopeId>",
            "pub fn pending_disposition( &self, operation: OperationId, ) -> Option<PendingIntentDisposition>",
            "pub fn active_subscription_count(&self) -> usize",
            "pub fn pending_transition_count(&self) -> usize",
            "pub fn membership_reference_count(&self) -> usize",
            "pub fn quarantined_operation_count(&self) -> usize",
            "pub fn apply( &mut self, transition: &ScopeTransition, ) -> Result<ScopeTransitionOutcome, ScopeError>"
          ]
        },
        {
          "name": "MembershipRecord",
          "docs": "One active entity-to-scope reference."
        },
        {
          "name": "ProjectionVersion",
          "docs": "Versioned projection namespace. Different field visibility must never be merged accidentally."
        },
        {
          "name": "ResolvedScope",
          "docs": "Complete authoritative binding returned by a registered resolver."
        },
        {
          "name": "ScopeBootstrapPlan",
          "docs": "Scope-bound bootstrap plan; activation still requires an atomic ScopeTransition.",
          "methods": [
            "pub fn validate(&self) -> Result<(), ScopeError>"
          ]
        },
        {
          "name": "ScopeCursor",
          "docs": "A journal watermark meaningful only with its complete scope binding.",
          "methods": [
            "pub fn validate( self, current: &ResolvedScope, retained_floor: Sequence, ) -> CursorValidity",
            "pub const fn legacy_cursor(self) -> Cursor"
          ]
        },
        {
          "name": "ScopeDefinitionId",
          "docs": "Stable application-assigned scope-definition identity. Zero is reserved.",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, ScopeError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "ScopeDescriptor",
          "docs": "Canonical server-owned dataset descriptor; it contains no raw SQL or executable predicate.",
          "methods": [
            "pub fn validate_for(&self, principal: ScopePrincipal) -> Result<(), ScopeError>"
          ]
        },
        {
          "name": "ScopeGeneration",
          "docs": "Incompatible authority timeline generation for one scope.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, ScopeError>",
            "pub const fn get(self) -> u64",
            "pub const fn next(self) -> Result<Self, ScopeError>"
          ]
        },
        {
          "name": "ScopePrincipal",
          "docs": "Trusted authenticated identity supplied to a scope resolver by the server boundary."
        },
        {
          "name": "ScopeRegistry",
          "docs": "Definition registry that rejects duplicate identifiers and unknown client requests.",
          "methods": [
            "pub fn register( &mut self, resolver: Arc<dyn ScopeResolver>, ) -> Result<(), ScopeError>",
            "pub async fn resolve( &self, principal: ScopePrincipal, request: &ScopeRequest, ) -> Result<ResolvedScope, ScopeError>"
          ]
        },
        {
          "name": "ScopeRemoval",
          "docs": "Scope-local removal, deliberately distinct from a domain tombstone."
        },
        {
          "name": "ScopeRequest",
          "docs": "Bounded client request for one registered definition. Parameters are opaque to the core.",
          "methods": [
            "pub const MAX_PARAMETERS: usize = 32",
            "pub fn validate(&self) -> Result<(), ScopeError>"
          ]
        },
        {
          "name": "ScopeStatus",
          "docs": "Payload-free status suitable for a negotiated scope control message."
        },
        {
          "name": "ScopeTransition",
          "docs": "Retry-stable atomic transition input for a local adapter.",
          "methods": [
            "pub fn validate(&self, current: &Subscription) -> Result<(), ScopeError>"
          ]
        },
        {
          "name": "ScopeTransitionId",
          "docs": "Retry-stable identity of one scope transition.",
          "methods": [
            "pub fn new() -> Self"
          ]
        },
        {
          "name": "ScopeTransitionOutcome",
          "docs": "Result of one idempotent transition application."
        },
        {
          "name": "ScopeVersion",
          "docs": "Version of membership rules for one scope.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, ScopeError>",
            "pub const fn get(self) -> u64",
            "pub const fn next(self) -> Result<Self, ScopeError>"
          ]
        },
        {
          "name": "Subscription",
          "docs": "Durable relationship between a client and one resolved scope."
        },
        {
          "name": "SubscriptionId",
          "docs": "Durable identity of one client subscription.",
          "methods": [
            "pub fn new() -> Self"
          ]
        }
      ],
      "enums": [
        {
          "name": "CursorValidity",
          "docs": "Server result for one bound cursor.",
          "variants": [
            "Valid",
            "ScopeChanged",
            "ResyncRequired",
            "UpgradeRequired",
            "Forbidden"
          ]
        },
        {
          "name": "LocalRetentionPolicy",
          "docs": "Local retention behavior for data leaving an active scope.",
          "variants": [
            "RemoveImmediately",
            "RetainReadOnly",
            "RetainUntilUnixMs",
            "ApplicationManaged"
          ]
        },
        {
          "name": "MembershipDecision",
          "docs": "Deterministic membership result for an authoritative entity/event.",
          "variants": [
            "Include",
            "Exclude",
            "RequiresProjection"
          ]
        },
        {
          "name": "PendingIntentDisposition",
          "docs": "Explicit disposition of pending intent affected by authorization loss.",
          "variants": [
            "AuthorizationLost",
            "ScopeRevoked",
            "ScopeRemoved"
          ]
        },
        {
          "name": "ScopeBootstrapMode",
          "docs": "Safe bootstrap strategy for a version transition.",
          "variants": [
            "FullScope",
            "AddedPartitions"
          ]
        },
        {
          "name": "ScopeError",
          "docs": "Scope semantic failure.",
          "variants": [
            "ZeroIdentity",
            "VersionExhausted",
            "InvalidPartition",
            "TooManyParameters",
            "TenantMismatch",
            "InvalidDescriptor",
            "UnknownDefinition",
            "DuplicateDefinition",
            "DuplicateSubscription",
            "UnknownSubscription",
            "StaleTransition",
            "InvalidTransition",
            "Forbidden",
            "CursorMismatch",
            "UnorderedJournal"
          ]
        },
        {
          "name": "ScopeRemovalReason",
          "docs": "Why membership ended without deleting the authoritative domain entity.",
          "variants": [
            "MembershipChanged",
            "PermissionDowngrade",
            "SubscriptionEnded",
            "Revoked"
          ]
        },
        {
          "name": "ScopeServerState",
          "docs": "Current server view of one subscription.",
          "variants": [
            "Active",
            "Expanded",
            "Contracted",
            "Suspended",
            "Revoked",
            "GenerationChanged"
          ]
        },
        {
          "name": "ScopeTransitionInstruction",
          "docs": "Versioned server instruction. Legacy peers safely map non-continue instructions to full resync.",
          "variants": [
            "Continue",
            "ExpandWithBootstrap",
            "ContractWithRemovals",
            "FullResync",
            "Revoke",
            "Suspend"
          ]
        },
        {
          "name": "ScopeTransitionKind",
          "docs": "Coherent transition category.",
          "variants": [
            "FullBootstrap",
            "Expansion",
            "Contraction",
            "Revocation",
            "Suspension",
            "GenerationReset"
          ]
        },
        {
          "name": "SubscriptionState",
          "docs": "Durable client subscription lifecycle.",
          "variants": [
            "Requested",
            "Resolved",
            "Bootstrapping",
            "Active",
            "Expanding",
            "Contracting",
            "Suspended",
            "Revoked",
            "ResyncRequired"
          ]
        }
      ],
      "functions": [
        {
          "name": "project_filtered_page",
          "docs": "Applies a deterministic authorized projection while advancing through intentionally excluded journal entries."
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 23,
      "totalEnums": 11,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-scope = \"0.1.0\"",
      "exampleCode": "use aequora_scope::*;"
    },
    {
      "name": "aequora-secrets",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Secret references, redacting values, and provider-neutral resolution for Aequora",
      "docHeader": "Provider-neutral secret references and short-lived redacting values. Ordinary configuration contains SecretRef values, never plaintext credentials. Resolution happens at a composition root through a SecretResolver.",
      "dependencies": [],
      "traits": [
        {
          "name": "SecretProvider",
          "docs": "Provider-specific secret resolution boundary.",
          "methods": [
            "fn resolve<'life0, 'life1, 'async_trait>( &'life0 self, key: &'life1 SecretKey, ) -> Pin<Box<dyn Future<Output = Result<SecretBytes, SecretError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "SecretBytes",
          "docs": "Plaintext secret bytes with redacting diagnostics and zeroization on drop.",
          "methods": [
            "pub fn new(bytes: Vec<u8>) -> Self",
            "pub fn expose(&self) -> &[u8] ⓘ"
          ]
        },
        {
          "name": "SecretKey",
          "docs": "Stable, non-secret lookup key understood by a secret provider.",
          "methods": [
            "pub fn as_str(&self) -> &str"
          ]
        },
        {
          "name": "SecretProviderRef",
          "docs": "Reference to one named provider and key."
        },
        {
          "name": "SecretResolver",
          "docs": "Composition-root registry for environment, file, OS-store, and external providers.",
          "methods": [
            "pub fn new() -> Self",
            "pub fn with_environment(self, provider: Arc<dyn SecretProvider>) -> Self",
            "pub fn with_os_store(self, provider: Arc<dyn SecretProvider>) -> Self",
            "pub async fn resolve( &self, reference: &SecretRef, ) -> Result<SecretBytes, SecretError>"
          ]
        },
        {
          "name": "SecretString",
          "docs": "UTF-8 secret with redacting diagnostics and zeroization on drop.",
          "methods": [
            "pub fn new(value: String) -> Self",
            "pub fn expose(&self) -> &str"
          ]
        }
      ],
      "enums": [
        {
          "name": "RotationClass",
          "docs": "How a consumer can adopt a rotated value.",
          "variants": [
            "Reloadable",
            "ConsumerReplacement",
            "RestartRequired"
          ]
        },
        {
          "name": "SecretError",
          "docs": "Resolution error that never contains plaintext secret material.",
          "variants": [
            "InvalidReference",
            "ProviderUnavailable",
            "NotFound",
            "InsecureFile",
            "ProviderFailure"
          ]
        },
        {
          "name": "SecretRef",
          "docs": "Serializable reference to secret material. This type never contains plaintext secret bytes.",
          "variants": [
            "Environment",
            "File",
            "OsStore",
            "Provider"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 5,
      "totalEnums": 3,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-secrets = \"0.1.0\"",
      "exampleCode": "use aequora_secrets::*;"
    },
    {
      "name": "aequora-security",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Runtime-neutral security threat-model and abuse-resistance contracts for Aequora",
      "docHeader": "Runtime-, transport-, provider-, and database-neutral security contracts. The crate turns Part 27’s threat model into typed, fail-closed boundaries. Authentication adapters establish AuthenticationEvidence; authoritative services consume only a ValidatedAuthContext. External inputs pass explicit budgets, outbound destinations are checked after DNS resolution, durable operation identities bind immutable semantics, and security telemetry remains payload-free and low-cardinality.",
      "dependencies": [
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "ArchiveEntry",
          "docs": "Archive entry metadata validated before extraction."
        },
        {
          "name": "AuthenticationEvidence",
          "docs": "Authentication evidence produced by a trusted authentication adapter."
        },
        {
          "name": "AuthenticationPolicy",
          "docs": "Authentication policy enforced before protected traffic enters domain authorization.",
          "methods": [
            "pub fn validate(&self) -> Result<(), SecurityError>",
            "pub fn authenticate( &self, evidence: AuthenticationEvidence, now_unix_ms: u64, ) -> Result<ValidatedAuthContext, SecurityError>"
          ]
        },
        {
          "name": "AuthorityEpochGuard",
          "docs": "Authority rollback guard retained by clients and trusted stores.",
          "methods": [
            "pub const fn new(highest_trusted: AuthorityEpoch) -> Self",
            "pub fn observe( &mut self, observed: AuthorityEpoch, ) -> Result<EpochDisposition, SecurityError>"
          ]
        },
        {
          "name": "AuthorizedResource",
          "docs": "Resource whose trusted ownership matched the authenticated tenant.",
          "methods": [
            "pub const fn kind(self) -> ResourceKind"
          ]
        },
        {
          "name": "EgressPolicy",
          "docs": "Egress policy applied to every initial URL and every redirect.",
          "methods": [
            "pub fn validate(self) -> Result<(), SecurityError>",
            "pub fn validate_target( self, url: &str, resolved_addresses: &[IpAddr], redirect_count: usize, ) -> Result<ValidatedOutboundTarget, SecurityError>"
          ]
        },
        {
          "name": "InputShape",
          "docs": "Measured shape supplied by a bounded decoder."
        },
        {
          "name": "OperationBinding",
          "docs": "Immutable semantic binding for one operation identity.",
          "methods": [
            "pub fn new( operation_id: OperationId, tenant_id: TenantId, actor_id: ActorId, device_id: Option<DeviceId>, semantic_payload: &[u8], ) -> Self"
          ]
        },
        {
          "name": "OperationReplayGuard",
          "docs": "Bounded reference replay registry. Durable ledgers implement the same comparison contract.",
          "methods": [
            "pub fn new(max_entries: usize) -> Result<Self, SecurityError>",
            "pub fn observe( &mut self, binding: OperationBinding, ) -> Result<ReplayDisposition, SecurityError>"
          ]
        },
        {
          "name": "ProtocolLimits",
          "docs": "Bounds applied before or during parsing externally controlled input.",
          "methods": [
            "pub fn validate(self) -> Result<(), SecurityError>",
            "pub fn validate_input(self, input: InputShape) -> Result<(), SecurityError>",
            "pub fn validate_compression( self, compressed_bytes: usize, decompressed_bytes: usize, ) -> Result<(), SecurityError>"
          ]
        },
        {
          "name": "SecretString",
          "docs": "Secret text that zeroizes on drop, never serializes, and always redacts Debug/Display.",
          "methods": [
            "pub fn new(value: String) -> Self",
            "pub fn expose_secret(&self) -> &str"
          ]
        },
        {
          "name": "SecurityEvent",
          "docs": "Typed, payload-free security events for audit and immediate alert routing."
        },
        {
          "name": "SecurityEventId",
          "docs": "Stable identity of one security event.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SecurityInvariant",
          "docs": "Stable Part 27 invariant registry entry."
        },
        {
          "name": "SecurityPolicy",
          "docs": "Complete security policy with explicit safe profiles.",
          "methods": [
            "pub fn validate(&self) -> Result<(), SecurityError>"
          ]
        },
        {
          "name": "SideEffectSafety",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), SecurityError>"
          ]
        },
        {
          "name": "TenantBinding",
          "docs": "Proof that a client claim was checked against server-derived identity.",
          "methods": [
            "pub const fn tenant_id(self) -> TenantId",
            "pub const fn principal_id(self) -> ActorId",
            "pub fn authorize_resource( self, resource: TenantResource, ) -> Result<AuthorizedResource, SecurityError>"
          ]
        },
        {
          "name": "TenantResource",
          "docs": "Tenant ownership resolved from a trusted repository lookup."
        },
        {
          "name": "UploadLimits",
          "docs": "Bounds for uploaded blobs and archive expansion.",
          "methods": [
            "pub fn validate(self) -> Result<(), SecurityError>",
            "pub fn validate_archive( self, entries: &[ArchiveEntry], ) -> Result<(), SecurityError>"
          ]
        },
        {
          "name": "ValidatedAuthContext",
          "docs": "Validated identity. Fields remain private so callers cannot construct trusted context directly.",
          "methods": [
            "pub const fn principal_id(&self) -> ActorId",
            "pub const fn tenant_id(&self) -> TenantId",
            "pub const fn device_id(&self) -> Option<DeviceId>",
            "pub const fn auth_method(&self) -> AuthMethod",
            "pub const fn assurance(&self) -> AssuranceLevel",
            "pub fn bind_tenant( &self, claimed_tenant: TenantId, ) -> Result<TenantBinding, SecurityError>"
          ]
        },
        {
          "name": "ValidatedOutboundTarget",
          "docs": "Destination checked against DNS answers. Revalidate immediately before every connection.",
          "methods": [
            "pub fn revalidate_connection( &self, policy: EgressPolicy, connected_address: IpAddr, ) -> Result<(), SecurityError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "ArchiveEntryKind",
          "docs": "",
          "variants": [
            "RegularFile",
            "Directory",
            "SymbolicLink",
            "HardLink",
            "Device"
          ]
        },
        {
          "name": "AssuranceLevel",
          "docs": "Authentication strength used for step-up decisions.",
          "variants": [
            "Normal",
            "MultiFactor",
            "HardwareBacked",
            "BreakGlass"
          ]
        },
        {
          "name": "AttackerClass",
          "docs": "Attacker classes that every subsystem threat review must consider.",
          "variants": [
            "UnauthenticatedInternet",
            "AuthenticatedMaliciousUser",
            "CompromisedClientDevice",
            "MaliciousTenantAdministrator",
            "CompromisedApplicationNode",
            "MaliciousInsider",
            "CompromisedProvider",
            "NetworkAttacker",
            "SupplyChainAttacker",
            "ResourceExhaustionAttacker"
          ]
        },
        {
          "name": "AuthMethod",
          "docs": "Server-observed authentication mechanism.",
          "variants": [
            "BearerToken",
            "CookieSession",
            "MutualTls",
            "WorkloadIdentity",
            "DeviceSignature"
          ]
        },
        {
          "name": "BrowserControl",
          "docs": "Mandatory browser control that a host adapter must enforce.",
          "variants": [
            "SecureCookie",
            "HttpOnlyCookie",
            "SameSiteCookie",
            "CsrfProtection",
            "Hsts",
            "ContentSecurityPolicy",
            "NoSniff"
          ]
        },
        {
          "name": "DeploymentControl",
          "docs": "Deployment control required by a security profile.",
          "variants": [
            "PrivateAdminListener",
            "MfaForDestructiveAdmin",
            "SignedArtifacts",
            "InternalMutualTls",
            "TwoPersonDestructiveApproval"
          ]
        },
        {
          "name": "DeviceState",
          "docs": "Current server-side device state.",
          "variants": [
            "Active",
            "VerificationOnly",
            "Revoked"
          ]
        },
        {
          "name": "EpochDisposition",
          "docs": "",
          "variants": [
            "Current",
            "Advanced"
          ]
        },
        {
          "name": "OutboundScheme",
          "docs": "",
          "variants": [
            "Http",
            "Https"
          ]
        },
        {
          "name": "ReplayDisposition",
          "docs": "",
          "variants": [
            "FirstSeen",
            "Duplicate"
          ]
        },
        {
          "name": "ResourceKind",
          "docs": "Identifier category used without exposing the underlying business identifier.",
          "variants": [
            "Entity",
            "Scope",
            "Blob",
            "Operation",
            "Snapshot",
            "Export"
          ]
        },
        {
          "name": "SecurityAsset",
          "docs": "Critical assets enumerated by the normative threat model.",
          "variants": [
            "AuthoritativeState",
            "OperationLedger",
            "Journal",
            "AuditTrail",
            "TenantData",
            "IdentityAndAuthorization",
            "CryptographicKeys",
            "AuthorityMetadata",
            "GovernanceControls",
            "ProviderReferences",
            "AdminControlPlane"
          ]
        },
        {
          "name": "SecurityError",
          "docs": "",
          "methods": [
            "pub const fn code(&self) -> SecurityErrorCode"
          ],
          "variants": [
            "InvalidPolicy",
            "AuthenticationInvalid",
            "AuthenticationExpired",
            "InsufficientAssurance",
            "DeviceBindingRequired",
            "DeviceRevoked",
            "TenantMismatch",
            "NotFoundOrForbidden",
            "InputLimitExceeded",
            "CompressionLimitExceeded",
            "ArithmeticOverflow",
            "UnsafeArchivePath",
            "UnsafeArchiveEntry",
            "ArchiveLimitExceeded",
            "SsrfBlocked"
          ]
        },
        {
          "name": "SecurityErrorCode",
          "docs": "Stable client-safe error codes; variants do not carry secrets or internal details.",
          "methods": [
            "pub const fn as_str(self) -> &'static str"
          ],
          "variants": [
            "AuthInvalid",
            "AuthExpired",
            "AuthRevoked",
            "AuthzDenied",
            "TenantMismatch",
            "ProtocolDowngrade",
            "PayloadMismatch",
            "InputLimitExceeded",
            "SnapshotSignatureInvalid",
            "AuthorityRollback",
            "SsrfBlocked",
            "UnsafeArchive",
            "UnsafeSideEffect",
            "Internal"
          ]
        },
        {
          "name": "SecurityEventKind",
          "docs": "",
          "variants": [
            "AuthenticationFailure",
            "AuthorizationDenied",
            "DeviceRevokedAttempt",
            "ProtocolDowngradeRejected",
            "PayloadSubstitutionRejected",
            "CrossTenantAttempt",
            "SsrfBlocked",
            "AuthorityRollbackDetected",
            "ForkDetected",
            "AdminOverride",
            "LegacyWriteAfterCutover",
            "KeyRevoked"
          ]
        },
        {
          "name": "SecurityLevel",
          "docs": "Deployment security posture. These are architecture profiles, not certifications.",
          "variants": [
            "Standard",
            "Enterprise",
            "HighAssurance"
          ]
        },
        {
          "name": "SecurityMetric",
          "docs": "Metric series allowed by core. Identity values belong in access-controlled logs/traces.",
          "methods": [
            "pub const fn name(self) -> &'static str"
          ],
          "variants": [
            "AuthenticationFailure",
            "AuthorizationDenied",
            "DeviceRevokedAttempt",
            "ProtocolDowngradeRejected",
            "SsrfBlocked",
            "SignatureInvalid",
            "CrossTenantDenied"
          ]
        },
        {
          "name": "SecuritySeverity",
          "docs": "",
          "variants": [
            "Informational",
            "Low",
            "Medium",
            "High",
            "Critical"
          ]
        },
        {
          "name": "SideEffectRisk",
          "docs": "Side-effect risk category used to enforce explicit idempotency/reconciliation.",
          "variants": [
            "Reversible",
            "Financial",
            "Irreversible"
          ]
        },
        {
          "name": "TrustBoundary",
          "docs": "Explicit boundary where data must be authenticated, authorized, and bounded again.",
          "variants": [
            "ClientInternet",
            "InternetDataPlane",
            "AdminControlPlane",
            "ServerDatabase",
            "ServerObjectStorage",
            "ServerKms",
            "ServerProvider",
            "WorkerProvider",
            "ReplicaAuthority",
            "LegacyBridgeSystem"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 21,
      "totalEnums": 20,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-security = \"0.1.0\"",
      "exampleCode": "use aequora_security::*;"
    },
    {
      "name": "aequora-server",
      "version": "0.1.0",
      "layerId": "layer-4",
      "layerName": "Layer 4: sync-engines",
      "description": "Official Aequora component: aequora-server",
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
        "aequora-workflow"
      ],
      "traits": [
        {
          "name": "ExchangeService",
          "docs": "Object-safe server boundary used by Axum and in-process transports.",
          "methods": [
            "fn exchange<'life0, 'async_trait>( &'life0 self, auth: AuthContext, request: SyncRequest, ) -> Pin<Box<dyn Future<Output = Result<SyncResponse, ServerError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn bootstrap<'life0, 'async_trait>( &'life0 self, _auth: AuthContext, _request: BootstrapRequest, ) -> Pin<Box<dyn Future<Output = Result<BootstrapResponse, ServerError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "AdmittedExchangeService",
          "docs": "Optional cross-transport admission decorator held across authoritative execution.",
          "methods": [
            "pub fn new(inner: Arc<S>, admission: Arc<dyn AdmissionController>) -> Self",
            "pub fn with_priority_policy(self, priority: ServerPriorityPolicy) -> Self",
            "pub fn with_tenant_weight(self, tenant_weight: u16) -> Self"
          ]
        },
        {
          "name": "AequoraServer",
          "docs": "Cheaply clonable high-level server core. Transport integration belongs in aequora-axum or another adapter crate.",
          "methods": [
            "pub fn builder() -> AequoraServerBuilder",
            "pub async fn execute( &self, credential: &Credential, operation: EncodedOperation, ) -> Result<ServerOperationOutcome, StableServerError>"
          ]
        },
        {
          "name": "AequoraServerBuilder",
          "docs": "Runtime-validated server builder.",
          "methods": [
            "pub fn shared_authority_store( self, authority: Arc<dyn AuthorityService>, ) -> Self",
            "pub fn registry(self, registry: DomainRegistry) -> Self",
            "pub fn domain(self, registry: DomainRegistry) -> Self",
            "pub fn shared_authenticator(self, authenticator: Arc<dyn Authenticator>) -> Self",
            "pub fn build(self) -> Result<AequoraServer, StableServerError>"
          ]
        },
        {
          "name": "DomainRegistry",
          "docs": "Immutable, validated domain-handler registry.",
          "methods": [
            "pub fn builder() -> DomainRegistryBuilder"
          ]
        },
        {
          "name": "DomainRegistryBuilder",
          "docs": "Validating domain registry builder.",
          "methods": [
            "pub fn build(self) -> Result<DomainRegistry, DomainRegistrationError>"
          ]
        },
        {
          "name": "MaintenanceController",
          "docs": "Cloneable, lock-free maintenance policy handle suitable for an authenticated control plane.",
          "methods": [
            "pub fn mode(&self) -> MaintenanceMode",
            "pub fn set_mode(&self, mode: MaintenanceMode) -> MaintenanceMode"
          ]
        },
        {
          "name": "MaintenanceService",
          "docs": "Maintenance-policy decorator that preserves pending client work by rejecting before execution.",
          "methods": [
            "pub fn new( inner: Arc<S>, controller: MaintenanceController, retry_after_seconds: u64, ) -> Self",
            "pub const fn controller(&self) -> &MaintenanceController"
          ]
        },
        {
          "name": "ServerConfig",
          "docs": "Server processing configuration."
        },
        {
          "name": "ServerRegionalReadGuard",
          "docs": "Replica-side defense-in-depth for regional read API handlers.",
          "methods": [
            "pub const fn new(observation: ReplicaObservation) -> Self",
            "pub fn update(&mut self, observation: ReplicaObservation)",
            "pub fn authorize( &self, request: RegionalReadRequest, ) -> Result<ReadResponseMetadata, RegionError>"
          ]
        },
        {
          "name": "SyncServer",
          "docs": "Server-authoritative synchronization service.",
          "methods": [
            "pub fn new( store: Arc<S>, executor: Arc<E>, conflicts: Arc<R>, clock: Arc<C>, ) -> Self",
            "pub const fn with_config(self, config: ServerConfig) -> Self",
            "pub fn with_compute_pool(self, compute: Arc<ComputePool>) -> Self",
            "pub fn with_observer(self, observer: Arc<dyn Observer>) -> Self",
            "pub fn with_authority(self, authority: AuthorityController) -> Self",
            "pub const fn authority(&self) -> &AuthorityController",
            "pub async fn execute_server_command( &self, auth: AuthContext, scope_id: SyncScopeId, operation: OperationEnvelope, ) -> Result<ServerCommandOutcome, ServerError>"
          ]
        },
        {
          "name": "SyncServerBuilder",
          "docs": "Fluent type-state builder for an authoritative synchronization service.",
          "methods": [
            "pub fn new() -> Self",
            "pub fn store<S2>(self, store: Arc<S2>) -> SyncServerBuilder<Arc<S2>, E, R, C>",
            "pub fn executor<E2>( self, executor: Arc<E2>, ) -> SyncServerBuilder<S, Arc<E2>, R, C>",
            "pub fn conflicts<R2>( self, conflicts: Arc<R2>, ) -> SyncServerBuilder<S, E, Arc<R2>, C>",
            "pub fn clock<C2>(self, clock: Arc<C2>) -> SyncServerBuilder<S, E, R, Arc<C2>>",
            "pub const fn config(self, config: ServerConfig) -> Self",
            "pub fn compute_pool(self, compute: Arc<ComputePool>) -> Self",
            "pub fn observer(self, observer: Arc<dyn Observer>) -> Self",
            "pub fn authority(self, authority: AuthorityController) -> Self",
            "pub fn build(self) -> SyncServer<S, E, R, C>"
          ]
        }
      ],
      "enums": [
        {
          "name": "DomainRegistrationError",
          "docs": "Domain handler registration failure detected before traffic is served.",
          "variants": [
            "DuplicateKind",
            "MissingProfile",
            "MissingSchema"
          ]
        },
        {
          "name": "MaintenanceMode",
          "docs": "Runtime maintenance policy for an ExchangeService.",
          "methods": [
            "pub const fn allows_exchange(self, has_operations: bool) -> bool",
            "pub const fn allows_bootstrap(self) -> bool"
          ],
          "variants": [
            "Normal",
            "ReadOnly",
            "SyncPaused"
          ]
        },
        {
          "name": "ServerBuildError",
          "docs": "Production server assembly failure.",
          "variants": [
            "Adapter",
            "AuthorityRequired"
          ]
        },
        {
          "name": "ServerCommandOutcome",
          "docs": "Result of a server-originated command executed through the same authoritative pipeline as sync.",
          "variants": [
            "Acknowledged",
            "Rejected",
            "Conflict"
          ]
        },
        {
          "name": "ServerError",
          "docs": "A request-level failure. Per-operation business failures are represented in SyncResponse.",
          "variants": [
            "Admission",
            "Validation",
            "IdentityMismatch",
            "Store",
            "VersionOverflow",
            "Dependency",
            "ScopeAuthorization",
            "SnapshotNoProgress",
            "BootstrapUnavailable",
            "Compute",
            "ResponseLimit",
            "Codec",
            "MemoryBudget",
            "Merge",
            "Maintenance"
          ]
        },
        {
          "name": "ServerOperationOutcome",
          "docs": "Stable server-side operation outcome. Business rejection is not a system failure.",
          "variants": [
            "Accepted",
            "BusinessRejected",
            "Conflict"
          ]
        },
        {
          "name": "StableServerError",
          "docs": "Stable high-level server error.",
          "variants": [
            "MissingConfiguration",
            "UnknownOperation",
            "SchemaMismatch",
            "Adapter",
            "UnsupportedOutcome"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 11,
      "totalEnums": 7,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-server = \"0.1.0\"",
      "exampleCode": "use aequora_server::*;"
    },
    {
      "name": "aequora-side-effects",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Transactional side-effect intent, idempotency, and reconciliation contracts for Aequora",
      "docHeader": "Typed transactional-outbox and external side-effect contracts. Domain decisions commit immutable SideEffectIntent records in their authoritative transaction. Provider execution is at-least-once and any business-state change is represented as a new authoritative operation rather than a direct worker mutation.",
      "dependencies": [
        "aequora-jobs",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "AuthoritativeOperationSink",
          "docs": "",
          "methods": [
            "fn submit_result<'life0, 'async_trait>( &'life0 self, operation: AuthoritativeResultOperation, ) -> Pin<Box<dyn Future<Output = Result<(), SideEffectStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "SideEffectIntentWrite",
          "docs": "Write set that must be committed with authoritative state, journal, ledger, and required audit.",
          "methods": [
            "fn write_intent<'life0, 'async_trait>( &'life0 mut self, intent: SideEffectIntent, ) -> Pin<Box<dyn Future<Output = Result<(), SideEffectStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "SideEffectProvider",
          "docs": "",
          "methods": [
            "fn capabilities(&self) -> ProviderCapabilities",
            "fn execute<'life0, 'life1, 'async_trait>( &'life0 self, intent: &'life1 SideEffectIntent, timeout_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<ExternalOutcome, ProviderError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn reconcile<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, key: &'life1 ExternalIdempotencyKey, provider_reference: Option<&'life2 str>, timeout_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<ReconciliationResult, ProviderError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        },
        {
          "name": "SideEffectStore",
          "docs": "",
          "methods": [
            "fn load_intent<'life0, 'async_trait>( &'life0 self, intent_id: SideEffectIntentId, tenant_id: TenantId, ) -> Pin<Box<dyn Future<Output = Result<SideEffectIntent, SideEffectStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn project_job_once<'life0, 'async_trait>( &'life0 self, intent_id: SideEffectIntentId, tenant_id: TenantId, job_id: JobId, ) -> Pin<Box<dyn Future<Output = Result<bool, SideEffectStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn compare_and_set_execution<'life0, 'async_trait>( &'life0 self, tenant_id: TenantId, expected: SideEffectExecutionState, execution: SideEffectExecution, ) -> Pin<Box<dyn Future<Output = Result<(), SideEffectStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "AuthoritativeResultOperation",
          "docs": "Command submitted through the normal authoritative operation pipeline after provider output."
        },
        {
          "name": "ExternalIdempotencyKey",
          "docs": "",
          "methods": [
            "pub fn as_str(&self) -> &str",
            "pub fn from_intent(intent_id: SideEffectIntentId) -> Self"
          ]
        },
        {
          "name": "ExternalOutcome",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), SideEffectError>"
          ]
        },
        {
          "name": "ProviderCapabilities",
          "docs": "",
          "methods": [
            "pub fn certify_high_risk(self) -> Result<(), SideEffectError>",
            "pub fn supports_policy( self, policy: AmbiguousRecoveryPolicy, ) -> Result<(), SideEffectError>"
          ]
        },
        {
          "name": "SideEffectExecution",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), SideEffectError>"
          ]
        },
        {
          "name": "SideEffectIntent",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), SideEffectError>"
          ]
        },
        {
          "name": "SideEffectIntentId",
          "docs": "",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid",
            "pub fn derive(operation_id: OperationId, semantic_purpose: &[u8]) -> Self"
          ]
        },
        {
          "name": "SideEffectKind",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, SideEffectError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "SideEffectPayload",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), SideEffectError>",
            "pub fn digest(&self) -> [u8; 32]"
          ]
        }
      ],
      "enums": [
        {
          "name": "AmbiguousRecoveryPolicy",
          "docs": "",
          "variants": [
            "QueryProvider",
            "RetryWithIdempotencyKey",
            "ManualReview",
            "SuppressDuplicateRisk"
          ]
        },
        {
          "name": "ExternalOutcomeKind",
          "docs": "",
          "variants": [
            "ConfirmedSuccess",
            "ConfirmedFailure",
            "RetryableFailure",
            "Ambiguous"
          ]
        },
        {
          "name": "ProviderError",
          "docs": "",
          "variants": [
            "Unavailable",
            "RateLimited",
            "Permanent",
            "Ambiguous",
            "UnsafeConfiguration"
          ]
        },
        {
          "name": "ReconciliationResult",
          "docs": "",
          "variants": [
            "Confirmed",
            "NotFound",
            "StillAmbiguous"
          ]
        },
        {
          "name": "RecoveryAction",
          "docs": "",
          "variants": [
            "Reconcile",
            "RetrySameKey",
            "ManualReview",
            "StopWithoutRetry"
          ]
        },
        {
          "name": "SideEffectError",
          "docs": "",
          "variants": [
            "ZeroIdentity",
            "InvalidIdempotencyKey",
            "InvalidPayload",
            "InvalidSecretReference",
            "PayloadDigestMismatch",
            "InvalidProviderReference",
            "UnexpectedRetryAfter",
            "InvalidProvider",
            "UnsafeHighRiskProvider",
            "UnsupportedRecoveryPolicy",
            "InvalidRetentionClass"
          ]
        },
        {
          "name": "SideEffectExecutionState",
          "docs": "",
          "methods": [
            "pub fn can_transition_to(self, next: Self) -> bool"
          ],
          "variants": [
            "Pending",
            "Executing",
            "Confirmed",
            "Retryable",
            "Ambiguous",
            "Failed",
            "ManualReview"
          ]
        },
        {
          "name": "SideEffectStoreError",
          "docs": "",
          "variants": [
            "IntentConflict",
            "NotFound",
            "StateConflict",
            "Unavailable",
            "Invalid",
            "Adapter"
          ]
        }
      ],
      "functions": [
        {
          "name": "recovery_action",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 4,
      "totalStructs": 9,
      "totalEnums": 8,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-side-effects = \"0.1.0\"",
      "exampleCode": "use aequora_side_effects::*;"
    },
    {
      "name": "aequora-storage-backup",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Local backup and restore classification contracts for Aequora",
      "docHeader": "Transactionally consistent backup manifests and restore decisions.",
      "dependencies": [
        "aequora-storage-core"
      ],
      "traits": [],
      "structs": [
        {
          "name": "LocalBackupManifest",
          "docs": ""
        },
        {
          "name": "RestoreContext",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "PendingOperationState",
          "docs": "",
          "variants": [
            "NeverSent",
            "PossiblySent",
            "CommittedUnknown"
          ]
        },
        {
          "name": "RestoreCheck",
          "docs": "",
          "variants": [
            "Accepted",
            "Rejected"
          ]
        },
        {
          "name": "RestoreDecision",
          "docs": "",
          "variants": [
            "Resume",
            "RebindAndRebase",
            "Rebootstrap",
            "ManualReview"
          ]
        }
      ],
      "functions": [
        {
          "name": "classify_restore",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 3,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-storage-backup = \"0.1.0\"",
      "exampleCode": "use aequora_storage_backup::*;"
    },
    {
      "name": "aequora-storage-conformance",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Cross-platform local storage certification matrix for Aequora",
      "docHeader": "Certification claims are bound to an adapter, target platform, and complete test matrix.",
      "dependencies": [
        "aequora-storage-core"
      ],
      "traits": [],
      "structs": [
        {
          "name": "CertificationRecord",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), CertificationError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "CertificationError",
          "docs": "",
          "variants": [
            "MissingCapability",
            "PlatformProfileMismatch",
            "RequiredTestFailed"
          ]
        },
        {
          "name": "CertificationProfile",
          "docs": "",
          "variants": [
            "MobileLocalStoreFull",
            "DesktopLocalStoreFull"
          ]
        },
        {
          "name": "Observation",
          "docs": "",
          "variants": [
            "Passed",
            "Failed",
            "Unsupported"
          ]
        },
        {
          "name": "StorageCertificationTest",
          "docs": "",
          "variants": [
            "AtomicLocalIntent",
            "CursorAtomicity",
            "CrashReopen",
            "UniqueOperationId",
            "Migration",
            "Durability",
            "CorruptionHandling",
            "ProcessKill",
            "LowDisk",
            "CachePurge",
            "BackupRestore",
            "KeyUnavailable",
            "SmallMemory",
            "MultiProcess",
            "StaleWriterFencing"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 4,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-storage-conformance = \"0.1.0\"",
      "exampleCode": "use aequora_storage_conformance::*;"
    },
    {
      "name": "aequora-storage-core",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Platform-neutral local storage contracts for Aequora",
      "docHeader": "Platform-neutral local-storage classification, layout, durability, and recovery contracts.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "DeviceBinding",
          "docs": "",
          "methods": [
            "pub fn classify(&self, secure_fingerprint: Option<&str>) -> BindingDisposition"
          ]
        },
        {
          "name": "LocalStorageCapabilities",
          "docs": "",
          "methods": [
            "pub const ATOMIC_MULTI_RECORD: Self",
            "pub const DURABLE_COMMIT: Self",
            "pub const UNIQUE_OPERATION_ID: Self",
            "pub const ORDERED_LOCAL_SEQUENCE: Self",
            "pub const ATOMIC_CURSOR_UPDATE: Self",
            "pub const SCHEMA_MIGRATION: Self",
            "pub const CRASH_RECOVERY: Self",
            "pub const BOUNDED_INDEXED_LOOKUP: Self",
            "pub const REQUIRED: Self",
            "pub const fn union(self, other: Self) -> Self"
          ]
        },
        {
          "name": "LocalStoreFormatVersion",
          "docs": "",
          "methods": [
            "pub const fn require_supported_by( self, maximum: Self, ) -> Result<(), LocalStorageError>"
          ]
        },
        {
          "name": "PlatformPathPolicy",
          "docs": "",
          "methods": [
            "pub const fn private_default(platform: Platform) -> Self",
            "pub const fn validate(self) -> Result<(), LocalStorageError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "BindingDisposition",
          "docs": "",
          "variants": [
            "Current",
            "RebindRequired"
          ]
        },
        {
          "name": "DurabilityClass",
          "docs": "",
          "variants": [
            "Critical",
            "Standard",
            "Reconstructable"
          ]
        },
        {
          "name": "LocalStorageError",
          "docs": "",
          "variants": [
            "DiskFull",
            "ReadOnlyFilesystem",
            "Corruption",
            "KeyUnavailable",
            "MigrationRequired",
            "UnsupportedStoreVersion",
            "BindingMismatch",
            "TransactionFailed",
            "UnsafeFilesystem"
          ]
        },
        {
          "name": "PathClass",
          "docs": "",
          "variants": [
            "DurableData",
            "DurableBlobs",
            "Cache",
            "Diagnostics",
            "SecureStore"
          ]
        },
        {
          "name": "Platform",
          "docs": "",
          "variants": [
            "Android",
            "Ios",
            "Linux",
            "Windows",
            "MacOs"
          ]
        },
        {
          "name": "PublicationState",
          "docs": "",
          "methods": [
            "pub const fn transition(self, next: Self) -> Result<Self, LocalStorageError>"
          ],
          "variants": [
            "Staging",
            "Verified",
            "Published"
          ]
        },
        {
          "name": "StorageAdmission",
          "docs": "",
          "variants": [
            "Allowed",
            "AllowedReduced",
            "Deferred",
            "InsufficientSpace"
          ]
        },
        {
          "name": "StorageClass",
          "docs": "",
          "methods": [
            "pub const fn automatically_evictable(self) -> bool"
          ],
          "variants": [
            "CriticalIntent",
            "ReplicatedState",
            "DerivedState",
            "EphemeralCache",
            "SecretMaterial"
          ]
        },
        {
          "name": "StoragePressure",
          "docs": "",
          "variants": [
            "Healthy",
            "Pressure",
            "Critical",
            "ReadMostly"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 4,
      "totalEnums": 9,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-storage-core = \"0.1.0\"",
      "exampleCode": "use aequora_storage_core::*;"
    },
    {
      "name": "aequora-storage-encryption",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "OS-backed local encryption key lifecycle contracts for Aequora",
      "docHeader": "Database-encryption key indirection, resumable rotation, and cryptographic erase contracts.",
      "dependencies": [
        "aequora-storage-core"
      ],
      "traits": [],
      "structs": [
        {
          "name": "RotationCheckpoint",
          "docs": "",
          "methods": [
            "pub fn transition( &mut self, next: RotationPhase, last_chunk: u64, ) -> Result<(), LocalStorageError>"
          ]
        },
        {
          "name": "WrappedKeyRef",
          "docs": ""
        }
      ],
      "enums": [
        {
          "name": "EraseDisposition",
          "docs": "",
          "variants": [
            "DestroyKey",
            "RefuseLegalHold"
          ]
        },
        {
          "name": "RotationPhase",
          "docs": "",
          "variants": [
            "Prepared",
            "Reencrypting",
            "Verified",
            "Activated",
            "Retired"
          ]
        },
        {
          "name": "SecureProvider",
          "docs": "",
          "variants": [
            "AndroidKeystore",
            "IosKeychain",
            "WindowsDpapi",
            "MacOsKeychain",
            "LinuxSecretService",
            "UserPassphrase",
            "EnterpriseProvider"
          ]
        }
      ],
      "functions": [
        {
          "name": "cryptographic_erase",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 3,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-storage-encryption = \"0.1.0\"",
      "exampleCode": "use aequora_storage_encryption::*;"
    },
    {
      "name": "aequora-storage-maintenance",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Bounded local storage maintenance and migration contracts for Aequora",
      "docHeader": "Bounded, checkpointed maintenance that preserves critical local intent.",
      "dependencies": [
        "aequora-storage-core"
      ],
      "traits": [],
      "structs": [
        {
          "name": "MaintenanceContext",
          "docs": "",
          "methods": [
            "pub const fn permits(self, kind: MaintenanceKind) -> bool"
          ]
        },
        {
          "name": "MigrationCheckpoint",
          "docs": "",
          "methods": [
            "pub fn advance( &mut self, generation: u64, phase: u32, last_key: Option<Vec<u8>>, ) -> Result<(), LocalStorageError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "MaintenanceKind",
          "docs": "",
          "variants": [
            "IntegrityCheck",
            "DerivedRebuild",
            "BlobGc",
            "Compaction",
            "Migration",
            "KeyRotation"
          ]
        },
        {
          "name": "MaintenanceOpportunity",
          "docs": "",
          "variants": [
            "MobileChargingWindow",
            "MobileUnavailable",
            "DesktopIdle",
            "DesktopActive"
          ]
        }
      ],
      "functions": [
        {
          "name": "cleanup_allowed",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 2,
      "totalFunctions": 1,
      "totalTypes": 0,
      "cargoToml": "aequora-storage-maintenance = \"0.1.0\"",
      "exampleCode": "use aequora_storage_maintenance::*;"
    },
    {
      "name": "aequora-storage-profile",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Mobile and desktop local storage policy profiles for Aequora",
      "docHeader": "Policy presets and low-storage admission decisions; policy never changes sync semantics.",
      "dependencies": [
        "aequora-storage-core"
      ],
      "traits": [],
      "structs": [
        {
          "name": "StorageProfile",
          "docs": "",
          "methods": [
            "pub const MOBILE_MINIMAL: Self",
            "pub const MOBILE_STANDARD: Self",
            "pub const DESKTOP_STANDARD: Self",
            "pub const fn admit( self, free_bytes: u64, capacity_bytes: u64, required_bytes: u64, temporary_bytes: u64, ) -> StorageAdmission"
          ]
        }
      ],
      "enums": [
        {
          "name": "MaintenancePolicy",
          "docs": "",
          "variants": [
            "MobileOpportunistic",
            "DesktopIdle"
          ]
        },
        {
          "name": "ProfileKind",
          "docs": "",
          "variants": [
            "MobileMinimal",
            "MobileStandard",
            "DesktopConservative",
            "DesktopStandard",
            "DesktopLarge"
          ]
        }
      ],
      "functions": [
        {
          "name": "may_evict",
          "docs": ""
        },
        {
          "name": "pressure_for",
          "docs": ""
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 1,
      "totalEnums": 2,
      "totalFunctions": 2,
      "totalTypes": 0,
      "cargoToml": "aequora-storage-profile = \"0.1.0\"",
      "exampleCode": "use aequora_storage_profile::*;"
    },
    {
      "name": "aequora-store",
      "version": "0.1.0",
      "layerId": "layer-3",
      "layerName": "Layer 3: storage-contracts",
      "description": "Official Aequora component: aequora-store",
      "docHeader": "Capability-based persistence contracts. Implementations must preserve the atomicity requirements on each method. No database transaction type appears in this public API.",
      "dependencies": [
        "aequora-authority",
        "aequora-coordination",
        "aequora-executor",
        "aequora-integrity",
        "aequora-protocol",
        "aequora-queue",
        "aequora-scope",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "AdapterManifestProvider",
          "docs": "Implemented by concrete adapters that publish a stable capability manifest.",
          "methods": [
            "fn adapter_manifest(&self) -> AdapterManifest"
          ]
        },
        {
          "name": "AuditLog",
          "docs": "Immutable accountability capability, deliberately separate from the compactable sync journal.",
          "methods": [
            "fn read_audit_after<'life0, 'async_trait>( &'life0 self, tenant: TenantId, offset: AuditOffset, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<AuditPage, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "AuthoritativeIntegritySource",
          "docs": "Consistent canonical-state read implemented by authoritative adapters.",
          "methods": [
            "fn capture_authoritative_integrity<'life0, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, boundary: Cursor, generation: IntegrityGeneration, scheme: PartitionScheme, max_entities: usize, ) -> Pin<Box<dyn Future<Output = Result<IntegritySnapshot, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "AuthoritativeStore",
          "docs": "Storage needed by an authoritative server."
        },
        {
          "name": "ChangeJournal",
          "docs": "Authoritative journal pull capability.",
          "methods": [
            "fn minimum_retained_cursor<'life0, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<Sequence, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn read_changes_after<'life0, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, sequence: Sequence, limit: usize, max_payload_bytes: usize, ) -> Pin<Box<dyn Future<Output = Result<ChangePage, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "ConflictInbox",
          "docs": "Durable manual-conflict inbox independent of any UI framework.",
          "methods": [
            "fn unresolved_conflicts<'life0, 'async_trait>( &'life0 self, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<ConflictRecord>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn unresolved_conflict_count<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<usize, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn resolve_conflict<'life0, 'async_trait>( &'life0 self, operation: OperationId, resolution: ConflictResolution, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "CorrelationLog",
          "docs": "Tenant-bounded diagnostic lookup for one distributed causal chain.",
          "methods": [
            "fn read_correlation<'life0, 'async_trait>( &'life0 self, tenant: TenantId, correlation_id: CorrelationId, offset: AuditOffset, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<AuditPage, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "CursorStore",
          "docs": "Durable client cursor capability.",
          "methods": [
            "fn load_cursor<'life0, 'async_trait>( &'life0 self, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<Option<Cursor>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "EntityReader",
          "docs": "Read capability for authoritative entities.",
          "methods": [
            "fn read_entity<'life0, 'async_trait>( &'life0 self, tenant: TenantId, entity: EntityRef, ) -> Pin<Box<dyn Future<Output = Result<Option<EntitySnapshot>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "IntegrityCapabilityProvider",
          "docs": "Optional anti-entropy capability declaration, independent of database brand.",
          "methods": [
            "fn integrity_support(&self) -> IntegritySupport"
          ]
        },
        {
          "name": "JournalCompactor",
          "docs": "Explicit synchronization-journal compaction capability.",
          "methods": [
            "fn compact_journal<'life0, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, through: Sequence, ) -> Pin<Box<dyn Future<Output = Result<u64, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "LocalCoordinationStore",
          "docs": "Durable database-neutral lease, fencing, and store-generation capability.",
          "methods": [
            "fn coordination_support(&self) -> LocalCoordinationSupport",
            "fn coordination_snapshot<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<CoordinationSnapshot, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn acquire_lease<'life0, 'async_trait>( &'life0 self, request: LeaseRequest, ) -> Pin<Box<dyn Future<Output = Result<LeaseGrant, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn renew_lease<'life0, 'async_trait>( &'life0 self, grant: LeaseGrant, now_unix_ms: u64, ttl_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<LeaseGrant, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn release_lease<'life0, 'async_trait>( &'life0 self, grant: LeaseGrant, now_unix_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn validate_fence<'life0, 'async_trait>( &'life0 self, grant: LeaseGrant, now_unix_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn advance_store_generation<'life0, 'async_trait>( &'life0 self, grant: LeaseGrant, now_unix_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<LocalStoreGeneration, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn current_fencing_token<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<FencingToken, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "LocalIntegrityStore",
          "docs": "Canonical authoritative-base verification and atomic repair implemented by local adapters.",
          "methods": [
            "fn capture_local_integrity<'life0, 'async_trait>( &'life0 self, scope: SyncScopeId, boundary: Cursor, generation: IntegrityGeneration, scheme: PartitionScheme, max_entities: usize, ) -> Pin<Box<dyn Future<Output = Result<IntegritySnapshot, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn repair_local_replica<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, plan: &'life1 RepairPlan, replacements: &'life2 [CanonicalEntity], removals: &'life3 [EntityRef], ) -> Pin<Box<dyn Future<Output = Result<ReplicaRepairReport, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,",
            "fn repair_local_replica_fenced<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, plan: &'life1 RepairPlan, replacements: &'life2 [CanonicalEntity], removals: &'life3 [EntityRef], fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<ReplicaRepairReport, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,"
          ]
        },
        {
          "name": "LocalStore",
          "docs": "Storage needed by a local client engine."
        },
        {
          "name": "OperationLedger",
          "docs": "Atomic authoritative mutation, journal, and idempotency-ledger capability.",
          "methods": [
            "fn operation_result<'life0, 'async_trait>( &'life0 self, tenant: TenantId, operation_id: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<OperationAck>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn operation_lineage<'life0, 'async_trait>( &'life0 self, tenant: TenantId, operation_id: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<LineageContext>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn commit_operation<'life0, 'async_trait>( &'life0 self, commit: CommitOperation, ) -> Pin<Box<dyn Future<Output = Result<CommitOutcome, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "OutboxStateStore",
          "docs": "Durable outbox state-machine capability.",
          "methods": [
            "fn mark_sending<'life0, 'life1, 'async_trait>( &'life0 self, operations: &'life1 [OperationId], ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn mark_retry<'life0, 'life1, 'async_trait>( &'life0 self, operations: &'life1 [OperationId], next_attempt_unix_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn retry_metadata<'life0, 'async_trait>( &'life0 self, operation: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<RetryMetadata>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn operation_state<'life0, 'async_trait>( &'life0 self, operation: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<OutboxState>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn outbox_stats<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<OutboxStats, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn mark_sending_fenced<'life0, 'life1, 'async_trait>( &'life0 self, operations: &'life1 [OperationId], fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn mark_retry_fenced<'life0, 'life1, 'async_trait>( &'life0 self, operations: &'life1 [OperationId], next_attempt_unix_ms: u64, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "OutboxStore",
          "docs": "Durable client outbox capability.",
          "methods": [
            "fn pending_operations<'life0, 'async_trait>( &'life0 self, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<OperationEnvelope>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn append_operation<'life0, 'async_trait>( &'life0 self, operation: OperationEnvelope, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn compact_outbox<'life0, 'life1, 'async_trait>( &'life0 self, _registry: &'life1 OptimizationRegistry, _max_operations: usize, ) -> Pin<Box<dyn Future<Output = Result<QueueCompactionPlan, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn compact_outbox_fenced<'life0, 'life1, 'async_trait>( &'life0 self, registry: &'life1 OptimizationRegistry, max_operations: usize, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<QueueCompactionPlan, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn rebase_outbox<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, _registry: &'life1 OptimizationRegistry, _targets: &'life2 [RebaseTarget], _max_operations: usize, ) -> Pin<Box<dyn Future<Output = Result<RebasePlan, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn rebase_outbox_fenced<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, registry: &'life1 OptimizationRegistry, targets: &'life2 [RebaseTarget], max_operations: usize, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<RebasePlan, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,"
          ]
        },
        {
          "name": "ReconciliationStore",
          "docs": "Atomic client reconciliation capability.",
          "methods": [
            "fn reconcile<'life0, 'life1, 'async_trait>( &'life0 self, response: &'life1 SyncResponse, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn stage_snapshot<'life0, 'life1, 'async_trait>( &'life0 self, response: &'life1 BootstrapResponse, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn snapshot_progress<'life0, 'async_trait>( &'life0 self, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<Option<SnapshotProgress>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn reconcile_fenced<'life0, 'life1, 'async_trait>( &'life0 self, response: &'life1 SyncResponse, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn stage_snapshot_fenced<'life0, 'life1, 'async_trait>( &'life0 self, response: &'life1 BootstrapResponse, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "ScopeStateStore",
          "docs": "Optional durable local scope/subscription capability.",
          "methods": [
            "fn load_scope_state<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<LocalScopeState, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn install_subscription<'life0, 'life1, 'async_trait>( &'life0 self, subscription: &'life1 Subscription, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn apply_scope_transition<'life0, 'life1, 'async_trait>( &'life0 self, transition: &'life1 ScopeTransition, ) -> Pin<Box<dyn Future<Output = Result<ScopeTransitionOutcome, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn apply_scope_transition_fenced<'life0, 'life1, 'async_trait>( &'life0 self, transition: &'life1 ScopeTransition, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<ScopeTransitionOutcome, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "SnapshotStore",
          "docs": "Consistent, resumable authoritative snapshot capability.",
          "methods": [
            "fn create_snapshot<'life0, 'life1, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, partitions: &'life1 [Partition], ) -> Pin<Box<dyn Future<Output = Result<SnapshotDescriptor, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn read_snapshot<'life0, 'async_trait>( &'life0 self, tenant: TenantId, snapshot_id: SnapshotId, offset: u64, max_entities: usize, max_payload_bytes: usize, ) -> Pin<Box<dyn Future<Output = Result<SnapshotPage, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn create_snapshot_in_timeline<'life0, 'life1, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, partitions: &'life1 [Partition], authority_id: AuthorityId, authority_epoch: AuthorityEpoch, ) -> Pin<Box<dyn Future<Output = Result<SnapshotDescriptor, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "TransactionCapabilityProvider",
          "docs": "Adapter capability declaration used by startup diagnostics and compliance tests.",
          "methods": [
            "fn transaction_capabilities(&self) -> TransactionCapabilities"
          ]
        }
      ],
      "structs": [
        {
          "name": "AdapterCapabilities",
          "docs": "Compact, database-neutral adapter feature declaration.",
          "methods": [
            "pub const DURABLE_TRANSACTIONS: Self",
            "pub const ATOMIC_METADATA_COUPLING: Self",
            "pub const OUTBOX: Self",
            "pub const RECONCILIATION: Self",
            "pub const CONFLICT_STORE: Self",
            "pub const OPERATION_LEDGER: Self",
            "pub const CHANGE_JOURNAL: Self",
            "pub const CONCURRENT_VERSIONING: Self",
            "pub const SNAPSHOTS: Self",
            "pub const TRANSACTIONAL_MIGRATIONS: Self"
          ]
        },
        {
          "name": "AdapterManifest",
          "docs": "Versioned, serializable declaration published by one concrete database adapter.",
          "methods": [
            "pub fn supports_role(self, required: AdapterRole) -> bool",
            "pub fn validate(self) -> Result<(), AdapterCompatibilityError>"
          ]
        },
        {
          "name": "AdapterRequirements",
          "docs": "Application requirements checked against an adapter before synchronization starts.",
          "methods": [
            "pub const PRODUCTION_LOCAL: Self",
            "pub const PRODUCTION_AUTHORITATIVE: Self",
            "pub fn verify( self, manifest: AdapterManifest, ) -> Result<(), AdapterCompatibilityError>"
          ]
        },
        {
          "name": "AuditOffset",
          "docs": "Monotonic position in the immutable accountability log."
        },
        {
          "name": "AuditPage",
          "docs": "One bounded immutable audit page."
        },
        {
          "name": "AuditRecord",
          "docs": "Payload-free immutable evidence of one committed authoritative command."
        },
        {
          "name": "ChangePage",
          "docs": "One bounded page of authoritative journal entries."
        },
        {
          "name": "CommitOperation",
          "docs": "Atomic authoritative commit requested after validation and execution.",
          "methods": [
            "pub const fn has_valid_version_transition(&self) -> bool",
            "pub const fn event_lineage(&self) -> LineageContext"
          ]
        },
        {
          "name": "ConflictRecord",
          "docs": "Conflict inbox entry with optional application resolution."
        },
        {
          "name": "EntitySnapshot",
          "docs": "Stored authoritative entity state."
        },
        {
          "name": "OutboxStats",
          "docs": "Durable client queue statistics for UI status, metrics, and backpressure.",
          "methods": [
            "pub const fn replayable(self) -> usize"
          ]
        },
        {
          "name": "ProductionAdapterPair",
          "docs": "Validated, database-neutral production composition selected during application startup.",
          "methods": [
            "pub fn verify( local: AdapterManifest, authoritative: AdapterManifest, ) -> Result<Self, AdapterCompatibilityError>"
          ]
        },
        {
          "name": "ReplicaRepairReport",
          "docs": "Payload-free evidence returned after an atomic local replica repair."
        },
        {
          "name": "RetryMetadata",
          "docs": "Durable retry scheduling metadata for one replayable outbox operation."
        },
        {
          "name": "SnapshotDescriptor",
          "docs": "Identity and journal boundary of a newly captured consistent snapshot."
        },
        {
          "name": "SnapshotPage",
          "docs": "Bounded page read from an immutable consistent snapshot."
        },
        {
          "name": "SnapshotProgress",
          "docs": "Durable client progress for an incomplete bootstrap snapshot."
        },
        {
          "name": "StoreError",
          "docs": "Persistence failure at a library boundary.",
          "methods": [
            "pub const fn requires_transaction_retry(&self) -> bool"
          ]
        },
        {
          "name": "TransactionCapabilities",
          "docs": "Explicit transaction guarantees advertised by a persistence adapter.",
          "methods": [
            "pub const REFERENCE_LOCAL: Self",
            "pub const REFERENCE_AUTHORITATIVE: Self",
            "pub const FULL_LOCAL: Self",
            "pub const FULL_AUTHORITATIVE: Self",
            "pub const fn is_consistent(self) -> bool"
          ]
        },
        {
          "name": "TransactionGuarantees",
          "docs": "Compact set of cross-record ACID guarantees.",
          "methods": [
            "pub const LOCAL_MUTATION_OUTBOX: Self",
            "pub const AUTHORITATIVE_COMMIT: Self",
            "pub const RECONCILIATION_CURSOR: Self",
            "pub const CONCURRENT_IDEMPOTENCY: Self",
            "pub const CONSISTENT_SNAPSHOT: Self",
            "pub const TRANSACTIONAL_MIGRATIONS: Self",
            "pub const QUEUE_REWRITE: Self",
            "pub const LOCAL_COORDINATION_FENCING: Self",
            "pub const fn union(self, other: Self) -> Self",
            "pub const fn contains(self, required: Self) -> bool"
          ]
        }
      ],
      "enums": [
        {
          "name": "AcidComplianceLevel",
          "docs": "Highest Aequora transaction boundary implemented by an adapter.",
          "variants": [
            "Reference",
            "FullLocal",
            "FullAuthoritative"
          ]
        },
        {
          "name": "AdapterCompatibilityError",
          "docs": "Typed startup rejection for incompatible or misleading adapter declarations.",
          "variants": [
            "IncompleteManifest",
            "InvalidTierClaim",
            "TierContradictsLimitations",
            "MissingLimitations",
            "AequoraVersionMismatch",
            "UnsupportedRole",
            "InsufficientTier",
            "MissingCapabilities"
          ]
        },
        {
          "name": "AdapterRole",
          "docs": "Logical role implemented by a database adapter.",
          "variants": [
            "LocalWritable",
            "AuthoritativeWritable",
            "ReadOnlySource",
            "ReplicaSink",
            "SnapshotSource",
            "SnapshotSink",
            "ChangeCaptureSource"
          ]
        },
        {
          "name": "AdapterTier",
          "docs": "Public support classification for an adapter.",
          "variants": [
            "ReadOnlyImport",
            "Experimental",
            "ProductionWithLimitations",
            "FullProduction"
          ]
        },
        {
          "name": "CommitOutcome",
          "docs": "Result of an authoritative atomic commit.",
          "variants": [
            "Applied",
            "Duplicate",
            "VersionChanged",
            "Rejected"
          ]
        },
        {
          "name": "ConflictResolution",
          "docs": "Application decision recorded for a manual conflict.",
          "variants": [
            "AcceptServer",
            "SupersededBy"
          ]
        },
        {
          "name": "DurabilityMode",
          "docs": "Persistence durability promised by an adapter.",
          "variants": [
            "Volatile",
            "Durable"
          ]
        },
        {
          "name": "OutboxState",
          "docs": "Durable lifecycle of one local outbox operation.",
          "methods": [
            "pub const fn is_replayable(self) -> bool",
            "pub const fn is_terminal(self) -> bool"
          ],
          "variants": [
            "Pending",
            "Sending",
            "Acknowledged",
            "Rejected",
            "Conflict",
            "Retry"
          ]
        },
        {
          "name": "StoreErrorKind",
          "docs": "Retry significance of a persistence error.",
          "variants": [
            "Transient",
            "Permanent"
          ]
        },
        {
          "name": "StoreErrorReason",
          "docs": "Stable cause for a transient persistence failure.",
          "variants": [
            "Unspecified",
            "SerializationFailure",
            "Deadlock",
            "LeadershipLost"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 21,
      "totalStructs": 20,
      "totalEnums": 10,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-store = \"0.1.0\"",
      "exampleCode": "use aequora_store::*;"
    },
    {
      "name": "aequora-store-postgres",
      "version": "0.1.0",
      "layerId": "layer-5",
      "layerName": "Layer 5: physical-adapters",
      "description": "Official Aequora component: aequora-store-postgres",
      "docHeader": "PostgreSQL authoritative-store boundary and schema. The backend contract is deliberately transaction-oriented. A SQLx implementation can satisfy it without exposing sqlx::Transaction to the rest of Aequora.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-authority",
        "aequora-executor",
        "aequora-integrity",
        "aequora-live",
        "aequora-protocol",
        "aequora-store",
        "aequora-types",
        "aequora-testkit"
      ],
      "traits": [
        {
          "name": "PostgresBackend",
          "docs": "Database-specific implementation point. commit_operation must run version comparison, entity mutation, scoped sequence allocation, journal append, and ledger insert in one PostgreSQL transaction. It should serialize concurrent retries by operation ID.",
          "methods": [
            "fn read_entity<'life0, 'async_trait>( &'life0 self, tenant: TenantId, entity: EntityRef, ) -> Pin<Box<dyn Future<Output = Result<Option<EntitySnapshot>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn operation_result<'life0, 'async_trait>( &'life0 self, tenant: TenantId, operation_id: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<OperationAck>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn operation_lineage<'life0, 'async_trait>( &'life0 self, tenant: TenantId, operation_id: OperationId, ) -> Pin<Box<dyn Future<Output = Result<Option<LineageContext>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn commit_operation<'life0, 'async_trait>( &'life0 self, commit: CommitOperation, ) -> Pin<Box<dyn Future<Output = Result<CommitOutcome, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn minimum_retained_cursor<'life0, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, ) -> Pin<Box<dyn Future<Output = Result<Sequence, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn read_changes_after<'life0, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, sequence: Sequence, limit: usize, max_payload_bytes: usize, ) -> Pin<Box<dyn Future<Output = Result<ChangePage, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn create_snapshot<'life0, 'life1, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, partitions: &'life1 [Partition], ) -> Pin<Box<dyn Future<Output = Result<SnapshotDescriptor, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn read_snapshot<'life0, 'async_trait>( &'life0 self, tenant: TenantId, snapshot_id: SnapshotId, offset: u64, max_entities: usize, max_payload_bytes: usize, ) -> Pin<Box<dyn Future<Output = Result<SnapshotPage, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn compact_journal<'life0, 'async_trait>( &'life0 self, tenant: TenantId, scope: SyncScopeId, through: Sequence, ) -> Pin<Box<dyn Future<Output = Result<u64, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn read_audit_after<'life0, 'async_trait>( &'life0 self, tenant: TenantId, offset: AuditOffset, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<AuditPage, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "PostgresCommitHook",
          "docs": "Application-owned domain mutation joined to Aequora’s authoritative transaction.",
          "methods": [
            "fn apply<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, transaction: &'life1 mut Transaction<'life2, Postgres>, commit: &'life3 CommitOperation, ) -> Pin<Box<dyn Future<Output = Result<PostgresCommitHookOutcome, PostgresCommitHookError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,"
          ]
        },
        {
          "name": "PostgresSnapshotHook",
          "docs": "Application-owned bootstrap materialization joined to Aequora’s repeatable-read snapshot.",
          "methods": [
            "fn materialize<'life0, 'life1, 'life2, 'life3, 'async_trait>( &'life0 self, transaction: &'life1 mut Transaction<'life2, Postgres>, tenant: TenantId, scope: SyncScopeId, partitions: &'life3 [Partition], ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait, 'life3: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "PostgresCommitHookOutcome",
          "docs": "Authoritative projection produced by an application-owned PostgreSQL commit hook.",
          "methods": [
            "pub fn new(authoritative_payload: Vec<u8>) -> Self",
            "pub fn with_side_effect_intents( self, side_effect_intents: Vec<PostgresSideEffectIntent>, ) -> Self"
          ]
        },
        {
          "name": "PostgresFanoutDelivery",
          "docs": "One additional authorized scope delivery for a server-originated projection."
        },
        {
          "name": "PostgresNotifyHintBroker",
          "docs": "PostgreSQL LISTEN/NOTIFY adapter for ephemeral, post-commit live hints."
        },
        {
          "name": "PostgresPoolConfig",
          "docs": "Bounded application-side pool behavior for regular and serverless PostgreSQL deployments.",
          "methods": [
            "pub const fn new(max_connections: u32) -> Self",
            "pub const fn neon(max_connections: u32) -> Self"
          ]
        },
        {
          "name": "PostgresSchemaStatus",
          "docs": "Applied and expected PostgreSQL schema revisions.",
          "methods": [
            "pub const fn is_current(self) -> bool"
          ]
        },
        {
          "name": "PostgresStore",
          "docs": "Aequora authoritative-store adapter over an application-owned PostgreSQL backend.",
          "methods": [
            "pub const fn new(backend: B) -> Self",
            "pub const fn backend(&self) -> &B"
          ]
        },
        {
          "name": "SqlxPostgresBackend",
          "docs": "Concrete SQLx PostgreSQL backend implementing every authoritative storage capability.",
          "methods": [
            "pub async fn connect( database_url: &str, max_connections: u32, ) -> Result<Self, StoreError>",
            "pub async fn connect_with_config( database_url: &str, config: PostgresPoolConfig, ) -> Result<Self, StoreError>",
            "pub async fn connect_with_migration_url( runtime_database_url: &str, migration_database_url: &str, config: PostgresPoolConfig, ) -> Result<Self, StoreError>",
            "pub async fn connect_neon( pooled_database_url: &str, direct_database_url: &str, max_connections: u32, ) -> Result<Self, StoreError>",
            "pub async fn connect_neon_with_config( pooled_database_url: &str, direct_database_url: &str, config: PostgresPoolConfig, ) -> Result<Self, StoreError>",
            "pub async fn connect_with_adapter_config( runtime_database_url: &str, migration_database_url: &str, config: PostgresAdapterConfig, verify_full: bool, ) -> Result<Self, StoreError>",
            "pub fn from_pool(pool: PgPool) -> Self",
            "pub const fn pool(&self) -> &PgPool",
            "pub const fn metrics(&self) -> &PostgresMetrics",
            "pub async fn initialize_authority_state( &self, state: AuthorityState, ) -> Result<AuthorityState, StoreError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "PostgresCommitHookError",
          "docs": "Failure returned by an application-owned commit hook.",
          "variants": [
            "Rejected",
            "Store"
          ]
        }
      ],
      "functions": [
        {
          "name": "materialize_snapshot_entity",
          "docs": "Materializes one application-owned entity for a consistent snapshot."
        }
      ],
      "types": [
        {
          "name": "PostgresAuthorityStore",
          "docs": "Official Part 37 authoritative PostgreSQL/Neon adapter composition."
        }
      ],
      "totalTraits": 3,
      "totalStructs": 7,
      "totalEnums": 1,
      "totalFunctions": 1,
      "totalTypes": 1,
      "cargoToml": "aequora-store-postgres = \"0.1.0\"",
      "exampleCode": "use aequora_store_postgres::*;"
    },
    {
      "name": "aequora-store-sqlite",
      "version": "0.1.0",
      "layerId": "layer-5",
      "layerName": "Layer 5: physical-adapters",
      "description": "Official Aequora component: aequora-store-sqlite",
      "docHeader": "Official portable SQLite local-replica adapter. The adapter owns synchronization metadata beside application tables in one WAL database. SQLiteDatabase::transact_local_mutation is Tx A (domain row plus outbox), while ReconciliationStore::reconcile is Tx C (authoritative apply plus cursor).",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-protocol",
        "aequora-queue",
        "aequora-store",
        "aequora-types",
        "aequora-testkit"
      ],
      "traits": [
        {
          "name": "SQLiteProjectionHook",
          "docs": "Application projection callbacks executed inside SQLite Tx A and Tx C.",
          "methods": [
            "fn apply_change( &self, transaction: &Transaction<'_>, scope: SyncScopeId, change: &RemoteChange, ) -> Result<(), StoreError>",
            "fn apply_snapshot_entity( &self, _transaction: &Transaction<'_>, _scope: SyncScopeId, _entity: &SnapshotEntity, ) -> Result<(), StoreError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "SQLiteBlobManifest",
          "docs": "Bounded metadata for a blob whose bytes are stored incrementally outside the main database."
        },
        {
          "name": "SQLiteDatabase",
          "docs": "Official SQLite-backed local replica with one serialized writer and WAL readers.",
          "methods": [
            "pub fn open(config: SQLiteConfig) -> Result<Self, StoreError>",
            "pub fn with_projection_hook(self, hook: Arc<dyn SQLiteProjectionHook>) -> Self",
            "pub fn transact_local_mutation<F>( &self, operation: &OperationEnvelope, mutate_domain: F, ) -> Result<(), StoreError>where F: FnOnce(&mut Transaction<'_>) -> Result<(), StoreError>,",
            "pub fn put_blob_manifest( &self, manifest: &SQLiteBlobManifest, ) -> Result<(), StoreError>",
            "pub fn put_scope_cache( &self, scope: SyncScopeId, cache_key: &str, value: &[u8], reconstructable: bool, ) -> Result<(), StoreError>",
            "pub fn health(&self) -> Result<SQLiteHealth, StoreError>",
            "pub fn checkpoint(&self) -> Result<(), StoreError>"
          ]
        },
        {
          "name": "SQLiteHealth",
          "docs": "Structured SQLite health state. Corrupt files are preserved rather than auto-deleted."
        }
      ],
      "enums": [],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 3,
      "totalEnums": 0,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-store-sqlite = \"0.1.0\"",
      "exampleCode": "use aequora_store_sqlite::*;"
    },
    {
      "name": "aequora-store-stoolap",
      "version": "0.1.0",
      "layerId": "layer-5",
      "layerName": "Layer 5: physical-adapters",
      "description": "Official Aequora component: aequora-store-stoolap",
      "docHeader": "Stoolap local-store boundary and schema. Domain repositories should use the same Stoolap transaction for their optimistic write and aequora_outbox insert. Reconciliation similarly remains one backend transaction.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-coordination",
        "aequora-integrity",
        "aequora-protocol",
        "aequora-queue",
        "aequora-scope",
        "aequora-store",
        "aequora-types",
        "aequora-testkit"
      ],
      "traits": [
        {
          "name": "StoolapBackend",
          "docs": "Stoolap-specific implementation point. The backend owns statement details and must make reconcile one transaction that advances the cursor only after applying every change.",
          "methods": [
            "fn pending_operations<'life0, 'async_trait>( &'life0 self, limit: usize, ) -> Pin<Box<dyn Future<Output = Result<Vec<OperationEnvelope>, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn append_operation<'life0, 'async_trait>( &'life0 self, operation: OperationEnvelope, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn compact_outbox<'life0, 'life1, 'async_trait>( &'life0 self, registry: &'life1 OptimizationRegistry, max_operations: usize, ) -> Pin<Box<dyn Future<Output = Result<QueueCompactionPlan, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn compact_outbox_fenced<'life0, 'life1, 'async_trait>( &'life0 self, registry: &'life1 OptimizationRegistry, max_operations: usize, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<QueueCompactionPlan, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn rebase_outbox<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, registry: &'life1 OptimizationRegistry, targets: &'life2 [RebaseTarget], max_operations: usize, ) -> Pin<Box<dyn Future<Output = Result<RebasePlan, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn rebase_outbox_fenced<'life0, 'life1, 'life2, 'async_trait>( &'life0 self, registry: &'life1 OptimizationRegistry, targets: &'life2 [RebaseTarget], max_operations: usize, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<RebasePlan, StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait, 'life2: 'async_trait,",
            "fn mark_sending<'life0, 'life1, 'async_trait>( &'life0 self, operations: &'life1 [OperationId], ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn mark_sending_fenced<'life0, 'life1, 'async_trait>( &'life0 self, operations: &'life1 [OperationId], fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn mark_retry<'life0, 'life1, 'async_trait>( &'life0 self, operations: &'life1 [OperationId], next_attempt_unix_ms: u64, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,",
            "fn mark_retry_fenced<'life0, 'life1, 'async_trait>( &'life0 self, operations: &'life1 [OperationId], next_attempt_unix_ms: u64, fence: Option<LeaseGrant>, ) -> Pin<Box<dyn Future<Output = Result<(), StoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait, 'life1: 'async_trait,"
          ]
        },
        {
          "name": "StoolapProjectionHook",
          "docs": "Application-owned projection updates joined to Aequora’s reconciliation transaction.",
          "methods": [
            "fn apply_change( &self, transaction: &mut ApiTransaction, scope: SyncScopeId, change: &RemoteChange, ) -> Result<(), StoreError>",
            "fn begin_snapshot( &self, _transaction: &mut ApiTransaction, _scope: SyncScopeId, ) -> Result<(), StoreError>",
            "fn apply_snapshot_entity( &self, _transaction: &mut ApiTransaction, _scope: SyncScopeId, _entity: &SnapshotEntity, ) -> Result<(), StoreError>",
            "fn finish_snapshot( &self, _transaction: &mut ApiTransaction, _scope: SyncScopeId, ) -> Result<(), StoreError>",
            "fn begin_repair( &self, _transaction: &mut ApiTransaction, _plan: &RepairPlan, ) -> Result<(), StoreError>",
            "fn remove_repair_entity( &self, _transaction: &mut ApiTransaction, _scope: SyncScopeId, _entity: EntityRef, ) -> Result<(), StoreError>",
            "fn apply_repair_entity( &self, transaction: &mut ApiTransaction, scope: SyncScopeId, entity: &SnapshotEntity, ) -> Result<(), StoreError>",
            "fn finish_repair( &self, _transaction: &mut ApiTransaction, _plan: &RepairPlan, ) -> Result<(), StoreError>"
          ]
        }
      ],
      "structs": [
        {
          "name": "StoolapDatabase",
          "docs": "Concrete Stoolap backend with transactional outbox, reconciliation, and snapshot staging.",
          "methods": [
            "pub fn open(dsn: &str) -> Result<Self, StoreError>",
            "pub fn open_in_memory() -> Result<Self, StoreError>",
            "pub const fn database(&self) -> &Database",
            "pub fn entity_version( &self, scope: SyncScopeId, entity: EntityRef, ) -> Result<Option<EntityVersion>, StoreError>",
            "pub fn erase_scope_cache(&self, scope: SyncScopeId) -> Result<(), StoreError>",
            "pub fn discard_device_operations( &self, device: DeviceId, ) -> Result<u64, StoreError>",
            "pub fn migrate(&self) -> Result<(), StoreError>",
            "pub fn schema_status(&self) -> Result<StoolapSchemaStatus, StoreError>",
            "pub fn health_check(&self) -> Result<(), StoreError>",
            "pub fn local_identity(&self) -> Result<StoolapLocalIdentity, StoreError>"
          ]
        },
        {
          "name": "StoolapLocalIdentity",
          "docs": "Persistent physical-replica identity and its logical device binding."
        },
        {
          "name": "StoolapSchemaStatus",
          "docs": "Applied and expected Stoolap schema revisions.",
          "methods": [
            "pub const fn is_current(self) -> bool"
          ]
        },
        {
          "name": "StoolapStore",
          "docs": "Aequora local-store adapter over an application-owned Stoolap backend.",
          "methods": [
            "pub const fn new(backend: B) -> Self",
            "pub const fn backend(&self) -> &B"
          ]
        }
      ],
      "enums": [],
      "functions": [],
      "types": [],
      "totalTraits": 2,
      "totalStructs": 4,
      "totalEnums": 0,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-store-stoolap = \"0.1.0\"",
      "exampleCode": "use aequora_store_stoolap::*;"
    },
    {
      "name": "aequora-testkit",
      "version": "0.1.0",
      "layerId": "layer-8",
      "layerName": "Layer 8: tooling-verification",
      "description": "Official Aequora component: aequora-testkit",
      "docHeader": "Deterministic, database-free stores and transport for synchronization tests.",
      "dependencies": [
        "aequora-adapter-sdk",
        "aequora-admin",
        "aequora-audit",
        "aequora-authority",
        "aequora-governance",
        "aequora-bootstrap",
        "aequora-client",
        "aequora-coordination",
        "aequora-config",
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
        "aequora-feature-flags",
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
        "aequora-policy",
        "aequora-replay",
        "aequora-region",
        "aequora-registry-generated",
        "aequora-queue",
        "aequora-server",
        "aequora-scheduler",
        "aequora-security",
        "aequora-secrets",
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
        "aequora-codec",
        "aequora-journal",
        "aequora-schema",
        "aequora-validator",
        "proptest",
        "harness"
      ],
      "traits": [],
      "structs": [
        {
          "name": "AllowAllExecutor",
          "docs": "Test executor that authorizes every operation and copies its payload into an upsert event. It is suitable only for protocol/infrastructure tests, never production authorization."
        },
        {
          "name": "FaultInjectingTransport",
          "docs": "Transport wrapper that emits a deterministic sequence of failures before delegating.",
          "methods": [
            "pub fn attempts(&self) -> usize"
          ]
        },
        {
          "name": "InMemoryAuthoritativeStore",
          "docs": "Atomic authoritative reference store for deterministic tests.",
          "methods": [
            "pub fn applied_operation_count(&self) -> usize",
            "pub fn entity( &self, tenant: TenantId, entity: EntityRef, ) -> Option<EntitySnapshot>",
            "pub fn journal_len(&self) -> usize",
            "pub fn audit_len(&self) -> usize",
            "pub fn inject_commit_failure(&self, failpoint: CommitFailPoint)"
          ]
        },
        {
          "name": "InMemoryLocalStore",
          "docs": "Atomic local reference store with durable-state semantics within one process.",
          "methods": [
            "pub fn pending_count(&self) -> usize",
            "pub fn entity(&self, entity: EntityRef) -> Option<SnapshotEntity>",
            "pub fn entity_count(&self, scope: SyncScopeId) -> usize",
            "pub fn rejections(&self) -> Vec<OperationRejection>",
            "pub fn conflicts(&self) -> Vec<Conflict>",
            "pub fn supersessions(&self) -> Vec<Supersession>"
          ]
        },
        {
          "name": "InProcessTransport",
          "docs": "Direct transport that invokes a server without network nondeterminism.",
          "methods": [
            "pub fn new(service: Arc<dyn ExchangeService>, auth: AuthContext) -> Self"
          ]
        },
        {
          "name": "ResponseDroppingTransport",
          "docs": "Transport wrapper that lets the server commit, then drops successful responses. This deterministically exercises exactly-once logical effects over retry delivery.",
          "methods": [
            "pub const fn new(inner: T, drops: usize) -> Self"
          ]
        },
        {
          "name": "SyncSimulator",
          "docs": "Deterministic step-by-step client simulator. Compose its transport with the fault wrappers in this crate to model offline periods, lost responses, and retries without real networking.",
          "methods": [
            "pub const fn new(engine: ClientSyncEngine<L, T>) -> Self",
            "pub const fn engine(&self) -> &ClientSyncEngine<L, T>",
            "pub fn history(&self) -> &[SyncOutcome]",
            "pub async fn step(&mut self) -> Result<SyncOutcome, ClientError>"
          ]
        }
      ],
      "enums": [
        {
          "name": "CommitFailPoint",
          "docs": "Atomic authoritative reference store for deterministic tests.",
          "variants": [
            "BeforeWrite",
            "AfterWrite",
            "BeforeJournal",
            "AfterJournal",
            "BeforeLedger",
            "AfterLedger",
            "BeforeAudit",
            "AfterAudit",
            "BeforeCommit",
            "AfterCommit"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 7,
      "totalEnums": 1,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-testkit = \"0.1.0\"",
      "exampleCode": "use aequora_testkit::*;"
    },
    {
      "name": "aequora-transport",
      "version": "0.1.0",
      "layerId": "layer-1",
      "layerName": "Layer 1: protocol-contracts",
      "description": "Official Aequora component: aequora-transport",
      "docHeader": "Transport abstraction. The synchronization engine is not coupled to HTTP.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "SnapshotPageStream",
          "docs": "One ordered, bounded snapshot-page stream.",
          "methods": [
            "fn next_page<'life0, 'async_trait>( &'life0 mut self, ) -> Pin<Box<dyn Future<Output = Result<Option<BootstrapResponse>, TransportError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "StreamingSyncTransport",
          "docs": "Optional transport capability for carrying many bounded bootstrap pages on one stream.",
          "methods": [
            "fn bootstrap_stream<'life0, 'async_trait>( &'life0 self, request: BootstrapRequest, ) -> Pin<Box<dyn Future<Output = Result<Box<dyn SnapshotPageStream>, TransportError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "SyncTransport",
          "docs": "Bidirectional request-response exchange.",
          "methods": [
            "fn exchange<'life0, 'async_trait>( &'life0 self, request: SyncRequest, ) -> Pin<Box<dyn Future<Output = Result<SyncResponse, TransportError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn bootstrap<'life0, 'async_trait>( &'life0 self, _request: BootstrapRequest, ) -> Pin<Box<dyn Future<Output = Result<BootstrapResponse, TransportError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn next_push_hint<'life0, 'async_trait>( &'life0 self, ) -> Pin<Box<dyn Future<Output = Result<PushHint, TransportError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "TransportError",
          "docs": "Exchange failure and retry semantics.",
          "methods": [
            "pub const fn with_code(self, code: OperationalErrorCode) -> Self",
            "pub const fn with_retry_after(self, retry_after: Duration) -> Self"
          ]
        }
      ],
      "enums": [
        {
          "name": "TransportErrorKind",
          "docs": "Retry significance of a transport error.",
          "variants": [
            "Transient",
            "Permanent"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 3,
      "totalStructs": 1,
      "totalEnums": 1,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-transport = \"0.1.0\"",
      "exampleCode": "use aequora_transport::*;"
    },
    {
      "name": "aequora-types",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Official Aequora component: aequora-types",
      "docHeader": "Database-independent primitives used throughout Aequora.",
      "dependencies": [],
      "traits": [],
      "structs": [
        {
          "name": "ActorId",
          "docs": "Identity of an authenticated actor.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "AuthorityEpoch",
          "docs": "Monotonic identity of one authoritative history for an AuthorityId.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, ValueError>",
            "pub const fn get(self) -> u64",
            "pub const fn checked_next(self) -> Option<Self>"
          ]
        },
        {
          "name": "AuthorityId",
          "docs": "Stable identity of one logical authoritative deployment.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid",
            "pub const LEGACY_UNBOUND: Self",
            "pub const LOCAL_DEVELOPMENT: Self"
          ]
        },
        {
          "name": "AuthorityInstanceId",
          "docs": "Identity of one deployed authority server or database instance.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "AuthorityTimeline",
          "docs": "Stable namespace shared by all journal and artifact positions in one authority history."
        },
        {
          "name": "AuthorityTransitionId",
          "docs": "Identity of one promotion, demotion, restore, or migration transition.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "CorrelationId",
          "docs": "Stable identity shared by every operation, event, and job from one root action.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "Cursor",
          "docs": "Client progress in one explicitly identified synchronization scope.",
          "methods": [
            "pub const fn legacy(scope: SyncScopeId, sequence: Sequence) -> Self",
            "pub const fn new( authority_id: AuthorityId, authority_epoch: AuthorityEpoch, scope: SyncScopeId, sequence: Sequence, ) -> Self",
            "pub const fn timeline(self) -> AuthorityTimeline",
            "pub fn same_timeline(self, other: Self) -> bool"
          ]
        },
        {
          "name": "DeviceId",
          "docs": "Identity of a client installation.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "EntityId",
          "docs": "Stable identity of a synchronized entity.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "EntityRef",
          "docs": "Identifies an entity independently from its database representation."
        },
        {
          "name": "EntityType",
          "docs": "Compact, application-defined entity kind. Zero is reserved.",
          "methods": [
            "pub const fn new(value: u16) -> Result<Self, ValueError>",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "EntityVersion",
          "docs": "A monotonically increasing authoritative entity version.",
          "methods": [
            "pub const INITIAL: Self",
            "pub const fn new(value: u64) -> Result<Self, ValueError>",
            "pub const fn get(self) -> u64",
            "pub const fn checked_next(self) -> Option<Self>"
          ]
        },
        {
          "name": "EventId",
          "docs": "Stable identity of one authoritative journal event.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "HybridTimestamp",
          "docs": "Causal metadata. It is not a replication cursor or entity version."
        },
        {
          "name": "IntegritySessionId",
          "docs": "Stable identity of one bounded anti-entropy exchange.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "JobId",
          "docs": "Stable identity of one durable background job.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "LineageContext",
          "docs": "Retry-stable correlation and direct-causation metadata.",
          "methods": [
            "pub fn root() -> Self",
            "pub const fn derived(self, caused_by: LineageRef) -> Self",
            "pub fn resolved_for_operation(self, operation_id: OperationId) -> Self"
          ]
        },
        {
          "name": "NodeId",
          "docs": "Identity of the node producing a hybrid timestamp.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "OperationId",
          "docs": "Permanent idempotency key for one logical operation.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "ProtocolVersion",
          "docs": "A transport protocol version, separate from domain schema versions.",
          "methods": [
            "pub const V1: Self"
          ]
        },
        {
          "name": "RegionId",
          "docs": "Stable deployment-defined identity used in regional protocol and metric paths.",
          "methods": [
            "pub const fn new(value: u16) -> Self",
            "pub const fn get(self) -> u16"
          ]
        },
        {
          "name": "RepairId",
          "docs": "Stable identity of one replica repair attempt.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "RequestId",
          "docs": "Identity of one synchronization request for telemetry correlation.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SchemaVersion",
          "docs": "Application operation schema version."
        },
        {
          "name": "Sequence",
          "docs": "A monotonically increasing sequence in one authoritative journal scope."
        },
        {
          "name": "SessionId",
          "docs": "Identity of a client sync session.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SnapshotId",
          "docs": "Identity of one consistent bootstrap snapshot.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "SyncScopeId",
          "docs": "Opaque identity of a synchronization scope.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        },
        {
          "name": "TenantId",
          "docs": "Identity of an isolated tenant.",
          "methods": [
            "pub fn new() -> Self",
            "pub const fn from_uuid(value: Uuid) -> Self",
            "pub const fn as_uuid(self) -> Uuid"
          ]
        }
      ],
      "enums": [
        {
          "name": "LineageRef",
          "docs": "Direct causal predecessor of an operation, authoritative event, or durable job.",
          "variants": [
            "Operation",
            "Event",
            "Job"
          ]
        },
        {
          "name": "OperationalErrorCode",
          "docs": "Stable, payload-free operational failure category shared across transports and diagnostics.",
          "methods": [
            "pub const fn registry_id(self) -> u32",
            "pub const fn as_str(self) -> &'static str",
            "pub fn parse(value: &str) -> Option<Self>"
          ],
          "variants": [
            "Overloaded",
            "Maintenance",
            "UpgradeRequired",
            "Authentication",
            "Protocol",
            "Storage",
            "Conflict",
            "Validation",
            "Deadline",
            "Draining",
            "PayloadLimit",
            "Authority"
          ]
        },
        {
          "name": "ValueError",
          "docs": "Error returned by checked primitive constructors.",
          "variants": [
            "Zero"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 30,
      "totalEnums": 3,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-types = \"0.1.0\"",
      "exampleCode": "use aequora_types::*;"
    },
    {
      "name": "aequora-update",
      "version": "0.1.0",
      "layerId": "layer-0",
      "layerName": "Layer 0: foundation",
      "description": "Signed desktop update planning and local-intent preservation contracts for Aequora",
      "docHeader": "Provider-neutral desktop update safety contracts.",
      "dependencies": [],
      "traits": [
        {
          "name": "UpdateVerifier",
          "docs": "",
          "methods": [
            "fn verify_signature(&self, manifest: &UpdateManifest, artifact: &[u8]) -> bool"
          ]
        }
      ],
      "structs": [
        {
          "name": "UpdateManifest",
          "docs": "",
          "methods": [
            "pub fn validate(&self) -> Result<(), UpdateError>",
            "pub fn verify( &self, artifact: &[u8], verifier: &dyn UpdateVerifier, ) -> Result<(), UpdateError>"
          ]
        },
        {
          "name": "UpdateState",
          "docs": "",
          "methods": [
            "pub const fn advance( self, next: UpdateStage, pending_after: u64, ) -> Result<Self, UpdateError>",
            "pub const fn rollback_safe(self, older_max_store_version: u32) -> bool"
          ]
        }
      ],
      "enums": [
        {
          "name": "UpdateError",
          "docs": "",
          "variants": [
            "InvalidManifest",
            "DigestMismatch",
            "InvalidSignature",
            "UnsafeTransition",
            "PendingIntentLost"
          ]
        },
        {
          "name": "UpdateStage",
          "docs": "",
          "variants": [
            "Downloaded",
            "Verified",
            "Quiesced",
            "Checkpointed",
            "Installed",
            "Migrated",
            "Resumed"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 1,
      "totalStructs": 2,
      "totalEnums": 2,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-update = \"0.1.0\"",
      "exampleCode": "use aequora_update::*;"
    },
    {
      "name": "aequora-validator",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Official Aequora component: aequora-validator",
      "docHeader": "Structural validation from untrusted wire DTOs into bounded request types.",
      "dependencies": [
        "aequora-protocol",
        "aequora-types"
      ],
      "traits": [],
      "structs": [
        {
          "name": "ProtocolLimits",
          "docs": "Resource and compatibility limits applied before business processing."
        },
        {
          "name": "ValidatedRequest",
          "docs": "A request that passed protocol-level structural validation.",
          "methods": [
            "pub const fn as_request(&self) -> &SyncRequest",
            "pub fn into_inner(self) -> SyncRequest"
          ]
        }
      ],
      "enums": [
        {
          "name": "ValidationError",
          "docs": "Structural request validation failure.",
          "variants": [
            "Protocol",
            "CursorScope",
            "BatchSize",
            "DuplicateOperation",
            "EnvelopeProtocol",
            "PayloadSize",
            "DependencyCount",
            "SelfDependency",
            "DuplicateDependency",
            "TraceId",
            "ZeroValue",
            "PartitionCount",
            "Partition",
            "BootstrapOffset"
          ]
        }
      ],
      "functions": [
        {
          "name": "validate_bootstrap_request",
          "docs": "Validates the structure and resource bounds of a bootstrap request."
        },
        {
          "name": "validate_request",
          "docs": "Validates protocol compatibility, identity-independent structure, and all bounds."
        }
      ],
      "types": [],
      "totalTraits": 0,
      "totalStructs": 2,
      "totalEnums": 1,
      "totalFunctions": 2,
      "totalTypes": 0,
      "cargoToml": "aequora-validator = \"0.1.0\"",
      "exampleCode": "use aequora_validator::*;"
    },
    {
      "name": "aequora-workflow",
      "version": "0.1.0",
      "layerId": "layer-2",
      "layerName": "Layer 2: domain-execution",
      "description": "Deterministic durable workflow, checkpoint, and compensation contracts for Aequora",
      "docHeader": "Deterministic, durable workflow planning contracts. Workflow transition logic is pure. External observations enter as persisted events, and every resulting job or compensation is persisted before a worker may act on it.",
      "dependencies": [
        "aequora-jobs",
        "aequora-types"
      ],
      "traits": [
        {
          "name": "WorkflowDefinition",
          "docs": "",
          "methods": [
            "fn kind(&self) -> WorkflowKind",
            "fn version(&self) -> WorkflowVersion",
            "fn next( &self, current: &WorkflowRecord, event: &WorkflowEvent, ) -> Result<WorkflowTransition, WorkflowError>"
          ]
        },
        {
          "name": "WorkflowStore",
          "docs": "",
          "methods": [
            "fn create<'life0, 'async_trait>( &'life0 self, workflow: WorkflowRecord, ) -> Pin<Box<dyn Future<Output = Result<(), WorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn load<'life0, 'async_trait>( &'life0 self, workflow_id: WorkflowId, tenant_id: TenantId, ) -> Pin<Box<dyn Future<Output = Result<WorkflowRecord, WorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn apply<'life0, 'async_trait>( &'life0 self, workflow_id: WorkflowId, tenant_id: TenantId, event: WorkflowEvent, transition: WorkflowTransition, ) -> Pin<Box<dyn Future<Output = Result<WorkflowRecord, WorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,"
          ]
        },
        {
          "name": "WorkflowTransaction",
          "docs": "Atomic persistence boundary used when a transition schedules jobs or compensations.",
          "methods": [
            "fn update_workflow<'life0, 'async_trait>( &'life0 mut self, workflow_id: WorkflowId, tenant_id: TenantId, event: WorkflowEvent, transition: WorkflowTransition, ) -> Pin<Box<dyn Future<Output = Result<(), WorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn insert_child_job<'life0, 'async_trait>( &'life0 mut self, job: NewJob, ) -> Pin<Box<dyn Future<Output = Result<(), WorkflowStoreError>> + Send + 'async_trait>>where Self: 'async_trait, 'life0: 'async_trait,",
            "fn commit<'async_trait>( self, ) -> Pin<Box<dyn Future<Output = Result<(), WorkflowStoreError>> + Send + 'async_trait>>where Self: Sized + 'async_trait,"
          ]
        }
      ],
      "structs": [
        {
          "name": "WorkflowCheckpoint",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), WorkflowError>"
          ]
        },
        {
          "name": "WorkflowKind",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, WorkflowError>",
            "pub const fn get(self) -> u32"
          ]
        },
        {
          "name": "WorkflowRecord",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), WorkflowError>"
          ]
        },
        {
          "name": "WorkflowTransition",
          "docs": "",
          "methods": [
            "pub fn verify(&self, current: &WorkflowRecord) -> Result<(), WorkflowError>"
          ]
        },
        {
          "name": "WorkflowVersion",
          "docs": "",
          "methods": [
            "pub const fn new(value: u32) -> Result<Self, WorkflowError>",
            "pub const fn get(self) -> u32"
          ]
        }
      ],
      "enums": [
        {
          "name": "WorkflowAction",
          "docs": "",
          "variants": [
            "ScheduleJob",
            "ScheduleCompensation",
            "WaitUntil",
            "WaitForApproval",
            "EmitAuthoritativeOperation",
            "Complete",
            "Fail",
            "RequireManualIntervention"
          ]
        },
        {
          "name": "WorkflowError",
          "docs": "",
          "variants": [
            "ZeroIdentity",
            "StateTooLarge",
            "InvalidRecord",
            "EventTooLarge",
            "InvalidEvent",
            "StaleVersion",
            "TerminalWorkflow",
            "ActionLimit",
            "ChildLimit",
            "ActionPayloadTooLarge"
          ]
        },
        {
          "name": "WorkflowEvent",
          "docs": "",
          "methods": [
            "pub fn verify(&self) -> Result<(), WorkflowError>"
          ],
          "variants": [
            "Started",
            "JobCompleted",
            "JobFailed",
            "TimerFired",
            "ExternalResult",
            "Approval",
            "CancelRequested"
          ]
        },
        {
          "name": "WorkflowState",
          "docs": "",
          "methods": [
            "pub const fn is_terminal(self) -> bool"
          ],
          "variants": [
            "Running",
            "Waiting",
            "Compensating",
            "Completed",
            "Failed",
            "Canceled",
            "ManualIntervention"
          ]
        },
        {
          "name": "WorkflowStoreError",
          "docs": "",
          "variants": [
            "Duplicate",
            "NotFound",
            "StaleVersion",
            "Unavailable",
            "Invalid",
            "Adapter"
          ]
        },
        {
          "name": "WorkflowVersionDisposition",
          "docs": "",
          "variants": [
            "Continue",
            "Migrate",
            "ManualIntervention",
            "Terminate"
          ]
        }
      ],
      "functions": [],
      "types": [],
      "totalTraits": 3,
      "totalStructs": 5,
      "totalEnums": 6,
      "totalFunctions": 0,
      "totalTypes": 0,
      "cargoToml": "aequora-workflow = \"0.1.0\"",
      "exampleCode": "use aequora_workflow::*;"
    }
  ]
};
