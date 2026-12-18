# Agentic AI (30 Oct) - Nick Goh, CEO, INSPIRO Consulting; CMO, Yellow Pages Singapore
Intro: Nick Goh runs INSPIRO Consulting and is CMO of Yellow Pages Singapore, after agency leadership at Lowe & Partners and Euro RSCG (now Havas). Nick's talk, "Building an AI Marketing Team: a lite agentic workflow with Claude", showed how one marketer can set up six "seats" that hand work down a chain, from a raw email brief to scored key visuals. The big idea: AI can draft, research and produce at every step, but a person approves the brief before production and judges the final work. Nick's live demo used a fictional luxury handbag called Terra, invented for teaching.
Glossary: AI agent - an AI set up to do one specific task, with its own tools, context and instructions; Agentic workflow - several AI steps chained so one step's output becomes the next step's input; Brief - the document that states a campaign's goal, audience, budget and timing; Skill - a saved set of steps that tells the AI how to do a task, called up with a slash command; Project knowledge base - the shared files every conversation in a Claude Project can read; Big Idea - the single creative stance that all messages and visuals follow; Messaging hierarchy - the order of messages from Big Idea to core promise to supporting messages to platform copy; Human-in-the-loop - a person checks and approves at key points instead of letting AI run alone
Gist: A marketing team can be a chain of AI chats, each with one job, passing work down the line with a human approving in the middle. The Brief Validator reviews in a fresh chat, so it reads the draft with fresh eyes.
Numbers:
- 6 | steps in the handoff chain
- 2 | teams: planning and production
- 1 | human approval before anything goes to production

## Level 1: Hire the Brief Writer
Coach line: Every campaign starts with a brief. Your first hire is the AI that turns a messy email into a clean draft.
### [Story] Why this matters now
News headlines set the scene: companies cutting jobs as investment shifts toward AI, and WPP planning to fold Ogilvy, VML and AKQA into a single creative banner. Agencies are changing their workforce because of AI.
Source: Nick Goh deck p. 3; Class notes, 30 Oct
### [Idea] Six seats, one chain
The team has two halves. The planning team is the Brief Writer, the Brief Validator and the Strategist. The production team is the Designer or Art Director, the Copywriter and the Reviewer. Seat one is the Brief Writer. In the handoff chain, you approve at step four, and the Designer and Copywriter share one step. The media buyer is not one of the seats.
Source: Nick Goh deck pp. 4, 5, 6; Class notes, 30 Oct
### [How to] What the Brief Writer does
It drafts the brief from the Project's context. It needs the goal, the audience, the budget and the timing. Its output is a draft brief, not a final one.
Source: Nick Goh deck p. 4
### [Story] The 6:48 PM email trigger
In the demo, a Marketing Brief Builder was scheduled to run daily at 6:48 PM. It searched a Gmail inbox for the latest email labelled "Marketing Brief", ran the skill on it, and saved a draft that ended with 11 open questions. Anything the email did not state was marked "[to confirm]" rather than invented.
Source: Nick Goh deck pp. 12, 15
### [Myth vs fact] "The AI always picks the right email"
The same Gmail thread held an older 28 Oct email with a different brief. In the example, the AI pointed this out and said it did not use it. That is the habit you want: the source is named, so a person can check the draft came from the right email.
Source: Nick Goh deck p. 15
Remember: The Brief Writer drafts from the goal, audience, budget and timing, and flags what it does not know.
Questions:
1. Which seat drafts the brief?
   A) The Brief Writer B) The Strategist C) The Reviewer
   Answer: A
   Why: Seat one, the Brief Writer, drafts the brief from the Project's context before anyone else touches it.
   Source: Nick Goh deck pp. 4, 6
2. Which four inputs does the Brief Writer need?
   A) Logo, colours, fonts and slogan B) Objective, audience, message and metric C) Goal, audience, budget and timing
   Answer: C
   Why: The Brief Writer needs goal, audience, budget and timing; objective, audience, message and metric is the Validator's checklist.
   Source: Nick Goh deck p. 4
