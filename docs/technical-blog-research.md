# What to learn from excellent technical blogs

These notes come from three reviews of technical storytelling, evidence, and long-form reading. We read the current four essays alongside original publications and their public source files. The examples below are worth studying for specific editorial choices. Several publication sites were unreachable during the review, so we also checked the authors’ repositories.

## Jay Alammar makes the first diagram do several jobs

In *The Illustrated Transformer*, Alammar starts with a sentence going in and a translation coming out. He opens up that box to reveal encoder and decoder stacks, then follows the representations inside a layer. Each new view answers a question created by the previous one. The reader has a rough map of the machine by the time the attention equations arrive. [Read the essay](https://jalammar.github.io/illustrated-transformer/) · [Author’s source](https://github.com/jalammar/jalammar.github.io/blob/master/_posts/2018-06-27-illustrated-transformer.md)

**Try it.** Sketch a system with a single input and output. Draw the same system a second time with the one stage the reader needs to understand next. Reuse its names and visual cues. Chris Olah does this in *Understanding LSTM Networks*, where successive diagrams highlight a new operation in the same cell. [Read Olah’s essay](https://colah.github.io/posts/2015-08-Understanding-LSTMs/) · [Author’s source](https://github.com/colah/colah.github.io/blob/master/posts/2015-08-Understanding-LSTMs/index.html)

## Lilian Weng gives the literature an architecture

Weng’s *LLM Powered Autonomous Agents* sets up planning, memory, and tool use at the start. Studies enter when their mechanism helps explain one of those components. The Reflexion figure credits its original paper in the caption, and the discussion gives the evaluated environments. The challenges section gives readers a place to investigate where the architecture breaks down. [Read the essay](https://lilianweng.github.io/posts/2023-06-23-agent/) · [Author’s source](https://github.com/lilianweng/lilianweng.github.io/blob/master/posts/2023-06-23-agent/index.html)

**Try it.** Sketch the loop or decision before sorting the papers. Under each part, write the reader’s question. Pick a study that supplies an answer, and state what its setup leaves unresolved. Move the rest of the literature to a section where readers can look up the details.

## Distill lets readers test an intuition

In *A Visual Exploration of Gaussian Processes*, readers can add observations and see how uncertainty changes nearby. The control has a purpose because the piece has already posed the prediction problem. *Communicating with Interactive Articles* surveys more than 60 examples and discusses the costs of accessibility and maintenance alongside what interactive explanations can do. [Gaussian processes](https://distill.pub/2019/visual-exploration-gaussian-processes/) · [Interactive articles](https://distill.pub/2020/communicating-with-interactive-articles/)

Distill also separates an example from evidence for a wider claim. *Feature Visualization* labels certain examples of random directions as hand-picked for interpretability. *Activation Atlases* explains how one million ImageNet training images were sampled and names the limits of its patch experiment, including that it tested one model. It links the notebooks that implement the method. [Feature visualization](https://distill.pub/2017/feature-visualization/) · [Activation atlases](https://distill.pub/2019/activation-atlas/)

**Try it.** Ask the reader to predict an outcome before changing one variable. Place the result and assumptions next to the control. If a static pair makes the inference just as clear, use the pair. Label a hand-chosen, simulated, or author-reported example in its caption so the reader knows what they are looking at.

## Andrej Karpathy earns the practical voice through diagnostics

Karpathy’s *A Recipe for Training Neural Networks* starts with familiar failure modes and gives steps a reader can try on their own system. One is to overfit a single batch to check that the pipeline can learn at all. Another is to compare with a baseline that receives no informative input. The detail is what gives the reader a way to act on the author’s judgment. [Read the essay](https://karpathy.github.io/2019/04/25/recipe/) · [Author’s source](https://github.com/karpathy/karpathy.github.io/blob/master/_posts/2019-04-25-recipe.markdown)

**Try it.** Take one broad claim in a draft and write a diagnostic you would actually run. Specify the input, what you would measure, and what outcome would change your judgment. For a useful training example, inspect the nanoGPT README’s model size, data, compute requirements, baselines, and discussion of the gap between OpenWebText and WebText. [nanoGPT reproduction and baselines](https://github.com/karpathy/nanoGPT#reproducing-gpt-2)

## Make evidence and revisions easy to inspect

Papers with Code recommends putting the command that produces a result alongside the result itself. The smallest version for an essay can be a short calculation from a pinned CSV, a runnable example, or a proof file with a check command. Our World in Data keeps a dated changelog for substantive dataset revisions and links its sources and processing code. An essay can do the same with a short note explaining a correction to an important figure or conclusion. [Papers with Code guide](https://github.com/paperswithcode/releasing-research-code) · [Our World in Data changelog](https://github.com/owid/co2-data#changelog)

Use the [editorial guide](editorial-guide.md) to apply these practices to the four essays or to plan the next one.
