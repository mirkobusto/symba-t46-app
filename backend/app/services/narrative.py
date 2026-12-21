"""The verdict in words, for the report side.

`app/data/narrative.json` is the canonical table: the frontend mirrors it
through i18n, this module reads it directly so the .docx and the page say
the same thing. Keeping one table is the whole point — a report that
contradicts the screen it was generated from is worse than no report.

The report renders the *long* form by default. On screen the detail sits
behind a disclosure because the reader is deciding what to do next; a
document is read once, often by someone who was not at the keyboard, so
the paraphrase and the deliverable citation belong in the flow.
"""
from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path
from typing import Any

from app.domain.models import Case

_Q_TOKEN = re.compile(r"Q(1[0-2]|[1-9])(a|b)?")
_Q8_PHRASES = (
    ("operating start", "Q8a"),
    ("analysis period", "Q8b"),
    ("asset lifetime", "Q8c"),
)


@lru_cache(maxsize=1)
def load_narrative() -> dict[str, Any]:
    path = Path(__file__).resolve().parents[1] / "data" / "narrative.json"
    with open(path, encoding="utf-8") as f:
        return json.load(f)


@dataclass
class VerdictSection:
    """One methodological axis — ILCD situation, LCC type, S-LCA state."""

    code: str
    short: str
    detail: str
    quote: str = ""
    source: str = ""


@dataclass
class Verdict:
    title: str
    body: str
    detail: str
    codes: list[str] = field(default_factory=list)
    sections: list[VerdictSection] = field(default_factory=list)


def verdict_for(case: Case) -> Verdict | None:
    """Compose the plain-language verdict for a pipeline-run case. It leads with
    the ILCD situation (D4.1 Table 1), the variable that sets paradigm,
    background and multifunctionality; LCC type and S-LCA state follow."""
    nar = load_narrative()
    if case.ilcd_situation is None:
        return None
    lead = nar["ilcd"].get(case.ilcd_situation.value, {})

    sections: list[VerdictSection] = []
    for key, value in (
        ("ilcd", case.ilcd_situation),
        ("lcc", case.lcc_type),
        ("slca", case.slca_activation_state),
    ):
        if value is None:
            continue
        row = nar[key].get(value.value)
        if row is None:
            continue
        sections.append(
            VerdictSection(
                code=value.value,
                short=row.get("short", ""),
                detail=row.get("detail", ""),
                quote=row.get("quote", ""),
                source=row.get("source", ""),
            )
        )

    codes = [case.ilcd_situation.value]
    if case.lcc_type and case.lcc_type.value != "deactivated":
        codes.append(f"LCC {case.lcc_type.value}")

    return Verdict(
        title=lead.get("title", case.ilcd_situation.value),
        body=lead.get("short", ""),
        detail=lead.get("detail", ""),
        codes=codes,
        sections=sections,
    )


def _answer_for(case: Case, label: str) -> str | None:
    """Render the answer a trigger expression refers to."""
    if label == "Q3":
        active = [d for d in ("env", "eco", "soc") if getattr(case.q3, d, False)]
        return " + ".join(active) if active else "none"
    if label == "Q4":
        return ", ".join(sorted(q.value for q in case.q4)) or None
    if label == "Q5":
        return " · ".join(f"{f.name}: {f.q5.value}" for f in case.flows) or None
    if label == "Q8a":
        if case.operating_start is None:
            return None
        start = case.operating_start.value
        return f"{start} ({case.operating_start_year})" if case.operating_start_year else start
    if label == "Q8b":
        return None if case.analysis_period_years is None else f"{case.analysis_period_years:g} y"
    if label == "Q8c":
        return None if case.asset_lifetime_years is None else f"{case.asset_lifetime_years:g} y"
    if label == "Q9":
        return case.decision_context.value if case.decision_context else None
    if label == "Q10":
        return None if case.policy_objective is None else ("yes" if case.policy_objective else "no")
    if label == "Q11":
        return case.comparison_goal.value if case.comparison_goal else None
    if label == "Q12":
        value = case.dedicated_shared_assets
        return None if value is None else ("yes" if value else "no")
    value = getattr(case, label.lower(), None)
    return getattr(value, "value", value) if value is not None else None


