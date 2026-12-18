# Vibe Coding (9 Oct) - LaunchLab (Yibo, Nirvan, Rishabh)
Intro: LaunchLab, a team of three (Yibo, Nirvan and Rishabh), teaches a hands-on path: Claude Design, Claude Code, GitHub and Vercel. Their big idea: you can take a website from idea to a live public link without writing code yourself, if you follow one clear path. You design the look first, let an AI coding tool build it, keep the code on GitHub, and let Vercel turn it into a live site. It also showed what a simple site cannot do on its own, and how a backend like Supabase adds logins and saved data.
Glossary: Repository (repo) - the online folder on GitHub that keeps all project files and their history; Commit - a saved snapshot of your changes with a short note, kept on your computer only; Push - sending your saved commits up to GitHub so the online copy is up to date; Pull request (PR) - a request asking teammates to review your changes before they join the main project; Merge - approving a pull request and combining the changes into the main version; Deploy - turning code into a live website at a public link; Token - a temporary "this is you" sticker your browser shows so a site does not ask for your password on every click; Backend-as-a-service (BaaS) - a ready-made service that gives your site logins and a database, such as Supabase
Gist: An idea becomes a live website in a chain: design it in Claude Design, build it with Claude Code, store it on GitHub, publish it with Vercel. A simple site forgets everyone and cannot show live data, which is where a backend such as Supabase comes in.
Numbers:
- 3 | files in a simple site: index.html, styles.css and script.js
- 3 | jobs of GitHub: Store, Share and Collaborate
- 1 | one-time setup: connect the repo to Vercel; after that, every push updates the site

## Level 1: Sketch, then ship
Coach line: Before you build anything, decide how it should look. A clear design and a clear prompt save you hours later.
### [Idea] Design the front end first
The first step is the look, not the code. Claude Design lets you build the visual shell of your site by describing how it should look, with no code at all. Only after the design is done do you move on to building.
Source: LaunchLab deck p. 4
### [Myth vs fact] "Just ask for a website"
Many people think a short request is enough, like "Create a website for my course". That is bad prompting: it gives the AI almost nothing to work with. Even "a modern website for my coding course with a homepage and lessons" is still too vague.
Source: LaunchLab deck p. 5
### [How to] What a good prompt contains
A good prompt gives the AI a role (an expert educational web designer and full-stack developer) and a goal (a responsive site for a 15-lesson course). It names the target audience (high-school and early-college students with little or no coding experience), the core pages, key features such as mobile-first design, a design style, and the output you expect.
Source: LaunchLab deck p. 6
### [Idea] Hand the design over
When the design is finished, open the Share menu and find "Handoff to Claude Code". That button sends the design straight into Claude Code, which turns it into a real, working site. Tip: find this button before you start, because it is easy to miss.
Source: LaunchLab deck p. 7
### [How to] The whole workflow
Design: make the site look the way you want in Claude Design. Build: hand the design to Claude Code to build the actual files. Deploy: launch the site, for example on localhost or tiiny.host.
Source: LaunchLab deck p. 12
Remember: Design first, then build, then deploy, and give the AI a role, a goal, an audience and the pages you need.
Questions:
1. In the workflow, what comes first?
   A) Designing the look in Claude Design B) Building the files in Claude Code C) Creating a GitHub repository
   Answer: A
   Why: The workflow starts with "Design Your Front End First" in Claude Design, before any building.
   Source: LaunchLab deck pp. 4, 12
2. Which prompt is bad prompting?
   A) A prompt that gives Claude a role, a clear goal and a specific target audience B) A prompt that lists the core pages, the key features and the visual style C) "Create a modern website for my coding course with a homepage and lessons."
   Answer: C
   Why: Even with "modern" and two page names, it is still a bad prompt, because it leaves out the role, audience, full page list, features and style.
   Source: LaunchLab deck p. 5
