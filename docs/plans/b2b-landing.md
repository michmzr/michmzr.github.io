# Business landing prototype

## Information hierarchy

The Polish route `/dla-firm/` uses the existing reading layout, local typography and shared navigation. A compact dark introduction contains the main email action and a report anchor. A three-part summary exposes price, meeting duration and written output. Situations, deliverables, the inline fictional report, steps and limits, and contact follow in that order. On mobile all content stacks; no action floats or becomes sticky.

## Copy boundaries

The offer covers one process and one goal for owners of small and medium service firms, including firms without internal IT. The test price includes preparation, a meeting up to 60 minutes and a written summary. Email scope agreement precedes payment, and payment precedes the meeting. No tool selection, vendor shortlist, implementation, detailed implementation quote or guaranteed savings is included.

The fictional report distinguishes observed rework within the example from an unverified cause. A named role marks requests needing at least two extra clarification emails for two weeks. Comparison comes before any intake-checklist recommendation. Team input concerns process steps, not employee ratings. First contact contains only a short non-sensitive description, without customer data or attachments.

## Implementation seams

`dla-firm.html` owns the content. The `.business-landing` namespace in the existing content stylesheet owns its visual rules. Navigation adds one destination only. The style guide demonstrates the hero, summary and report treatment with Polish language markers. Focused checks exercise the generated route, navigation, offer and keyboard/mobile behavior. No new provider or dependency is required.
