# Editing the technology blog

Write for a technical reader who may be new to the particular field. Assume curiosity and give them the terms they need when they first encounter the mechanism.

## Plan the argument

1. Pick a question the reader could answer differently after reading. Write your answer in one plain sentence, with the conditions that make it true.
2. Begin with something the reader can picture. State what is at stake and show a small version of the mechanism before the history.
3. Use one figure, trace, or comparison to carry the explanation. Refer back to it when the mechanism changes or a benchmark tests it. Give the figure a caption that explains what to look at.
4. Put deeper derivations, chronology, and additional experiments where readers can follow them by choice. Use the summary and quick links to make the main route visible. Keep headings and anchors stable when a passage moves.
5. End with a decision, test, or open question the reader can use. Point to a specific paper, artifact, or related essay when it helps them follow through.

## Edit and verify

- Read the opening and closing out loud. Cut repeated claims and generic transitions. Keep the specific observation, the useful caveat, and the author’s reasoning. Use first-person descriptions of an experiment when the author did the work.
- Label the origin of a chart or result near its caption. Distinguish a schematic, an author-reported measurement, a calculation from published data, and an experiment you ran. Check the metric, unit, baseline, test conditions, and sample. Link to the exact table, data version, or code.
- Give a high-value result a small check a reader can perform. For the agents essay, group the authors’ CSV by dataset and architecture, average the model rows, and subtract the single-agent mean in percentage points. Those are model-level averages. The calculation does not rerun the benchmark.
- If changing an important claim, note in one sentence what changed. Keep the original publication date and use the latest substantive revision date in the masthead, archive, and metadata.
- In a five-minute review, ask a reader to explain the main claim, read the centerpiece, and find the evidence. Ask a reader familiar with the field where the conclusion would stop applying. Check the figure and source links on a phone and by keyboard.

## Apply it to this series

| Essay | Question | Mechanism to show | Check to invite |
|---|---|---|---|
| Modern Robotics | Who decides what happens when a grasp goes wrong? | The camera locates a shifted tray. The policy proposes a grasp. The controller monitors contact and can stop. | Compare pose age and contact feedback with the motion envelope. Ask who can veto a retry. |
| Modern World Models | When does a prediction help choose an action? | The same glass starts in the same state and two candidate grasps are evaluated. | Test the chosen grasp against the actual or simulated outcome. Report visual quality separately. |
| Modern AI Agents | When does adding another agent help? | Follow the failing test, saved patch, resumed run, and reviewer handoff. | Recalculate the finance and planning comparisons from the authors’ CSV. State the tested architectures. |
| Modern Mathematical AI | What did the system find, and what did the checker establish? | Follow the Euclid example from a proposed witness through the checks that make it usable in a proof. | Verify the statement, witness, and allowed assumptions. Treat novelty as a separate question with its own evidence. |

The [research notes](technical-blog-research.md) explain where these techniques come from and include exercises to practise them.