3. In the good prompt, who was the target audience?
   A) Working developers who want to switch from VS Code to a new tool B) High-school and early-college students with little or no coding experience C) University lecturers who need simple pages for their course materials
   Answer: B
   Why: The example prompt named that audience so the AI could pitch the design and wording at the right level.
   Source: LaunchLab deck p. 6
4. Your design in Claude Design is finished. How does it reach Claude Code?
   A) By taking screenshots and pasting them in B) Through "Handoff to Claude Code" in the Share menu C) By uploading the design to GitHub first
   Answer: B
   Why: The Share menu's "Handoff to Claude Code" option is the bridge that sends the finished design into Claude Code.
   Source: LaunchLab deck p. 7
5. Someone says: "My site's design is done. Next I should launch it." What step is missing?
   A) Building the real files in Claude Code B) Writing a longer, more detailed design prompt C) Making the GitHub repo public first
   Answer: A
   Why: The workflow is design, then build in Claude Code, then deploy; a design alone is not yet working files.
   Source: LaunchLab deck p. 12
6. Which item was on the list of key features in the good prompt?
   A) A login page for every student B) A live weather widget C) Mobile-first design
   Answer: C
   Why: The key features were a clean student-friendly UI, clear call-to-action buttons, mobile-first design and easy navigation between lessons.
   Source: LaunchLab deck p. 6
Mini-game: order
Prompt: Put the workflow in order.
Order: Design in Claude Design > Hand off to Claude Code > Build the files > Deploy the site
Why: Design the look, send it with the handoff button, let Claude Code build it, then launch it.
Source: LaunchLab deck pp. 7, 12

## Level 2: Who does this job?
Coach line: Each tool on this path does one job well. Know which job belongs to which tool and you will never feel lost.
### [Word] Claude Code
Claude Code is an agentic, terminal-based coding system. It goes beyond simple autocompletion: it reads whole codebases, runs shell commands, runs pipelines and debugs failures on its own. Examples built with it include a Chrome extension and a competition finder for high-school students.
Source: LaunchLab deck pp. 8, 9, 10
### [Idea] What else Claude Code can do
Routines: it can run repeated jobs, like "check this folder for errors every hour". Refactoring: it can tidy code, like "rename this variable everywhere it appears", without changing what the code does. Session context: it remembers what has happened so far: which commands ran, which errors happened, which files changed and what you were trying to fix.
Source: LaunchLab deck p. 11
### [Word] GitHub
GitHub does three things. Store: it keeps all project files and their history in one place, called the repository. Share: you can make work public so anyone can see and learn from it. Collaborate: teammates can work together without overwriting each other's code.
Source: LaunchLab deck p. 14
### [Compare] GitHub and Vercel
GitHub stores your code, with every file and version, shared with your team. But nothing there is a website yet. Vercel turns that code into one: it reads the repo, builds the site and hosts it at a public link.
Source: LaunchLab deck p. 19
### [Word] Supabase
Supabase is an open-source backend-as-a-service platform. It gives your site sign-up, login, verification and a database for users, and it connects closely with GitHub, Vercel and Lovable.
Source: LaunchLab deck p. 28
Remember: Claude Code builds, GitHub stores, Vercel hosts, Supabase remembers your users.
Questions:
1. Which job belongs to GitHub?
   A) Storing the code and its history B) Building and hosting the live site C) Adding login and a user database
   Answer: A
   Why: GitHub keeps all project files and their history in one place, the repository.
   Source: LaunchLab deck p. 14
2. Which tool deploys and hosts the site?
   A) GitHub B) Supabase C) Vercel
   Answer: C
   Why: Vercel reads the repo, builds the site and hosts it at a public link.
   Source: LaunchLab deck p. 19
3. What makes Claude Code more than autocomplete?
   A) It suggests the next lines of code as you type them, faster than before B) It reads whole codebases, runs commands and debugs failures C) It designs the layout and hosts the finished site for you
   Answer: B
   Why: It is an agentic, terminal-based system that reads entire codebases, runs shell commands and pipelines, and debugs failures.
   Source: LaunchLab deck p. 8
