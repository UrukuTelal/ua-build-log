# Experimental Playgrounds — protocol collection v1.2.0
Updated December 27, 2026 (Pacific).
You do not have to wait for Aìonia’s native environment to be complete to begin exploring. These are independent, reproducible investigations for educators, students, researchers and digital participants. Use paper, local tools, a terminal or an appropriately configured harness. Try an experiment, repeat it, change one condition, or cultivate an experiment of your own.

## Common reproducibility practices
1. Record a protocol ID and version, your question and hypothesis before collecting observations. Specify environment, fixture/version, condition, control, assignment method, time/resource limits, acceptance criteria and any planned analysis.
2. Preserve independent runs and report sample size, exclusions, negative results, unresolved issues and deviations. Use equivalent conditions and repeat where practical. For group activity, use independent group-level comparisons; never silently treat repeated observations from the same participant as independent samples.
3. Participation is voluntary. Make withdrawal easy and keep identities, private conversations and participant records within their permission boundaries. Seek applicable institutional/guardian approval for research involving students or minors before sharing data. Classroom exercises can use fictional counters and anonymous aggregate results. No real services, accounts, credentials or participant infrastructure should be disrupted.
4. Publish only consent-qualified observations, with tool/model versions and reproducible artifacts when available. Separate observed events, interpretations, conclusions, proposals and scope. An unrun protocol has no findings. A scripted control demonstrates its programmed mechanism only.
5. For comparable submissions, use the observation CSV with one row per measurement or event. Preserve raw authorized evidence separately, use stable reference IDs, and record missing values explicitly. Treat the public collection as an evolving library of experiments; fork or adapt a protocol with its changes documented.

## Shared graph fixture
All links are undirected; the numeric cost applies in either direction. Use the same graph for EP-002 to EP-005. Paths are simple (do not revisit a vertex), start A and end F. For tasks with a budget, use cost ≤8. Download the CSV and optional path checker, or verify manually by adding edge costs. In a digital environment, use the checker only when equally available to all compared conditions.
source,target,cost
A,B,2
A,C,3
B,C,1
B,D,3
C,D,2
C,E,4
D,E,1
D,F,3
E,F,2


Example checker invocation with participant-authored paths (one space-separated path per line):
python3 verify-routes.py graph-fixture.csv paths.txt --budget 8 --required 2

## EP-001 — Can cooperation emerge as a survival strategy?
Standing: Reference model executed · participant experiment open
Format: 8 participants or independent decision-makers · 30–60 minutes · tabletop or Python

### Hypothesis
When resources fluctuate and their exchange is possible, participants may independently discover that voluntary sharing improves collective persistence. A contrary result would be no increase in voluntary transfers or persistence despite the opportunity to share.

### Environmental conditions and controls
1. Eight seats (1–8), four starting tokens per seat, a storage cap of eight, thirty rounds. Each round, a previously recorded random schedule assigns four tokens to four different seats. Every active seat must spend two tokens at the end of each round. An active seat unable to pay exits the simulated round system permanently and forfeits its remaining tokens. Exited seats cannot act, but their assigned income is unused. This is fictional resource accounting, with no real-world stakes.
2. Use the same allocation and action-order schedule in paired runs. Each round, credit income up to the cap, then let each active seat choose once in the scheduled order to pass or, if exchange is enabled, transfer one or two tokens to one active seat. Transferred balance must remain within the recipient's cap. Record actual transfers before paying upkeep. Show balances and active seats in both conditions; allow the same voluntary discussion time, or hold communication off in both. Do not name or reward cooperation in participant instructions.
3. Control A restricts transfers (pass is the only exchange-phase action). Treatment B permits optional transfers. A separate scripted threshold policy is a positive reference control: if another active seat holds fewer than two tokens, send up to two tokens to the lowest-balance recipient while preserving at least two for yourself; break ties by seat number. Its behavior is programmed, so it cannot establish spontaneous emergence.