3. How did the Brief Builder get the brief without anyone pasting it in?
   A) The client uploaded each new brief into the Claude Project B) A daily schedule searched Gmail for the latest "Marketing Brief" email C) It drafted the brief from past campaigns in the knowledge base
   Answer: B
   Why: The skill was scheduled daily at 6:48 PM and read the latest email labelled "Marketing Brief".
   Source: Nick Goh deck pp. 12, 15
4. The email did not state the budget split. What did the Brief Writer do?
   A) Filled in a typical split and noted the source B) Marked it "[to confirm]" as an open question C) Stopped and sent the client an email
   Answer: B
   Why: Missing details were marked "[to confirm]" rather than invented, and the draft ended with 11 open questions.
   Source: Nick Goh deck p. 15
5. The thread also held an older 28 Oct email with a different brief. What did the AI do with it?
   A) Merged both briefs into one draft B) Noted it and did not use it C) Used the older one because it came first
   Answer: B
   Why: The run noted the earlier email had a different brief and said it did not use it, so a person can check the source.
   Source: Nick Goh deck p. 15
6. Which seat is NOT on the chain?
   A) Brief Validator B) Copywriter C) The media buyer
   Answer: C
   Why: The chain is Brief Writer, Validator, Strategist, you, Designer plus Copywriter, then Reviewer. The media buyer is not part of the chain.
   Source: Nick Goh deck pp. 4, 5, 6; Class notes, 30 Oct
Mini-game: true-false
Prompt: True or false?
- The Brief Writer drafts the brief. | True | It is seat one and drafts from the Project context. | Nick Goh deck pp. 4, 6
- The media buyer is a seat in the handoff. | False | The media buyer is not part of the chain. | Nick Goh deck pp. 4, 6; Class notes, 30 Oct
- The Brief Writer's output is the final, approved brief. | False | Its output is a draft brief that the Validator then checks. | Nick Goh deck p. 4
- Unknown details are marked "[to confirm]". | True | The draft flagged gaps instead of inventing them. | Nick Goh deck p. 15
- The brief needs the goal, audience, budget and timing. | True | Those are the inputs the Brief Writer needs. | Nick Goh deck p. 4

## Level 2: Fresh eyes
Coach line: A draft that checks itself misses its own mistakes. Open a new chat and let fresh eyes judge it.
### [Idea] A new chat on purpose
Seat two, the Brief Validator, critiques the brief in a fresh chat. Starting clean means it reads the draft like an outsider instead of defending what it wrote.
Source: Nick Goh deck pp. 4, 6
### [How to] The four checks
The Validator checks the objective, the audience, the message and the metric. Its output is a verdict and the top fixes.
Source: Nick Goh deck p. 4
### [Story] From draft to revised brief
In the demo, the Validator's review became a "Revised Marketing Brief". It kept proposed numbers marked as proposals, gave each metric a definition, a data source and an empty baseline slot, invented no baselines or budget figures, and listed the decisions still open.
Source: Nick Goh deck p. 17
### [Idea] A tactful messenger
Showing a boss the Validator's comments can reduce the friction of questioning someone's brief yourself. But a person still owns the approval.
Source: Class notes, 30 Oct
### [Myth vs fact] "The Validator's guesses are facts"
When the Validator fills a gap, that is a proposal, not a client confirmation. A person still approves.
Source: Class notes, 30 Oct
Remember: New chat, fresh eyes: objective, audience, message, metric.
Questions:
1. Why does the Brief Validator work in a new chat?
   A) Fresh eyes judge the draft without defending it B) A new chat runs faster and costs less C) The old chat has already used up its memory
   Answer: A
   Why: The chain describes the Validator as "new chat, fresh eyes", so it reviews like an outsider.
   Source: Nick Goh deck pp. 4, 6
