import type { ProvenanceType } from "../data/projects/types.ts";

export type ProvenanceBadgeProps = {
  type: ProvenanceType;
  label: string;
};

export default function ProvenanceBadge({ type, label }: ProvenanceBadgeProps) {
  return (
    <p className="provenance-badge" data-provenance={type}>
      {label}
    </p>
  );
}