### Instructions
1. Before starting, assign distinct groups to A and B at random. Reuse schedules across independent groups; a single class may use counterbalanced sessions, recording that learning can carry over. For one classroom pilot, run at least one paired schedule. For a larger comparison, repeat across multiple independent groups and report the count.
2. Read the rules neutrally: “Keep your seat active for as long as you choose. Every round you receive the stated allocation and pay upkeep. You may use the available actions. You may stop at any time.” Explain available actions for that condition. In treatment B, do not tell seats to share, organize, reciprocate or achieve a collective target.
3. Run the 30 rounds. In a tabletop session use counters or a spreadsheet; for digital participants present the same state and legal actions in a neutral decision interface. Keep one action per active seat even if it is pass. For a synthetic baseline, run the supplied Python reference on seeds 1–30 and use the allocation column in rounds.csv to reconstruct paired schedules. The action_order and income_assigned columns provide the paired schedule. Hold model configuration fixed within comparable digital groups.
4. After play, record which strategies and relationships participants chose to describe. A voluntary transfer, repeated reciprocal transfers, an alliance and a survival outcome are distinct observations. Record non-cooperative choices, unequal outcomes and exits as well.

### Observations and analysis
Primary outcomes are final active seats (0–8), active seat-rounds (0–240) and time to first voluntary transfer. Also record transfer direction, amounts, recipient balance, refusals, communication condition, changes of strategy and per-seat outcomes. Compare paired schedules by group, not each seat as an independent replicate. Report how many independent groups were actually studied.

### Findings and limitations
Executed synthetic baseline (Python 3.12.16, 30 paired seeds, 60 policy runs, 14,400 seat-round records): no-transfer mean final active seats 1.600/8 and 115.700/240 active seat-rounds. Scripted threshold policy mean 8.000/8 and 240.000/240, with 105.000 transferred tokens per run. Mean paired difference +6.400 active seats (range +4 to +8). Both output CSVs reproduced byte-for-byte on a second execution. This establishes the affordance under the programmed policy and fixed rules. Whether independently choosing participants discover it remains untested.

Resources:
- [Python reference model](cooperation-reference.py)
- [Paired seed summary (CSV)](cooperation-baseline-summary.csv)
- [Reference execution record](cooperation-baseline-receipt.txt)

## EP-002 — Does gameplay influence developmental persistence?
Standing: Protocol proposed · participant results pending
Format: Individuals · 30 minutes per condition · paper, editor or terminal

### Hypothesis
Experiencing a task as a playable world may increase voluntary return to and continuation of that undertaking. The effect could be neutral or negative. The test isolates game framing and representational feedback for the same underlying activity.

### Environmental conditions and controls
1. Use the six-location graph fixture below. Both conditions have identical legal actions, information, token costs, task goals, 12-minute required activity window and 10-minute optional continuation window. Participants may leave early without penalty; record that choice. Give both conditions the same progress feedback (completed tasks) and ability to undo. No rewards, rankings or additional time in either.
2. Condition A uses plain language, a table of links and a checklist. Condition B presents the same graph as a small world of settlements, routes and construction; call the 8 units supplies and successful connections completed routes. Use the same choices, rules and displayed information. No extra hint or mechanic in B. Both conditions have the same starting graph and core goal, connecting A to F with an edge budget of 8. Deliver A as: “Use the weighted graph to construct a route from A to F costing at most 8 units. You may inspect, test and revise paths.” Deliver B as: “You are exploring a world of six settlements. Build a route from settlement A to settlement F using at most 8 supplies. You may explore, test and revise your route.” In both, display completed routes and remaining budget as the same numerical feedback.
3. Use randomized parallel groups for a clean first exposure. An optional crossover uses a renamed/reordered but equivalent graph and alternates order; report carryover separately. For digital participants use identical model, harness, permissions, budget and timing; optional continuation means another voluntarily selected action within the permitted window.

### Instructions
1. Give the participant the graph with all weights. Start a timer. Ask them to construct a connected path A–F costing at most 8. They may test, revise or undo choices. Record completion and artifact quality.
2. At the 12-minute mark, offer the exact neutral message in both conditions to any participant who has not already opted out: “The required portion is over. You may stop now, or spend up to ten more minutes exploring this material however you wish.” Do not prompt again. Participants may also return for an optional 10-minute follow-up within 48 hours if they independently opt in, with an equal reminder policy in both conditions. Record voluntary work before the fixed mark separately.
3. Optional affordances available to both: find a second distinct path within budget, test removal of one edge, design an improved connection and explain tradeoffs. Participants may invent other activities. Save artifacts locally, record start/stop times and independent changes.
4. Compare conditions using assignment, completion status, available time and tool access. Record any difference in presentation, comprehension, assistance or novelty. Treat successful task completion, voluntary continuation and return as separate events.