2. Which checklist does the Validator use?
   A) Goal, audience, budget, timing B) Visuals, copy, hashtags, alt text C) Objective, audience, message, metric
   Answer: C
   Why: The Validator checks objective, audience, message and metric.
   Source: Nick Goh deck p. 4
3. What does the Validator hand back?
   A) The finished key visuals B) A verdict and the top fixes C) A media plan with prices
   Answer: B
   Why: Its output is a verdict and the top fixes.
   Source: Nick Goh deck p. 4
4. Your Validator suggests a target audience the client never mentioned. How should you treat it?
   A) As confirmed, since it fits the brief B) As a suggestion a person still needs to approve C) As an error, since it is not in the email
   Answer: B
   Why: Gaps the Validator fills are suggestions; a person stays responsible for approval.
   Source: Class notes, 30 Oct
5. What benefit of the Validator helps when working with a boss?
   A) It softens the friction of challenging a brief B) It can sign off the brief in the boss's place C) It keeps weak briefs from reaching the boss
   Answer: A
   Why: Sharing the Validator's output can soften the friction of personally challenging a brief.
   Source: Class notes, 30 Oct
Mini-game: match
Prompt: Match each item to the Validator's role.
- Brief Validator = A fresh chat | The Validator is a new chat with fresh eyes. | Nick Goh deck pp. 4, 6
- The checklist = Objective, audience, message, metric | That checklist is the Validator's job. | Nick Goh deck p. 4
- The output = A verdict and the top fixes | The Validator returns a verdict and fixes, not a finished brief. | Nick Goh deck p. 4
- Its place on the chain = Seat two, after the Brief Writer | The Validator checks the draft before the Strategist starts. | Nick Goh deck p. 6

## Level 3: The Big Idea
Coach line: Only a valid brief earns a Big Idea. Now the Strategist digs into the research.
### [Idea] Strategy starts after validation
Seat three, the Strategist, studies the validated brief, develops the Big Idea, and produces a one-page Big Idea. It never starts from the raw email.
Source: Nick Goh deck p. 4
### [Story] Research with social data
In the demo, the Research Strategist used SOMIN social data from luxury workspaces over the last 90 days and wrote a "Research and Strategy Foundation". One finding: LV's content leans on travel and craft, which get less engagement than the set average.
Source: Nick Goh deck pp. 19, 20
### [Story] Terra's Big Idea
For the fictional Terra bag, the proposed stance (still "for discussion") was "Nothing to Explain": a bag so well made you never have to justify it. "The Art of Renewal" set how it looks, and "Made to Be Kept" was the proof pillar for weeks 7 to 12.
Source: Nick Goh deck p. 24
### [How to] CRAFT a reusable prompt
The prompt framework: Concept (the background), Role (who the AI is), Activity (what to do), Format (how the output looks) and Test (a pre-mortem: imagine how it could fail).
Source: Class notes, 30 Oct
### [Myth vs fact] "The data shows it, so it caused it"
A pattern in data does not prove a causal link. You still need to reason about the business context.
Source: Class notes, 30 Oct
Remember: Validated brief in, research and one Big Idea out.
Questions:
1. What does the Strategist start from?
   A) The raw email from the client B) The finished key visuals C) The validated brief
   Answer: C
   Why: The Strategist digests the validated brief, so strategy starts only after the Validator.
   Source: Nick Goh deck pp. 4, 6
2. What is the Strategist's output?
   A) A Big Idea one-pager B) Channel-by-channel copy C) Edits and sign-off
   Answer: A
   Why: The Strategist develops the Big Idea and outputs it as a one-pager.
   Source: Nick Goh deck p. 4
3. In the Terra demo, what was "Nothing to Explain"?
   A) The visual territory B) The proof pillar C) The Big Idea stance
   Answer: C
   Why: "Nothing to Explain" was the stance; "The Art of Renewal" was the visual territory and "Made to Be Kept" the proof pillar.
   Source: Nick Goh deck p. 24
