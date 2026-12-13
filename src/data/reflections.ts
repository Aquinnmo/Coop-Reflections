export type Reflection = {
  id: string
  tabLabel: string
  tabColor: string
  paragraphs: string[]
  roadmap?: {
    title: string
    beforeParagraph: number
    steps: string[]
  }
  photo?: {
    src: string
    alt: string
    caption: string
    afterParagraph: number
  }
}

export const reflections: Reflection[] = [
  {
    id: 'fa26',
    tabLabel: 'Fall \'26',
    tabColor: 'var(--tab-blue)',
    paragraphs: [
      'This past fall I worked at TextNow in Waterloo as an AI Software Developer Co-op. My work kept coming back to one question: how do you make AI tools and internal systems easier for people to actually use? Over the term that took me through a desktop app in Rust, an admin panel for people who don’t write code, and a coding harness of my own in Go.',
      'The first project brought our OpenClaw agent and our internal tools hub together in one cross-platform desktop application, built in Rust. Putting them in a single app made both easier to reach and let them work together, so using them feels like part of the work instead of another place to go.',
      'The second was an admin panel that opens up data engine configuration to non-engineers. The interface was only part of the job. It meant coordinating changes with four teams, which taught me as much about agreeing on a contract and communicating early as it did about writing code.',
      'I also built a custom agent coding harness in Go. It manages personal context automatically, shows semantic diffs so a change can be read by what it does rather than line by line, and gathers tasks from across apps into a single inbox. Building the tool I wanted to work in was a great way to learn how coding agents behave and where they need help.',
      'This was a very different term from my last one at SPS Commerce, where I focused on deployment automation on a platform team. At TextNow I got to build whole tools around AI agents, from the interface down to how they manage context. I’m grateful to everyone at TextNow who helped along the way.',
    ],
  },
  {
    id: 'su26',
    tabLabel: 'Summer \'26',
    tabColor: 'var(--tab-coral)',
    roadmap: {
      title: 'Deployment Assistant roadmap',
      beforeParagraph: 2,
      steps: ['Plan', 'Build', 'Launch', 'Next'],
    },
    photo: {
      src: '/sps-lunch.jpg',
      alt: 'The SPS Commerce team sharing a meal around a restaurant table',
      caption: 'Lunch with the team on the final day',
      afterParagraph: 3,
    },
    paragraphs: [
      'I had the pleasure of working at SPS Commerce on the System Automation Framework team this past work term. I was the first student from Guelph that they have hired for this Software Engineering role. From the start, I was treated as just another member of the team, and I couldn’t be happier with how this term turned out. At SPS, our team is a “platform” team, meaning that the team enables other teams at SPS while shipping production code in multiple services. The flagship product the team owns contains 8 services that 4 other teams work on concurrently as well. This handles all document ingestion into our electronic data interchange network. Our team is responsible for making sure the backbone of all these services is easy to work with. The team handles: new features, code reviews, deployments, platform-level refactors, and optimizations. I have done all these duties during my time with the team.',
      'The defining project of my time with SPS Commerce comes in the form of a new deployment assistant that I took from the planning stage through to the full implementation. Before the deployment assistant, deployments for our team were incredibly cumbersome. Every service had up to 3 Chrome tabs you would have to manually babysit to monitor deployment progress. With owning 8 main services, a regular deployment can require 4+ pipelines to be run. To monitor the success of the changes, you also must inspect additional tabs for the service. Put in simple terms, a basic deployment can require an engineer to manually babysit over 15 tabs when all they are doing is watching for errors and warning lights. Not only is this incredibly inefficient for the developer doing the deploy with constant context switching, but it is next to impossible to deploy with confidence. Often, verifying success gets forgotten because the current system splits attention over too many systems. On top of this, other responsibilities can pull the developer’s focus away from the deployment. The deployment assistant completely redesigns this workflow, pulling all monitoring into a single Slack thread with all the verifications and observability links live updating within it. Should something go wrong with the deployment, you will get notified, and everything is quick-linked so you can dive into the details right from the thread.',
      'Now instead of having to babysit a list of tabs, the developer can continue their other work, knowing they will be notified when the deployment requires their attention. Reducing these click-throughs turns a deployment from long stretches of constant context switching into productive work time, allowing the developer to focus on their other responsibilities. This has a large impact as deployments account for roughly 30% of the team’s support tickets. The team has received approximately 300 deployment requests in the first half of this year alone, and volume is only increasing with the shift towards AI-assisted development. The team is currently using the assistant, but I have also planned a second iteration with a list of additional features to help it even better fit the team’s long-term goal to deploy changes with confidence. This plan focuses on currently blocked features that will allow other teams to deploy their own code changes to our services and integrate with our other products.',
      'I was also an active citizen at SPS. I supported other teams through the launch of our platform support agent, further helping reduce the support impact on our team. I was also a contributor to internal professional growth initiatives. I presented at multiple department-wide Know More to Be More meetings that help engineers learn more beyond their current niche. I was able to focus on my technical and non-technical presentation skills when presenting about ways developers can use Claude Design and my personal project, Timber. Both presentations helped engineers in the organization expand the breadth of their knowledge, and the Claude Design presentation in particular gained traction during my placement. Members of my team began using the tool to create idea showcases, mocks for features, and architecture diagrams after I showcased what it can do.',
      'What I have learned at this placement will serve me well as I continue to grow my career and further my education. At a 1:1 check-in meeting with my manager, he mentioned that a peer told him when he first started his career that you should always aim to “Automate yourself out of a job.” That stuck with me. Through the deployment assistant, I helped a whole team of developers automate themselves out of one of their many responsibilities. This not only saves them from the tedium of deployments, but frees up time for them to work on delivering further value to the business. This works beyond the business case as well. I am continuing this pattern personally through Timber by setting up CI/CD pipelines to automate deployments and verify changes.',
      'All this experience helped me thrive in this role and I truly believe I crushed all of my goals. My first goal was to communicate more clearly with technical and non-technical audiences. I delivered on this throughout the development of the deployment assistant when needing to describe my PRD for verifications and during regular sprint reviews. The natural extension of this goal was to improve my organization during problem solving so I can better ask for help when I am stuck. This one was critical to my success as it allowed me to keep iterating without getting stuck on setting up the problem I am trying to solve. These two goals both coalesced into my third one, communicating more effectively when I am actively problem solving. All of the little habits I learned during my time at SPS helped me exceed my expectations for this, and I couldn’t be happier with how this has accelerated my velocity as a developer.',
      'I learned so much during my time with SPS, particularly by being surrounded by all the brilliant minds on my team. They have given me perspective on the habits that make a good software engineer. You have to always look for opportunities to automate, keep your users in the loop, and simplify processes. The team has given me real confidence in myself as a developer. I truly believe maintaining these qualities will propel me in my career well beyond a single co-op. This term also reinforced that this is what I want to do for my career, and I will be taking a cloud computing course in the winter because I have loved working with the technologies needed for the deployment assistant (Kubernetes in particular). I am so grateful to everyone on the team not only for the Co-op Student of the Year nomination, but also for everything I learned from them.',
    ],
  },
]