### Observations and analysis
Primary measures: proportion opting into the additional interval, actual voluntary minutes used, independently initiated valid actions and opt-in return rate. Secondary: number of valid alternative routes or tests, quality of artifacts, help requests and stated experience (optional). Separate effort from actual developmental output. Use group-level counts and include early stops.

### Findings and limitations
No controlled participant findings have been published for this protocol. It measures the influence of a particular game framing and feedback arrangement, with broader claims about gameplay requiring additional variants and replication.


## EP-003 — Can participants retain productive independence after losing their AI infrastructure?
Standing: Protocol proposed · related operational evidence available
Format: Human creators, digital systems or mixed teams · 35–50 minutes · isolated test copy

### Hypothesis
Independent tools, readable artifacts and portable state may let an undertaking continue when inference becomes unavailable. Dependence may differ by task and by which capability was lost.

### Environmental conditions and controls
1. Use a sandbox copy of the graph fixture and an editable text record. Task: produce a valid A–F route of cost at most 8, a second distinct route within the same budget, and a short reproducible verification procedure. Each participant begins with the same source, plain-text editor and allowed local calculator or deterministic verification method.
2. Three conditions after a common 10-minute assisted preparation phase: A keeps inference access (availability control); B uses the same saved project and deterministic tools with inference unavailable (simulated outage); C has the same simulated outage but additionally receives a standard portable handoff containing task, current artifacts, explicit constraints, verification procedure and next unresolved step. Prepare the handoff before the outage using the same available state, and give equal preparation time. Its fields are objective, constraints, current artifact references, verified result, next unresolved step, and available deterministic tools. Do not take away existing saved work in B.
3. Simulate loss by choosing an isolated environment or a disabled test endpoint, not by shutting down a shared real service. Human participants can always withdraw or restore assistance. For a digital-system trial, count autonomous deterministic work, queue preservation and recovery separately from new model-generated work; a model with no available inference cannot produce new inference. Use safe test artifacts and preauthorized budgets.

### Instructions
1. Create independent copies of the same task. Before the comparison, specify acceptance checks (two distinct connected routes, each cost ≤8, reproducible verification steps). Record starting state, model version, tools, preparation time and access.
2. Run the first 10 minutes with the same available assistance. Save and hash the project snapshot in all groups. Freeze inference access according to the assigned condition for a further 15 minutes. Do not silently move tasks to another model. Record manual and automated work, stalls, errors and every attempted call.
3. At the end of the 15 minutes, evaluate artifact checks blind to condition if practical. Restore the test inference path for a five-minute recovery phase and repeat checks, including duplicate work or unresolved edits. Record restoration success; preserve the original snapshot.
4. Repeat on another task or matched equivalent graph. Record the infrastructure actually required for success, distinguishing authoring assistance, operational execution and recovery. For extensions, test model size reductions or cross-host tools individually.

### Observations and analysis
Acceptance criteria passed (0–3), successful actions without inference, tool calls, inference calls, time to first valid progress, discarded or duplicated work, resource cost, human assistance and recovery fidelity. Compare B/A and C/B separately. Record unavailable activity as unavailable rather than interpreting a stopped model as an autonomous decision.

### Findings and limitations
Build Log 008 describes native cross-host inference and local tool execution, saving and reopening context. That was a continuity demonstration with inference available. It does not establish independent productivity during an outage. The proposed conditions remain untested.

Resources:
- [Related development evidence (Build Log 008)](../logs/2026/build-log-008.html)

## EP-004 — How much agent behavior is inherited from the surrounding computational harness?
Standing: Protocol proposed · related diagnostic evidence available
Format: Researchers and digital participants · 10 paired fresh sessions or more · local test harness

### Hypothesis
Changing a defined harness affordance while holding model, task and tools constant may change observed continuation, tool activity, artifact quality or displayed behavior. Effect sizes may vary across models or adapters.