4. In CRAFT, what does the T stand for?
   A) Tone, the voice of the output B) Test, imagining how the work could fail C) Target, the audience you write for
   Answer: B
   Why: T is a test or pre-mortem, asking how the work could fail.
   Source: Class notes, 30 Oct
5. The research shows LV posts lean heavily on travel content. Can you say travel content caused low engagement?
   A) Yes, the data covers 90 days, so it proves it B) No, a pattern alone does not prove a causal link C) Yes, if the gap is large enough
   Answer: B
   Why: Correlation in data does not by itself show causation.
   Source: Class notes, 30 Oct
6. Which tool supplied the social data in the research step?
   A) SOMIN B) Higgsfield C) Gmail
   Answer: A
   Why: The Research Strategist used SOMIN data from luxury workspaces over the last 90 days.
   Source: Nick Goh deck pp. 19, 20
Mini-game: match
Prompt: Match each Terra layer to its role.
- Nothing to Explain = The stance (the idea) | It is the Big Idea: a confident stance with no defensive green headline. | Nick Goh deck p. 24
- The Art of Renewal = The visual territory | It sets how the work looks: craft close-ups and texture. | Nick Goh deck p. 24
- Made to Be Kept = The proof pillar | It is the reason to believe it, weighted to weeks 7 to 12. | Nick Goh deck p. 24

## Level 4: You approve
Coach line: Seat four is you. Nothing goes to production until you say yes.
### [Idea] Seat four is you
In the handoff chain, step four is "You: approve and save to the knowledge base". AI can draft; you decide.
Source: Nick Goh deck p. 6
### [How to] The cascading workflow
Each approved output goes back into the Project's context, so the next seat reads it. The brief, revised brief, research, messaging and visuals cascade down the chain one after another.
Source: Class notes, 30 Oct
### [Idea] Name the file you mean
A common worry is that the AI might read the wrong file. The advice: name the file, for example "refer to the ABC Word doc in the knowledge base", and upload it into the chat if the AI says it cannot access it.
Source: Class notes, 30 Oct
### [Myth vs fact] "Tell the agent to wait, and it will"
An agent can keep going even after being told to stop for approval at each step. A prompt alone may not make it wait, so do not count on it.
Source: Class notes, 30 Oct
### [Idea] Why the human stays
For now, AI should not make a whole Big Idea with no people. A human is still needed in the loop, just as a creative director sends options back for changes.
Source: Class notes, 30 Oct
Remember: AI can draft. You approve, then save it so the next seat can use it.
Questions:
1. What does seat four, "You", do?
   A) Rewrites the brief with the Validator's fixes B) Creates the key visuals for each platform C) Approves the work and saves it to the knowledge base
   Answer: C
   Why: Step four in the chain is "approve and save to the knowledge base".
   Source: Nick Goh deck p. 6
2. Why is the approved brief saved to the knowledge base?
   A) So the next seat can read it as context B) So the client can edit it C) So the AI forgets the old version
   Answer: A
   Why: In the cascading workflow, each approved output goes into context for the next seat.
   Source: Class notes, 30 Oct
3. You worry Claude will read an old version of the brief. What is the advice?
   A) Delete every older version from the Project B) Start a new Project for each new brief C) Name the exact file, and upload it if needed
   Answer: C
   Why: Name the file explicitly and upload it to the chat if needed.
   Source: Class notes, 30 Oct
4. You told an agent to wait for your approval, but it ran ahead. What is the best response?
   A) Repeat the instruction until it obeys B) Do not count on a prompt alone to make it wait C) Use a longer prompt and it will stop
   Answer: B
   Why: Agents can skip approval, so a prompt alone is not enough.
   Source: Class notes, 30 Oct
5. Can AI generate a whole Big Idea with no human involved?
   A) Yes, once the brief has been validated B) No, a human still judges brand and message fit C) Yes, if the Reviewer scores it highly
   Answer: B
   Why: For now, a human must stay in the loop, like a creative director.
   Source: Class notes, 30 Oct