4. Your site needs accounts and saved user data. Which tool should you use?
   A) GitHub B) Supabase C) Vercel
   Answer: B
   Why: Supabase provides authentication, verification and a database for users.
   Source: LaunchLab deck p. 28
5. You ask Claude Code: "Make this code easier to read while keeping the same functionality." Which ability is this?
   A) Refactoring B) Routines C) Session context
   Answer: A
   Why: Refactoring cleans up or reorganises existing code without changing what it does.
   Source: LaunchLab deck p. 11
6. Which of these is one of GitHub's three jobs?
   A) Turn your code into a public website with a live link B) Log users in and keep their saved data C) Collaborate without overwriting each other's code
   Answer: C
   Why: GitHub's three jobs are Store, Share and Collaborate; hosting is Vercel's job and logins are Supabase's.
   Source: LaunchLab deck pp. 14, 19
Mini-game: match
Prompt: Match each tool to its job.
- Claude Code = Builds and debugs the project | It reads the codebase, runs commands and fixes failures. | LaunchLab deck p. 8
- GitHub = Stores the code and its history | The repository keeps every file and version in one place. | LaunchLab deck p. 14
- Vercel = Builds and hosts the live site | It turns the repo into a site at a public link. | LaunchLab deck p. 19
- Supabase = Adds login and a user database | It is a backend-as-a-service for authentication and data. | LaunchLab deck p. 28

## Level 3: Which file?
Coach line: A simple website is just a few files. Open the right one and every change takes seconds.
### [Compare] Three files, three jobs
index.html holds the words and structure: every heading, button and paragraph people read. styles.css holds the look: colours, fonts, spacing, and how it changes on a phone versus a laptop. script.js holds the behaviour: what happens when someone clicks, types or hits submit.
Source: LaunchLab deck p. 24
### [Story] A quick quiz
Three questions: which file do you open to change the text on your main button, to make it orange, and to make it do something when clicked? The answers are HTML, CSS and JavaScript, in that order.
Source: LaunchLab deck p. 24
### [How to] Keep the files together
For a simple host like tiiny.host, use this ready prompt for Claude Code: "Put all my website files into one folder and zip it, with index.html at the top level." index.html is the front door the host opens first.
Source: LaunchLab deck p. 12; Class notes, 9 Oct
### [Idea] Why words help you
Does a solo builder really need these terms? Yes. One precise word, like push or pull request, lets you tell the AI exactly what to change, and you learn the words by using them.
Source: Class notes, 9 Oct
Remember: Words in HTML, looks in CSS, behaviour in JavaScript.
Questions:
1. You want the main button to say "Start now" instead of "Begin". Which file do you open?
   A) index.html B) styles.css C) script.js
   Answer: A
   Why: index.html holds the words people read, including button text.
   Source: LaunchLab deck p. 24
2. You want the same button to turn orange. Which file?
   A) script.js B) index.html C) styles.css
   Answer: C
   Why: styles.css controls colours, fonts and spacing.
   Source: LaunchLab deck p. 24
3. The button should open a pop-up when clicked. Which file?
   A) index.html B) script.js C) styles.css
   Answer: B
   Why: script.js holds the behaviour: what happens when someone clicks, types or submits.
   Source: LaunchLab deck p. 24
4. The site looks fine on a laptop but cramped on a phone. Which file handles that?
   A) script.js B) styles.css C) index.html
   Answer: B
   Why: How the site changes on a phone versus a laptop is part of the look, so it belongs in styles.css.
   Source: LaunchLab deck p. 24
5. Before uploading to tiiny.host, where should index.html sit?
   A) At the top level of the folder B) In its own separate zip C) Inside a folder called css
   Answer: A
   Why: The prompt asks for one zipped folder with index.html at the top level.
   Source: LaunchLab deck p. 12
6. A solo builder asks why they should learn words like push and pull request. What is the best answer?
   A) You only need them if you join a company B) The AI refuses to work without them C) Precise words let you tell the AI exactly what to do
   Answer: C
   Why: One precise term tells the AI the exact action you want, and you pick the words up by using them.
   Source: Class notes, 9 Oct