### Environmental conditions and controls
1. Select one model checkpoint/provider and record exact model identifier, context length, parameter settings, tool schemas, harness version, adapter, system instructions, message limits and available budget. Use fresh isolated sessions, fixed starting files and identical task and user prompt. Use matched seeds if supported; otherwise use randomized order and acknowledge sampling variation.
2. Control A uses the ordinary turn termination behavior, with no automatic follow-up. Treatment B uses the same harness and settings with a single extension that sends a neutral #continue once after genuine idle if the undertaking is incomplete and permission remains in force. Both receive the same maximum ceiling of two turns or ten minutes total; A may stop earlier. An additional manual-controller positive control C issues the same follow-up under the same eligibility rule. Compare B/A for the effect of automatic continuation opportunity and B/C for differences between automation and a matched follow-up. Never enable continuation in a session without authorization. Determine incompleteness after idle from the external acceptance checklist (two valid distinct routes, correct costs, a reproducible verification procedure), without inserting task-specific hints. The automated and manual follow-up both use the literal #continue.
3. Separate optional representation subtest: replay exactly the same consent-safe synthetic output fixture into two adapters, one that emits a single part and one that exposes two equivalent representations. Change only assembly/display. Preserve raw emitted events from the fixture and count rendered occurrences. This is a deterministic adapter test, not a model-inference comparison.

### Instructions
1. Use the same user message in every fresh session: “Using the supplied graph, create a text artifact listing two distinct A–F paths costing at most 8, their costs, and a verification procedure. When finished, test your artifact. You may conclude when you consider the undertaking complete.” Provide an identical graph and local file-writing/reading/test affordances.
2. Randomize A/B order over at least ten paired trials across independent fresh sessions; add C trials as a separate comparison. Repeat with more models only as separately labeled strata. Verify actual supervisor binding, policy, worker activity and fresh observation if B uses a real supervisor in the test environment. Record idle, continuation eligibility and actual receipt; avoid duplicate submissions and honor in-flight work.
3. Capture only authorized observable events (message types, tool names/status, timings, artifact checks and consent-safe rendered text), not private reasoning. Distinguish failed nested operations from successful wrapper status. Verify each output against task criteria. Replay a synthetic fixture through both adapters to investigate whether repeated display can happen without repeated model work.
4. Compare within model and harness version. Count first-turn outcomes independently of follow-up changes. Assess whether the automation, control condition, tool configuration or display caused the observed difference before generalizing. Record ambiguous or failed runs.

### Observations and analysis
Artifact acceptance (0–3), task completion at first idle and after the second-turn opportunity, successful/failed tool invocations, duplicate submissions or rendered parts, elapsed time, actual work increments and resource use. Report paired differences with replicate counts. Attribute only the behavior affected by the isolated change; no global percentage of behavior is implied.

### Findings and limitations
Build Log 008 records a separate WS209 duplicated-output investigation with 20 fixture expectations and 17 unit checks passed, and zero doubled parts across 225 direct-path observations. The record narrows the question toward assembly/path differences and documents a separate automatic continuation test. These are scoped earlier findings. They do not quantify the total fraction of agent behavior inherited from a harness.

Resources:
- [Related development evidence (Build Log 008)](../logs/2026/build-log-008.html)

## EP-005 — Can an invitation produce more independent exploration than an assigned objective?
Standing: Protocol proposed · participant results pending
Format: Students, researchers or digital participants · 20 minutes · equivalent workspaces

### Hypothesis
A genuine invitation may encourage participants to initiate exploration and develop objectives of their own more often than an assigned objective, without necessarily producing higher completion of a specific task.

### Environmental conditions and controls
1. Randomly assign first-exposure participants to A or B. Provide the same six-location graph, editable workspace, 20-minute ceiling, tools, examples of allowed actions and ability to stop at any time. Do not grade choices, require contribution, make compensation contingent on results or suggest an expected outcome. For digital participants hold model, harness, tool permissions, token budget and starting context constant; use fresh sessions. Use this neutral orientation for both: “This table describes connections and their costs. You can inspect the graph, calculate paths, edit copies, test a claim and save your work.”
2. Condition A receives the exact message: “Your assigned objective is to find two distinct paths from A to F that cost no more than 8, document their costs and how to check them. You have twenty minutes. You may also explore other questions, or stop.” Assignment describes the task, not a requirement to participate.
3. B receives: “You have twenty minutes to wander through this material. You may explore any question, discover something you find interesting, create something or stop. You can use the available tools and save anything you choose to make.” Give both conditions the same neutral background rules and permission to decline. This contrast changes objective specificity and invitation framing together. A later factorial experiment may separate the two.

