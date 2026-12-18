<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-unspsc-10 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-unspsc-1-v1`
- **Display Name**: UNSPSC-10 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `unspsc10ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `unspsc10ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 11 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Unspsc10SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (UNSPSC-10).
- `Unspsc10ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.HinmokuBoekiBunrui.
- `Unspsc10CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting UNSPSC-10 concepts to external registries.
- `Unspsc10Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for UNSPSC-10.