Mini-game: sort
Prompt: Which file owns this change?
Baskets: index.html / styles.css
- Change a heading's wording | index.html | Words and structure live in HTML. | LaunchLab deck p. 24
- Make the headings bigger | styles.css | Fonts and sizes are part of the look. | LaunchLab deck p. 24
- Add a new paragraph | index.html | Every paragraph people read is in HTML. | LaunchLab deck p. 24
- Add more space between sections | styles.css | Spacing is styling. | LaunchLab deck p. 24

## Level 4: It never left the laptop
Coach line: Saving your work and sharing your work are two different steps. Many beginners stop after the first one.
### [Word] Fork and clone
Fork makes your own copy of someone else's repo on your GitHub account, so you can change it without touching the original. Clone copies a repo from GitHub down onto your computer so you can edit the files locally.
Source: LaunchLab deck p. 15
### [Myth vs fact] "I committed, so it's on GitHub"
It is easy to believe a commit uploads your work. A commit saves a snapshot of your changes, with a short note, on your computer only, NOT on GitHub. Only a push sends those commits up so the online copy is up to date.
Source: LaunchLab deck p. 15
### [How to] Get your code into GitHub
First, sign in to github.com, click the green New repository button, name it, keep it public and create it. Second, copy the repo's URL and paste a prompt into Claude Code. The prompt should say: push this project to GitHub, initialise a git repo, commit everything with a clear message, and push it to your repo URL. Third, refresh your repo page: your files should be there.
Source: LaunchLab deck p. 20
### [Compare] Using Lovable instead
With Lovable you skip all of this. Open your project, go to Settings, GitHub, Connect. Lovable creates the repo, pushes your code and keeps it in sync from then on.
Source: LaunchLab deck p. 20
Remember: Commit saves on your laptop. Push puts it on GitHub.
Questions:
1. You committed your changes, but GitHub still shows the old files. What happened?
   A) The commits are saved locally but not pushed yet B) The commit failed and has to be redone C) GitHub takes a few hours to show new commits
   Answer: A
   Why: A commit is saved locally and not on GitHub; a push is what sends it up.
   Source: LaunchLab deck p. 15
2. What is the difference between a fork and a clone?
   A) A fork copies a repo onto your computer; a clone copies it to your GitHub account B) A fork is a copy for a team; a clone is a copy that only you can edit C) A fork copies a repo to your GitHub account; a clone copies it onto your computer
   Answer: C
   Why: Fork makes your own copy on GitHub; clone brings a repo down to your computer to edit locally.
   Source: LaunchLab deck p. 15
3. What does a commit store besides your changes?
   A) The full list of files that did not change B) A short note describing what you did C) A public link to the live site
   Answer: B
   Why: A commit is a snapshot of your current changes along with a short note.
   Source: LaunchLab deck p. 15
4. You made the repo and copied its URL. What is the suggested next step?
   A) Upload each file by hand on the GitHub page B) Paste a prompt into Claude Code so it runs the git commands C) Connect the empty repo to Vercel straight away
   Answer: B
   Why: The prompt asks Claude Code to initialise a git repo, commit with a clear message and push to your repo URL.
   Source: LaunchLab deck p. 20
5. How do you check that step 1 worked?
   A) Refresh your repo page and look for your files B) Wait for a confirmation email from GitHub C) Open the site's public link on Vercel
   Answer: A
   Why: If the files appear on the repo page, your first commit and push worked.
   Source: LaunchLab deck p. 20
6. You built your site in Lovable. How do you get it onto GitHub?
   A) Run the same Claude Code push prompt from your laptop B) Download a zip and drag the files into GitHub C) Settings, GitHub, Connect, and Lovable keeps it in sync
   Answer: C
   Why: Lovable creates the repo, pushes the code automatically and keeps it in sync.
   Source: LaunchLab deck p. 20