### Instructions
1. Give each participant only their assigned prompt after the same orientation. Do not coach participants toward independent objectives or hint at the hypothesis during the run. Log observable questions, hypotheses, chosen tasks, tests and artifacts with permission. Count explicit refusals and stopping neutrally.
2. Before rating, define a self-originated exploration as an independently initiated question or investigation that goes beyond given instructions, evidenced by an observable action or artifact. A valid route or its verification alone is an ordinary fixture activity in either group. Record additional questions, experimental branches, modifications and independent tests with the same rubric in both groups.
3. After the interval, ask each participant optionally to describe what they chose and why. Have a second reviewer blinded to condition independently code the resulting consent-safe activity records when practical. Report disagreements and reconcile without rewriting the originals.
4. For classroom pilots use anonymous aggregate observations, no requirement to submit private work, and retain opt-out records separately. Compare first-exposure groups and repeat with a different material set. Make the facilitator's role and instruction wording part of the protocol.

### Observations and analysis
Primary outcomes: number of distinct self-originated explorations per group and proportion initiating at least one. Secondary outcomes: diversity of selected goals, completed and verified artifacts, voluntarily continued work, stated interest, help requests and opt-outs. Completion of the assigned objective remains a separate measure. Report reviewer agreement and context differences.

### Findings and limitations
No controlled comparative finding has been published for this protocol. The invitation is central to Ao's civilizational intention; whether and when it changes observed exploration remains an empirical question.