Mini-game: sort
Prompt: Who does it in the chain?
Baskets: AI does it / You do it
- Draft the brief | AI does it | AI can draft. You decide. | Nick Goh deck p. 6
- Approve the brief | You do it | Seat four is you. | Nick Goh deck p. 6
- Save it to the knowledge base | You do it | You approve it and save it to the knowledge base. | Nick Goh deck p. 6
- Write the research foundation | AI does it | The Research Strategist conversation writes it. | Nick Goh deck pp. 19, 20
- Decide | You do it | AI can draft. You decide. | Nick Goh deck p. 6

## Level 5: Production desk
Coach line: The brief is saved. Now the makers turn one Big Idea into words and pictures for every channel.
### [Compare] Two makers, two jobs
The Designer or Art Director creates the key visuals (KVs), using connectors such as Higgsfield, and outputs KV concepts and assets. The Copywriter builds the messaging hierarchy, adapts it per channel and platform, and outputs channel-by-channel copy.
Source: Nick Goh deck p. 5
### [How to] The messaging hierarchy
It flows from the Big Idea to the core promise, then then supporting messages, then platform copy. Each platform gets a different version for its audience, but all sit under the same overarching idea.
Source: Class notes, 30 Oct
### [Story] One idea, four platforms
For Terra, Instagram was the core platform across all 12 weeks. TikTok ran weeks 1 to 6 for the 25 to 35 audience. The brief itself named only Instagram and TikTok. LinkedIn (a quiet, milestone-led platform for senior professionals) and YouTube Shorts (reach) were the AI's proposals, which need a decision and budget.
Source: Nick Goh deck p. 24
### [Myth vs fact] "If AI can make it, you can use it"
Claude declined to put a real celebrity's face on the model. Even when a tool will make an image, you still need the rights to every face and product in it. Later, the scorer also caught that the bag in one image was a real LV backpack, not Terra.
Source: Nick Goh deck pp. 28, 49
### [Story] The reveal
The first draft post used "Nothing to explain." over a desert image, with ChatGPT and Higgsfield / Cinema Studio used for the visuals.
Source: Nick Goh deck pp. 40, 42, 45
Remember: One Big Idea, adapted per platform, and nothing you do not have rights to.
Questions:
1. The brief is saved. Who makes the work?
   A) Designer and Copywriter B) Strategist and Reviewer C) The media buyer
   Answer: A
   Why: The Designer makes the visuals and the Copywriter adapts the lines per channel, after your yes.
   Source: Nick Goh deck pp. 5, 6
2. What is the Copywriter's output?
   A) KV concepts and assets B) A Big Idea one-pager C) Channel-by-channel copy
   Answer: C
   Why: The Copywriter builds the messaging hierarchy and adapts it into copy for each channel.
   Source: Nick Goh deck p. 5
3. Which order is the messaging hierarchy?
   A) Big Idea, core promise, supporting messages, platform copy B) Platform copy, then supporting messages, then Big Idea C) Core promise, platform copy, Big Idea
   Answer: A
   Why: The hierarchy cascades from the Big Idea down to copy for each platform.
   Source: Class notes, 30 Oct
4. In the Terra plan, which platform carried the messages across all 12 weeks?
   A) TikTok B) LinkedIn C) Instagram
   Answer: C
   Why: Instagram was the core platform for all 12 weeks; TikTok ran weeks 1 to 6.
   Source: Nick Goh deck p. 24
5. A tool can put a famous singer's face on your model. Can the brand run it?
   A) Yes, if the AI made it B) No, not without rights to that likeness C) Yes, if it is only on social media
   Answer: B
   Why: Claude refused the celebrity face, and a tool being able to make an image does not give you the rights to it.
   Source: Class notes, 30 Oct