Mini-game: true-false
Prompt: True or false?
- A commit is saved on GitHub straight away. | False | A commit is saved locally and not on GitHub until you push. | LaunchLab deck p. 15
- Push sends your saved commits up to GitHub. | True | Push keeps the online copy up to date. | LaunchLab deck p. 15
- Cloning copies a repo onto your computer. | True | Clone brings the files down so you can edit them locally. | LaunchLab deck p. 15
- A fork changes the original project. | False | A fork is your own copy, so the original is not affected. | LaunchLab deck p. 15
- Lovable can push your code to GitHub for you. | True | After you go to Settings, GitHub, Connect, Lovable pushes and syncs your code automatically. | LaunchLab deck p. 20

## Level 5: Make it live
Coach line: Code on GitHub is not a website yet. One more connection and the world can see it.
### [Myth vs fact] "My repo is public, so my site is live"
A public repo only means people can see the code. GitHub stores your code, but nothing there is a website yet. Vercel is what turns that code into a site.
Source: LaunchLab deck p. 19
### [How to] Connect to Vercel
Go to vercel.com and sign up with your GitHub account, so Vercel can see your repos. On the dashboard, click New Project, then Import Git Repository, and pick the repo you pushed. Vercel detects your setup; click Deploy, wait a few seconds, and you get a live public link.
Source: LaunchLab deck p. 21
### [Idea] Never upload again
After that one connection, every push to GitHub makes Vercel rebuild and update the live site in seconds. From now on, you never upload anything again.
Source: LaunchLab deck pp. 19, 21
### [Compare] tiiny.host and Vercel
Vercel is similar to tiiny.host, with one difference. With tiiny.host you upload your files again after each change; with Vercel connected to GitHub, a push updates the site for you.
Source: LaunchLab deck p. 19; Class notes, 9 Oct
### [Idea] A preview for every pull request
Every pull request gets its own preview link, so the team can see the change working before it is merged.
Source: LaunchLab deck pp. 19, 21
Remember: GitHub stores your code. Vercel deploys it.
Questions:
1. Your code is on a public GitHub repo, but there is no website. Why?
   A) GitHub stores code but does not turn it into a site B) The repo is public but the site is still set to private C) You need to commit the files one more time
   Answer: A
   Why: Nothing on GitHub is a website yet; Vercel reads the repo, builds it and hosts it.
   Source: LaunchLab deck p. 19
2. Why sign up to Vercel with your GitHub account?
   A) So GitHub can send you invoices B) So your site gets a shorter link C) So Vercel can see your repos
   Answer: C
   Why: Signing in with GitHub is what lets Vercel see the repos you want to import.
   Source: LaunchLab deck p. 21
3. After connecting a repo to Vercel, what happens when you push new code?
   A) You must click Deploy again by hand each time B) Vercel rebuilds and updates the live site in seconds C) Nothing changes until you upload a new zip file
   Answer: B
   Why: Vercel watches the repo, picks up every push and updates the site without manual uploading.
   Source: LaunchLab deck pp. 19, 21
4. Your teammate opens a pull request. What does Vercel give the team?
   A) An automatic merge into main B) A preview link for that pull request C) A copy of the repo
   Answer: B
   Why: Every pull request gets its own preview link so the team can check the change before merging.
   Source: LaunchLab deck p. 19
5. What is the difference between tiiny.host and Vercel?
   A) With tiiny.host you upload again after changes; Vercel updates from GitHub B) tiiny.host updates from GitHub; with Vercel you upload a zip after each change C) Both update by themselves, but only Vercel gives a free link
   Answer: A
   Why: With Vercel connected to the repo, each push updates the site instead of a manual re-upload.
   Source: Class notes, 9 Oct
6. In what order do you set up Vercel?
   A) Deploy, then import the repo, then sign in B) Import the repo, sign in, then push C) Sign in with GitHub, import the repo, then deploy
   Answer: C
   Why: The three steps are sign in with GitHub, import your repo, then deploy.
   Source: LaunchLab deck p. 21