def answers_in(trigger: str | None, case: Case) -> list[tuple[str, str]]:
    """The questions a trigger names, resolved against this case.

    "Q7 ∈ {B, C, D}" becomes [("Q7", "B")] — the difference between a rule
    quoted at the reader and a rule addressed to them.
    """
    if not trigger:
        return []
    out: list[tuple[str, str]] = []
    seen: set[str] = set()
    for match in _Q_TOKEN.finditer(trigger):
        label = f"Q{match.group(1)}{match.group(2) or ''}"
        if label in seen:
            continue
        seen.add(label)
        answer = _answer_for(case, label)
        if answer is not None:
            out.append((label, str(answer)))
    # Q8 is named in words ("asset lifetime > 15y"), not by code: without
    # this, CIR-01 cited only "Q6b = TRL9" as why it applied, when the asset
    # lifetime had triggered it (UX round 2026-11-02).
    lowered = trigger.lower()
    horizon = False
    for phrase, label in _Q8_PHRASES:
        if phrase not in lowered:
            continue
        horizon = True
        if label not in seen:
            seen.add(label)
            answer = _answer_for(case, label)
            if answer is not None:
                out.append((label, str(answer)))
    # the horizon trigger is a disjunction: list only the answers that fire it
    # (UX round 2026-11-03, B7; same rule as resultActions.answersFor)
    if horizon and " or " in lowered:
        firing = [a for a in out if _horizon_fires(case, a[0])]
        if firing:
            return firing
    return out


def _horizon_fires(case: Case, label: str) -> bool:
    raw = (case.advanced or {}).get("future_background_threshold_years")
    try:
        threshold = float(raw) if raw is not None and float(raw) > 0 else 15.0
    except (TypeError, ValueError):
        threshold = 15.0
    if label == "Q2":
        return case.q2 is not None and case.q2.value == "B"
    if label == "Q6b":
        return case.q6b is not None and case.q6b.value in ("TRL5-6", "TRL<5")
    if label == "Q8a":
        return case.operating_start is not None and case.operating_start.value == "future"
    if label == "Q8b":
        return (case.analysis_period_years or 0) > threshold
    if label == "Q8c":
        return (case.asset_lifetime_years or 0) > threshold
    return True


@dataclass
class ActionItem:
    kind: str  # "block" | "obligation" | "decision"
    code: str
    title: str
    detail: str
    trigger: str | None = None
    answers: list[tuple[str, str]] = field(default_factory=list)
    fields: list[str] = field(default_factory=list)
    severity: str | None = None


_SEVERITY_RANK = {"HIGH": 0, "MEDIUM": 1, "LOW": 2}


def action_items(case: Case) -> list[ActionItem]:
    """Everything to act on, hardest-stop first — the same ordering the
    result page uses, so the document and the screen agree: blocks that
    stop the pipeline, methodological practices to document, decisions
    only a human can take."""
    items = [
        ActionItem(kind="block", code=block_id, title=block_id, detail="", severity="HIGH")
        for block_id in case.blocked_by
    ]
    # Triggered rules, not failed assertions: these are the practices the
    # case has to document. See l2_validate on why the assertions cannot
    # verify choices made outside the tool.
    for rule in case.applicable_rules:
        trigger = rule.get("trigger")
        items.append(
            ActionItem(
                kind="obligation",
                code=str(rule.get("rule_id", "")),
                title=str(rule.get("name") or rule.get("rule_id", "")),
                detail=str(rule.get("statement", "")),
                trigger=trigger,
                answers=answers_in(trigger, case),
                fields=list(rule.get("fields") or []),
            )
        )
    for cdp in sorted(
        case.cdp_flags,
        key=lambda c: _SEVERITY_RANK.get(str(c.get("severity") or "LOW"), 3),
    ):
        items.append(
            ActionItem(
                kind="decision",
                code=str(cdp.get("cdp_id", "")),
                title=str(cdp.get("name") or cdp.get("cdp_id", "")),
                detail=str(cdp.get("tension") or ""),
                severity=str(cdp.get("severity")) if cdp.get("severity") else None,
            )
        )
    return items