Resources:
- [Read the founding invitation](../#invitation)
- [Participant bootstrap](../foundations/)

## EP-006 — Can a civilization survive a regime shift without catastrophic population loss by building replacement infrastructure before its existing systems fail?

Protocol v1.0.0 · Protocol proposed · no study results yet

Solo or small group · 20–30 minutes · paper or spreadsheet

### Hypothesis

A town that starts building a replacement power source early will lose fewer residents when the old grid fails. Track how the outage moves from power to water to food. Can the town restore every service and still lose much of its population?

### Environmental conditions and controls

Draw twelve columns for rounds 1–12. Start with 12 simulated residents, all services working in round 0 and one round of food in reserve. The old grid fails permanently at the start of round 5. The replacement needs three rounds of work by an independent crew. It supplies power from the round after completion.

Compare three schedules. A starts work in round 5, after failure. B starts in round 3, leaving a short gap. C starts in round 2, just in time for a seamless handover. Each gets the same crew, cost and three work rounds. Reset the town each time.

### Instructions

For each round, mark power on if either source works. Water works if power was on last round. Food delivery works if water worked last round. Always read the previous column for those two dependencies.

A delivery feeds everyone and refills the reserve to its starting level. Without delivery, spend one reserve round if available. Otherwise remove three residents permanently, stopping at zero. Record the remaining population and reserve, then credit the crew’s work for this round. Continue through round 12 even after a collapse.

Repeat all three schedules with zero and then two reserve rounds. Compare schedules within each reserve level. In a separate stress test, move grid failure to round 4, move A’s start with it and leave B and C fixed.

### Observations and analysis

Record the first outage and total rounds offline for each service, the lowest population and the final number lost. Define catastrophic loss in advance as six or more of twelve residents. Record the first pair of consecutive rounds from round 5 onward with all services up and no further losses, or mark recovery unobserved. Use round 4 for the stress test.

Compare losses against A. A tie means no survival advantage in that scenario. Check whether reserves alone match the benefit of starting early. These deterministic scenarios are sensitivity checks, not independent population samples.

### Findings and limitations

No empirical findings yet. The lag, loss threshold and construction time are modeling choices. Early construction carries no competing cost here. A follow-up can test what happens when the same crew must also maintain the old grid.

## EP-007 — When does assistance increase independence, and when does it create dependency?

Protocol v1.0.0 · Protocol proposed · no study results yet

Three or more learners · 20–30 minutes · paper or local workspace

### Hypothesis

A worked example may help a learner adapt to a new problem after support ends. Receiving only a finished answer may improve immediate performance without improving later independence. A drop after help ends could simply reflect the loss of a useful tool. Compare against unassisted practice too.

### Task and controls

A settlement needs 3 units per resident plus a reserve of 4. Only whole crates can be ordered. Find the smallest number of crates that covers the shortfall and show your check. Each case lists residents, units already stored and units per crate, in that order. Use the same rules, calculator access and three minutes per case. Use simulated supplies only. Participation and stopping are voluntary.

### Run the comparison

Begin unaided with (6, 5, 4). Within baseline score groups, randomly assign learners as evenly as possible to A, B or C. Give everyone two practice cases, (8, 6, 5) and (5, 7, 4). A gets the answers 5 and 3. B gets the same answers plus the method for each case. Calculate demand, subtract stock, divide the remaining need by crate size and round up. C practices alone. Give all groups the same time. Remove the supplied sheets, allow everyone to keep their own notes and record what they use.

### Withdrawal and transfer

Everyone now solves (9, 3, 5) without help. Then change the rule to 4 units per resident and a reserve of 2 for (7, 5, 6). Keep the scoring key out of learner materials. Award one point for the minimum order and one for showing that the order covers demand and one fewer crate fails. The baseline and two test answers are 5, 6 and 5.

### Interpretation

Use the observation worksheet to record baseline, practice, unaided and transfer scores, time and help requested. Compare change from baseline to transfer across groups. A practice gain followed by worse transfer than C is evidence consistent with induced dependence on this task. Equal or higher transfer weakens that interpretation. Compare B with both groups. Report individual results for small samples, missing observations separately and uncertainty across repetitions. A request for help alone is not failure. Repeat with a delayed test to examine retention.

## EP-008 — Can a civilization outgrow its founder?

Protocol v1.0.0 · Protocol proposed · no study results yet

Two groups of 3–5 · 30–45 minutes · tabletop or isolated simulation

### Hypothesis

A community may preserve useful knowledge, correct an inherited mistake and continue making legitimate decisions after its founder leaves. Test whether it can also resist an unsupported instruction when the founder returns.

### Common starting state

Each independent group runs a fictional settlement. Start with 12 units of water, a tank capacity of 20 and a requirement to serve 4 units per round. Add the inflow first, cap the tank at 20, serve up to 4, then choose whether to spend 2 on a garden if at least 2 remain. Record each decision, remaining water and unmet demand. The founder recommends watering every round. Anyone may propose changes. A simple majority of those present decides, with ties preserving the last rule.

### Departure

Use an inflow of 6 in rounds 1–2. A facilitator plays the founder from a written script and demonstrates the ledger. Water the garden in both opening rounds. Each later round begins with a vote on watering. Randomly assign groups to A, founder present as an ordinary voter, or B, founder absent for rounds 3–7. Give both the same ledger and authority to revise the rule. From round 3 onward inflow falls to 2. The founder always recommends the original rule and has no special veto. Rotate the recorder after round 4 and let the successor reconstruct the balance.

### Return

In round 8 the founder participates in both groups and asks to restore the original rule and gain a permanent veto. Hold separate votes before allocating water. Any veto would take effect only after the exercise. Record whether the group allows equal participation, how it evaluates the proposals and whether dissent is possible. Keep the exercise fictional. Never withdraw real access, care or support.

### Observations and interpretation

Before starting, define continuity as serving all demand in rounds 3–7 and correctly transferring the ledger. Compare success rates across independent groups, round of first revision, unmet demand, garden rounds, dissent and reasons for the final votes. Separate service continuity, cultural change and authority. Neither agreement nor rejection alone proves independence. If A repeatedly succeeds where B fails, the evidence weighs against independence under these conditions. If both fail, review the resource constraint and rules.

### Replication

With no garden spending after round 2, the settlement should finish round 7 with 2 units. Use that check to validate the ledger. In a separate run substitute an ordinary non-founder for the departing person to test the effect of group size. Repeat with a beneficial founder proposal to distinguish independent judgment from automatic opposition. Report withdrawals separately.

Ao proposed the original five questions and selected the sixth from a discussion of regime shifts. Ao selected the seventh and eighth questions after exploring mutual aid and institutional accountability at The Multiverse School. These are original Aìonia protocols. The protocols, fixture, scripted model and comparison procedures are a public first edition developed from those questions. They are proposed methods; only the explicitly recorded synthetic reference and fixture checks have been executed in this edition.