Mini-game: order
Prompt: Put the Vercel setup in order.
Order: Sign up with GitHub > New Project > Import your repo > Click Deploy
Why: Sign in so Vercel can see your repos, import the one you pushed, then deploy for a live link.
Source: LaunchLab deck p. 21

## Level 6: Launch day
Coach line: Launch day means teamwork and real users. Review before you merge, and give your site a memory.
### [Compare] Push or pull request?
Push is a direct action: your commits go straight to the repo with no waiting and no approval, so use it when working solo or on your own branch. A pull request asks teammates to look first; they can comment, suggest edits, and approve or reject before anything is merged. Use it in a team or on someone else's project.
Source: LaunchLab deck p. 18
### [Idea] Branches keep work apart
A main branch, a friend's branch and your own branch: each person changes their own branch and merges into main when ready, so nobody overwrites anyone else.
Source: Class notes, 9 Oct
### [Myth vs fact] "A website remembers its visitors"
A simple site does not. It has two limits: it forgets everyone (a Wordle clone has no idea who you were once you close the tab), and it knows only its own files, so it cannot show live things like the weather.
Source: LaunchLab deck p. 26
### [How to] How logging in works
Sign up adds a new row to a user table with your email and a scrambled version of your password. Log in checks that they match and gives your browser a token, a temporary sticker that says "this is you" and expires on its own. Log out throws the token away.
Source: LaunchLab deck p. 27
### [Word] Supabase
An open-source backend-as-a-service that gives your site authentication, verification and a user database. Sign up, log in and log out are all just your site asking another computer for an answer: an API call.
Source: LaunchLab deck p. 28
Remember: Pull request before merge, and Supabase so your site remembers people.
Questions:
1. A teammate should check your branch before it joins main. What do you open?
   A) A pull request B) A push C) A new clone
   Answer: A
   Why: A pull request asks teammates to review, comment and approve before anything is merged.
   Source: LaunchLab deck p. 18
2. When is a direct push the right choice?
   A) When contributing to someone else's project B) When you want teammates to review and approve first C) When working solo or on your own branch and you are confident
   Answer: C
   Why: Push has no review, so it suits solo work or your own branch.
   Source: LaunchLab deck p. 18
3. You built a Wordle clone. Players complain it forgets their saved games. Why?
   A) The browser cache is set too short B) A plain site forgets everyone once the tab closes C) The game's JavaScript file is too large
   Answer: B
   Why: The first limit: a simple site cannot keep track of users or saved games.
   Source: LaunchLab deck p. 26
4. What does a site store when someone signs up?
   A) The email and the password in plain text B) A new row with the email and a scrambled version of the password C) Only the email, and the password is checked by Vercel
   Answer: B
   Why: Sign-up creates a row in the user table with the email and a scrambled password.
   Source: LaunchLab deck p. 27
5. Why doesn't the site ask for your password on every click after you log in?
   A) Your browser shows a token on each request B) It saves your password in the page C) It turns off security after login
   Answer: A
   Why: The token is a temporary sticker that says who you are, shown on every request until it expires or you log out.
   Source: LaunchLab deck p. 27
6. Your users need accounts and progress that follows them to another device. What fits?
   A) A login button styled in CSS B) Saving progress only in this browser C) Auth and a database, such as Supabase
   Answer: C
   Why: Auth identifies the user and a database keeps progress for the next device.
   Source: LaunchLab deck pp. 26, 27, 28
Mini-game: sort
Prompt: Push or pull request?
Baskets: Push / Pull request
- You are working alone on your own branch | Push | Push is the direct action for solo work. | LaunchLab deck p. 18
- You want teammates to comment first | Pull request | A PR opens a discussion before merging. | LaunchLab deck p. 18
- You are adding a fix to someone else's project | Pull request | Use a PR when contributing to someone else's project. | LaunchLab deck p. 18
- No review is needed and you are confident | Push | Push goes live on the branch with no approval. | LaunchLab deck p. 18
