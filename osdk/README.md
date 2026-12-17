<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-cofog-04.5 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-cofog-04-v1`
- **Display Name**: COFOG-04.5 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `cofog045ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cofog045ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Cofog045SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (COFOG-04.5).
- `Cofog045ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `Cofog045CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting COFOG-04.5 concepts to external registries.
- `Cofog045Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for COFOG-04.5.