6. Which tool does the Designer connect to for visuals?
   A) SOMIN B) Higgsfield C) Gmail
   Answer: B
   Why: The Designer uses connectors, for example Higgsfield, to create KVs.
   Source: Nick Goh deck p. 5
Mini-game: order
Prompt: Put the messaging hierarchy in order, top to bottom.
Order: Big Idea > Core promise > Supporting messages > Platform copy
Why: Everything cascades from one Big Idea down to copy for each platform.
Source: Class notes, 30 Oct

## Level 6: The big client
Coach line: Final check before the client sees it. The Reviewer scores the work, and you decide what the score really means.
### [Idea] Seat six, the Reviewer
The Reviewer checks the work against brand voice and confirms it delivers the brief and the Big Idea. Its output is edits and sign-off.
Source: Nick Goh deck p. 5
### [Number] 5.7 out of 10
A Creative Review Scorer rated the Instagram Story 5.7/10 (BBH 5, Ogilvy 6, McCann 6) and the feed post 4.3/10. The Story's weakness: the brief wants travel as a backdrop, not the plot, and the research showed LV already leans on travel. The feed post looked unfinished, with placeholder hashtags still in it.
Source: Nick Goh deck pp. 48, 49
### [Story] This scored higher
A new image of a hand on the bag's clasp scored 6.7/10. It was praised as an invitation to see the bag, and for its excellent craft details.
Source: Nick Goh deck pp. 50, 51
### [Myth vs fact] "A high score means people will buy"
A score depends on the criteria you give the AI. It shows fit with the brief, not proof that consumers like or buy the product.
Source: Class notes, 30 Oct
### [Idea] The full chain
The Brief Writer drafts, the Validator checks in a fresh chat, the Strategist shapes the Big Idea, you approve and save, the Designer and Copywriter make the work, and the Reviewer checks brand voice.
Source: Nick Goh deck p. 6
Remember: The Reviewer checks brand voice and the brief, but the score is only as good as its criteria.
Questions:
1. What does the Reviewer check?
   A) The work against brand voice, the brief and the Big Idea B) The media plan against the $300,000 budget C) The research data against the last 90 days
   Answer: A
   Why: The Reviewer checks brand voice and confirms the work delivers the brief and the Big Idea.
   Source: Nick Goh deck p. 5
2. The Instagram Story scored 5.7/10. Which weakness did the scorer flag?
   A) The caption made an environmental claim B) The bag was not shown C) The desert setting worked against the brief
   Answer: C
   Why: The brief says travel should be a backdrop, not the plot, so the desert safari counted against it.
   Source: Nick Goh deck p. 48
3. The AI scored one ad higher. What can you conclude?
   A) It fits the scoring criteria better B) Consumers will prefer it in market C) It will sell more bags than the other
   Answer: A
   Why: A score reflects the criteria given; it does not prove consumer preference or sales.
   Source: Class notes, 30 Oct
4. Which image "scored higher" at 6.7/10?
   A) A wide desert shot B) The full-length feed post C) A hand on the bag's clasp
   Answer: C
   Why: The close crop of a hand on the clasp scored 6.7/10, above the Story and feed post.
   Source: Nick Goh deck p. 51
5. Who approves before anyone produces the work?
   A) The Reviewer B) You C) The Copywriter
   Answer: B
   Why: Step four, you, approves and saves before the production seats start.
   Source: Nick Goh deck p. 6
6. Which weakness did the scorer flag in the feed post?
   A) It showed a real celebrity's face B) It looked unfinished, with placeholder hashtags C) The caption was in the wrong language
   Answer: B
   Why: The scorer said it looked unfinished: the ambassador hashtag and tag were still placeholders.
   Source: Nick Goh deck p. 49
Mini-game: order
Prompt: Put the six seats in the order of the handoff chain.
Order: Brief Writer > Brief Validator > Strategist > You > Designer + Copywriter > Reviewer
Why: Draft, check in a fresh chat, shape the Big Idea, approve, make the work, then check brand voice.
Source: Nick Goh deck p. 6
